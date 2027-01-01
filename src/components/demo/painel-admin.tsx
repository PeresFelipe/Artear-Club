"use client";

import Link from "next/link";
import { useState } from "react";
import { useDemonstracao } from "@/demo/contexto";
import { formatarMoeda } from "@/domain/formatacao";
import { AvisoSimulado, CabecalhoDemo, CartaoDemo, MensagemDemo } from "./elementos";

export function PainelAdmin() {
  const { estado, definirPapel, mensagem } = useDemonstracao();
  const [aba, setAba] = useState<"operacao" | "financeiro">("operacao");
  const abaVisivel = estado.papel === "financeiro" ? "financeiro" : aba;
  const confirmadas = estado.reservas.filter((item) => item.estado === "confirmada");
  const totalBruto = confirmadas.reduce((soma, reserva) => soma + reserva.totalCentavos, 0);
  const reembolsos = estado.ingressos.filter((item) => item.estado === "cancelado").reduce((soma, item) => soma + item.valorCentavos, 0);
  const total = Math.max(0, totalBruto - reembolsos);
  const ingressos = estado.ingressos.length;

  if (estado.papel === "checkin") {
    return <main className="demo-pagina"><CabecalhoDemo secao="Acesso limitado" titulo={<>Operação de <em>entrada.</em></>} descricao="O perfil de check-in não acessa dados financeiros ou configurações." /><CartaoDemo><Link className="demo-botao demo-botao--principal" href="/admin/checkin">Abrir leitor de check-in ↗</Link></CartaoDemo></main>;
  }

  if (estado.papel === "cliente") {
    return <main className="demo-pagina"><CabecalhoDemo secao="Acesso restrito" titulo={<>Entre na área de <em>administração.</em></>} descricao="Escolha o perfil de proprietária ou financeiro para continuar." /><Link className="demo-botao demo-botao--principal" href="/login">Selecionar perfil ↗</Link></main>;
  }

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Administração demonstrativa" titulo={<>Visão geral do <em>Artear.</em></>} descricao="Indicadores gerados a partir de reservas e pagamentos fictícios. Nenhuma operação comercial está ativa." />
      <div className="demo-admin-abas">
        {estado.papel === "proprietaria" && <button className={abaVisivel === "operacao" ? "demo-chip demo-chip--ativo" : "demo-chip"} onClick={() => setAba("operacao")} type="button">Operação</button>}
        <button className={abaVisivel === "financeiro" ? "demo-chip demo-chip--ativo" : "demo-chip"} onClick={() => setAba("financeiro")} type="button">Financeiro demonstrativo</button>
      </div>
      {abaVisivel === "operacao" ? (
        <>
          <div className="demo-kpis">
            <div><strong>{estado.eventos.length}</strong><span>eventos no catálogo</span></div>
            <div><strong>{estado.reservas.length}</strong><span>reservas fictícias</span></div>
            <div><strong>{ingressos}</strong><span>ingressos emitidos</span></div>
            <div><strong>{estado.ofertas.filter((item) => item.estado === "ativa").length}</strong><span>ofertas ativas</span></div>
          </div>
          <section className="demo-secao">
            <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">FERRAMENTAS</span><h2>Operação do evento</h2></div></div>
            <div className="demo-grade demo-grade--metade">
              <CartaoDemo><h3>Eventos e conteúdo</h3><p>Crie, duplique, personalize e pré-visualize páginas de evento.</p><Link className="demo-botao demo-botao--principal" href="/admin/eventos">Abrir editor visual ↗</Link></CartaoDemo>
              <CartaoDemo><h3>Participantes e presença</h3><p>Validar ingresso fictício pela lista ou código manual.</p><Link className="demo-botao demo-botao--principal" href="/admin/checkin">Abrir check-in ↗</Link></CartaoDemo>
              <CartaoDemo><h3>Relatórios</h3><p>Consultar vendas e ocupação simuladas.</p><Link className="demo-botao demo-botao--contorno" href="/admin/relatorios">Ver relatórios ↗</Link></CartaoDemo>
              <CartaoDemo><h3>Cenários de teste</h3><p>Controlar pagamento, capacidade, relógio e lista de espera.</p><Link className="demo-botao demo-botao--contorno" href="/demonstracao">Abrir laboratório ↗</Link></CartaoDemo>
            </div>
          </section>
        </>
      ) : (
        <>
          <div className="demo-kpis">
            <div><strong>{formatarMoeda(total / 100)}</strong><span>total líquido demonstrativo</span></div>
            <div><strong>{formatarMoeda(reembolsos / 100)}</strong><span>reembolsos fictícios</span></div>
            <div><strong>{confirmadas.length}</strong><span>pagamentos simulados aprovados</span></div>
            <div><strong>{estado.reservas.filter((item) => item.estado === "em_reconciliacao").length}</strong><span>em reconciliação</span></div>
          </div>
          <section className="demo-secao">
            <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">CONCILIAÇÃO</span><h2>Estados de pagamento</h2></div></div>
            {estado.reservas.map((reserva) => <CartaoDemo key={reserva.id} className="demo-reserva-linha"><div><strong>{reserva.id}</strong><p>{reserva.experienciaId}</p></div><span className={"demo-status demo-status--" + reserva.pagamento}>Pagamento simulado {reserva.pagamento}</span><strong>{formatarMoeda(reserva.totalCentavos / 100)}</strong></CartaoDemo>)}
          </section>
        </>
      )}
      {estado.papel === "proprietaria" && <CartaoDemo className="demo-rodape-admin"><span className="demo-etiqueta">PERFIL DE ACESSO</span><p>Proprietária pode alternar perfis para testar restrições de acesso.</p><label className="demo-campo">Visualizar como<select value={estado.papel} onChange={(evento) => definirPapel(evento.target.value as "proprietaria" | "financeiro")}><option value="proprietaria">Proprietária</option><option value="financeiro">Financeiro</option></select></label></CartaoDemo>}
      <MensagemDemo texto={mensagem} /><AvisoSimulado />
    </main>
  );
}
