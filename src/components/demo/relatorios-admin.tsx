"use client";

import { useDemonstracao } from "@/demo/contexto";
import { formatarMoeda } from "@/domain/formatacao";
import { CabecalhoDemo, CartaoDemo, AvisoSimulado } from "./elementos";

export function RelatoriosAdmin() {
  const { estado } = useDemonstracao();
  if (estado.papel !== "proprietaria" && estado.papel !== "financeiro") {
    return <main className="demo-pagina"><CabecalhoDemo secao="Acesso restrito" titulo={<>Relatórios <em>administrativos.</em></>} descricao="Entre como proprietária ou financeiro para acessar indicadores fictícios." /></main>;
  }
  const aprovadas = estado.reservas.filter((item) => item.estado === "confirmada");
  const canceladas = estado.ingressos.filter((item) => item.estado === "cancelado").length;
  const totalBruto = aprovadas.reduce((soma, item) => soma + item.totalCentavos, 0);
  const reembolsos = estado.ingressos.filter((item) => item.estado === "cancelado").reduce((soma, item) => soma + item.valorCentavos, 0);
  const total = Math.max(0, totalBruto - reembolsos);
  const linhas = estado.eventos.map((evento) => {
    const reservas = estado.reservas.filter((item) => item.experienciaId === evento.experienciaId && item.estado === "confirmada");
    return { nome: evento.titulo, quantidade: reservas.reduce((soma, item) => soma + item.quantidade, 0), valor: reservas.reduce((soma, item) => soma + item.totalCentavos, 0) };
  });

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Administração · Relatórios" titulo={<>Números para <em>acompanhar.</em></>} descricao="Indicadores calculados exclusivamente a partir de dados sintéticos desta sessão." />
      <div className="demo-kpis">
        <div><strong>{formatarMoeda(total / 100)}</strong><span>total líquido demonstrativo</span></div>
        <div><strong>{formatarMoeda(reembolsos / 100)}</strong><span>reembolsos fictícios</span></div>
        <div><strong>{aprovadas.length}</strong><span>reservas confirmadas</span></div>
        <div><strong>{canceladas}</strong><span>ingressos cancelados</span></div>
        <div><strong>{estado.ingressos.filter((item) => item.estado === "utilizado").length}</strong><span>check-ins demonstrativos</span></div>
      </div>
      <section className="demo-secao">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">POR EXPERIÊNCIA</span><h2>Resumo sintético</h2></div></div>
        {linhas.map((linha) => <CartaoDemo key={linha.nome} className="demo-reserva-linha"><strong>{linha.nome}</strong><span>{linha.quantidade} ingresso(s)</span><strong>{formatarMoeda(linha.valor / 100)}</strong></CartaoDemo>)}
      </section>
      <CartaoDemo><span className="demo-etiqueta">INTERPRETAÇÃO</span><h2>Relatório sem margem ou lucro</h2><p>O protótipo não registra custos completos, taxas reais, liquidação, estornos reais ou despesas. Portanto, não calcula lucro, margem ou saldo financeiro.</p></CartaoDemo>
      <AvisoSimulado />
    </main>
  );
}
