"use client";

import { useState } from "react";
import Link from "next/link";
import { useDemonstracao } from "@/demo/contexto";
import type { BlocoEventoDemo } from "@/domain/demonstracao";
import { AvisoSimulado, BotaoDemo, CabecalhoDemo, CartaoDemo, MensagemDemo } from "./elementos";

export function EditorEventos() {
  const { estado, criarEvento, duplicarEvento, atualizarEvento, adicionarBloco, marcarVendaSimulada, mensagem } = useDemonstracao();
  const [eventoSelecionado, setEventoSelecionado] = useState(estado.eventos[0]?.id ?? "");
  const [tituloNovo, setTituloNovo] = useState("");
  const [descricaoNova, setDescricaoNova] = useState("");
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [tipoBloco, setTipoBloco] = useState<BlocoEventoDemo["tipo"]>("texto");
  const [tituloBloco, setTituloBloco] = useState("");
  const [conteudoBloco, setConteudoBloco] = useState("");
  const [previsualizacao, setPrevisualizacao] = useState<"desktop" | "mobile">("desktop");
  const evento = estado.eventos.find((item) => item.id === eventoSelecionado);

  if (estado.papel !== "proprietaria") {
    return <main className="demo-pagina"><CabecalhoDemo secao="Acesso restrito" titulo={<>Editor de <em>eventos.</em></>} descricao="Somente o perfil de proprietária pode criar, editar ou publicar eventos na demonstração." /><Link className="demo-botao demo-botao--principal" href="/login">Selecionar perfil de proprietária ↗</Link></main>;
  }

  function selecionar(id: string) {
    setEventoSelecionado(id);
    const selecionado = estado.eventos.find((item) => item.id === id);
    setTitulo(selecionado?.titulo ?? "");
    setDescricao(selecionado?.descricao ?? "");
  }

  function salvarTexto() {
    if (!evento) return;
    atualizarEvento(evento.id, { titulo, descricao });
  }

  function criarNovo() {
    if (!tituloNovo.trim()) return;
    criarEvento(tituloNovo.trim(), descricaoNova.trim() || "Descrição fictícia do novo encontro.");
    setTituloNovo("");
    setDescricaoNova("");
  }

  function adicionar() {
    if (!evento || !tituloBloco.trim()) return;
    adicionarBloco(evento.id, { tipo: tipoBloco, titulo: tituloBloco.trim(), conteudo: conteudoBloco.trim() });
    setTituloBloco("");
    setConteudoBloco("");
  }

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Administração · Editor visual" titulo={<>Dê forma às <em>experiências.</em></>} descricao="Editor demonstrativo em memória com blocos de texto, imagem, galeria, chamada, detalhes, parceiro e ação." />
      <div className="demo-grade demo-grade--metade">
        <CartaoDemo>
          <span className="demo-etiqueta">CRIAR EVENTO</span>
          <label className="demo-campo">Título<input value={tituloNovo} onChange={(evento) => setTituloNovo(evento.target.value)} placeholder="Nome fictício da experiência" /></label>
          <label className="demo-campo">Descrição<textarea value={descricaoNova} onChange={(evento) => setDescricaoNova(evento.target.value)} rows={3} placeholder="Apresentação do evento" /></label>
          <BotaoDemo onClick={criarNovo} disabled={!tituloNovo.trim()}>Criar rascunho ↗</BotaoDemo>
        </CartaoDemo>
        <CartaoDemo>
          <span className="demo-etiqueta">SELECIONAR EVENTO</span>
          <label className="demo-campo">Evento
            <select value={eventoSelecionado} onChange={(evento) => selecionar(evento.target.value)}>
              {estado.eventos.map((item) => <option key={item.id} value={item.id}>{item.titulo}</option>)}
            </select>
          </label>
          {evento && <div className="demo-acoes-linha"><BotaoDemo variante="contorno" onClick={() => duplicarEvento(evento.id)}>Duplicar como rascunho</BotaoDemo><BotaoDemo variante="contorno" onClick={() => marcarVendaSimulada(evento.id)}>Simular primeira venda</BotaoDemo></div>}
        </CartaoDemo>
      </div>
      {evento && (
        <>
          <section className="demo-secao">
            <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">CONTEÚDO E REGRAS</span><h2>Editar evento</h2></div><span className={evento.vendasSimuladas ? "demo-status demo-status--bloqueado" : "demo-status demo-status--valido"}>{evento.vendasSimuladas ? "campos materiais bloqueados" : "rascunho editável"}</span></div>
            <CartaoDemo>
              <div className="demo-grade-campos">
                <label className="demo-campo">Título<input value={titulo} onChange={(e) => setTitulo(e.target.value)} /></label>
                <label className="demo-campo">Descrição<textarea rows={3} value={descricao} onChange={(e) => setDescricao(e.target.value)} /></label>
              </div>
              <BotaoDemo onClick={salvarTexto}>Salvar correção textual</BotaoDemo>
              <div className="demo-grade-campos demo-grade-campos--materiais">
                <label className="demo-campo">Data<input type="date" value={evento.dataEvento} disabled={evento.vendasSimuladas} onChange={(e) => atualizarEvento(evento.id, { dataEvento: e.target.value })} /></label>
                <label className="demo-campo">Horário<input value={evento.horario} disabled={evento.vendasSimuladas} onChange={(e) => atualizarEvento(evento.id, { horario: e.target.value })} /></label>
                <label className="demo-campo">Local<input value={evento.local} disabled={evento.vendasSimuladas} onChange={(e) => atualizarEvento(evento.id, { local: e.target.value })} /></label>
                <label className="demo-campo">Preço fictício (R$)<input type="number" min="0" value={evento.precoReais} disabled={evento.vendasSimuladas} onChange={(e) => atualizarEvento(evento.id, { precoReais: Number(e.target.value) })} /></label>
                <label className="demo-campo">Capacidade<input type="number" min="0" value={evento.capacidade} disabled={evento.vendasSimuladas} onChange={(e) => atualizarEvento(evento.id, { capacidade: Number(e.target.value) })} /></label>
              </div>
              <div className="demo-acoes-linha"><BotaoDemo variante="contorno" disabled={evento.vendasSimuladas} onClick={() => atualizarEvento(evento.id, { publicado: !evento.publicado })}>{evento.publicado ? "Despublicar demo" : "Publicar demo"}</BotaoDemo><span className="demo-ajuda">Publicação não abre vendas reais.</span></div>
            </CartaoDemo>
          </section>
          <section className="demo-secao">
            <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">EDITOR POR BLOCOS</span><h2>Montar a página</h2></div></div>
            <CartaoDemo>
              <div className="demo-grade-campos">
                <label className="demo-campo">Tipo de bloco<select value={tipoBloco} onChange={(e) => setTipoBloco(e.target.value as BlocoEventoDemo["tipo"])}>{["texto", "imagem", "galeria", "chamada", "detalhes", "parceiro", "acao"].map((tipo) => <option key={tipo} value={tipo}>{tipo}</option>)}</select></label>
                <label className="demo-campo">Título do bloco<input value={tituloBloco} onChange={(e) => setTituloBloco(e.target.value)} /></label>
              </div>
              <label className="demo-campo">Conteúdo ou referência fictícia<textarea rows={2} value={conteudoBloco} onChange={(e) => setConteudoBloco(e.target.value)} /></label>
              <BotaoDemo onClick={adicionar} disabled={!tituloBloco.trim()}>Adicionar bloco</BotaoDemo>
              <div className="demo-blocos">{evento.blocos.map((bloco) => <article key={bloco.id}><span>{bloco.tipo}</span><strong>{bloco.titulo}</strong><p>{bloco.conteudo}</p></article>)}</div>
            </CartaoDemo>
          </section>
          <section className="demo-secao">
            <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">PRÉ-VISUALIZAÇÃO</span><h2>Veja antes de publicar</h2></div><div className="demo-acoes-linha"><button type="button" className={previsualizacao === "desktop" ? "demo-chip demo-chip--ativo" : "demo-chip"} onClick={() => setPrevisualizacao("desktop")}>Desktop</button><button type="button" className={previsualizacao === "mobile" ? "demo-chip demo-chip--ativo" : "demo-chip"} onClick={() => setPrevisualizacao("mobile")}>Mobile</button></div></div>
            <div className={"demo-preview demo-preview--" + previsualizacao}><div className="demo-preview__faixa">ARTEAR CLUB · AMBIENTE FICTÍCIO</div><div className="demo-preview__conteudo"><span className="demo-etiqueta">EXPERIÊNCIA CRIATIVA</span><h2>{evento.titulo}</h2><p>{evento.descricao}</p>{evento.blocos.map((bloco) => <article key={bloco.id}><small>{bloco.tipo}</small><h3>{bloco.titulo}</h3><p>{bloco.conteudo}</p></article>)}</div></div>
          </section>
        </>
      )}
      <MensagemDemo texto={mensagem} /><AvisoSimulado />
    </main>
  );
}
