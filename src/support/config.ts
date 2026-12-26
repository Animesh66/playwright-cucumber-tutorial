export const config = {
  baseURL: process.env.BASE_URL ?? 'http://localhost:5173',
  apiURL: process.env.API_URL ?? 'http://localhost:3000/api/',
  headless: process.env.HEADED !== '1',
  slowMo: Number(process.env.SLOWMO ?? 0),
};
