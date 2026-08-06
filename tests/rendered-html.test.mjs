import assert from "node:assert/strict";
import test from "node:test";

const assetFetch = async (request) => {
  const url = new URL(request.url);
  if (url.pathname === "/profile-portrait.webp") {
    return new Response("image-bytes", {
      status: 200,
      headers: { "content-type": "image/webp" },
    });
  }
  return new Response("Not found", { status: 404 });
};

async function loadWorker(suffix) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${suffix}-${process.pid}-${Date.now()}`);
  return (await import(workerUrl.href)).default;
}

const context = {
  waitUntil() {},
  passThroughOnException() {},
};

test("server-renders the portfolio homepage", async () => {
  const worker = await loadWorker("homepage");
  const response = await worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: assetFetch } },
    context,
  );

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>胡一丹｜AI 美术负责人<\/title>/i);
  assert.match(html, /ART<\/span><span>DIRECTION/i);
  assert.match(html, /AI ART DIRECTION/i);
});

test("image optimization falls back to the static asset binding", async () => {
  const worker = await loadWorker("image-fallback");
  const response = await worker.fetch(
    new Request("http://localhost/_vinext/image?url=%2Fprofile-portrait.webp&w=640&q=75"),
    { ASSETS: { fetch: assetFetch } },
    context,
  );

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "image/webp");
  assert.equal(await response.text(), "image-bytes");
});
