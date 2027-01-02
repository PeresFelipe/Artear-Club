"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { experiencias } from "@/data/experiencias";
import type { Experiencia } from "@/domain/tipos";
import {
  alterarBlocosEventoNoDominio,
  atualizarEventoNoDominio,
  duplicarEventoNoDominio,
  selecionarEntradasParaOferta,
  validarAlteracaoCapacidade,
  CLIENTE_DEMO_ID,
  aplicarEstadoPagamento,
  criarCodigoDemo,
  criarOfertaEspera,
  criarReserva,
  calcularIdade,
  podeCancelarIngresso,
  podeSubstituirParticipante,
  processarExpiracoesEAvancarFila,
  validarCheckout,
  vagasRestantes,
  type BlocoEventoDemo,
  type EstadoDemo,
  type EstadoPagamentoDemo,
  type EntradaEsperaDemo,
  type EventoAdminDemo,
  type IngressoDemo,
  type PapelDemo,
  type ParticipanteDemo,
} from "@/domain/demonstracao";
import { criarEstadoInicial } from "./dados";

type ContextoDemonstracao = {
  estado: EstadoDemo;
  agora: number;
  velocidade: number;
  mensagem: string;
  limparMensagem: () => void;
  definirPapel: (papel: PapelDemo) => void;
  obterExperiencia: (id: string) => Experiencia | undefined;
  obterEventoPublicado: (id: string) => EventoAdminDemo | undefined;
  listarExperienciasPublicadas: () => Experiencia[];
  definirVelocidade: (velocidade: number) => void;
  vagasDisponiveis: (experienciaId: string) => number;
  reservar: (experienciaId: string, quantidade: number, menores: boolean[]) => string | null;
  definirPagamento: (reservaId: string, pagamento: EstadoPagamentoDemo) => void;
  resolverReconciliacao: (reservaId: string, pago: boolean) => void;
  cancelarIngresso: (ingressoId: string) => void;
  substituirParticipante: (ingressoId: string, menor: boolean) => void;
  entrarNaEspera: (experienciaId: string) => void;
  sairDaEspera: (entradaId: string) => void;
  criarOfertas: (experienciaId: string, quantidade: number) => void;
  aceitarOferta: (ofertaId: string) => string | null;
  registrarCheckin: (codigo: string) => boolean;
  alterarCapacidade: (experienciaId: string, capacidade: number) => void;
  criarEvento: (titulo: string, descricao: string) => string;
  atualizarBloco: (eventoId: string, blocoId: string, atualizacoes: Partial<Pick<BlocoEventoDemo, "titulo" | "conteudo" | "tipo">>) => boolean;
  removerBloco: (eventoId: string, blocoId: string) => boolean;
  duplicarEvento: (eventoId: string) => void;
  atualizarEvento: (eventoId: string, atualizacoes: Partial<Pick<EventoAdminDemo, "titulo" | "descricao" | "dataEvento" | "horario" | "local" | "precoReais" | "capacidade" | "publicado" | "duracao" | "formato" | "categoria" | "cor" | "destaque" | "materiais" | "inclui" | "nivel">>) => boolean;
  adicionarBloco: (eventoId: string, bloco: Omit<BlocoEventoDemo, "id">) => void;
  marcarVendaSimulada: (eventoId: string) => void;
  reiniciar: () => void;
};

const Contexto = createContext<ContextoDemonstracao | null>(null);

function horarioEmMinutos(horario: string): string {
  const correspondencia = horario.match(/(\d{1,2})(?:h(\d{2})|:(\d{2}))?/i);
  if (!correspondencia) return "14:00";
  const hora = Math.min(23, Math.max(0, Number(correspondencia[1]))).toString().padStart(2, "0");
  const minutos = Math.min(59, Math.max(0, Number(correspondencia[2] ?? correspondencia[3] ?? 0))).toString().padStart(2, "0");
  return hora + ":" + minutos;
}

function inicioDoEvento(evento: EventoAdminDemo): number {
  return Date.parse(evento.dataEvento + "T" + horarioEmMinutos(evento.horario) + ":00-03:00");
}

