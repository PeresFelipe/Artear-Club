export type PapelDemo = "cliente" | "proprietaria" | "financeiro" | "checkin";
export type EstadoPagamentoDemo = "pendente" | "aprovado" | "falhou" | "expirado" | "inconclusivo";
export type EstadoReservaDemo = "aguardando_pagamento" | "confirmada" | "expirada" | "em_reconciliacao" | "cancelada";
export type EstadoIngressoDemo = "valido" | "cancelado" | "substituido" | "utilizado";

export type ParticipanteDemo = {
  id: string;
  nome: string;
  nascimento: string;
};

export type ReservaDemo = {
  id: string;
  experienciaId: string;
  clienteId?: string;
  quantidade: number;
  participantes: ParticipanteDemo[];
  totalCentavos: number;
  criadaEm: number;
  expiraEm: number;
  inicioSessao: number;
  estado: EstadoReservaDemo;
  pagamento: EstadoPagamentoDemo;
};

export type IngressoDemo = {
  id: string;
  reservaId: string;
  experienciaId: string;
  participanteId: string;
  nomeParticipante: string;
  codigo: string;
  estado: EstadoIngressoDemo;
  checkinEm: number | null;
  substituidoPor: string | null;
  reembolsoSimulado: "nao_solicitado" | "solicitado" | "concluido";
  valorCentavos: number;
  reembolsoCentavos?: number;
};

export type EntradaEsperaDemo = {
  id: string;
  experienciaId: string;
  entrouEm: number;
  estado: "ativa" | "removida" | "comprada";
  clienteId: string;
};

export type OfertaEsperaDemo = {
  id: string;
  entradaId: string;
  experienciaId: string;
  enviadaEm: number;
  expiraEm: number;
  estado: "ativa" | "expirada" | "aceita" | "sem_vaga";
  rodada: number;
};

export type BlocoEventoDemo = {
  id: string;
  tipo: "texto" | "imagem" | "galeria" | "chamada" | "detalhes" | "parceiro" | "acao";
  titulo: string;
  conteudo: string;
};

export type EventoAdminDemo = {
  id: string;
  experienciaId: string;
  titulo: string;
  descricao: string;
  dataEvento: string;
  horario: string;
  local: string;
  precoReais: number;
  capacidade: number;
  publicado: boolean;
  vendasSimuladas: boolean;
  blocos: BlocoEventoDemo[];
  categoria?: "Arte" | "Cerâmica" | "Pintura" | "Bem-estar";
  duracao?: string;
  formato?: string;
  cor?: "terracota" | "lavanda" | "oliva" | "azul";
  destaque?: string;
  materiais?: string[];
  inclui?: string[];
  nivel?: string;
};

export type AuditoriaCorrecaoTextoDemo = {
  id: string;
  eventoId: string;
  campo: string;
  anterior: string;
  novo: string;
  responsavel: PapelDemo;
  ocorridoEm: number;
};

export type EstadoDemo = {
  papel: PapelDemo | null;
  reservas: ReservaDemo[];
  ingressos: IngressoDemo[];
  filaEspera: EntradaEsperaDemo[];
  ofertas: OfertaEsperaDemo[];
  eventos: EventoAdminDemo[];
  capacidades: Record<string, number>;
  auditoriaCorrecoes: AuditoriaCorrecaoTextoDemo[];
  proximoNumero: number;
};

export type ResultadoValidacao = { valido: true } | { valido: false; erro: string };

export type FiltrosRelatorioDemo = {
  de?: string;
  ate?: string;
  eventoId?: string;
};

export type LinhaRelatorioDemo = {
  eventoId: string;
  nomeEvento: string;
  ingressosVendidos: number;
  reservasConfirmadas: number;
  cancelamentos: number;
  reembolsosCentavos: number;
  valorBrutoCentavos: number;
  ocupacaoPercentual: number;
  vagasRestantes: number;
  listaEspera: number;
};

export type RelatorioDemo = {
  linhas: LinhaRelatorioDemo[];
  ingressosVendidos: number;
  reservasConfirmadas: number;
  cancelamentos: number;
  reembolsosCentavos: number;
  valorBrutoCentavos: number;
  ocupacaoPercentual: number;
  vagasRestantes: number;
  listaEspera: number;
};

