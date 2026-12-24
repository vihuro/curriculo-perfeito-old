export interface AiAnalysisResult {
  porcentagemMatch: number;
  statusMatch: string;
  parecerConsultor: string;
  pontosFortes: string[];
  habilidadesFaltantes: string[];
  fatoresEliminatorios: string[];
  sugestoesMelhoria: string[];
}

export interface AnalyzeResumeResponse {
  responseToIA: AiAnalysisResult;
}
