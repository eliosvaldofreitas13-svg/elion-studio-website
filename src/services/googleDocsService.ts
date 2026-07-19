import { google } from 'googleapis';
import { DocumentoGerado, DiagnosticoResponse } from '../types';
import { getOAuth2Client } from './googleAuthService';

export class GoogleDocsService {
  private async getAuthClient() {
    // Usa as credenciais OAuth2 do Hermes (AppData/Local/hermes/google_token.json)
    return await getOAuth2Client();
  }

  async gerarDocumento(diagnostico: DiagnosticoResponse): Promise<DocumentoGerado> {
    try {
      // 1. Verificar se temos o ID do Template configurado
      const templateId = process.env.GOOGLE_DOCS_TEMPLATE_ID;
      if (!templateId) {
        console.warn("GOOGLE_DOCS_TEMPLATE_ID não definido no .env. A gerar mock.");
        return this.gerarMock(diagnostico);
      }

      const authClient = await this.getAuthClient();
      const drive = google.drive({ version: 'v3', auth: authClient as any });
      const docs = google.docs({ version: 'v1', auth: authClient as any });

      // 2. Fazer uma cópia do Documento Template
      const copia = await drive.files.copy({
        fileId: templateId,
        requestBody: {
          name: `Diagnóstico Estratégico - ${diagnostico.cliente.empresa}`,
        },
      });

      const novoDocId = copia.data.id!;

      // 3. Substituir as tags no novo documento
      const requests = [
        { replaceAllText: { containsText: { text: '{{nome}}', matchCase: true }, replaceText: diagnostico.cliente.nome } },
        { replaceAllText: { containsText: { text: '{{empresa}}', matchCase: true }, replaceText: diagnostico.cliente.empresa } },
        { replaceAllText: { containsText: { text: '{{gargalo}}', matchCase: true }, replaceText: diagnostico.diagnostico.gargalo } },
        { replaceAllText: { containsText: { text: '{{analiseCausaRaiz}}', matchCase: true }, replaceText: diagnostico.diagnostico.analiseCausaRaiz } },
        { replaceAllText: { containsText: { text: '{{impactoNegocio}}', matchCase: true }, replaceText: diagnostico.diagnostico.impactoNegocio } },
        { replaceAllText: { containsText: { text: '{{recomendacoes}}', matchCase: true }, replaceText: diagnostico.diagnostico.recomendacoes.map((r, i) => `${i+1}. ${r}`).join('\n') } },
        { replaceAllText: { containsText: { text: '{{planoAcao}}', matchCase: true }, replaceText: diagnostico.diagnostico.planoAcao } },
        { replaceAllText: { containsText: { text: '{{ROIEstimado}}', matchCase: true }, replaceText: diagnostico.diagnostico.ROIEstimado } },
      ];

      await docs.documents.batchUpdate({
        documentId: novoDocId,
        requestBody: { requests },
      });

      // 4. Alterar as permissões para Qualquer pessoa com o link poder Ler
      await drive.permissions.create({
        fileId: novoDocId,
        requestBody: {
          role: 'reader',
          type: 'anyone',
        },
      });

      return {
        sucesso: true,
        documentoId: novoDocId,
        linkVisualizacao: `https://docs.google.com/document/d/${novoDocId}/view`,
        linkDownloadPdf: `https://docs.google.com/document/d/${novoDocId}/export?format=pdf`,
      };

    } catch (error) {
      console.error("Erro ao gerar Google Doc. Ficheiro google-credentials.json está correto? A fazer Fallback Mock.", error);
      return this.gerarMock(diagnostico);
    }
  }

  private gerarMock(diagnostico: DiagnosticoResponse): DocumentoGerado {
    return {
      sucesso: true,
      documentoId: "mock_doc_id",
      linkVisualizacao: "https://docs.google.com/document/d/mock/view",
      linkDownloadPdf: "https://docs.google.com/document/d/mock/export?format=pdf"
    };
  }
}

export const googleDocsService = new GoogleDocsService();
