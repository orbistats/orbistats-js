export class OrbistatsError extends Error {
  constructor(status) {
    super(`Orbistats request failed: HTTP ${status}`);
    this.name = "OrbistatsError";
    this.status = status;
  }
}

export class Orbistats {
  #key;

  constructor({ baseUrl, key, fetch = globalThis.fetch } = {}) {
    if (!baseUrl) throw new TypeError("baseUrl is required");
    this.baseUrl = baseUrl.replace(/\/+$/, "");
    this.#key = key;
    this.fetch = fetch;
  }

  ping() {
    return this.#get("/api/customer/ping");
  }

  getProviderData({ limit = 50, since = 0 } = {}) {
    if (!this.#key) throw new TypeError("key is required");
    const query = new URLSearchParams({ limit, since });
    return this.#get(`/api/customer/provider-data?${query}`, {
      "X-Customer-Key": this.#key,
    });
  }

  async #get(path, headers = {}) {
    const res = await this.fetch(this.baseUrl + path, { headers });
    if (!res.ok) throw new OrbistatsError(res.status);
    return res.json();
  }
}
