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
};

export type EstadoDemo = {
  papel: PapelDemo;
  reservas: ReservaDemo[];
  ingressos: IngressoDemo[];
  filaEspera: EntradaEsperaDemo[];
  ofertas: OfertaEsperaDemo[];
  eventos: EventoAdminDemo[];
  capacidades: Record<string, number>;
  proximoNumero: number;
};

export type ResultadoValidacao = { valido: true } | { valido: false; erro: string };

export const MAXIMO_INGRESSOS_POR_COMPRA = 5;
export const PRAZO_RESERVA_MS = 10 * 60 * 1000;
export const PRAZO_OFERTA_MS = 60 * 60 * 1000;
export const PRAZO_CANCELAMENTO_MS = 24 * 60 * 60 * 1000;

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

export function criarReserva(
  entrada: Omit<ReservaDemo, "estado" | "pagamento">,
): ReservaDemo {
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

export function vagasRestantes(estado: EstadoDemo, experienciaId: string): number {
  const capacidade = Math.max(0, estado.capacidades[experienciaId] ?? 0);
  const ocupadas = estado.reservas
    .filter((reserva) =>
      reserva.experienciaId === experienciaId &&
      (reserva.estado === "aguardando_pagamento" || reserva.estado === "em_reconciliacao" || reserva.estado === "confirmada"),
    )
    .reduce((total, reserva) => {
      if (reserva.estado !== "confirmada") return total + reserva.quantidade;
      const ingressos = estado.ingressos.filter((ingresso) => ingresso.reservaId === reserva.id);
      if (ingressos.length === 0) return total + reserva.quantidade;
      const ativos = ingressos.filter((ingresso) => ingresso.estado === "valido" || ingresso.estado === "utilizado").length;
      return total + ativos;
    }, 0);
  return Math.max(0, capacidade - ocupadas);
}

export function aplicarEstadoPagamento(
  reserva: ReservaDemo,
  pagamento: EstadoPagamentoDemo,
): ReservaDemo {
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

export function podeEditarCampoMaterial(evento: EventoAdminDemo): boolean {
  return !evento.vendasSimuladas;
}

export function ordenarFila(fila: EntradaEsperaDemo[], experienciaId: string): EntradaEsperaDemo[] {
  return fila
    .filter((entrada) => entrada.experienciaId === experienciaId && entrada.estado === "ativa")
    .sort((a, b) => a.entrouEm - b.entrouEm);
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
