"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { experiencias } from "@/data/experiencias";
import {
  aplicarEstadoPagamento,
  criarCodigoDemo,
  criarOfertaEspera,
  criarReserva,
  calcularIdade,
  ordenarFila,
  podeCancelarIngresso,
  podeEditarCampoMaterial,
  podeSubstituirParticipante,
  processarExpiracoes,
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
  type ReservaDemo,
} from "@/domain/demonstracao";
import { criarEstadoInicial, inicioDasSessoes } from "./dados";

type ContextoDemonstracao = {
  estado: EstadoDemo;
  agora: number;
  velocidade: number;
  mensagem: string;
  limparMensagem: () => void;
  definirPapel: (papel: PapelDemo) => void;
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
  criarEvento: (titulo: string, descricao: string) => void;
  duplicarEvento: (eventoId: string) => void;
  atualizarEvento: (eventoId: string, atualizacoes: Partial<Pick<EventoAdminDemo, "titulo" | "descricao" | "dataEvento" | "horario" | "local" | "precoReais" | "capacidade" | "publicado">>) => boolean;
  adicionarBloco: (eventoId: string, bloco: Omit<BlocoEventoDemo, "id">) => void;
  marcarVendaSimulada: (eventoId: string) => void;
  reiniciar: () => void;
};

