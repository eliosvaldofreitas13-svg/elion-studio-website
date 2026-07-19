export function sanitizeInput(input: string): string {
  if (!input) return '';
  return input.replace(/[<>]/g, '').trim();
}

export function anonimizarDados(input: string): string {
  // basic anonymization for logging
  return input.substring(0, 3) + '***';
}

export function gerarRequestId(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID 
    ? crypto.randomUUID() 
    : Math.random().toString(36).substring(2);
}
