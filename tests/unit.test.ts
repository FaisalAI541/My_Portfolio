import { expect, it, vi } from "vitest";
import { payment, person } from "../app/data";
import { repository } from "../app/server";
it("validates decimal amounts and encodes payee", () => {
  for (const s of ["0", "-1", "0.00", "1e2", "1.001", "", "Infinity"])
    expect(payment(s)).toBe("");
  const u = new URL(payment("9.8"));
  expect(Object.fromEntries(u.searchParams)).toEqual({
    pa: person.upi,
    pn: person.name,
    am: "9.80",
    cu: "INR",
  });
});
it("keeps source links on errors", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockRejectedValueOnce(Error()).mockResolvedValue({ ok: false }),
  );
  for (const name of ["BookIT", "Urban_Fix"])
    expect(await repository(name)).toEqual({
      url: person.github + "/" + name,
      date: "",
      language: "",
    });
  vi.unstubAllGlobals();
});
