import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

const strona = readFileSync(new URL("../strona/index.html", import.meta.url), "utf-8");

test("strona ma godziny otwarcia", () => {
  assert.match(strona, /id="godziny"/);
  assert.match(strona, /poniedziałek–piątek: 7:00–19:00/);
});

test("strona ma menu", () => {
  assert.match(strona, /Espresso · 9 zł/);
  assert.match(strona, /Sernik z rabarbarem · 16 zł/);
});

test("punkt zdrowia odpowiada ok", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/zdrowie"), {});
  assert.equal(odpowiedz.status, 200);
  assert.equal(await odpowiedz.text(), "ok");
});
