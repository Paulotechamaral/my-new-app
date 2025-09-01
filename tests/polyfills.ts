if (typeof globalThis.crypto === "undefined") {
  // @ts-ignore
  globalThis.crypto = {};
}
// @ts-ignore
if (typeof globalThis.crypto.randomUUID !== "function") {
  // @ts-ignore
  globalThis.crypto.randomUUID = () => "test-uuid-" + Math.random().toString(16).slice(2);
}