function dataLegivel(evento: EventoAdminDemo): string {
  const data = new Date(evento.dataEvento + "T12:00:00-03:00");
  return Number.isFinite(data.getTime())
    ? data.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).replace(".", "").toUpperCase()
    : evento.dataEvento;
}

function mapearExperiencia(evento: EventoAdminDemo, estado: EstadoDemo): Experiencia {
  const original = experiencias.find((item) => item.id === evento.experienciaId);
  const vagas = vagasRestantes(estado, evento.experienciaId);
  return {
    id: evento.experienciaId,
    titulo: evento.titulo,
    categoria: evento.categoria ?? original?.categoria ?? "Arte",
    descricao: evento.descricao,
    data: dataLegivel(evento),
    horario: evento.horario,
    duracao: evento.duracao ?? original?.duracao ?? "2 horas",
    formato: evento.formato ?? original?.formato ?? "Experiência presencial demonstrativa",
    preco: evento.precoReais,
    vagas,
    destaque: evento.destaque ?? original?.destaque ?? "Nova experiência",
    cor: evento.cor ?? original?.cor ?? "terracota",
    estado: vagas > 0 ? "disponivel" : "esgotado",
    local: evento.local,
    materiais: evento.materiais ?? original?.materiais ?? [],
    inclui: evento.inclui ?? original?.inclui ?? [],
    nivel: evento.nivel ?? original?.nivel ?? "Experiência aberta a iniciantes",
  };
}

function novoId(prefixo: string, numero: number): string {
  return prefixo + "-" + numero.toString().padStart(4, "0");
}

function criarParticipante(numero: number, menor: boolean): ParticipanteDemo {
  return {
    id: novoId("participante", numero),
    nome: "Pessoa de demonstração " + numero.toString().padStart(2, "0"),
    nascimento: menor ? "2015-06-15" : "1992-04-10",
  };
}

