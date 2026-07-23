import { NextResponse } from 'next/server';
import { googleConfig } from '@/config/google';
import { geminiService } from '@/services/geminiService';
import { googleDocsService } from '@/services/googleDocsService';
import { TriagemSchema, ApiResponse, DocumentoGerado } from '@/types';
import { sanitizeInput, anonimizarDados, gerarRequestId } from '@/utils/sanitize';
import { db } from '@/db';
import { auditLogs } from '@/db/schema';

export async function POST(req: Request) {
  const requestId = gerarRequestId();
  const startTime = Date.now();

  const responder = (dados: Partial<ApiResponse<unknown>>, statusCode: number) => {
    const resposta: ApiResponse<unknown> = {
      sucesso: dados.sucesso ?? false,
      timestamp: new Date().toISOString(),
      requestId,
      ...dados,
    };
    return NextResponse.json(resposta, { status: statusCode });
  };

  try {
    const body = await req.json();
    
    // Validação Segura com Zod
    const validacao = TriagemSchema.safeParse(body);
    if (!validacao.success) {
      const erros = validacao.error.issues.map(err => err.message).join(' | ');
      return responder({ sucesso: false, erro: `Dados inválidos: ${erros}` }, 400);
    }

    const payload = validacao.data;

    const diagnostico = await geminiService.gerarDiagnostico(payload);
    const documento: DocumentoGerado = await googleDocsService.gerarDocumento(diagnostico);

    const tempoProcessamento = Date.now() - startTime;

    // Registo na Base de Dados apenas se configurada
    if (db && (db as any).insert) {
      try {
        await (db as any).insert(auditLogs).values({
          requestId,
          event: 'processamento_concluido',
          durationMs: tempoProcessamento,
          region: googleConfig.region,
          modelUsed: googleConfig.gemini.modelName,
          documentGenerated: documento.sucesso,
          success: true,
        });
      } catch (dbError) {
        console.error('Falha ao registar log de auditoria no DB:', dbError);
      }
    }

    // Integração com n8n
    const n8nUrl = process.env.N8N_WEBHOOK_URL || 'http://localhost:5678/webhook/elion-studio-triagem-01';
    
    try {
      await fetch(n8nUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome: payload.nome,
          empresa: payload.empresa,
          telefone: payload.telefone,
          causaRaiz: diagnostico.diagnostico.analiseCausaRaiz.substring(0, 200) + '...',
          linkPdf: documento.linkDownloadPdf || documento.linkVisualizacao,
        }),
      });
    } catch (webhookError) {
      console.error('Falha ao notificar n8n:', webhookError);
    }

    return responder({
      sucesso: true,
      dados: {
        diagnostico,
        documento,
        metricas: {
          tempoProcessamentoMs: tempoProcessamento,
          modeloUtilizado: googleConfig.gemini.modelName,
          regiao: googleConfig.region,
        },
      },
    }, 200);

  } catch (error) {
    const erroMensagem = error instanceof Error ? error.message : 'Erro desconhecido';
    
    if (db && (db as any).insert) {
      try {
        await (db as any).insert(auditLogs).values({
          requestId,
          event: 'erro_processamento',
          durationMs: Date.now() - startTime,
          region: googleConfig.region,
          modelUsed: googleConfig.gemini.modelName,
          documentGenerated: false,
          success: false,
          errorMessage: erroMensagem.substring(0, 200),
        });
      } catch (dbError) {
        console.error('Falha ao registar log de erro no DB:', dbError);
      }
    }

    return responder({
      sucesso: false,
      erro: 'Falha ao processar triagem. Por favor, verifique os dados e tente novamente.',
    }, 500);
  }
}
