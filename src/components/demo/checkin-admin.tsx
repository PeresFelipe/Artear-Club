"use client";

import { useState } from "react";
import Link from "next/link";
import { useDemonstracao } from "@/demo/contexto";
import { AvisoSimulado, BotaoDemo, CabecalhoDemo, CartaoDemo, MensagemDemo } from "./elementos";

export function CheckinAdmin() {
  const { estado, registrarCheckin, mensagem, limparMensagem } = useDemonstracao();
  const [codigo, setCodigo] = useState("");
  const [resultado, setResultado] = useState("");

  if (estado.papel !== "checkin" && estado.papel !== "proprietaria") {
    return <main className="demo-pagina"><CabecalhoDemo secao="Permissão necessária" titulo={<>Acesso de <em>check-in.</em></>} descricao="Entre como operação de check-in ou proprietária no login demonstrativo." /><Link className="demo-botao demo-botao--principal" href="/login">Trocar perfil ↗</Link></main>;
  }

  function validar() {
    limparMensagem();
    const sucesso = registrarCheckin(codigo);
    setResultado(sucesso ? "Check-in aceito neste cenário." : "Não foi possível aceitar o check-in. Confira o código e o estado.");
  }

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Administração · Presença" titulo={<>Receba cada pessoa <em>com cuidado.</em></>} descricao="A lista e o leitor usam a mesma validação de ingresso. Apenas um check-in pode ser aceito por ticket." />
      <div className="demo-grade demo-grade--metade">
        <CartaoDemo>
          <span className="demo-etiqueta">LEITOR MANUAL</span><h2>Validar código de ingresso</h2>
          <label className="demo-campo">Código fictício<input autoComplete="off" value={codigo} onChange={(evento) => setCodigo(evento.target.value.toUpperCase())} placeholder="DEMO-XXXXXXXX" /></label>
          <BotaoDemo onClick={validar} disabled={!codigo.trim()}>Validar e registrar presença</BotaoDemo>
          {resultado && <p className="demo-mensagem" role="status">{resultado}</p>}
          <MensagemDemo texto={mensagem} />
          <AvisoSimulado>Não abra a câmera nem use QR real. O desenho no ingresso é inválido para entrada.</AvisoSimulado>
        </CartaoDemo>
        <CartaoDemo>
          <span className="demo-etiqueta">CENÁRIOS DISPONÍVEIS</span><h2>Ingressos do cenário</h2>
          {estado.ingressos.length === 0 ? <p>Nenhum ingresso ainda. Aprove um pagamento fictício para emitir tickets.</p> : estado.ingressos.map((ingresso) => (
            <button className="demo-codigo-ticket" type="button" key={ingresso.id} onClick={() => setCodigo(ingresso.codigo)}>
              <span><strong>{ingresso.nomeParticipante}</strong><small>{ingresso.codigo}</small></span>
              <em>{ingresso.estado}</em>
            </button>
          ))}
        </CartaoDemo>
      </div>
      <section className="demo-secao">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">PRESENÇAS</span><h2>Registro de check-ins</h2></div><span>{estado.ingressos.filter((item) => item.estado === "utilizado").length} aceito(s)</span></div>
        {estado.ingressos.filter((item) => item.estado === "utilizado").map((ingresso) => <CartaoDemo key={ingresso.id} className="demo-reserva-linha"><strong>{ingresso.nomeParticipante}</strong><span>{ingresso.codigo}</span><span className="demo-status demo-status--valido">presença registrada</span></CartaoDemo>)}
      </section>
    </main>
  );
}
