# Orbistats JavaScript SDK

JavaScript client with TypeScript types for the [Orbistats Sports Data API](https://docs.orbistats.com). Version 0.1.0, not yet published to npm. Requires Node.js 18+.

## Usage

From the repository root:

```js
import { Orbistats } from "./src/index.js";

const api = new Orbistats({
  baseUrl: process.env.ORBISTATS_BASE_URL,
  key: process.env.ORBISTATS_KEY,
});

console.log(await api.ping());
console.log(await api.getProviderData({ limit: 5, since: 0 }));
```

Use it on your server only. Never put your customer key in browser code.

## Test

```bash
npm test
```

Contact: sales@orbistats.com
