/** @jest-environment node */
import { z } from "zod";
import { handle, HttpError } from "@/lib/errors";

const call = (fn: () => Promise<Response>) =>
  handle(fn)(new Request("http://x"), { params: {} });

test("HttpError keeps its status and message", async () => {
  const res = await call(async () => {
    throw new HttpError(404, "Post not found");
  });
  expect(res.status).toBe(404);
  expect(await res.json()).toEqual({ error: "Post not found" });
});

test("validation errors return 400 with details", async () => {
  const res = await call(async () => {
    z.object({ a: z.string() }).parse({});
    return new Response();
  });
  expect(res.status).toBe(400);
  expect((await res.json()).details).toHaveProperty("a");
});

test("bad JSON returns 400", async () => {
  const res = await call(async () => {
    throw new SyntaxError("x");
  });
  expect(res.status).toBe(400);
});

test("unexpected errors return 500 without leaking details", async () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  const res = await call(async () => {
    throw new Error("db password is hunter2");
  });
  expect(res.status).toBe(500);
  expect(await res.json()).toEqual({ error: "Internal server error" });
});