export const CLIENTE_DEMO_ID = "cliente-demo-principal";
export const MAXIMO_INGRESSOS_POR_COMPRA = 5;
export const PRAZO_RESERVA_MS = 10 * 60 * 1000;
export const PRAZO_OFERTA_MS = 60 * 60 * 1000;
export const PRAZO_CANCELAMENTO_MS = 24 * 60 * 60 * 1000;

function normalizarTextoParaAuditoria(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\\s+/g, " ");
}

export function calcularIdade(nascimento: string, inicioEvento: number): number {
  const dataNascimento = new Date(nascimento + "T12:00:00");
  const dataEvento = new Date(inicioEvento);
  if (!Number.isFinite(dataNascimento.getTime()) || !Number.isFinite(dataEvento.getTime())) return -1;
  let idade = dataEvento.getFullYear() - dataNascimento.getFullYear();
  const aniversarioAindaNaoChegou =
    dataEvento.getMonth() < dataNascimento.getMonth() ||
    (dataEvento.getMonth() === dataNascimento.getMonth() && dataEvento.getDate() < dataNascimento.getDate());
  if (aniversarioAindaNaoChegou) idade -= 1;
  return idade;
}

export function validarCheckout(
  quantidade: number,
  vagasDisponiveis: number,
  participantes: ParticipanteDemo[],
  inicioEvento: number,
): ResultadoValidacao {
  if (!Number.isInteger(quantidade) || quantidade < 1) return { valido: false, erro: "Escolha pelo menos um ingresso." };
  if (quantidade > MAXIMO_INGRESSOS_POR_COMPRA) return { valido: false, erro: "O limite demonstrativo é de cinco ingressos por compra." };
  if (quantidade > vagasDisponiveis) return { valido: false, erro: "Não há vagas suficientes neste cenário." };
  if (participantes.length !== quantidade) return { valido: false, erro: "Cada ingresso precisa de um participante fictício." };
  if (participantes.some((p) => calcularIdade(p.nascimento, inicioEvento) < 18)) {
    return { valido: false, erro: "Todos os participantes precisam ter 18 anos completos na data da experiência." };
  }
  return { valido: true };
}

export function criarReserva(entrada: Omit<ReservaDemo, "estado" | "pagamento">): ReservaDemo {
  return { ...entrada, estado: "aguardando_pagamento", pagamento: "pendente" };
}

export function podeCancelarIngresso(ingresso: IngressoDemo, inicioEvento: number, agora: number): ResultadoValidacao {
  if (ingresso.estado === "utilizado" || ingresso.checkinEm !== null) {
    return { valido: false, erro: "O check-in já foi registrado. Procure as responsáveis; o autoatendimento está indisponível." };
  }
  if (ingresso.estado !== "valido") return { valido: false, erro: "Este ingresso não está ativo." };
  if (inicioEvento - agora < PRAZO_CANCELAMENTO_MS) {
    return { valido: false, erro: "O cancelamento automático fica disponível até 24 horas antes da sessão. Use o canal de contato demonstrativo." };
  }
  return { valido: true };
}

export function podeSubstituirParticipante(ingresso: IngressoDemo, inicioEvento: number, agora: number): ResultadoValidacao {
  if (ingresso.estado !== "valido") return { valido: false, erro: "Somente ingressos ativos podem receber substituição." };
  if (inicioEvento - agora < PRAZO_CANCELAMENTO_MS) return { valido: false, erro: "A substituição demonstrativa encerra 24 horas antes da sessão." };
  return { valido: true };
}

export function criarCodigoDemo(identificador: string): string {
  let hash = 2166136261;
  for (let indice = 0; indice < identificador.length; indice += 1) {
    hash = Math.imul(hash ^ identificador.charCodeAt(indice), 16777619);
  }
  const codigo = (hash >>> 0).toString(36).toUpperCase().padStart(8, "0").slice(-8);
  return "DEMO-" + codigo;
}

