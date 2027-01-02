"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDemonstracao } from "@/demo/contexto";
import { AvisoSimulado, BotaoDemo, CabecalhoDemo, CartaoDemo, MensagemDemo } from "./elementos";

export function TelaListaEspera({ experienciaId }: { experienciaId: string }) {
  const { estado, agora, obterExperiencia, entrarNaEspera, sairDaEspera, aceitarOferta, mensagem } = useDemonstracao();
  const experiencia = obterExperiencia(experienciaId);
  const roteador = useRouter();
  const [selecionada, setSelecionada] = useState(false);
  useEffect(() => {
    if (estado.papel !== "cliente") {
      roteador.replace("/login?returnTo=" + encodeURIComponent("/lista-de-espera/" + experienciaId));
    }
  }, [estado.papel, experienciaId, roteador]);
  const minhaEntrada = estado.filaEspera.find((item) => item.experienciaId === experienciaId && item.estado === "ativa" && item.clienteId === "cliente-demo-principal");
  const minhasOfertas = estado.ofertas.filter((oferta) => {
    const entrada = estado.filaEspera.find((item) => item.id === oferta.entradaId);
    return entrada?.id === minhaEntrada?.id;
  });

  if (estado.papel !== "cliente") return <main className="demo-pagina"><CabecalhoDemo secao="Acesso necessário" titulo="Entre como cliente para continuar." /><p>Você voltará a esta lista depois do login demonstrativo.</p><Link className="demo-botao demo-botao--principal" href={"/login?returnTo=" + encodeURIComponent("/lista-de-espera/" + experienciaId)}>Entrar como cliente ↗</Link></main>;
  if (!experiencia) return <main className="demo-pagina"><CabecalhoDemo secao="Lista de espera" titulo="Experiência não encontrada ou não publicada." /></main>;

  function inscrever() {
    entrarNaEspera(experienciaId);
    setSelecionada(true);
  }

  function aceitar(ofertaId: string) {
    const reservaId = aceitarOferta(ofertaId);
    if (reservaId) roteador.push("/pagamento/" + reservaId);
  }

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Lista de espera privada" titulo={<>Uma vaga pode <em>aparecer.</em></>} descricao="A fila é FIFO e não exibe posição nem quantidade de pessoas. A oportunidade não reserva vaga nem cobra automaticamente." />
      <CartaoDemo className="demo-coluna-central">
        <span className="demo-etiqueta">EXPERIÊNCIA ESGOTADA</span>
        <h2>{experiencia.titulo}</h2>
        <p>{experiencia.data} · {experiencia.horario}</p>
        <div className="demo-lista-beneficios">
          <p>• Entrada sem custo e sem compromisso de compra.</p>
          <p>• Oportunidade fictícia com prazo de uma hora simulada.</p>
          <p>• Se a oferta expirar, a inscrição continua ativa na fila.</p>
        </div>
        {!minhaEntrada ? (
          <BotaoDemo onClick={inscrever} disabled={selecionada}>Entrar na lista privada de demonstração</BotaoDemo>
        ) : (
          <>
            <p className="demo-sucesso">Sua inscrição fictícia está ativa. A posição na fila não é exibida.</p>
            <BotaoDemo variante="contorno" onClick={() => sairDaEspera(minhaEntrada.id)}>Sair da lista (demo)</BotaoDemo>
          </>
        )}
        {minhasOfertas.map((oferta) => (
          <div className="demo-oferta" key={oferta.id}>
            <strong>Oportunidade demonstrativa</strong>
            <span className={"demo-status demo-status--" + oferta.estado}>{oferta.estado}</span>
            {oferta.estado === "ativa" && oferta.expiraEm > agora && <BotaoDemo onClick={() => aceitar(oferta.id)}>Aceitar e tentar reservar 1 vaga ↗</BotaoDemo>}
            {oferta.estado === "expirada" && <p>A oportunidade venceu. Sua inscrição permanece na lista.</p>}
          </div>
        ))}
        <MensagemDemo texto={mensagem} />
        <AvisoSimulado />
      </CartaoDemo>
    </main>
  );
}
