import { describe, expect, test } from "bun:test";
import { bestEffort } from "./auth-service.ts";

describe("bestEffort", () => {
  test("runs the bookkeeping write", async () => {
    let called = 0;
    await bestEffort("probe", async () => {
      called += 1;
    });
    expect(called).toBe(1);
  });

  test("swallows a failing write instead of failing the request", async () => {
    // A D1 write-limit rejection used to surface as a 500 on read-only calls.
    await expect(
      bestEffort("probe", async () => {
        throw new Error("D1_ERROR: daily row write limit exceeded");
      }),
    ).resolves.toBeUndefined();
  });
});