export function processarExpiracoes(estado: EstadoDemo, agora: number): EstadoDemo {
  let mudou = false;
  const reservas = estado.reservas.map((reserva) => {
    if (reserva.estado === "aguardando_pagamento" && reserva.expiraEm <= agora) {
      mudou = true;
      return { ...reserva, estado: "em_reconciliacao" as const, pagamento: "inconclusivo" as const };
    }
    return reserva;
  });
  const ofertas = estado.ofertas.map((oferta) => {
    if (oferta.estado === "ativa" && oferta.expiraEm <= agora) {
      mudou = true;
      return { ...oferta, estado: "expirada" as const };
    }
    return oferta;
  });
  return mudou ? { ...estado, reservas, ofertas } : estado;
}

export function vagasOcupadas(estado: EstadoDemo, experienciaId: string): number {
  return estado.reservas
    .filter((reserva) =>
      reserva.experienciaId === experienciaId &&
      (reserva.estado === "aguardando_pagamento" || reserva.estado === "em_reconciliacao" || reserva.estado === "confirmada"),
    )
    .reduce((total, reserva) => {
      if (reserva.estado !== "confirmada") return total + reserva.quantidade;
      const ingressos = estado.ingressos.filter((ingresso) => ingresso.reservaId === reserva.id);
      if (ingressos.length === 0) return total + reserva.quantidade;
      return total + ingressos.filter((ingresso) => ingresso.estado === "valido" || ingresso.estado === "utilizado").length;
    }, 0);
}

export function vagasRestantes(estado: EstadoDemo, experienciaId: string): number {
  const capacidade = Math.max(0, estado.capacidades[experienciaId] ?? 0);
  return Math.max(0, capacidade - vagasOcupadas(estado, experienciaId));
}

export function validarAlteracaoCapacidade(estado: EstadoDemo, experienciaId: string, capacidade: number): ResultadoValidacao {
  if (!Number.isFinite(capacidade) || !Number.isInteger(capacidade) || capacidade < 0) {
    return { valido: false, erro: "Informe uma capacidade inteira e não negativa." };
  }
  const evento = estado.eventos.find((item) => item.experienciaId === experienciaId);
  if (evento && eventoTemVendaConfirmada(estado, evento)) {
    return { valido: false, erro: "A capacidade é um campo material e fica bloqueada após a primeira venda confirmada." };
  }
  if (capacidade < vagasOcupadas(estado, experienciaId)) {
    return { valido: false, erro: "A capacidade não pode ficar abaixo da ocupação real do evento." };
  }
  return { valido: true };
}

export function aplicarEstadoPagamento(reserva: ReservaDemo, pagamento: EstadoPagamentoDemo): ReservaDemo {
  if (reserva.estado === "cancelada" || reserva.estado === "expirada") return reserva;
  if (pagamento === "aprovado") return { ...reserva, pagamento, estado: "confirmada" };
  if (pagamento === "falhou" || pagamento === "expirado") return { ...reserva, pagamento, estado: "expirada" };
  if (pagamento === "inconclusivo") return { ...reserva, pagamento, estado: "em_reconciliacao" };
  return { ...reserva, pagamento, estado: "aguardando_pagamento" };
}

export function validarCheckin(ingresso: IngressoDemo | null | undefined): ResultadoValidacao {
  if (!ingresso) return { valido: false, erro: "Código de ingresso desconhecido." };
  if (ingresso.estado === "utilizado" || ingresso.checkinEm !== null) {
    return { valido: false, erro: "Este ingresso já teve check-in registrado." };
  }
  if (ingresso.estado !== "valido") {
    return { valido: false, erro: "Ingresso cancelado ou substituído. Check-in recusado." };
  }
  return { valido: true };
}

export function eventoTemVendaConfirmada(estado: EstadoDemo, evento: EventoAdminDemo): boolean {
  return evento.vendasSimuladas || estado.reservas.some(
    (reserva) => reserva.experienciaId === evento.experienciaId && reserva.estado === "confirmada" && reserva.pagamento === "aprovado",
  );
}

export function podeEditarCampoMaterial(evento: EventoAdminDemo, estado?: EstadoDemo): boolean {
  return !evento.vendasSimuladas && (!estado || !eventoTemVendaConfirmada(estado, evento));
}

