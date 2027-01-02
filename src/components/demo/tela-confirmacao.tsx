"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CLIENTE_DEMO_ID, podeClienteAcessarReserva } from "@/domain/demonstracao";
import { useDemonstracao } from "@/demo/contexto";
import { formatarMoeda } from "@/domain/formatacao";
import { AvisoSimulado, CabecalhoDemo, CartaoDemo } from "./elementos";

function DesenhoQrDemo({ codigo }: { codigo: string }) {
  const celulas = Array.from({ length: 121 }, (_, indice) => ((indice * 7 + codigo.length * 3 + codigo.charCodeAt(indice % codigo.length)) % 5) < 2);
  return (
    <div className="demo-qr-wrap">
      <svg className="demo-qr" viewBox="0 0 121 121" role="img" aria-label="Ilustração de QR Code fictício, inválido para entrada">
        <rect width="121" height="121" fill="#fff" />
        {celulas.map((ativa, indice) => ativa ? <rect key={indice} x={(indice % 11) * 11} y={Math.floor(indice / 11) * 11} width="9" height="9" fill="#282723" /> : null)}
      </svg>
      <strong>DEMO — NÃO VÁLIDO PARA ENTRADA</strong>
      <code>{codigo}</code>
    </div>
  );
}

export function TelaConfirmacao({ reservaId }: { reservaId: string }) {
  const { estado } = useDemonstracao();
  const roteador = useRouter();
  const reserva = estado.reservas.find((item) => item.id === reservaId);
  const autorizado = podeClienteAcessarReserva(reserva, estado.papel, CLIENTE_DEMO_ID);
  const ingressos = estado.ingressos.filter((item) => item.reservaId === reservaId);
  useEffect(() => {
    if (reserva && !autorizado) roteador.replace("/login?returnTo=" + encodeURIComponent("/confirmacao/" + reservaId));
  }, [autorizado, reserva, reservaId, roteador]);

  if (reserva && !autorizado) return <main className="demo-pagina"><CabecalhoDemo secao="Acesso necessário" titulo="Entre na conta cliente desta reserva." /><Link className="demo-botao demo-botao--principal" href={"/login?returnTo=" + encodeURIComponent("/confirmacao/" + reservaId)}>Entrar ↗</Link></main>;

  if (!reserva || reserva.estado !== "confirmada") {
    return <main className="demo-pagina"><CabecalhoDemo secao="Confirmação" titulo="Ainda não há confirmação." descricao="Somente o cenário simulado de pagamento aprovado emite ingressos." /><Link className="demo-link" href={"/pagamento/" + reservaId}>Voltar à demonstração de pagamento</Link></main>;
  }

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Reserva demonstrativa confirmada" titulo={<>Seu encontro está <em>quase pronto.</em></>} descricao="A resposta de pagamento foi simulada como aprovada. Os ingressos abaixo são apenas visuais." />
      <CartaoDemo className="demo-confirmacao">
        <div className="demo-confirmacao__selo">✓</div>
        <span className="demo-etiqueta">CONFIRMAÇÃO FICTÍCIA</span>
        <h2>Reserva de demonstração criada</h2>
        <p>Referência: <code>{reserva.id}</code></p>
        <div className="demo-linha-resumo"><span>Quantidade</span><strong>{reserva.quantidade} ingresso(s)</strong></div>
        <div className="demo-linha-resumo"><span>Total ilustrativo</span><strong>{formatarMoeda(reserva.totalCentavos / 100)}</strong></div>
      </CartaoDemo>
      <section className="demo-ingressos">
        <div className="demo-secao-cabecalho"><div><span className="demo-etiqueta">UM POR PARTICIPANTE</span><h2>Ingressos fictícios</h2></div><span>{ingressos.length} emitido(s)</span></div>
        <div className="demo-grade-ingressos">
          {ingressos.map((ingresso) => (
            <CartaoDemo key={ingresso.id} className="demo-ingresso">
              <span className="demo-etiqueta">ARTEAR CLUB · TICKET DEMO</span>
              <h3>{ingresso.nomeParticipante}</h3>
              <p>Experiência: {ingresso.experienciaId}</p>
              <DesenhoQrDemo codigo={ingresso.codigo} />
            </CartaoDemo>
          ))}
        </div>
      </section>
      <section className="demo-grade demo-grade--metade demo-comunicacao">
        <CartaoDemo><span className="demo-etiqueta">PRÉVIA · E-MAIL</span><h3>Confirmação de reserva</h3><p>Olá, Pessoa de demonstração. Seu pagamento foi marcado como aprovado neste cenário fictício. Este texto não foi enviado.</p></CartaoDemo>
        <CartaoDemo><span className="demo-etiqueta">PRÉVIA · WHATSAPP</span><h3>Instruções do encontro</h3><p>Seu ingresso de demonstração está disponível. Consulte os detalhes e lembre-se: esta mensagem é apenas uma prévia, sem envio.</p></CartaoDemo>
      </section>
      <CartaoDemo className="demo-endereco"><span className="demo-etiqueta">LOCAL E INSTRUÇÕES · DEMO</span><h3>Informações liberadas após confirmação simulada</h3><p>Espaço Criativo DEMO · Campinas/SP. Endereço fictício, sem correspondência com um estabelecimento real.</p><p>Materiais e orientações de chegada aparecem aqui como conteúdo de teste.</p></CartaoDemo>
      <AvisoSimulado />
      <Link className="demo-botao demo-botao--principal" href="/minha-conta">Ver minha conta demonstrativa ↗</Link>
    </main>
  );
}
