import { describe, expect, it } from "vitest";
import { formatarMoeda } from "./formatacao";

describe("formatarMoeda", () => {
  it("formata valores em reais sem casas decimais", () => {
    const resultado = formatarMoeda(145);

    expect(resultado).toContain("R$");
    expect(resultado).toContain("145");
  });

  it("arredonda centavos para apresentação", () => {
    expect(formatarMoeda(120.5)).toContain("121");
  });

  it("rejeita valores que não são números finitos", () => {
    expect(() => formatarMoeda(Number.NaN)).toThrow(RangeError);
    expect(() => formatarMoeda(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});