export function atualizarEventoNoDominio(
  estado: EstadoDemo,
  eventoId: string,
  atualizacoes: Partial<Pick<EventoAdminDemo,
    "titulo" | "descricao" | "dataEvento" | "horario" | "local" | "precoReais" | "capacidade" |
    "publicado" | "duracao" | "formato" | "categoria" | "cor" | "destaque" | "materiais" | "inclui" | "nivel"
  >>,
  responsavel: PapelDemo,
  ocorridoEm: number,
): { valido: true; estado: EstadoDemo } | { valido: false; erro: string } {
  if (responsavel !== "proprietaria") return { valido: false, erro: "Somente a proprietária pode editar eventos." };
  const evento = estado.eventos.find((item) => item.id === eventoId);
  if (!evento) return { valido: false, erro: "Evento não encontrado." };

  if (atualizacoes.capacidade !== undefined) {
    const capacidade = validarAlteracaoCapacidade(estado, evento.experienciaId, atualizacoes.capacidade);
    if (!capacidade.valido) return capacidade;
  }

  const vendido = eventoTemVendaConfirmada(estado, evento);
  const campos = Object.keys(atualizacoes) as (keyof typeof atualizacoes)[];
  if (vendido && campos.some((campo) => campo !== "titulo" && campo !== "descricao")) {
    return { valido: false, erro: "Após a primeira venda confirmada, apenas correções textuais não materiais são permitidas." };
  }

  const auditorias = [];
  if (vendido) {
    for (const campo of ["titulo", "descricao"] as const) {
      const novo = atualizacoes[campo];
      const anterior = evento[campo];
      if (novo === undefined || novo === anterior) continue;
      if (normalizarTextoParaAuditoria(anterior) !== normalizarTextoParaAuditoria(novo)) {
        return { valido: false, erro: "Após a venda, a correção só pode ajustar acentuação, caixa ou pontuação sem mudar palavras ou condições da oferta." };
      }
      auditorias.push({
        id: eventoId + "-auditoria-" + ocorridoEm + "-" + campo,
        eventoId,
        campo,
        anterior,
        novo,
        responsavel,
        ocorridoEm,
      });
    }
  }

  const eventos = estado.eventos.map((item) => item.id === eventoId ? { ...item, ...atualizacoes } : item);
  const capacidades = "capacidade" in atualizacoes
    ? { ...estado.capacidades, [evento.experienciaId]: atualizacoes.capacidade ?? evento.capacidade }
    : estado.capacidades;
  return { valido: true, estado: { ...estado, eventos, capacidades, auditoriaCorrecoes: [...(estado.auditoriaCorrecoes ?? []), ...auditorias] } };
}

export function duplicarEventoParaRascunho(evento: EventoAdminDemo, novoId: string): EventoAdminDemo {
  return {
    ...evento,
    id: novoId,
    experienciaId: novoId,
    titulo: evento.titulo + " — cópia",
    publicado: false,
    vendasSimuladas: false,
    materiais: evento.materiais ? [...evento.materiais] : undefined,
    inclui: evento.inclui ? [...evento.inclui] : undefined,
    blocos: evento.blocos.map((bloco, indice) => ({ ...bloco, id: novoId + "-bloco-" + indice })),
  };
}

export function duplicarEventoNoDominio(
  estado: EstadoDemo,
  eventoId: string,
  novoId: string,
  responsavel: PapelDemo,
): { valido: true; estado: EstadoDemo; evento: EventoAdminDemo } | { valido: false; erro: string } {
  if (responsavel !== "proprietaria") return { valido: false, erro: "Somente a proprietária pode duplicar eventos." };
  const original = estado.eventos.find((item) => item.id === eventoId);
  if (!original) return { valido: false, erro: "Evento não encontrado." };
  if (estado.eventos.some((item) => item.id === novoId || item.experienciaId === novoId)) {
    return { valido: false, erro: "O identificador do novo evento já está em uso." };
  }
  const copia = duplicarEventoParaRascunho(original, novoId);
  return {
    valido: true,
    evento: copia,
    estado: {
      ...estado,
      eventos: [...estado.eventos, copia],
      capacidades: { ...estado.capacidades, [copia.experienciaId]: copia.capacidade },
      proximoNumero: estado.proximoNumero + 1,
    },
  };
}