export function DemonstracaoProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoDemo>(criarEstadoInicial);
  const [agora, setAgora] = useState(0);
  const [velocidade, setVelocidade] = useState(1);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    const identificador = window.setInterval(() => {
      setAgora((anterior) => anterior === 0 ? Date.now() : anterior + velocidade * 1000);
    }, 1000);
    return () => window.clearInterval(identificador);
  }, [velocidade]);

  useEffect(() => {
    if (!agora) return;
    const temporizador = window.setTimeout(() => {
      setEstado((anterior) => processarExpiracoesEAvancarFila(anterior, agora));
    }, 0);
    return () => window.clearTimeout(temporizador);
  }, [agora]);

  const vagasDisponiveis = (experienciaId: string) => vagasRestantes(estado, experienciaId);

  function reservar(experienciaId: string, quantidade: number, menores: boolean[]): string | null {
    if (estado.papel !== "cliente") {
      setMensagem("Entre como cliente para iniciar uma reserva demonstrativa.");
      return null;
    }
    const evento = estado.eventos.find((item) => item.experienciaId === experienciaId && item.publicado);
    if (!evento) {
      setMensagem("Experiência não encontrada ou ainda não publicada.");
      return null;
    }
    const experiencia = mapearExperiencia(evento, estado);
    const inicioSessao = inicioDoEvento(evento);
    if (!Number.isFinite(inicioSessao)) {
      setMensagem("A data ou o horário deste evento é inválido.");
      return null;
    }
    const momentoAtual = agora || Date.now();
    const numeroInicial = estado.proximoNumero;
    const participantes = Array.from({ length: quantidade }, (_, indice) => criarParticipante(numeroInicial * 10 + indice + 1, menores[indice] ?? false));
    const validacao = validarCheckout(quantidade, vagasDisponiveis(experienciaId), participantes, inicioSessao);
    if (!validacao.valido) {
      setMensagem(validacao.erro);
      return null;
    }
    const id = novoId("reserva-demo", numeroInicial);
    const reserva = criarReserva({
      id,
      experienciaId,
      clienteId: CLIENTE_DEMO_ID,
      quantidade,
      participantes,
      totalCentavos: Math.round(experiencia.preco * 100) * quantidade,
      criadaEm: momentoAtual,
      expiraEm: momentoAtual + 10 * 60 * 1000,
      inicioSessao,
    });
    setEstado((anterior) => ({
      ...anterior,
      reservas: [...anterior.reservas, reserva],
      proximoNumero: anterior.proximoNumero + 1,
    }));
    setMensagem("Reserva demonstrativa criada. O prazo de 10 minutos começou.");
    return id;
  }

  function definirPagamento(reservaId: string, pagamento: EstadoPagamentoDemo) {
    const reservaAtual = estado.reservas.find((reserva) => reserva.id === reservaId);
    const clienteResponsavel = estado.papel === "cliente" && reservaAtual?.clienteId === CLIENTE_DEMO_ID;
    const reconciliaçãoAutorizada = (estado.papel === "proprietaria" || estado.papel === "financeiro") && reservaAtual?.estado === "em_reconciliacao";
    if (!reservaAtual || (!clienteResponsavel && !reconciliaçãoAutorizada)) {
      setMensagem("Acesso negado a esta reserva.");
      return;
    }
    setEstado((anterior) => {
      const reservas = anterior.reservas.map((reserva) => reserva.id === reservaId ? aplicarEstadoPagamento(reserva, pagamento) : reserva);
      const atualizada = reservas.find((reserva) => reserva.id === reservaId);
      if (!atualizada || atualizada.estado !== "confirmada") return { ...anterior, reservas };
      const jaEmitidos = anterior.ingressos.some((ingresso) => ingresso.reservaId === reservaId);
      if (jaEmitidos) return { ...anterior, reservas, eventos: anterior.eventos.map((evento) => evento.experienciaId === atualizada.experienciaId ? { ...evento, vendasSimuladas: true } : evento) };
      const novosIngressos: IngressoDemo[] = atualizada.participantes.map((participante, indice) => {
        const id = reservaId + "-ingresso-" + (indice + 1);
        return {
          id,
          reservaId,
          experienciaId: atualizada.experienciaId,
          participanteId: participante.id,
          nomeParticipante: participante.nome,
          codigo: criarCodigoDemo(id),
          estado: "valido",
          checkinEm: null,
          substituidoPor: null,
          reembolsoSimulado: "nao_solicitado",
          valorCentavos: Math.round(atualizada.totalCentavos / atualizada.quantidade),
        };
      });
      return { ...anterior, reservas, ingressos: [...anterior.ingressos, ...novosIngressos], eventos: anterior.eventos.map((evento) => evento.experienciaId === atualizada.experienciaId ? { ...evento, vendasSimuladas: true } : evento) };
    });
    const mensagens: Record<EstadoPagamentoDemo, string> = {
      aprovado: "Pagamento simulado como aprovado. Ingressos de demonstração emitidos.",
      pendente: "Pagamento permanece pendente. A reserva ainda não está confirmada.",
      falhou: "Pagamento simulado como falho. A capacidade foi liberada no cenário.",
      expirado: "Pagamento simulado como expirado. A capacidade foi liberada no cenário.",
      inconclusivo: "Resultado inconclusivo. A reserva ficou em reconciliação e mantém a capacidade retida.",
    };
    setMensagem(mensagens[pagamento]);
  }

  function resolverReconciliacao(reservaId: string, pago: boolean) {
    if (estado.papel !== "proprietaria" && estado.papel !== "financeiro") {
      setMensagem("Somente proprietária ou financeiro pode reconciliar uma reserva.");
      return;
    }
    const reserva = estado.reservas.find((item) => item.id === reservaId);
    if (reserva?.estado !== "em_reconciliacao") {
      setMensagem("Somente reservas em reconciliação podem receber este ajuste.");
      return;
    }
    definirPagamento(reservaId, pago ? "aprovado" : "falhou");
  }

  function cancelarIngresso(ingressoId: string) {
    const ingressoAtual = estado.ingressos.find((item) => item.id === ingressoId);
    const reservaAtual = ingressoAtual ? estado.reservas.find((item) => item.id === ingressoAtual.reservaId) : undefined;
    if (estado.papel !== "cliente" || reservaAtual?.clienteId !== CLIENTE_DEMO_ID) {
      setMensagem("Acesso negado. Apenas o cliente responsável pode cancelar este ingresso.");
      return;
    }
    if (!ingressoAtual || !reservaAtual) {
      setMensagem("Ingresso ou reserva não encontrado neste cenário.");
      return;
    }
    const permitido = podeCancelarIngresso(ingressoAtual, reservaAtual.inicioSessao, agora || Date.now());
    if (!permitido.valido) {
      setMensagem(permitido.erro);
      return;
    }
    setEstado((anterior) => {
      const ingressos = anterior.ingressos.map((item) => item.id === ingressoId ? { ...item, estado: "cancelado" as const, reembolsoSimulado: "concluido" as const, reembolsoCentavos: item.valorCentavos } : item);
      const todosCancelados = ingressos.filter((item) => item.reservaId === reservaAtual.id).every((item) => item.estado === "cancelado");
      const reservas = todosCancelados
        ? anterior.reservas.map((item) => item.id === reservaAtual.id ? { ...item, estado: "cancelada" as const } : item)
        : anterior.reservas;
      return { ...anterior, ingressos, reservas };
    });
    setMensagem("Cancelamento e reembolso integral deste ingresso simulados. As outras vagas permanecem ativas.");
  }

  function substituirParticipante(ingressoId: string, menor: boolean) {
    const ingressoAtual = estado.ingressos.find((item) => item.id === ingressoId);
    const reservaAtual = ingressoAtual ? estado.reservas.find((item) => item.id === ingressoAtual.reservaId) : undefined;
    if (estado.papel !== "cliente" || reservaAtual?.clienteId !== CLIENTE_DEMO_ID) {
      setMensagem("Acesso negado. Apenas o cliente responsável pode substituir este participante.");
      return;
    }
    if (!ingressoAtual || !reservaAtual) {
      setMensagem("Ingresso ou reserva não encontrado neste cenário.");
      return;
    }
    const permitido = podeSubstituirParticipante(ingressoAtual, reservaAtual.inicioSessao, agora || Date.now());
    if (!permitido.valido) {
      setMensagem(permitido.erro);
      return;
    }
    const novoParticipante = criarParticipante(estado.proximoNumero * 100, menor);
    if (calcularIdade(novoParticipante.nascimento, reservaAtual.inicioSessao) < 18) {
      setMensagem("Substituição recusada: a regra demonstrativa exige 18 anos completos na data da sessão.");
      return;
    }
    const novoTicketId = ingressoAtual.id + "-substituto";
    const novoIngresso: IngressoDemo = {
      ...ingressoAtual,
      id: novoTicketId,
      participanteId: novoParticipante.id,
      nomeParticipante: novoParticipante.nome,
      codigo: criarCodigoDemo(novoTicketId),
      estado: "valido",
      checkinEm: null,
      substituidoPor: null,
      reembolsoSimulado: "nao_solicitado",
    };
    setEstado((anterior) => {
      const ingressos = anterior.ingressos.map((item) => item.id === ingressoId ? { ...item, estado: "substituido" as const, substituidoPor: novoTicketId } : item).concat(novoIngresso);
      const participantes = reservaAtual.participantes.map((item) => item.id === ingressoAtual.participanteId ? novoParticipante : item);
      const reservas = anterior.reservas.map((item) => item.id === reservaAtual.id ? { ...item, participantes } : item);
      return { ...anterior, ingressos, reservas, proximoNumero: anterior.proximoNumero + 1 };
    });
    setMensagem("Participante substituído. O QR anterior foi revogado e um novo código DEMO foi criado.");
  }

  function entrarNaEspera(experienciaId: string) {
    if (estado.papel !== "cliente") {
      setMensagem("Entre como cliente para acessar a lista de espera.");
      return;
    }
    const evento = estado.eventos.find((item) => item.experienciaId === experienciaId && item.publicado);
    if (!evento || vagasDisponiveis(experienciaId) > 0) {
      setMensagem("A lista de espera só está disponível para eventos publicados e sem vagas.");
      return;
    }
    const duplicada = estado.filaEspera.some((item) => item.experienciaId === experienciaId && item.estado === "ativa" && item.clienteId === CLIENTE_DEMO_ID);
    if (duplicada) {
      setMensagem("Já existe uma inscrição ativa para esta experiência neste cenário.");
      return;
    }
    const entrada: EntradaEsperaDemo = {
      id: novoId("minha-espera", estado.proximoNumero),
      experienciaId,
      entrouEm: agora || Date.now(),
      estado: "ativa",
      clienteId: CLIENTE_DEMO_ID,
    };
    setEstado((anterior) => ({ ...anterior, filaEspera: [...anterior.filaEspera, entrada], proximoNumero: anterior.proximoNumero + 1 }));
    setMensagem("Inscrição fictícia adicionada à lista privada de espera.");
  }

  function sairDaEspera(entradaId: string) {
    const entrada = estado.filaEspera.find((item) => item.id === entradaId);
    if (estado.papel !== "cliente" || entrada?.clienteId !== CLIENTE_DEMO_ID) {
      setMensagem("Acesso negado a esta inscrição da lista de espera.");
      return;
    }
    setEstado((anterior) => ({
      ...anterior,
      filaEspera: anterior.filaEspera.map((item) => item.id === entradaId ? { ...item, estado: "removida" } : item),
    }));
    setMensagem("Inscrição removida da fila de demonstração.");
  }

  function criarOfertas(experienciaId: string, quantidade: number) {
    if (estado.papel !== "proprietaria") {
      setMensagem("Somente a proprietária pode gerar ofertas demonstrativas.");
      return;
    }
    const { rodada, entradas } = selecionarEntradasParaOferta(estado, experienciaId, quantidade, agora || Date.now());
    if (entradas.length === 0) {
      setMensagem("Não há vagas suficientes ou pessoas elegíveis para novas ofertas nesta rodada.");
      return;
    }
    const ofertas = entradas.map((entrada, indice) =>
      criarOfertaEspera(entrada, novoId("oferta-demo", estado.proximoNumero + indice), agora || Date.now(), rodada),
    );
    setEstado((anterior) => ({
      ...anterior,
      ofertas: [...anterior.ofertas, ...ofertas],
      proximoNumero: anterior.proximoNumero + ofertas.length,
    }));
    setMensagem(`${ofertas.length} oferta(s) de uma hora criada(s), respeitando a capacidade e a ordem FIFO. Nenhuma vaga foi reservada.`);
  }

  function aceitarOferta(ofertaId: string): string | null {
    const oferta = estado.ofertas.find((item) => item.id === ofertaId);
    const entrada = oferta ? estado.filaEspera.find((item) => item.id === oferta.entradaId) : undefined;
    if (estado.papel !== "cliente" || entrada?.clienteId !== CLIENTE_DEMO_ID) {
      setMensagem("Apenas o cliente destinatário pode aceitar esta oferta.");
      return null;
    }
    if (!oferta || !entrada || oferta.estado !== "ativa" || oferta.expiraEm <= (agora || Date.now()) || entrada.estado !== "ativa") {
      setMensagem("A oportunidade demonstrativa expirou ou não está mais ativa.");
      return null;
    }
    if (vagasDisponiveis(oferta.experienciaId) < 1) {
      setEstado((anterior) => ({ ...anterior, ofertas: anterior.ofertas.map((item) => item.id === ofertaId ? { ...item, estado: "sem_vaga" } : item) }));
      setMensagem("Não há vaga disponível neste instante. A oferta não criou uma reserva.");
      return null;
    }
    const reservaId = reservar(oferta.experienciaId, 1, [false]);
    if (!reservaId) return null;
    setEstado((anterior) => ({
      ...anterior,
      ofertas: anterior.ofertas.map((item) => item.id === ofertaId ? { ...item, estado: "aceita" } : item),
      filaEspera: anterior.filaEspera.map((entrada) => entrada.id === oferta.entradaId ? { ...entrada, estado: "comprada" } : entrada),
    }));
    return reservaId;
  }

  function registrarCheckin(codigo: string): boolean {
    if (estado.papel !== "checkin" && estado.papel !== "proprietaria") {
      setMensagem("Acesso negado. O perfil atual não pode operar check-in.");
      return false;
    }
    const ingressoAtual = estado.ingressos.find((item) => item.codigo.toLowerCase() === codigo.trim().toLowerCase());
    if (!ingressoAtual) {
      setMensagem("Código desconhecido. Nenhuma presença foi registrada.");
      return false;
    }
    if (ingressoAtual.estado === "utilizado" || ingressoAtual.checkinEm !== null) {
      setMensagem("Este ingresso já teve check-in registrado.");
      return false;
    }
    if (ingressoAtual.estado !== "valido") {
      setMensagem("Ingresso cancelado ou substituído. Check-in recusado.");
      return false;
    }
    setEstado((anterior) => ({
      ...anterior,
      ingressos: anterior.ingressos.map((item) => item.id === ingressoAtual.id ? { ...item, estado: "utilizado" as const, checkinEm: agora } : item),
    }));
    setMensagem("Check-in demonstrativo aceito. Presença registrada uma única vez.");
    return true;
  }

  function alterarCapacidade(experienciaId: string, capacidade: number) {
    if (estado.papel !== "proprietaria") {
      setMensagem("Somente a proprietária pode alterar a capacidade.");
      return;
    }
    const validacao = validarAlteracaoCapacidade(estado, experienciaId, capacidade);
    if (!validacao.valido) {
      setMensagem(validacao.erro);
      return;
    }
    setEstado((anterior) => ({
      ...anterior,
      capacidades: { ...anterior.capacidades, [experienciaId]: capacidade },
      eventos: anterior.eventos.map((evento) => evento.experienciaId === experienciaId ? { ...evento, capacidade } : evento),
    }));
    setMensagem("Capacidade fictícia atualizada.");
  }

  function criarEvento(titulo: string, descricao: string): string {
    if (estado.papel !== "proprietaria") {
      setMensagem("Somente a proprietária pode criar eventos.");
      return "";
    }
    const numero = estado.proximoNumero;
    const id = novoId("evento-demo", numero);
    const evento: EventoAdminDemo = {
      id,
      experienciaId: id,
      titulo,
      descricao,
      dataEvento: "2027-03-14",
      horario: "14h",
      local: "Espaço demonstrativo Artear",
      precoReais: 100,
      capacidade: 12,
      publicado: false,
      vendasSimuladas: false,
      categoria: "Arte",
      duracao: "2 horas",
      formato: "Oficina presencial demonstrativa",
      cor: "terracota",
      destaque: "Nova experiência",
      materiais: [],
      inclui: [],
      nivel: "Experiência aberta a iniciantes",
      blocos: [{ id: id + "-texto", tipo: "texto", titulo: "Apresentação", conteudo: descricao }],
    };
    setEstado((anterior) => ({ ...anterior, eventos: [...anterior.eventos, evento], capacidades: { ...anterior.capacidades, [id]: evento.capacidade }, proximoNumero: anterior.proximoNumero + 1 }));
    setMensagem("Novo evento criado como rascunho demonstrativo.");
    return id;
  }

  function duplicarEvento(eventoId: string) {
    const id = novoId("evento-demo", estado.proximoNumero);
    const resultado = duplicarEventoNoDominio(estado, eventoId, id, estado.papel ?? "cliente");
    if (!resultado.valido) {
      setMensagem(resultado.erro);
      return;
    }
    setEstado(resultado.estado);
    setMensagem("Evento duplicado como rascunho. Reservas, pagamentos, participantes, ingressos, fila, check-ins e auditoria não foram copiados.");
  }

  function atualizarEvento(eventoId: string, atualizacoes: Partial<Pick<EventoAdminDemo, "titulo" | "descricao" | "dataEvento" | "horario" | "local" | "precoReais" | "capacidade" | "publicado" | "duracao" | "categoria" | "cor" | "destaque" | "materiais" | "inclui" | "nivel">>): boolean {
    if (estado.papel !== "proprietaria") {
      setMensagem("Somente a proprietária pode editar eventos.");
      return false;
    }
    const resultado = atualizarEventoNoDominio(estado, eventoId, atualizacoes, estado.papel, agora || Date.now());
    if (!resultado.valido) {
      setMensagem(resultado.erro);
      return false;
    }
    setEstado(resultado.estado);
    setMensagem("Evento atualizado no ambiente fictício; correções após venda ficam auditadas.");
    return true;
  }

  function adicionarBloco(eventoId: string, bloco: Omit<BlocoEventoDemo, "id">) {
    if (estado.papel !== "proprietaria") {
      setMensagem("Somente a proprietária pode editar o conteúdo do evento.");
      return;
    }
    const evento = estado.eventos.find((item) => item.id === eventoId);
    if (!evento) return;
    const blocos = [...evento.blocos, { ...bloco, id: evento.id + "-bloco-" + (evento.blocos.length + 1) }];
    const resultado = alterarBlocosEventoNoDominio(estado, eventoId, blocos, estado.papel ?? "cliente", agora || Date.now());
    if (!resultado.valido) { setMensagem(resultado.erro); return; }
    setEstado(resultado.estado);
    setMensagem("Bloco de conteúdo adicionado à prévia.");
  }

  function atualizarBloco(eventoId: string, blocoId: string, atualizacoes: Partial<Pick<BlocoEventoDemo, "titulo" | "conteudo" | "tipo">>): boolean {
    const evento = estado.eventos.find((item) => item.id === eventoId);
    if (!evento) return false;
    const blocos = evento.blocos.map((bloco) => bloco.id === blocoId ? { ...bloco, ...atualizacoes } : bloco);
    const resultado = alterarBlocosEventoNoDominio(estado, eventoId, blocos, estado.papel ?? "cliente", agora || Date.now());
    if (!resultado.valido) { setMensagem(resultado.erro); return false; }
    setEstado(resultado.estado);
    setMensagem("Bloco atualizado.");
    return true;
  }

  function removerBloco(eventoId: string, blocoId: string): boolean {
    const evento = estado.eventos.find((item) => item.id === eventoId);
    if (!evento) return false;
    const resultado = alterarBlocosEventoNoDominio(estado, eventoId, evento.blocos.filter((bloco) => bloco.id !== blocoId), estado.papel ?? "cliente", agora || Date.now());
    if (!resultado.valido) { setMensagem(resultado.erro); return false; }
    setEstado(resultado.estado);
    setMensagem("Bloco removido.");
    return true;
  }

  function marcarVendaSimulada(eventoId: string) {
    if (estado.papel !== "proprietaria") {
      setMensagem("Somente a proprietária pode alterar cenários administrativos.");
      return;
    }
    setEstado((anterior) => ({
      ...anterior,
      eventos: anterior.eventos.map((item) => item.id === eventoId ? { ...item, vendasSimuladas: true } : item),
    }));
    setMensagem("Primeira venda fictícia registrada. Campos materiais foram bloqueados.");
  }

  const valor: ContextoDemonstracao = {
    estado,
    agora,
    obterExperiencia: (id) => {
      const evento = estado.eventos.find((item) => item.experienciaId === id && item.publicado);
      return evento ? mapearExperiencia(evento, estado) : undefined;
    },
    obterEventoPublicado: (id) => estado.eventos.find((item) => item.experienciaId === id && item.publicado),
    listarExperienciasPublicadas: () => estado.eventos.filter((item) => item.publicado).map((item) => mapearExperiencia(item, estado)),
    velocidade,
    mensagem,
    limparMensagem: () => setMensagem(""),
    definirPapel: (papel) => setEstado((anterior) => ({ ...anterior, papel })),
    definirVelocidade: setVelocidade,
    vagasDisponiveis,
    reservar,
    definirPagamento,
    resolverReconciliacao,
    cancelarIngresso,
    substituirParticipante,
    entrarNaEspera,
    sairDaEspera,
    criarOfertas,
    aceitarOferta,
    registrarCheckin,
    alterarCapacidade,
    criarEvento,
    duplicarEvento,
    atualizarEvento,
    adicionarBloco,
    atualizarBloco,
    removerBloco,
    marcarVendaSimulada,
    reiniciar: () => {
      setEstado(criarEstadoInicial());
      setVelocidade(1);
      setMensagem("Cenário restaurado. Todas as alterações locais foram descartadas.");
    },
  };

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useDemonstracao(): ContextoDemonstracao {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error("useDemonstracao precisa estar dentro de DemonstracaoProvider.");
  return contexto;
}