const Contexto = createContext<ContextoDemonstracao | null>(null);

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
      setEstado((anterior) => processarExpiracoes(anterior, agora));
    }, 0);
    return () => window.clearTimeout(temporizador);
  }, [agora]);

  const vagasDisponiveis = (experienciaId: string) => vagasRestantes(estado, experienciaId);

  function reservar(experienciaId: string, quantidade: number, menores: boolean[]): string | null {
    const experiencia = experiencias.find((item) => item.id === experienciaId);
    const inicioSessao = inicioDasSessoes[experienciaId];
    if (!experiencia || !inicioSessao) {
      setMensagem("Experiência não encontrada no cenário.");
      return null;
    }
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
      quantidade,
      participantes,
      totalCentavos: Math.round(experiencia.preco * 100) * quantidade,
      criadaEm: agora || Date.now(),
      expiraEm: (agora || Date.now()) + 10 * 60 * 1000,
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
    definirPagamento(reservaId, pago ? "aprovado" : "falhou");
  }

  function cancelarIngresso(ingressoId: string) {
    const ingressoAtual = estado.ingressos.find((item) => item.id === ingressoId);
    const reservaAtual = ingressoAtual ? estado.reservas.find((item) => item.id === ingressoAtual.reservaId) : undefined;
    if (!ingressoAtual || !reservaAtual) {
      setMensagem("Ingresso ou reserva não encontrado neste cenário.");
      return;
    }
    const permitido = podeCancelarIngresso(ingressoAtual, reservaAtual.inicioSessao, agora);
    if (!permitido.valido) {
      setMensagem(permitido.erro);
      return;
    }
    setEstado((anterior) => {
      const ingressos = anterior.ingressos.map((item) => item.id === ingressoId ? { ...item, estado: "cancelado" as const, reembolsoSimulado: "concluido" as const } : item);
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
    if (!ingressoAtual || !reservaAtual) {
      setMensagem("Ingresso ou reserva não encontrado neste cenário.");
      return;
    }
    const permitido = podeSubstituirParticipante(ingressoAtual, reservaAtual.inicioSessao, agora);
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
    const duplicada = estado.filaEspera.some((item) => item.experienciaId === experienciaId && item.estado === "ativa" && item.clienteId === "cliente-atual");
    if (duplicada) {
      setMensagem("Já existe uma inscrição ativa para esta experiência neste cenário.");
      return;
    }
    const entrada: EntradaEsperaDemo = {
      id: novoId("minha-espera", estado.proximoNumero),
      experienciaId,
      entrouEm: agora,
      estado: "ativa",
      clienteId: "cliente-atual",
    };
    setEstado((anterior) => ({ ...anterior, filaEspera: [...anterior.filaEspera, entrada], proximoNumero: anterior.proximoNumero + 1 }));
    setMensagem("Inscrição fictícia adicionada à lista privada de espera.");
  }

  function sairDaEspera(entradaId: string) {
    setEstado((anterior) => ({
      ...anterior,
      filaEspera: anterior.filaEspera.map((item) => item.id === entradaId ? { ...item, estado: "removida" } : item),
    }));
    setMensagem("Inscrição removida da fila de demonstração.");
  }

  function criarOfertas(experienciaId: string, quantidade: number) {
    const fila = ordenarFila(estado.filaEspera, experienciaId);
    const ofertasDaExperiencia = estado.ofertas.filter((oferta) => oferta.experienciaId === experienciaId);
    let rodada = ofertasDaExperiencia.reduce((maior, oferta) => Math.max(maior, oferta.rodada), 0) || 1;
    let elegiveis = fila.filter((entrada) => !estado.ofertas.some((oferta) => oferta.entradaId === entrada.id && oferta.rodada === rodada));
    if (elegiveis.length === 0) {
      const aindaAtivas = ofertasDaExperiencia.some((oferta) => oferta.rodada === rodada && oferta.estado === "ativa" && oferta.expiraEm > agora);
      if (aindaAtivas) {
        setMensagem("A rodada atual ainda tem oportunidades abertas. Aguarde o prazo de uma hora.");
        return;
      }
      rodada += 1;
      elegiveis = fila;
    }
    const selecionadas = elegiveis.slice(0, Math.max(0, quantidade));
    if (selecionadas.length === 0) {
      setMensagem("Não há entradas elegíveis para uma nova oferta.");
      return;
    }
    const ofertas = selecionadas.map((entrada, indice) => criarOfertaEspera(entrada, novoId("oferta-demo", estado.proximoNumero + indice), agora, rodada));
    setEstado((anterior) => ({ ...anterior, ofertas: [...anterior.ofertas, ...ofertas], proximoNumero: anterior.proximoNumero + ofertas.length }));
    setMensagem("Ofertas de uma hora criadas. Elas não reservam vagas nem cobram automaticamente.");
  }

  function aceitarOferta(ofertaId: string): string | null {
    const oferta = estado.ofertas.find((item) => item.id === ofertaId);
    if (!oferta || oferta.estado !== "ativa" || oferta.expiraEm <= agora) {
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
    const ocupadas = estado.reservas.filter((reserva) => reserva.experienciaId === experienciaId && (reserva.estado === "aguardando_pagamento" || reserva.estado === "em_reconciliacao" || reserva.estado === "confirmada")).reduce((total, reserva) => total + reserva.quantidade, 0);
    if (!Number.isFinite(capacidade) || capacidade < ocupadas) {
      setMensagem("A capacidade não pode ficar abaixo das vagas já ocupadas neste cenário.");
      return;
    }
    setEstado((anterior) => ({
      ...anterior,
      capacidades: { ...anterior.capacidades, [experienciaId]: Math.max(0, Math.floor(capacidade)) },
    }));
    setMensagem("Capacidade fictícia atualizada.");
  }

  function criarEvento(titulo: string, descricao: string) {
    const numero = estado.proximoNumero;
    const id = novoId("evento-demo", numero);
    const evento: EventoAdminDemo = {
      id,
      experienciaId: id,
      titulo,
      descricao,
      dataEvento: "2027-03-15",
      horario: "Sábado · 14h",
      local: "Espaço demonstrativo Artear",
      precoReais: 100,
      capacidade: 12,
      publicado: false,
      vendasSimuladas: false,
      blocos: [{ id: id + "-texto", tipo: "texto", titulo: "Apresentação", conteudo: descricao }],
    };
    setEstado((anterior) => ({ ...anterior, eventos: [...anterior.eventos, evento], capacidades: { ...anterior.capacidades, [id]: evento.capacidade }, proximoNumero: anterior.proximoNumero + 1 }));
    setMensagem("Novo evento criado como rascunho demonstrativo.");
  }

  function duplicarEvento(eventoId: string) {
    const original = estado.eventos.find((item) => item.id === eventoId);
    if (!original) return;
    const numero = estado.proximoNumero;
    const id = novoId("evento-demo", numero);
    const copia: EventoAdminDemo = {
      ...original,
      id,
      experienciaId: id,
      titulo: original.titulo + " — cópia",
      publicado: false,
      vendasSimuladas: false,
      blocos: original.blocos.map((bloco, indice) => ({ ...bloco, id: id + "-bloco-" + indice })),
    };
    setEstado((anterior) => ({ ...anterior, eventos: [...anterior.eventos, copia], capacidades: { ...anterior.capacidades, [id]: copia.capacidade }, proximoNumero: anterior.proximoNumero + 1 }));
    setMensagem("Evento duplicado como rascunho. Reservas, pagamentos, pessoas e check-ins não foram copiados.");
  }

  function atualizarEvento(eventoId: string, atualizacoes: Partial<Pick<EventoAdminDemo, "titulo" | "descricao" | "dataEvento" | "horario" | "local" | "precoReais" | "capacidade" | "publicado">>): boolean {
    const evento = estado.eventos.find((item) => item.id === eventoId);
    if (!evento) return false;
    const contemAlteracaoMaterial = ["dataEvento", "horario", "local", "precoReais", "capacidade"].some((campo) => campo in atualizacoes);
    if (contemAlteracaoMaterial && !podeEditarCampoMaterial(evento)) {
      setMensagem("Campos materiais bloqueados após a primeira venda simulada. Apenas correções textuais são permitidas.");
      return false;
    }
    setEstado((anterior) => ({
      ...anterior,
      eventos: anterior.eventos.map((item) => item.id === eventoId ? { ...item, ...atualizacoes } : item),
      capacidades: "capacidade" in atualizacoes ? { ...anterior.capacidades, [evento.experienciaId]: Math.max(0, atualizacoes.capacidade ?? evento.capacidade) } : anterior.capacidades,
    }));
    setMensagem("Evento atualizado no ambiente fictício.");
    return true;
  }

  function adicionarBloco(eventoId: string, bloco: Omit<BlocoEventoDemo, "id">) {
    setEstado((anterior) => ({
      ...anterior,
      eventos: anterior.eventos.map((item) => item.id === eventoId ? {
        ...item,
        blocos: [...item.blocos, { ...bloco, id: item.id + "-bloco-" + (item.blocos.length + 1) }],
      } : item),
    }));
    setMensagem("Bloco de conteúdo adicionado à prévia.");
  }

  function marcarVendaSimulada(eventoId: string) {
    setEstado((anterior) => ({
      ...anterior,
      eventos: anterior.eventos.map((item) => item.id === eventoId ? { ...item, vendasSimuladas: true } : item),
    }));
    setMensagem("Primeira venda fictícia registrada. Campos materiais foram bloqueados.");
  }

  const valor: ContextoDemonstracao = {
    estado,
    agora,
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

export function obterExperiencia(id: string) {
  return experiencias.find((experiencia) => experiencia.id === id);
}
