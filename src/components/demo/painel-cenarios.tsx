"use client";

import { useState } from "react";
import Link from "next/link";
import { useDemonstracao } from "@/demo/contexto";
import { vagasRestantes, type EstadoPagamentoDemo, type PapelDemo } from "@/domain/demonstracao";
import { AvisoSimulado, BotaoDemo, CabecalhoDemo, CartaoDemo, MensagemDemo } from "./elementos";

const rotulosPapeis: Record<PapelDemo, string> = {
  cliente: "Cliente",
  proprietaria: "Proprietária",
  financeiro: "Financeiro",
  checkin: "Operação de check-in",
};

export function PainelCenarios() {
  const {
    estado, agora, velocidade, mensagem, definirPapel, definirVelocidade,
    definirPagamento, resolverReconciliacao, alterarCapacidade, criarOfertas, reiniciar,
  } = useDemonstracao();
  const [experienciaId, setExperienciaId] = useState("flores-e-afeto");
  const [capacidade, setCapacidade] = useState("3");
  const [qtdOfertas, setQtdOfertas] = useState("1");
  const reservasAtivas = estado.reservas.filter((reserva) => reserva.estado === "aguardando_pagamento" || reserva.estado === "em_reconciliacao");

  function formatarRestante(expiraEm: number) {
    return Math.max(0, Math.ceil((expiraEm - agora) / 1000)) + " s";
  }

  if (estado.papel !== "proprietaria") return <main className="demo-pagina"><CabecalhoDemo secao="Acesso restrito" titulo={<>Laboratório de <em>cenários.</em></>} descricao="Entre como proprietária para controlar o ambiente demonstrativo." /><Link className="demo-botao demo-botao--principal" href="/login">Entrar como proprietária ↗</Link></main>;

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Laboratório de cenários" titulo={<>Teste os fluxos <em>por inteiro.</em></>} descricao="Controle os papéis, o relógio, as vagas e os resultados fictícios. Tudo fica em memória e pode ser reiniciado." />
      <div className="demo-grade demo-grade--metade">
        <CartaoDemo>
          <span className="demo-etiqueta">PAPEL ATUAL</span>
          <h2>{estado.papel ? rotulosPapeis[estado.papel] : "Visitante"}</h2>
          <label className="demo-campo">Trocar perfil de demonstração
            <select value={estado.papel} onChange={(evento) => definirPapel(evento.target.value as PapelDemo)}>
              {Object.entries(rotulosPapeis).map(([valor, nome]) => <option key={valor} value={valor}>{nome}</option>)}
            </select>
          </label>
          <div className="demo-acoes-linha">
            <Link className="demo-botao demo-botao--contorno" href="/login">Acessar login demo</Link>
            <Link className="demo-botao demo-botao--contorno" href="/minha-conta">Minha conta</Link>
          </div>
        </CartaoDemo>
        <CartaoDemo>
          <span className="demo-etiqueta">RELÓGIO ACELERADO</span>
          <h2>Tempo do cenário</h2>
          <p>{agora ? new Date(agora).toLocaleString("pt-BR") : "Inicializando relógio…"}</p>
          <div className="demo-velocidades">
            {[0, 1, 10, 60].map((valor) => <button key={valor} className={velocidade === valor ? "demo-chip demo-chip--ativo" : "demo-chip"} onClick={() => definirVelocidade(valor)} type="button">{valor === 0 ? "Pausado" : valor + "×"}</button>)}
          </div>
          <p className="demo-ajuda">A 60×, um minuto real avança uma hora simulada. Holds e ofertas expiram pelo relógio deste painel.</p>
          <BotaoDemo variante="perigo" onClick={reiniciar}>Reiniciar todos os cenários</BotaoDemo>
        </CartaoDemo>
      </div>

      <section className="demo-secao">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">CAPACIDADE</span><h2>Abrir ou fechar vagas</h2></div></div>
        <CartaoDemo>
          <div className="demo-grade-campos">
            <label className="demo-campo">Experiência
              <select value={experienciaId} onChange={(evento) => setExperienciaId(evento.target.value)}>
                {estado.eventos.map((evento) => <option key={evento.id} value={evento.experienciaId}>{evento.titulo}</option>)}
              </select>
            </label>
            <label className="demo-campo">Capacidade total fictícia
              <input type="number" min="0" max="200" value={capacidade} onChange={(evento) => setCapacidade(evento.target.value)} />
            </label>
          </div>
          <div className="demo-acoes-linha">
            <BotaoDemo onClick={() => alterarCapacidade(experienciaId, Number(capacidade))}>Aplicar capacidade</BotaoDemo>
            <strong className="demo-destaque">Capacidade: {estado.capacidades[experienciaId] ?? 0} · Disponíveis: {vagasRestantes(estado, experienciaId)}</strong>
          </div>
        </CartaoDemo>
      </section>

      <section className="demo-secao">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">PAGAMENTOS</span><h2>Forçar estados do provedor fictício</h2></div><span>{reservasAtivas.length} reserva(s) em aberto</span></div>
        {reservasAtivas.length === 0 ? <CartaoDemo><p>Crie uma reserva pela experiência para testar os estados de pagamento.</p><Link className="demo-link" href="/experiencias">Abrir catálogo ↗</Link></CartaoDemo> : reservasAtivas.map((reserva) => (
          <CartaoDemo key={reserva.id} className="demo-reserva-linha">
            <div><span className="demo-etiqueta">{reserva.id}</span><h3>{reserva.experienciaId}</h3><p>{reserva.quantidade} ingresso(s) · expira em {formatarRestante(reserva.expiraEm)}</p></div>
            <span className={"demo-status demo-status--" + reserva.estado}>{reserva.estado.replaceAll("_", " ")}</span>
            {reserva.estado === "em_reconciliacao" ? (
              <div className="demo-acoes-linha">
                <BotaoDemo onClick={() => resolverReconciliacao(reserva.id, true)}>Confirmar pago</BotaoDemo>
                <BotaoDemo variante="contorno" onClick={() => resolverReconciliacao(reserva.id, false)}>Confirmar não pago</BotaoDemo>
              </div>
            ) : (
              <div className="demo-acoes-linha">
                {(["aprovado", "pendente", "falhou", "expirado", "inconclusivo"] as EstadoPagamentoDemo[]).map((status) => <button className="demo-chip" key={status} type="button" onClick={() => definirPagamento(reserva.id, status)}>{status}</button>)}
              </div>
            )}
          </CartaoDemo>
        ))}
      </section>

      <section className="demo-secao">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">LISTA FIFO</span><h2>Gerar oportunidades</h2></div></div>
        <CartaoDemo>
          <div className="demo-grade-campos">
            <label className="demo-campo">Experiência esgotada
              <select value={experienciaId} onChange={(evento) => setExperienciaId(evento.target.value)}>
                {estado.eventos.map((evento) => <option key={evento.id} value={evento.experienciaId}>{evento.titulo}</option>)}
              </select>
            </label>
            <label className="demo-campo">Quantidade de ofertas
              <input type="number" min="1" max="10" value={qtdOfertas} onChange={(evento) => setQtdOfertas(evento.target.value)} />
            </label>
          </div>
          <BotaoDemo onClick={() => criarOfertas(experienciaId, Number(qtdOfertas))}>Criar ofertas por uma hora (demo)</BotaoDemo>
          <p className="demo-ajuda">A fila é ordenada por entrada. Nenhuma oferta retém vaga ou inicia cobrança.</p>
          <div className="demo-lista-ofertas">{estado.ofertas.map((oferta) => <div key={oferta.id}><strong>{oferta.id}</strong><span className={"demo-status demo-status--" + oferta.estado}>{oferta.estado}</span><small>Expira: {formatarRestante(oferta.expiraEm)}</small></div>)}</div>
        </CartaoDemo>
      </section>

      <section className="demo-secao">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">CHECK-IN</span><h2>Teste o leitor fictício</h2></div></div>
        <CartaoDemo>
          <p>Os códigos aparecem depois de um pagamento simulado como aprovado.</p>
          {estado.ingressos.map((ingresso) => <div className="demo-ticket-linha" key={ingresso.id}><span>{ingresso.nomeParticipante}</span><code>{ingresso.codigo}</code><Link className="demo-link" href="/admin/checkin">Abrir check-in ↗</Link></div>)}
          <Link className="demo-link" href="/admin/checkin">Ir para operação de check-in ↗</Link>
        </CartaoDemo>
      </section>
      <MensagemDemo texto={mensagem} />
      <AvisoSimulado />
    </main>
  );
}
