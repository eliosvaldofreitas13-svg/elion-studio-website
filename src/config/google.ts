export const googleConfig = {
  gemini: {
    apiKey: process.env.GEMINI_API_KEY || '',
    modelName: 'gemini-2.5-flash',
    temperature: 0.7,
    topP: 0.8,
    topK: 40,
    maxOutputTokens: 2048,
  },
  rgpd: {
    region: 'europe-west1',
  },
  region: 'europe-west1',
};
