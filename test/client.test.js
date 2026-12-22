import { test } from "node:test";
import assert from "node:assert/strict";
import { Orbistats, OrbistatsError } from "../src/index.js";

const reply = (status, body) => async (url, options) => {
  reply.last = { url, options };
  return { ok: status < 400, status, json: async () => body };
};

test("sends the key and query", async () => {
  const api = new Orbistats({ baseUrl: "https://x.test/", key: "k", fetch: reply(200, {}) });
  await api.getProviderData({ limit: 5 });
  assert.equal(reply.last.url, "https://x.test/api/customer/provider-data?limit=5&since=0");
  assert.equal(reply.last.options.headers["X-Customer-Key"], "k");
});

test("throws on HTTP error", async () => {
  const api = new Orbistats({ baseUrl: "https://x.test", key: "k", fetch: reply(401, {}) });
  await assert.rejects(api.getProviderData(), OrbistatsError);
});
