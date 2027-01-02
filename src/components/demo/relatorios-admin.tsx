"use client";

import { useState } from "react";
import { useDemonstracao } from "@/demo/contexto";
import { calcularRelatorioDemo, gerarCsvRelatorioDemo } from "@/domain/demonstracao";
import { formatarMoeda } from "@/domain/formatacao";
import { CabecalhoDemo, CartaoDemo, AvisoSimulado, BotaoDemo } from "./elementos";

export function RelatoriosAdmin() {
  const { estado } = useDemonstracao();
  const [de, setDe] = useState("");
  const [ate, setAte] = useState("");
  const [eventoId, setEventoId] = useState("todos");

  if (estado.papel !== "proprietaria" && estado.papel !== "financeiro") {
    return <main className="demo-pagina"><CabecalhoDemo secao="Acesso restrito" titulo={<>Relatórios <em>administrativos.</em></>} descricao="Entre como proprietária ou financeiro para acessar indicadores fictícios." /></main>;
  }

  const relatorio = calcularRelatorioDemo(estado, {
    de: de || undefined,
    ate: ate || undefined,
    eventoId: eventoId === "todos" ? undefined : eventoId,
  });

  function exportarCsv() {
    const conteudo = gerarCsvRelatorioDemo(relatorio);
    const arquivo = new Blob([conteudo], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement("a");
    link.href = url;
    link.download = "artear-relatorio-demo.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Administração · Relatórios" titulo={<>Números para <em>acompanhar.</em></>} descricao="Indicadores demonstrativos calculados a partir de reservas, ingressos e fila. Nenhum dado pessoal é exportado." />
      <CartaoDemo>
        <span className="demo-etiqueta">FILTROS DO RELATÓRIO</span>
        <div className="demo-grade-campos">
          <label className="demo-campo">De<input type="date" value={de} onChange={(e) => setDe(e.target.value)} /></label>
          <label className="demo-campo">Até<input type="date" value={ate} onChange={(e) => setAte(e.target.value)} /></label>
          <label className="demo-campo">Evento<select value={eventoId} onChange={(e) => setEventoId(e.target.value)}>
            <option value="todos">Todos os eventos</option>
            {estado.eventos.map((evento) => <option key={evento.id} value={evento.id}>{evento.titulo}</option>)}
          </select></label>
        </div>
        <div className="demo-acoes-linha">
          <BotaoDemo variante="contorno" onClick={() => { setDe(""); setAte(""); setEventoId("todos"); }}>Limpar filtros</BotaoDemo>
          <BotaoDemo onClick={exportarCsv}>Exportar CSV ↗</BotaoDemo>
        </div>
      </CartaoDemo>

      <div className="demo-kpis">
        <div><strong>{relatorio.ingressosVendidos}</strong><span>ingressos ativos vendidos</span></div>
        <div><strong>{relatorio.reservasConfirmadas}</strong><span>reservas confirmadas</span></div>
        <div><strong>{relatorio.cancelamentos}</strong><span>ingressos cancelados</span></div>
        <div><strong>{relatorio.ocupacaoPercentual.toFixed(1)}%</strong><span>ocupação atual</span></div>
        <div><strong>{relatorio.vagasRestantes}</strong><span>vagas restantes</span></div>
        <div><strong>{relatorio.listaEspera}</strong><span>na lista de espera</span></div>
      </div>

      <div className="demo-grade demo-grade--metade">
        <CartaoDemo>
          <span className="demo-etiqueta">VENDAS CONFIRMADAS</span>
          <h2>{formatarMoeda(relatorio.valorBrutoCentavos / 100)}</h2>
          <p>Valor bruto atribuído aos ingressos originalmente confirmados, inclusive os posteriormente cancelados.</p>
        </CartaoDemo>
        <CartaoDemo>
          <span className="demo-etiqueta">REEMBOLSOS CONCLUÍDOS</span>
          <h2>{formatarMoeda(relatorio.reembolsosCentavos / 100)}</h2>
          <p>Valores de reembolso registrados separadamente. Reembolso parcial usa o valor efetivamente registrado por ingresso.</p>
        </CartaoDemo>
      </div>

      <section className="demo-secao">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">POR EVENTO</span><h2>Indicadores operacionais e financeiros</h2></div></div>
        {relatorio.linhas.length === 0 ? <CartaoDemo><p>Nenhum evento corresponde aos filtros selecionados.</p></CartaoDemo> : relatorio.linhas.map((linha) => (
          <CartaoDemo key={linha.eventoId} className="demo-reserva-linha">
            <div><strong>{linha.nomeEvento}</strong><small>{linha.ocupacaoPercentual.toFixed(1)}% de ocupação · {linha.vagasRestantes} vaga(s) restantes</small></div>
            <span>{linha.ingressosVendidos} ativos · {linha.reservasConfirmadas} reservas</span>
            <span>{linha.cancelamentos} cancelamentos</span>
            <strong>{formatarMoeda(linha.valorBrutoCentavos / 100)} bruto</strong>
            <span>{formatarMoeda(linha.reembolsosCentavos / 100)} reembolsado</span>
            <span>{linha.listaEspera} na espera</span>
          </CartaoDemo>
        ))}
      </section>

      <CartaoDemo>
        <span className="demo-etiqueta">CRITÉRIO CONTÁBIL</span>
        <h2>Sem lucro ou margem</h2>
        <p>O protótipo não registra custos completos, taxas efetivas, liquidação ou despesas. Valores brutos e reembolsos são mostrados separadamente; não são apresentados lucro, margem ou saldo financeiro.</p>
      </CartaoDemo>
      <AvisoSimulado />
    </main>
  );
}