export function alterarBlocosEventoNoDominio(
  estado: EstadoDemo,
  eventoId: string,
  blocos: BlocoEventoDemo[],
  responsavel: PapelDemo,
  ocorridoEm: number,
): { valido: true; estado: EstadoDemo } | { valido: false; erro: string } {
  if (responsavel !== "proprietaria") return { valido: false, erro: "Somente a proprietária pode editar o conteúdo do evento." };
  const evento = estado.eventos.find((item) => item.id === eventoId);
  if (!evento) return { valido: false, erro: "Evento não encontrado." };

  if (!eventoTemVendaConfirmada(estado, evento)) {
    return {
      valido: true,
      estado: { ...estado, eventos: estado.eventos.map((item) => item.id === eventoId ? { ...item, blocos } : item) },
    };
  }

  if (blocos.length !== evento.blocos.length) {
    return { valido: false, erro: "Após a primeira venda, não é permitido adicionar ou remover blocos da oferta." };
  }

  const auditorias: AuditoriaCorrecaoTextoDemo[] = [];
  for (let indice = 0; indice < evento.blocos.length; indice += 1) {
    const anterior = evento.blocos[indice];
    const novo = blocos[indice];
    if (!anterior || !novo || anterior.id !== novo.id || anterior.tipo !== novo.tipo) {
      return { valido: false, erro: "Após a primeira venda, a estrutura, a ordem e o tipo dos blocos ficam bloqueados." };
    }

    const tipoPermiteCorrecao = anterior.tipo === "texto" || anterior.tipo === "detalhes";
    for (const campo of ["titulo", "conteudo"] as const) {
      if (anterior[campo] === novo[campo]) continue;
      if (!tipoPermiteCorrecao || normalizarTextoParaAuditoria(anterior[campo]) !== normalizarTextoParaAuditoria(novo[campo])) {
        return { valido: false, erro: "Somente correções ortográficas conservadoras em blocos de texto podem ser feitas após a venda." };
      }
      auditorias.push({
        id: eventoId + "-auditoria-" + ocorridoEm + "-" + anterior.id + "-" + campo,
        eventoId,
        campo: "bloco:" + anterior.id + ":" + campo,
        anterior: anterior[campo],
        novo: novo[campo],
        responsavel,
        ocorridoEm,
      });
    }
  }

  return {
    valido: true,
    estado: {
      ...estado,
      eventos: estado.eventos.map((item) => item.id === eventoId ? { ...item, blocos } : item),
      auditoriaCorrecoes: [...(estado.auditoriaCorrecoes ?? []), ...auditorias],
    },
  };
}

export function ordenarFila(entradas: EntradaEsperaDemo[], experienciaId: string): EntradaEsperaDemo[] {
  return entradas
    .filter((entrada) => entrada.experienciaId === experienciaId && entrada.estado === "ativa")
    .sort((a, b) => a.entrouEm - b.entrouEm || a.id.localeCompare(b.id));
}

export function selecionarEntradasParaOferta(
  estado: EstadoDemo,
  experienciaId: string,
  quantidadeSolicitada: number,
  agora: number,
): { rodada: number; entradas: EntradaEsperaDemo[] } {
  const fila = ordenarFila(estado.filaEspera, experienciaId);
  const ofertasDaExperiencia = estado.ofertas.filter((oferta) => oferta.experienciaId === experienciaId);
  const rodadaAtual = ofertasDaExperiencia.reduce((maior, oferta) => Math.max(maior, oferta.rodada), 0) || 1;
  const ofertasAtivas = ofertasDaExperiencia.filter((oferta) => oferta.rodada === rodadaAtual && oferta.estado === "ativa" && oferta.expiraEm > agora);
  const vagasParaOfertar = Math.max(0, vagasRestantes(estado, experienciaId) - ofertasAtivas.length);
  const elegiveisDaRodada = fila.filter((entrada) => !ofertasDaExperiencia.some((oferta) => oferta.entradaId === entrada.id && oferta.rodada === rodadaAtual));
  let rodada = rodadaAtual;
  let elegiveis = elegiveisDaRodada;

  if (elegiveis.length === 0) {
    if (ofertasAtivas.length > 0) return { rodada, entradas: [] };
    rodada += 1;
    elegiveis = fila;
  }

  const limite = Math.min(
    Number.isFinite(quantidadeSolicitada) ? Math.max(0, Math.floor(quantidadeSolicitada)) : 0,
    vagasParaOfertar,
    elegiveis.length,
  );
  return { rodada, entradas: elegiveis.slice(0, limite) };
}

