"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CLIENTE_DEMO_ID, podeClienteAcessarReserva } from "@/domain/demonstracao";
import { useDemonstracao } from "@/demo/contexto";
import type { EstadoPagamentoDemo } from "@/domain/demonstracao";
import { formatarMoeda } from "@/domain/formatacao";
import { AvisoSimulado, BotaoDemo, CabecalhoDemo, CartaoDemo, MensagemDemo } from "./elementos";

const cenarios: { estado: EstadoPagamentoDemo; rotulo: string; descricao: string }[] = [
  { estado: "aprovado", rotulo: "Simular aprovação", descricao: "Confirma a reserva e emite ingressos fictícios." },
  { estado: "pendente", rotulo: "Manter pendente", descricao: "A reserva continua aguardando; não emite ingresso." },
  { estado: "falhou", rotulo: "Simular falha", descricao: "Encerra a tentativa e libera as vagas no cenário." },
  { estado: "expirado", rotulo: "Simular expiração", descricao: "Encerra a cobrança fictícia e libera as vagas." },
  { estado: "inconclusivo", rotulo: "Resultado inconclusivo", descricao: "Mantém a capacidade retida para reconciliação." },
];

function formatarTempo(segundos: number) {
  const minutos = Math.floor(segundos / 60).toString().padStart(2, "0");
  const resto = (segundos % 60).toString().padStart(2, "0");
  return minutos + ":" + resto;
}

export function TelaPagamento({ reservaId }: { reservaId: string }) {
  const { estado, agora, definirPagamento, resolverReconciliacao, mensagem } = useDemonstracao();
  const reserva = estado.reservas.find((item) => item.id === reservaId);
  const roteador = useRouter();
  const autorizado = podeClienteAcessarReserva(reserva, estado.papel, CLIENTE_DEMO_ID);
  useEffect(() => {
    if (reserva && !autorizado) roteador.replace("/login?returnTo=" + encodeURIComponent("/pagamento/" + reservaId));
  }, [autorizado, reserva, reservaId, roteador]);
  const [selecionado, setSelecionado] = useState<EstadoPagamentoDemo>("aprovado");

  if (!reserva) return <main className="demo-pagina"><CabecalhoDemo secao="Pagamento" titulo="Reserva não encontrada." /><Link className="demo-link" href="/experiencias">Voltar às experiências</Link></main>;
  if (!autorizado) return <main className="demo-pagina"><CabecalhoDemo secao="Acesso necessário" titulo="Entre na conta cliente desta reserva." /><Link className="demo-botao demo-botao--principal" href={"/login?returnTo=" + encodeURIComponent("/pagamento/" + reservaId)}>Entrar ↗</Link></main>;

  const restante = Math.max(0, Math.ceil((reserva.expiraEm - agora) / 1000));
  const estadoFinal = reserva.estado === "confirmada" || reserva.estado === "expirada" || reserva.estado === "cancelada";

  function executarCenario() {
    definirPagamento(reservaId, selecionado);
    if (selecionado === "aprovado") roteador.push("/confirmacao/" + reservaId);
  }

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Etapa 2 de 2 · Pagamento demonstrativo" titulo={<>Uma etapa <em>ilustrativa.</em></>} descricao="O painel abaixo simula respostas de pagamento. Não existe Pix copiável, QR válido ou conexão com instituição financeira." />
      <div className="demo-grade demo-grade--pagamento">
        <CartaoDemo className="demo-pix">
          <div className="demo-pix__selo">PIX · ILUSTRATIVO</div>
          <div className="demo-pix__figura" aria-hidden="true"><span /><span /><span /><span /><b>DEMO</b></div>
          <h2>Pagamento de demonstração</h2>
          <p>Este desenho não é um QR Code Pix e não pode ser lido ou pago.</p>
          <div className="demo-total"><span>Valor fictício</span><strong>{formatarMoeda(reserva.totalCentavos / 100)}</strong></div>
          <div className="demo-contagem">
            <span>Prazo simulado da reserva</span>
            <strong>{reserva.estado === "em_reconciliacao" ? "RECONCILIAÇÃO" : formatarTempo(restante)}</strong>
          </div>
          <span className={"demo-status demo-status--" + reserva.estado}>{reserva.estado.replaceAll("_", " ")}</span>
        </CartaoDemo>
        <CartaoDemo>
          <span className="demo-etiqueta">CONTROLE DE CENÁRIO</span>
          <h2>Escolha a resposta fictícia</h2>
          <div className="demo-cenarios-pagamento">
            {cenarios.map((cenario) => (
              <label key={cenario.estado} className={selecionado === cenario.estado ? "demo-cenario demo-cenario--ativo" : "demo-cenario"}>
                <input type="radio" name="pagamento" value={cenario.estado} checked={selecionado === cenario.estado} onChange={() => setSelecionado(cenario.estado)} />
                <span><strong>{cenario.rotulo}</strong><small>{cenario.descricao}</small></span>
              </label>
            ))}
          </div>
          <BotaoDemo onClick={executarCenario} disabled={estadoFinal}>Aplicar cenário <span aria-hidden="true">↗</span></BotaoDemo>
          {reserva.estado === "em_reconciliacao" && (
            <div className="demo-reconciliacao">
              <strong>Resultado precisa de conferência</strong>
              <p>A capacidade continua retida até uma resposta terminal simulada.</p>
              <div className="demo-acoes-linha">
                <BotaoDemo onClick={() => resolverReconciliacao(reserva.id, true)}>Confirmar pago</BotaoDemo>
                <BotaoDemo variante="contorno" onClick={() => resolverReconciliacao(reserva.id, false)}>Confirmar não pago</BotaoDemo>
              </div>
            </div>
          )}
          <MensagemDemo texto={mensagem} />
          <AvisoSimulado />
        </CartaoDemo>
      </div>
    </main>
  );
}
