"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CLIENTE_DEMO_ID } from "@/domain/demonstracao";
import { useDemonstracao } from "@/demo/contexto";
import { AvisoSimulado, BotaoDemo, CabecalhoDemo, CartaoDemo, EstadoVazioDemo, MensagemDemo } from "./elementos";

export function TelaConta() {
  const { estado, cancelarIngresso, substituirParticipante, mensagem, limparMensagem } = useDemonstracao();
  const roteador = useRouter();
  useEffect(() => {
    if (estado.papel !== "cliente") roteador.replace("/login?returnTo=%2Fminha-conta");
  }, [estado.papel, roteador]);
  const [sessoesAtivas, setSessoesAtivas] = useState(2);
  const [avisos, setAvisos] = useState(true);
  const [novidades, setNovidades] = useState(false);
  const minhasReservas = estado.reservas.filter((reserva) => reserva.clienteId === CLIENTE_DEMO_ID);
  const idsDasMinhasReservas = new Set(minhasReservas.map((reserva) => reserva.id));
  const meusIngressos = estado.ingressos.filter((ingresso) => idsDasMinhasReservas.has(ingresso.reservaId));
  if (estado.papel !== "cliente") return <main className="demo-pagina"><CabecalhoDemo secao="Acesso necessário" titulo="Entre na conta cliente." /></main>;

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Área do cliente" titulo={<>Seu espaço para <em>continuar.</em></>} descricao="Conta, histórico, ingressos e preferências são mantidos apenas na memória desta demonstração." />
      <div className="demo-kpis">
        <div><strong>{minhasReservas.length}</strong><span>reservas de teste</span></div>
        <div><strong>{meusIngressos.length}</strong><span>ingressos fictícios</span></div>
        <div><strong>{minhasReservas.filter((item) => item.estado === "confirmada").length}</strong><span>confirmações simuladas</span></div>
      </div>
      <section className="demo-secao">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">HISTÓRICO</span><h2>Minhas experiências</h2></div><Link className="demo-link" href="/experiencias">Explorar novas ↗</Link></div>
        {minhasReservas.length === 0 ? (
          <EstadoVazioDemo titulo="Sua próxima experiência começa aqui." texto="Ainda não há reservas neste cenário. Escolha uma oficina para testar a jornada." />
        ) : minhasReservas.map((reserva) => (
          <CartaoDemo key={reserva.id} className="demo-reserva-linha">
            <div><span className="demo-etiqueta">{reserva.id}</span><h3>{reserva.experienciaId}</h3><p>{reserva.quantidade} ingresso(s) · {new Date(reserva.inicioSessao).toLocaleDateString("pt-BR")}</p></div>
            <span className={"demo-status demo-status--" + reserva.estado}>{reserva.estado.replaceAll("_", " ")}</span>
            <Link className="demo-link" href={reserva.estado === "confirmada" ? "/confirmacao/" + reserva.id : "/pagamento/" + reserva.id}>Abrir detalhes ↗</Link>
          </CartaoDemo>
        ))}
      </section>
      <section className="demo-secao">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">TICKETS</span><h2>Ingressos individuais</h2></div></div>
        {meusIngressos.length === 0 ? <EstadoVazioDemo titulo="Nenhum ingresso emitido." texto="Aprove uma cobrança simulada para gerar um ingresso por pessoa." /> : (
          <div className="demo-lista-tickets">
            {meusIngressos.map((ingresso) => (
              <CartaoDemo key={ingresso.id} className="demo-ticket-linha">
                <div><strong>{ingresso.nomeParticipante}</strong><small>{ingresso.codigo}</small></div>
                <span className={"demo-status demo-status--" + ingresso.estado}>{ingresso.estado}</span>
                {ingresso.reembolsoSimulado === "concluido" && <small>Reembolso integral deste ingresso concluído no cenário fictício.</small>}
                {ingresso.estado === "valido" && <div className="demo-acoes-linha">
                  <BotaoDemo variante="contorno" onClick={() => { limparMensagem(); substituirParticipante(ingresso.id, false); }}>Substituir por adulto fictício</BotaoDemo>
                  <BotaoDemo variante="contorno" onClick={() => { limparMensagem(); cancelarIngresso(ingresso.id); }}>Cancelar ingresso</BotaoDemo>
                </div>}
              </CartaoDemo>
            ))}
          </div>
        )}
      </section>
      <section className="demo-grade demo-grade--metade">
        <CartaoDemo>
          <span className="demo-etiqueta">PREFERÊNCIAS</span><h2>Comunicações</h2>
          <label className="demo-chave"><input type="checkbox" checked={avisos} onChange={(evento) => setAvisos(evento.target.checked)} /> Avisos sobre reservas (simulado)</label>
          <label className="demo-chave"><input type="checkbox" checked={novidades} onChange={(evento) => setNovidades(evento.target.checked)} /> Novidades e conteúdo (desativado por padrão)</label>
          <p className="demo-ajuda">Nenhuma mensagem será enviada. As escolhas desaparecem ao reiniciar.</p>
        </CartaoDemo>
        <CartaoDemo>
          <span className="demo-etiqueta">SEGURANÇA DA CONTA</span><h2>Sessões e dispositivos</h2>
          <p>{sessoesAtivas} sessões fictícias ativas neste cenário.</p>
          <BotaoDemo variante="contorno" onClick={() => setSessoesAtivas(1)} disabled={sessoesAtivas === 1}>Revogar outras sessões (demo)</BotaoDemo>
        </CartaoDemo>
      </section>
      <MensagemDemo texto={mensagem} />
      <AvisoSimulado />
    </main>
  );
}
