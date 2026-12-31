import { describe, expect, it } from "vitest";
import { experiencias } from "./experiencias";

describe("catálogo demonstrativo de experiências", () => {
  it("mantém identificadores únicos para as rotas de detalhe", () => {
    const identificadores = experiencias.map((experiencia) => experiencia.id);

    expect(new Set(identificadores).size).toBe(identificadores.length);
  });

  it("possui conteúdo suficiente para a primeira demonstração", () => {
    expect(experiencias).toHaveLength(6);
  });

  it("mantém preço positivo e duração definida", () => {
    for (const experiencia of experiencias) {
      expect(experiencia.preco).toBeGreaterThan(0);
      expect(experiencia.duracao.trim()).not.toBe("");
    }
  });

  it("mantém disponibilidade coerente com a quantidade de vagas", () => {
    for (const experiencia of experiencias) {
      if (experiencia.estado === "esgotado") {
        expect(experiencia.vagas).toBe(0);
      } else {
        expect(experiencia.vagas).toBeGreaterThan(0);
      }
    }
  });

  it("oferece materiais e itens incluídos para cada experiência", () => {
    for (const experiencia of experiencias) {
      expect(experiencia.materiais.length).toBeGreaterThan(0);
      expect(experiencia.inclui.length).toBeGreaterThan(0);
    }
  });
});
