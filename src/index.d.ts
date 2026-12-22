export class OrbistatsError extends Error {
  status: number;
}
export class Orbistats {
  constructor(options: { baseUrl: string; key?: string; fetch?: typeof fetch });
  ping(): Promise<{ ok: boolean; service: string; dataProvider: string }>;
  getProviderData(options?: { limit?: number; since?: number }): Promise<unknown>;
}
