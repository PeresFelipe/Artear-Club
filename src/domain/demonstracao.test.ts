import { describe, expect, it } from "vitest";
import {
  PRAZO_CANCELAMENTO_MS,
  PRAZO_OFERTA_MS,
  PRAZO_RESERVA_MS,
  CLIENTE_DEMO_ID,
  alterarBlocosEventoNoDominio,
  atualizarEventoNoDominio,
  calcularRelatorioDemo,
  duplicarEventoParaRascunho,
  duplicarEventoNoDominio,
  gerarCsvRelatorioDemo,
  podeClienteAcessarReserva,
  selecionarEntradasParaOferta,
  validarAlteracaoCapacidade,
  vagasOcupadas,
  aplicarEstadoPagamento,
  calcularIdade,
  criarOfertaEspera,
  criarCodigoDemo,
  criarReserva,
  ordenarFila,
  podeCancelarIngresso,
  podeEditarCampoMaterial,
  processarExpiracoes,
  processarExpiracoesEAvancarFila,
  validarCheckout,
  vagasRestantes,
  validarCheckin,
  type EstadoDemo,
  type EntradaEsperaDemo,
  type EventoAdminDemo,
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
    clienteId: overrides.clienteId ?? CLIENTE_DEMO_ID,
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
    auditoriaCorrecoes: [],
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


const eventoTeste: EventoAdminDemo = {
  id: "evento-demo",
  experienciaId: "experiencia-demo",
  titulo: "Cerâmica para iniciantes",
  descricao: "Uma tarde de cerâmica para criar.",
  dataEvento: "2027-03-14",
  horario: "14h",
  local: "Ateliê demonstrativo",
  precoReais: 100,
  capacidade: 5,
  publicado: false,
  formato: "Oficina presencial",
  vendasSimuladas: false,
  categoria: "Cerâmica",
  duracao: "2 horas",
  materiais: ["Argila"],
  inclui: ["Materiais"],
  blocos: [{ id: "bloco-1", tipo: "texto", titulo: "Sobre", conteudo: "Uma oficina leve." }],
};

function criarEntrada(id: string, entrouEm: number, estado: EntradaEsperaDemo["estado"] = "ativa"): EntradaEsperaDemo {
  return { id, experienciaId: "experiencia-demo", entrouEm, estado, clienteId: id + "-cliente" };
}

describe("correções pós-revisão: eventos e proteção da oferta", () => {
  it("publica um rascunho e mantém a despublicação possível antes de venda", () => {
    const estado = criarEstado({ eventos: [eventoTeste], capacidades: { "experiencia-demo": 5 } });
    const publicado = atualizarEventoNoDominio(estado, eventoTeste.id, { publicado: true }, "proprietaria", 10);
    expect(publicado.valido).toBe(true);
    if (!publicado.valido) return;
    expect(publicado.estado.eventos[0]?.publicado).toBe(true);
    const despublicado = atualizarEventoNoDominio(publicado.estado, eventoTeste.id, { publicado: false }, "proprietaria", 20);
    expect(despublicado.valido).toBe(true);
    if (despublicado.valido) expect(despublicado.estado.eventos[0]?.publicado).toBe(false);
  });

  it("recusa publicação ou despublicação depois da primeira venda confirmada", () => {
    const reserva = criarReservaTeste({ experienciaId: eventoTeste.experienciaId, estado: "confirmada", pagamento: "aprovado" });
    const estado = criarEstado({ eventos: [{ ...eventoTeste, publicado: true }], reservas: [reserva], capacidades: { "experiencia-demo": 5 } });
    expect(atualizarEventoNoDominio(estado, eventoTeste.id, { publicado: false }, "proprietaria", 10).valido).toBe(false);
    expect(atualizarEventoNoDominio(estado, eventoTeste.id, { publicado: true }, "proprietaria", 10).valido).toBe(false);
  });

  it("duplica conteúdo para rascunho independente sem copiar estado transacional", () => {
    const copia = duplicarEventoParaRascunho({ ...eventoTeste, publicado: true, vendasSimuladas: true }, "evento-copia");
    expect(copia.id).toBe("evento-copia");
    expect(copia.experienciaId).toBe("evento-copia");
    expect(copia.publicado).toBe(false);
    expect(copia.vendasSimuladas).toBe(false);
    expect(copia.blocos[0]?.id).not.toBe(eventoTeste.blocos[0]?.id);
    expect(copia.materiais).not.toBe(eventoTeste.materiais);
    expect(copia).not.toHaveProperty("reservas");
    expect(copia).not.toHaveProperty("pagamentos");
    expect(copia).not.toHaveProperty("ingressos");
  });

  it("duplica no estado como rascunho sem copiar reservas, pagamentos, fila, ofertas, check-ins ou auditoria", () => {
    const reserva = criarReservaTeste({ experienciaId: eventoTeste.experienciaId });
    const ingresso = criarIngresso({ experienciaId: eventoTeste.experienciaId });
    const fila = [{ ...criarEntrada("fila-original", 10), experienciaId: eventoTeste.experienciaId }];
    const oferta = criarOfertaEspera(fila[0]!, "oferta-original", 10, 1);
    const estado = criarEstado({
      eventos: [{ ...eventoTeste, publicado: true, vendasSimuladas: true }],
      reservas: [reserva],
      ingressos: [ingresso],
      filaEspera: fila,
      ofertas: [oferta],
      auditoriaCorrecoes: [{ id: "audit-1", eventoId: eventoTeste.id, campo: "titulo", anterior: "A", novo: "B", responsavel: "proprietaria", ocorridoEm: 1 }],
    });
    const resultado = duplicarEventoNoDominio(estado, eventoTeste.id, "evento-clone", "proprietaria");
    expect(resultado.valido).toBe(true);
    if (!resultado.valido) return;
    expect(resultado.evento.publicado).toBe(false);
    expect(resultado.evento.vendasSimuladas).toBe(false);
    expect(resultado.estado.eventos).toHaveLength(2);
    expect(resultado.estado.capacidades["evento-clone"]).toBe(eventoTeste.capacidade);
    expect(resultado.estado.reservas).toBe(estado.reservas);
    expect(resultado.estado.ingressos).toBe(estado.ingressos);
    expect(resultado.estado.filaEspera).toBe(estado.filaEspera);
    expect(resultado.estado.ofertas).toBe(estado.ofertas);
    expect(resultado.estado.auditoriaCorrecoes).toBe(estado.auditoriaCorrecoes);
    expect(duplicarEventoNoDominio(estado, eventoTeste.id, "clone-negado", "cliente").valido).toBe(false);
  });

  it("bloqueia edição material por chamada direta ao domínio após venda", () => {
    const reserva = criarReservaTeste({ experienciaId: eventoTeste.experienciaId, estado: "confirmada", pagamento: "aprovado" });
    const estado = criarEstado({ eventos: [eventoTeste], reservas: [reserva], capacidades: { "experiencia-demo": 5 } });
    for (const alteracao of [
      { precoReais: 200 },
      { dataEvento: "2027-04-01" },
      { horario: "18h" },
      { local: "Outro espaço" },
      { capacidade: 8 },
      { duracao: "3 horas" },
      { formato: "Online" },
      { categoria: "Pintura" as const },
      { materiais: ["Outro material"] },
      { inclui: ["Outro benefício"] },
      { publicado: true },
    ]) {
      expect(atualizarEventoNoDominio(estado, eventoTeste.id, alteracao, "proprietaria", 100).valido).toBe(false);
    }
  });

  it("bloqueia adicionar, editar e remover blocos após a primeira venda", () => {
    const eventoVendido = { ...eventoTeste, vendasSimuladas: true };
    const estado = criarEstado({ eventos: [eventoVendido] });
    const blocosNovos = [...eventoVendido.blocos, { id: "novo", tipo: "imagem" as const, titulo: "Capa", conteudo: "asset-demo" }];
    expect(alterarBlocosEventoNoDominio(estado, eventoVendido.id, blocosNovos, "proprietaria", 101).valido).toBe(false);
    expect(alterarBlocosEventoNoDominio(estado, eventoVendido.id, [], "proprietaria", 102).valido).toBe(false);
    expect(alterarBlocosEventoNoDominio(estado, eventoVendido.id, eventoVendido.blocos.map((b) => ({ ...b, conteudo: "novo texto" })), "proprietaria", 103).valido).toBe(false);
  });

  it("permite somente correção ortográfica conservadora em bloco de texto e registra auditoria", () => {
    const evento = { ...eventoTeste, vendasSimuladas: true };
    const estado = criarEstado({ eventos: [evento] });
    const blocos = evento.blocos.map((bloco) => ({ ...bloco, conteudo: "Uma oficina leve!" }));
    const resultado = alterarBlocosEventoNoDominio(estado, evento.id, blocos, "proprietaria", 98765);
    expect(resultado.valido).toBe(true);
    if (resultado.valido) {
      expect(resultado.estado.auditoriaCorrecoes).toEqual([expect.objectContaining({
        campo: "bloco:bloco-1:conteudo",
        anterior: "Uma oficina leve.",
        novo: "Uma oficina leve!",
        responsavel: "proprietaria",
        ocorridoEm: 98765,
      })]);
    }
    const blocoImagem = { ...evento.blocos[0]!, tipo: "imagem" as const, conteudo: "imagem-a" };
    const eventoComImagem = { ...evento, blocos: [blocoImagem] };
    const estadoComImagem = criarEstado({ eventos: [eventoComImagem] });
    expect(alterarBlocosEventoNoDominio(estadoComImagem, evento.id, [{ ...blocoImagem, conteudo: "imagem-b" }], "proprietaria", 98766).valido).toBe(false);
  });

  it("aceita acentuação e pontuação como correção ortográfica, sem permitir troca de palavra", () => {
    const evento = { ...eventoTeste, titulo: "Ceramica para iniciantes", vendasSimuladas: true };
    const estado = criarEstado({ eventos: [evento] });
    const resultado = atualizarEventoNoDominio(estado, evento.id, { titulo: "Cerâmica para iniciantes!" }, "proprietaria", 777);
    expect(resultado.valido).toBe(true);
    if (resultado.valido) expect(resultado.estado.auditoriaCorrecoes[0]).toEqual(expect.objectContaining({
      anterior: "Ceramica para iniciantes",
      novo: "Cerâmica para iniciantes!",
    }));
  });

  it("não trata a remoção de pontuação interna como correção ortográfica", () => {
    const evento = { ...eventoTeste, descricao: "Não, pode cancelar mediante reembolso.", vendasSimuladas: true };
    const estado = criarEstado({ eventos: [evento] });
    expect(atualizarEventoNoDominio(estado, evento.id, { descricao: "Não pode cancelar mediante reembolso." }, "proprietaria", 123459).valido).toBe(false);
  });

  it("audita correções textuais permitidas e rejeita mudança de promessa", () => {
    const evento = { ...eventoTeste, vendasSimuladas: true };
    const estado = criarEstado({ eventos: [evento] });
    const correcao = atualizarEventoNoDominio(estado, evento.id, { titulo: "Cerâmica para iniciantes!" }, "proprietaria", 123456);
    expect(correcao.valido).toBe(true);
    if (correcao.valido) {
      expect(correcao.estado.auditoriaCorrecoes).toEqual([expect.objectContaining({
        eventoId: evento.id,
        campo: "titulo",
        anterior: evento.titulo,
        novo: "Cerâmica para iniciantes!",
        responsavel: "proprietaria",
        ocorridoEm: 123456,
      })]);
    }
    expect(atualizarEventoNoDominio(estado, evento.id, { descricao: "Uma noite de pintura gratuita." }, "proprietaria", 123457).valido).toBe(false);
    expect(atualizarEventoNoDominio(estado, evento.id, { titulo: "Outro título" }, "cliente", 123458).valido).toBe(false);
  });

  it("recusa acesso à reserva por perfil administrativo ou cliente diferente", () => {
    const reserva = criarReservaTeste({ clienteId: CLIENTE_DEMO_ID });
    expect(podeClienteAcessarReserva(reserva, "cliente", CLIENTE_DEMO_ID)).toBe(true);
    expect(podeClienteAcessarReserva(reserva, "proprietaria", CLIENTE_DEMO_ID)).toBe(false);
    expect(podeClienteAcessarReserva(reserva, "cliente", "outro-cliente")).toBe(false);
    expect(podeClienteAcessarReserva(reserva, null, CLIENTE_DEMO_ID)).toBe(false);
  });
});

describe("correções pós-revisão: fila, capacidade e relatórios", () => {
  it("oferta apenas o número de vagas disponíveis, em ordem FIFO, sem duplicar a rodada", () => {
    const fila = [criarEntrada("fila-3", 30), criarEntrada("fila-1", 10), criarEntrada("fila-2", 20)];
    const estado = criarEstado({ eventos: [eventoTeste], capacidades: { "experiencia-demo": 2 }, filaEspera: fila });
    const primeira = selecionarEntradasParaOferta(estado, "experiencia-demo", 10, 1000);
    expect(primeira.entradas.map((item) => item.id)).toEqual(["fila-1", "fila-2"]);
    const ofertas = primeira.entradas.map((entrada, indice) => criarOfertaEspera(entrada, "oferta-" + indice, 1000, primeira.rodada));
    const comOfertas = { ...estado, ofertas };
    expect(selecionarEntradasParaOferta(comOfertas, "experiencia-demo", 10, 1001).entradas).toEqual([]);
    expect(ofertas.every((oferta) => oferta.expiraEm - oferta.enviadaEm === PRAZO_OFERTA_MS)).toBe(true);
  });

  it("avança para o próximo elegível após expiração e inicia nova rodada só após todos", () => {
    const fila = [criarEntrada("fila-1", 10), criarEntrada("fila-2", 20), criarEntrada("fila-3", 30)];
    const estado = criarEstado({ eventos: [eventoTeste], capacidades: { "experiencia-demo": 2 }, filaEspera: fila });
    const primeira = selecionarEntradasParaOferta(estado, "experiencia-demo", 2, 1000);
    const ofertas = primeira.entradas.map((entrada, indice) => criarOfertaEspera(entrada, "oferta-" + indice, 1000, primeira.rodada));
    const expirado = processarExpiracoes({ ...estado, ofertas }, 1000 + PRAZO_OFERTA_MS);
    expect(expirado.filaEspera.every((entrada) => entrada.estado === "ativa")).toBe(true);
    const proximo = selecionarEntradasParaOferta(expirado, "experiencia-demo", 2, 1000 + PRAZO_OFERTA_MS);
    expect(proximo.rodada).toBe(1);
    expect(proximo.entradas.map((item) => item.id)).toEqual(["fila-3"]);
    const terceiraOferta = criarOfertaEspera(proximo.entradas[0]!, "oferta-3", 1000 + PRAZO_OFERTA_MS, 1);
    const fimDaRodada = processarExpiracoes({ ...expirado, ofertas: [...expirado.ofertas, terceiraOferta] }, terceiraOferta.expiraEm);
    const novaRodada = selecionarEntradasParaOferta(fimDaRodada, "experiencia-demo", 2, terceiraOferta.expiraEm);
    expect(novaRodada.rodada).toBe(2);
    expect(novaRodada.entradas.map((item) => item.id)).toEqual(["fila-1", "fila-2"]);
  });

  it("usa os mesmos ingressos ativos para capacidade após cancelamento parcial e total", () => {
    const reserva = criarReservaTeste({ id: "r2", experienciaId: "aquarela-calma", quantidade: 3, estado: "confirmada", pagamento: "aprovado" });
    const ingressos = [
      criarIngresso({ id: "t1", reservaId: "r2", estado: "valido" }),
      criarIngresso({ id: "t2", reservaId: "r2", estado: "utilizado", checkinEm: inicio }),
      criarIngresso({ id: "t3", reservaId: "r2", estado: "cancelado", reembolsoSimulado: "concluido", reembolsoCentavos: 11000 }),
    ];
    const estado = criarEstado({ reservas: [reserva], ingressos, capacidades: { "aquarela-calma": 8 } });
    expect(vagasOcupadas(estado, "aquarela-calma")).toBe(2);
    expect(vagasRestantes(estado, "aquarela-calma")).toBe(6);
    const totalmenteCancelados = { ...estado, reservas: [{ ...reserva, estado: "cancelada" as const }], ingressos: ingressos.map((item) => ({ ...item, estado: "cancelado" as const })) };
    expect(vagasOcupadas(totalmenteCancelados, "aquarela-calma")).toBe(0);
    expect(vagasRestantes(totalmenteCancelados, "aquarela-calma")).toBe(8);
  });

  it("valida capacidade com a mesma ocupação usada para vagas restantes", () => {
    const reserva = criarReservaTeste({ experienciaId: "aquarela-calma", quantidade: 3 });
    const estado = criarEstado({ reservas: [reserva] });
    expect(validarAlteracaoCapacidade(estado, "aquarela-calma", 2).valido).toBe(false);
    expect(validarAlteracaoCapacidade(estado, "aquarela-calma", 3).valido).toBe(true);
    expect(validarAlteracaoCapacidade(estado, "aquarela-calma", 3.5).valido).toBe(false);
  });

  it("não permite reduzir capacidade pelo editor abaixo de holds ativos", () => {
    const reserva = criarReservaTeste({ experienciaId: eventoTeste.experienciaId, quantidade: 3 });
    const estado = criarEstado({ eventos: [eventoTeste], reservas: [reserva], capacidades: { "experiencia-demo": 5 } });
    expect(atualizarEventoNoDominio(estado, eventoTeste.id, { capacidade: 2 }, "proprietaria", 100).valido).toBe(false);
  });

  it("não duplica o valor bruto ao substituir participante/ingresso", () => {
    const reserva = criarReservaTeste({
      id: "reserva-substituicao",
      experienciaId: eventoTeste.experienciaId,
      quantidade: 1,
      totalCentavos: 8500,
      estado: "confirmada",
      pagamento: "aprovado",
    });
    const ingressos = [
      criarIngresso({ id: "ingresso-antigo", reservaId: reserva.id, experienciaId: eventoTeste.experienciaId, valorCentavos: 8500, estado: "substituido" }),
      criarIngresso({ id: "ingresso-novo", reservaId: reserva.id, experienciaId: eventoTeste.experienciaId, valorCentavos: 8500, estado: "valido" }),
    ];
    const estado = criarEstado({ eventos: [eventoTeste], reservas: [reserva], ingressos, capacidades: { "experiencia-demo": 5 } });
    const relatorio = calcularRelatorioDemo(estado);
    expect(relatorio.ingressosVendidos).toBe(1);
    expect(relatorio.valorBrutoCentavos).toBe(8500);
  });

  it("calcula vendas ativas, reembolso parcial, ocupação e filtros sem confundir bruto com reembolso", () => {
    const reserva = criarReservaTeste({
      id: "relatorio-reserva",
      experienciaId: eventoTeste.experienciaId,
      quantidade: 2,
      totalCentavos: 20000,
      criadaEm: Date.parse("2027-03-14T11:00:00-03:00"),
      estado: "confirmada",
      pagamento: "aprovado",
    });
    const ingressos = [
      criarIngresso({ id: "relatorio-ticket-1", reservaId: reserva.id, experienciaId: eventoTeste.experienciaId, valorCentavos: 10000, estado: "valido" }),
      criarIngresso({ id: "relatorio-ticket-2", reservaId: reserva.id, experienciaId: eventoTeste.experienciaId, valorCentavos: 10000, estado: "cancelado", reembolsoSimulado: "concluido", reembolsoCentavos: 4000 }),
    ];
    const entrada = { ...criarEntrada("espera", Date.parse("2027-03-14T12:00:00-03:00")), experienciaId: eventoTeste.experienciaId };
    const estado = criarEstado({
      eventos: [eventoTeste, { ...eventoTeste, id: "outro-evento", experienciaId: "outro-id", titulo: "Outro evento" }],
      reservas: [reserva],
      ingressos,
      filaEspera: [entrada],
      capacidades: { "experiencia-demo": 5, "outro-id": 3 },
    });
    const relatorio = calcularRelatorioDemo(estado, { de: "2027-03-14", ate: "2027-03-14", eventoId: eventoTeste.id });
    expect(relatorio.linhas).toHaveLength(1);
    expect(relatorio.ingressosVendidos).toBe(1);
    expect(relatorio.reservasConfirmadas).toBe(1);
    expect(relatorio.cancelamentos).toBe(1);
    expect(relatorio.valorBrutoCentavos).toBe(20000);
    expect(relatorio.reembolsosCentavos).toBe(4000);
    expect(relatorio.vagasRestantes).toBe(4);
    expect(relatorio.listaEspera).toBe(1);
    expect(relatorio.ocupacaoPercentual).toBe(20);
    const csv = gerarCsvRelatorioDemo(relatorio);
    expect(csv).toContain("reembolsos_centavos");
    expect(csv).toContain("20000");
    expect(csv).toContain("4000");
    expect(calcularRelatorioDemo(estado, { de: "2027-03-15" }).reservasConfirmadas).toBe(0);
  });
  it("avança automaticamente a fila quando uma oferta expira", () => {
    const fila = [criarEntrada("fifo-1", 1), criarEntrada("fifo-2", 2), criarEntrada("fifo-3", 3)];
    const estado = criarEstado({
      eventos: [eventoTeste],
      capacidades: { "experiencia-demo": 2 },
      filaEspera: fila,
      ofertas: [
        criarOfertaEspera(fila[0]!, "oferta-a", 100, 1),
        criarOfertaEspera(fila[1]!, "oferta-b", 100, 1),
      ],
    });
    const depois = processarExpiracoesEAvancarFila(estado, 100 + PRAZO_OFERTA_MS);
    expect(depois.ofertas[0]?.estado).toBe("expirada");
    expect(depois.ofertas[1]?.estado).toBe("expirada");
    expect(depois.ofertas[2]).toEqual(expect.objectContaining({ entradaId: "fifo-3", estado: "ativa", rodada: 1 }));
    expect(depois.filaEspera.every((entrada) => entrada.estado === "ativa")).toBe(true);
  });

});
