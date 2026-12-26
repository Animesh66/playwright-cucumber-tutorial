export const config = {
  baseURL: process.env.BASE_URL ?? 'http://localhost:5173',
  headless: process.env.HEADED !== '1',
  slowMo: Number(process.env.SLOWMO ?? 0),
};
