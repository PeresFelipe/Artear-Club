import { describe, expect, it } from "vitest";
import {
  PRAZO_CANCELAMENTO_MS,
  PRAZO_OFERTA_MS,
  PRAZO_RESERVA_MS,
  aplicarEstadoPagamento,
  calcularIdade,
  criarOfertaEspera,
  criarCodigoDemo,
  criarReserva,
  ordenarFila,
  podeCancelarIngresso,
  podeEditarCampoMaterial,
  processarExpiracoes,
  validarCheckout,
  vagasRestantes,
  validarCheckin,
  type EstadoDemo,
  type IngressoDemo,
  type ReservaDemo,
} from "./demonstracao";

const inicio = Date.parse("2027-02-07T09:30:00-03:00");
const participanteAdulto = { id: "p-1", nome: "Pessoa fictícia", nascimento: "2009-02-07" };
const participanteMenor = { id: "p-2", nome: "Pessoa fictícia", nascimento: "2009-02-08" };

function criarReservaTeste(overrides: Partial<ReservaDemo> = {}): ReservaDemo {
  const reserva = criarReserva({
    id: overrides.id ?? "reserva-teste",
    experienciaId: overrides.experienciaId ?? "aquarela-calma",
    quantidade: overrides.quantidade ?? 1,
    participantes: overrides.participantes ?? [participanteAdulto],
    totalCentavos: overrides.totalCentavos ?? 11000,
    criadaEm: overrides.criadaEm ?? 1000,
    expiraEm: overrides.expiraEm ?? 1000 + PRAZO_RESERVA_MS,
    inicioSessao: overrides.inicioSessao ?? inicio,
  });
  return {
    ...reserva,
    estado: overrides.estado ?? reserva.estado,
    pagamento: overrides.pagamento ?? reserva.pagamento,
  };
}

function criarEstado(overrides: Partial<EstadoDemo> = {}): EstadoDemo {
  return {
    papel: "cliente",
    reservas: [],
    ingressos: [],
    filaEspera: [],
    ofertas: [],
    eventos: [],
    capacidades: { "aquarela-calma": 8 },
    proximoNumero: 1,
    ...overrides,
  };
}

function criarIngresso(overrides: Partial<IngressoDemo> = {}): IngressoDemo {
  return {
    id: "ticket-1",
    reservaId: "reserva-teste",
    experienciaId: "aquarela-calma",
    participanteId: "p-1",
    nomeParticipante: "Pessoa fictícia",
    codigo: "DEMO-TICKET1",
    estado: "valido",
    checkinEm: null,
    substituidoPor: null,
    reembolsoSimulado: "nao_solicitado",
    valorCentavos: 11000,
    ...overrides,
  };
}