export function processarExpiracoesEAvancarFila(estado: EstadoDemo, agora: number): EstadoDemo {
  let resultado = processarExpiracoes(estado, agora);
  const expiradasAgora = estado.ofertas
    .filter((oferta) => oferta.estado === "ativa" && oferta.expiraEm <= agora)
    .map((oferta) => oferta.experienciaId);
  const experienciasAfetadas = [...new Set(expiradasAgora)];
  for (const experienciaId of experienciasAfetadas) {
    const selecao = selecionarEntradasParaOferta(resultado, experienciaId, Number.MAX_SAFE_INTEGER, agora);
    if (selecao.entradas.length === 0) continue;
    const novasOfertas = selecao.entradas.map((entrada, indice) =>
      criarOfertaEspera(entrada, "oferta-demo-" + (resultado.proximoNumero + indice).toString().padStart(4, "0"), agora, selecao.rodada),
    );
    resultado = {
      ...resultado,
      ofertas: [...resultado.ofertas, ...novasOfertas],
      proximoNumero: resultado.proximoNumero + novasOfertas.length,
    };
  }
  return resultado;
}

export function criarOfertaEspera(
  entrada: EntradaEsperaDemo,
  id: string,
  agora: number,
  rodada: number,
): OfertaEsperaDemo {
  return {
    id,
    entradaId: entrada.id,
    experienciaId: entrada.experienciaId,
    enviadaEm: agora,
    expiraEm: agora + PRAZO_OFERTA_MS,
    estado: "ativa",
    rodada,
  };
}

export function podeClienteAcessarReserva(
  reserva: ReservaDemo | undefined,
  papel: PapelDemo | null,
  clienteId: string,
): boolean {
  return papel === "cliente" && reserva !== undefined && reserva.clienteId === clienteId;
}

function dentroDoPeriodo(timestamp: number, filtros: FiltrosRelatorioDemo): boolean {
  if (filtros.de) {
    const inicio = Date.parse(filtros.de + "T00:00:00-03:00");
    if (Number.isFinite(inicio) && timestamp < inicio) return false;
  }
  if (filtros.ate) {
    const fim = Date.parse(filtros.ate + "T23:59:59.999-03:00");
    if (Number.isFinite(fim) && timestamp > fim) return false;
  }
  return true;
}

