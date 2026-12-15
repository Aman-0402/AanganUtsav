import test from "node:test";
import assert from "node:assert/strict";
import { parseHash, buildHash, ROUTES } from "../src/router.js";

test("empty hash is home", () => {
  assert.deepEqual(parseHash(""), { path: "/", params: {} });
  assert.deepEqual(parseHash("#/"), { path: "/", params: {} });
});
test("known path", () => {
  assert.deepEqual(parseHash("#/halls"), { path: "/halls", params: {} });
});
test("unknown path falls back to home", () => {
  assert.deepEqual(parseHash("#/nope?x=1"), { path: "/", params: {} });
});
test("query is parsed and decoded", () => {
  assert.deepEqual(parseHash("#/plan?hall=Utsav%20Hall"), { path: "/plan", params: { hall: "Utsav Hall" } });
});
test("buildHash encodes params", () => {
  assert.equal(buildHash("/plan", { hall: "Utsav Hall" }), "#/plan?hall=Utsav%20Hall");
  assert.equal(buildHash("/"), "#/");
});
test("route list", () => {
  assert.deepEqual(ROUTES, ["/", "/halls", "/rooms", "/menu", "/plan", "/contact"]);
});