describe("regras simbólicas do Artear Club", () => {
  it("gera códigos demonstrativos distintos para identificadores distintos", () => {
    expect(criarCodigoDemo("ticket-01-substituto")).not.toBe(criarCodigoDemo("ticket-02-substituto"));
    expect(criarCodigoDemo("ticket-01-substituto")).toMatch(/^DEMO-[A-Z0-9]{8}$/);
  });

  it("calcula 18 anos completos no próprio aniversário", () => {
    expect(calcularIdade("2009-02-07", inicio)).toBe(18);
    expect(calcularIdade("2009-02-08", inicio)).toBe(17);
  });

  it("recusa participantes menores de idade", () => {
    const resultado = validarCheckout(1, 4, [participanteMenor], inicio);
    expect(resultado.valido).toBe(false);
  });

  it("aplica limite de cinco ingressos por compra", () => {
    const pessoas = Array.from({ length: 6 }, (_, indice) => ({ ...participanteAdulto, id: "p-" + indice }));
    const resultado = validarCheckout(6, 10, pessoas, inicio);
    expect(resultado.valido).toBe(false);
  });

  it("não confirma compra sem capacidade suficiente", () => {
    const resultado = validarCheckout(2, 1, [participanteAdulto, participanteAdulto], inicio);
    expect(resultado.valido).toBe(false);
  });

  it("exige exatamente um participante fictício por ingresso", () => {
    const resultado = validarCheckout(2, 5, [participanteAdulto], inicio);
    expect(resultado.valido).toBe(false);
  });

  it("usa centavos inteiros e começa com reserva pendente", () => {
    const reserva = criarReservaTeste();
    expect(Number.isInteger(reserva.totalCentavos)).toBe(true);
    expect(reserva.estado).toBe("aguardando_pagamento");
    expect(reserva.pagamento).toBe("pendente");
  });

  it("mantém a vaga retida em pagamento pendente ou inconclusivo", () => {
    const reserva = criarReservaTeste();
    const pendente = aplicarEstadoPagamento(reserva, "pendente");
    const inconclusiva = aplicarEstadoPagamento(reserva, "inconclusivo");
    expect(vagasRestantes(criarEstado({ reservas: [pendente] }), "aquarela-calma")).toBe(7);
    expect(vagasRestantes(criarEstado({ reservas: [inconclusiva] }), "aquarela-calma")).toBe(7);
  });

  it("libera a capacidade quando a tentativa falha ou expira", () => {
    const reserva = criarReservaTeste();
    expect(aplicarEstadoPagamento(reserva, "falhou").estado).toBe("expirada");
    expect(aplicarEstadoPagamento(reserva, "expirado").estado).toBe("expirada");
  });

  it("confirma pagamento antes de emitir ingresso", () => {
    const reserva = criarReservaTeste();
    expect(aplicarEstadoPagamento(reserva, "aprovado").estado).toBe("confirmada");
  });

  it("leva um hold vencido para reconciliação sem liberar a vaga", () => {
    const reserva = criarReservaTeste();
    const estado = criarEstado({ reservas: [reserva] });
    const vencido = processarExpiracoes(estado, reserva.expiraEm + 1);
    expect(vencido.reservas[0]?.estado).toBe("em_reconciliacao");
    expect(vagasRestantes(vencido, "aquarela-calma")).toBe(7);
  });

  it("expira oferta de espera após uma hora simulada", () => {
    const entrada = { id: "fila-1", experienciaId: "flores-e-afeto", entrouEm: 100, estado: "ativa" as const, clienteId: "cliente-1" };
    const oferta = criarOfertaEspera(entrada, "oferta-1", 100, 1);
    const estado = criarEstado({ filaEspera: [entrada], ofertas: [oferta] });
    const depois = processarExpiracoes(estado, oferta.expiraEm);
    expect(depois.ofertas[0]?.estado).toBe("expirada");
    expect(depois.filaEspera[0]?.estado).toBe("ativa");
    expect(oferta.expiraEm - oferta.enviadaEm).toBe(PRAZO_OFERTA_MS);
  });

  it("ordena a fila por entrada e ignora inscrições removidas", () => {
    const fila = [
      { id: "b", experienciaId: "flores-e-afeto", entrouEm: 30, estado: "ativa" as const, clienteId: "b" },
      { id: "a", experienciaId: "flores-e-afeto", entrouEm: 10, estado: "ativa" as const, clienteId: "a" },
      { id: "c", experienciaId: "flores-e-afeto", entrouEm: 5, estado: "removida" as const, clienteId: "c" },
    ];
    expect(ordenarFila(fila, "flores-e-afeto").map((item) => item.id)).toEqual(["a", "b"]);
  });

  it("permite cancelamento até 24 horas antes e bloqueia depois do prazo", () => {
    const ingresso = criarIngresso();
    expect(podeCancelarIngresso(ingresso, inicio, inicio - PRAZO_CANCELAMENTO_MS).valido).toBe(true);
    expect(podeCancelarIngresso(ingresso, inicio, inicio - PRAZO_CANCELAMENTO_MS + 1).valido).toBe(false);
  });

  it("bloqueia cancelamento após check-in", () => {
    const ingresso = criarIngresso({ estado: "utilizado", checkinEm: inicio - 1000 });
    expect(podeCancelarIngresso(ingresso, inicio, inicio - PRAZO_CANCELAMENTO_MS * 2).valido).toBe(false);
  });

  it("aceita somente ingresso válido no check-in", () => {
    expect(validarCheckin(criarIngresso()).valido).toBe(true);
    expect(validarCheckin(null).valido).toBe(false);
    expect(validarCheckin(criarIngresso({ estado: "cancelado" })).valido).toBe(false);
    expect(validarCheckin(criarIngresso({ estado: "substituido", substituidoPor: "ticket-2" })).valido).toBe(false);
    expect(validarCheckin(criarIngresso({ estado: "utilizado", checkinEm: inicio - 1000 })).valido).toBe(false);
  });

  it("bloqueia alteração material depois da primeira venda simulada", () => {
    const base = {
      id: "evento-1", experienciaId: "aquarela-calma", titulo: "Evento", descricao: "Descrição",
      dataEvento: "2027-02-07", horario: "9h", local: "Local demo", precoReais: 100,
      capacidade: 10, publicado: true, blocos: [],
    };
    expect(podeEditarCampoMaterial({ ...base, vendasSimuladas: false })).toBe(true);
    expect(podeEditarCampoMaterial({ ...base, vendasSimuladas: true })).toBe(false);
  });

  it("devolve a capacidade do ingresso cancelado sem liberar os outros participantes", () => {
    const reserva = criarReservaTeste({ quantidade: 2, estado: "confirmada", pagamento: "aprovado" });
    const ativos = criarIngresso({ id: "ticket-ativo", reservaId: reserva.id });
    const cancelado = criarIngresso({ id: "ticket-cancelado", reservaId: reserva.id, estado: "cancelado", reembolsoSimulado: "concluido" });
    const estado = criarEstado({ reservas: [reserva], ingressos: [ativos, cancelado], capacidades: { "aquarela-calma": 8 } });
    expect(vagasRestantes(estado, "aquarela-calma")).toBe(7);
  });

  it("reserva somente capacidade disponível sem deixar saldo negativo", () => {
    const reserva = criarReservaTeste({ quantidade: 3 });
    const estado = criarEstado({ capacidades: { "aquarela-calma": 2 }, reservas: [reserva] });
    expect(vagasRestantes(estado, "aquarela-calma")).toBe(0);
  });
});