export function calcularRelatorioDemo(estado: EstadoDemo, filtros: FiltrosRelatorioDemo = {}): RelatorioDemo {
  const eventos = estado.eventos.filter((evento) => !filtros.eventoId || evento.id === filtros.eventoId);
  const linhas: LinhaRelatorioDemo[] = eventos.map((evento) => {
    const reservas = estado.reservas.filter((reserva) =>
      reserva.experienciaId === evento.experienciaId && dentroDoPeriodo(reserva.criadaEm, filtros),
    );
    const reservaIds = new Set(reservas.map((reserva) => reserva.id));
    const ingressos = estado.ingressos.filter((ingresso) => reservaIds.has(ingresso.reservaId));
    const confirmadas = reservas.filter((reserva) => reserva.estado === "confirmada");
    const ingressosAtivos = ingressos.filter((ingresso) => ingresso.estado === "valido" || ingresso.estado === "utilizado");
    const reembolsosCentavos = ingressos.reduce((soma, ingresso) => {
      const reembolso = ingresso.reembolsoCentavos ?? (
        ingresso.reembolsoSimulado === "concluido" ? ingresso.valorCentavos : 0
      );
      return soma + Math.min(ingresso.valorCentavos, Math.max(0, reembolso));
    }, 0);
    const valorBrutoCentavos = ingressos.reduce((soma, ingresso) => {
      const reserva = reservas.find((item) => item.id === ingresso.reservaId);
      return reserva?.pagamento === "aprovado" ? soma + ingresso.valorCentavos : soma;
    }, 0);
    const capacidade = Math.max(0, estado.capacidades[evento.experienciaId] ?? evento.capacidade);
    const reservasDoPeriodo = new Set(reservas.map((reserva) => reserva.id));
    const estadoDoPeriodo = {
      ...estado,
      reservas,
      ingressos: estado.ingressos.filter((ingresso) => reservasDoPeriodo.has(ingresso.reservaId)),
    };
    const ocupadas = vagasOcupadas(estadoDoPeriodo, evento.experienciaId);
    const fila = estado.filaEspera.filter((entrada) =>
      entrada.experienciaId === evento.experienciaId && entrada.estado === "ativa" && dentroDoPeriodo(entrada.entrouEm, filtros),
    ).length;
    return {
      eventoId: evento.id,
      nomeEvento: evento.titulo,
      ingressosVendidos: ingressosAtivos.length,
      reservasConfirmadas: confirmadas.length,
      cancelamentos: ingressos.filter((ingresso) => ingresso.estado === "cancelado").length,
      reembolsosCentavos,
      valorBrutoCentavos,
      ocupacaoPercentual: capacidade > 0 ? Math.min(100, (ocupadas / capacidade) * 100) : 0,
      vagasRestantes: Math.max(0, capacidade - ocupadas),
      listaEspera: fila,
    };
  });
  const totais = linhas.reduce((soma, linha) => ({
    ingressosVendidos: soma.ingressosVendidos + linha.ingressosVendidos,
    reservasConfirmadas: soma.reservasConfirmadas + linha.reservasConfirmadas,
    cancelamentos: soma.cancelamentos + linha.cancelamentos,
    reembolsosCentavos: soma.reembolsosCentavos + linha.reembolsosCentavos,
    valorBrutoCentavos: soma.valorBrutoCentavos + linha.valorBrutoCentavos,
    vagasRestantes: soma.vagasRestantes + linha.vagasRestantes,
    listaEspera: soma.listaEspera + linha.listaEspera,
  }), {
    ingressosVendidos: 0, reservasConfirmadas: 0, cancelamentos: 0, reembolsosCentavos: 0,
    valorBrutoCentavos: 0, vagasRestantes: 0, listaEspera: 0,
  });
  const capacidadeTotal = eventos.reduce((soma, evento) => soma + Math.max(0, estado.capacidades[evento.experienciaId] ?? evento.capacidade), 0);
  const ocupacaoPercentual = capacidadeTotal > 0
    ? Math.min(100, linhas.reduce((soma, linha) => {
      const evento = eventos.find((item) => item.id === linha.eventoId);
      const capacidade = evento ? Math.max(0, estado.capacidades[evento.experienciaId] ?? evento.capacidade) : 0;
      return soma + (linha.ocupacaoPercentual / 100) * capacidade;
    }, 0) / capacidadeTotal * 100)
    : 0;
  return { linhas, ...totais, ocupacaoPercentual };
}

function csvCelula(valor: string | number): string {
  const texto = String(valor);
  return '"' + texto.replaceAll('"', '""') + '"';
}

export function gerarCsvRelatorioDemo(relatorio: RelatorioDemo): string {
  const cabecalho = [
    "evento", "ingressos_vendidos_ativos", "reservas_confirmadas", "cancelamentos",
    "reembolsos_centavos", "valor_bruto_centavos", "ocupacao_percentual", "vagas_restantes", "lista_espera",
  ];
  const linhas = relatorio.linhas.map((linha) => [
    linha.nomeEvento, linha.ingressosVendidos, linha.reservasConfirmadas, linha.cancelamentos,
    linha.reembolsosCentavos, linha.valorBrutoCentavos, linha.ocupacaoPercentual.toFixed(2),
    linha.vagasRestantes, linha.listaEspera,
  ].map(csvCelula).join(";"));
  return "\uFEFF" + [cabecalho.map(csvCelula).join(";"), ...linhas].join("\r\n");
}
