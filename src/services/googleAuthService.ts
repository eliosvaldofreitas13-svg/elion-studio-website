import { google } from 'googleapis';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

// Caminhos para os ficheiros de credenciais do Hermes
const HERMES_DIR = path.join(os.homedir(), 'AppData', 'Local', 'hermes');
const TOKEN_PATH = path.join(HERMES_DIR, 'google_token.json');

/**
 * Cria e retorna um cliente OAuth2 autenticado usando as credenciais
 * armazenadas pelo Hermes em AppData/Local/hermes/google_token.json
 */
export async function getOAuth2Client() {
  let tokenData;

  if (process.env.GOOGLE_TOKEN_JSON) {
    tokenData = JSON.parse(process.env.GOOGLE_TOKEN_JSON);
  } else if (fs.existsSync(TOKEN_PATH)) {
    tokenData = JSON.parse(fs.readFileSync(TOKEN_PATH, 'utf-8'));
  } else {
    throw new Error(`Ficheiro de token OAuth2 não encontrado no ambiente nem em: ${TOKEN_PATH}`);
  }

  const oauth2Client = new google.auth.OAuth2(
    tokenData.client_id,
    tokenData.client_secret,
    'http://localhost'
  );

  oauth2Client.setCredentials({
    access_token: tokenData.token,
    refresh_token: tokenData.refresh_token,
    token_type: 'Bearer',
    expiry_date: tokenData.expiry ? new Date(tokenData.expiry).getTime() : undefined,
  });

  return oauth2Client;
}
