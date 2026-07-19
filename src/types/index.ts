import { z } from 'zod';

export const TriagemSchema = z.object({
  nome: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
  empresa: z.string().min(2, "O nome da empresa é obrigatório"),
  setor: z.string().min(2, "O setor é obrigatório"),
  gargaloPrincipal: z.string().min(10, "Descreva o gargalo com mais detalhe (mínimo 10 caracteres)"),
  email: z.string().email("Formato de email inválido").optional().or(z.literal('')),
  telefone: z.string().optional(),
  consentimentoValidado: z.boolean().refine(val => val === true, {
    message: 'O consentimento RGPD é obrigatório.',
  }),
});

export type TriagemPayload = z.infer<typeof TriagemSchema>;

export interface DiagnosticoResponse {
  cliente: {
    nome: string;
    empresa: string;
    setor: string;
  };
  diagnostico: {
    gargalo: string;
    analiseCausaRaiz: string;
    impactoNegocio: string;
    recomendacoes: string[];
    planoAcao: string;
    ROIEstimado?: string;
  };
  metadados: {
    modeloUtilizado: string;
    regiaoProcessamento: string;
    timestamp: string;
  };
}

export interface DocumentoGerado {
  sucesso: boolean;
  documentoId?: string;
  linkVisualizacao?: string;
  linkDownloadPdf?: string;
  linkExpiracao?: string;
  erro?: string;
}

export interface ApiResponse<T> {
  sucesso: boolean;
  dados?: T;
  erro?: string;
  timestamp: string;
  requestId: string;
}

export interface MarcadoresTemplate {
  '{{nome_cliente}}': string;
  '{{empresa_cliente}}': string;
  '{{setor_cliente}}': string;
  '{{gargalo_principal}}': string;
  '{{diagnostico_completo}}': string;
  '{{data_diagnostico}}': string;
  '{{analista}}': string;
}
