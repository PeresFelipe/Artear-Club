"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDemonstracao } from "@/demo/contexto";
import { formatarMoeda } from "@/domain/formatacao";
import { MAXIMO_INGRESSOS_POR_COMPRA } from "@/domain/demonstracao";
import { AvisoSimulado, BotaoDemo, CabecalhoDemo, CartaoDemo, MensagemDemo } from "./elementos";

export function TelaCheckout({ experienciaId }: { experienciaId: string }) {
  const { estado, obterExperiencia, reservar, vagasDisponiveis, mensagem } = useDemonstracao();
  const experiencia = obterExperiencia(experienciaId);
  const roteador = useRouter();
  const [quantidade, setQuantidade] = useState(1);
  const [menores, setMenores] = useState<boolean[]>([false]);
  useEffect(() => {
    if (estado.papel !== "cliente") {
      roteador.replace("/login?returnTo=" + encodeURIComponent("/checkout/" + experienciaId));
    }
  }, [estado.papel, experienciaId, roteador]);

  if (estado.papel !== "cliente") return <main className="demo-pagina"><CabecalhoDemo secao="Acesso necessário" titulo="Entre como cliente para continuar." /><p>Você voltará a esta experiência depois do login demonstrativo.</p><Link className="demo-botao demo-botao--principal" href={"/login?returnTo=" + encodeURIComponent("/checkout/" + experienciaId)}>Entrar como cliente ↗</Link></main>;
  if (!experiencia) return <main className="demo-pagina"><CabecalhoDemo secao="Checkout" titulo="Experiência não encontrada ou não publicada." /></main>;
  const vagas = vagasDisponiveis(experienciaId);
  const total = experiencia.preco * quantidade;

  function alterarQuantidade(valor: number) {
    setQuantidade(valor);
    setMenores(Array.from({ length: valor }, (_, indice) => menores[indice] ?? false));
  }

  function confirmar() {
    const reservaId = reservar(experienciaId, quantidade, menores);
    if (reservaId) roteador.push("/pagamento/" + reservaId);
  }

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Etapa 1 de 2 · Reserva fictícia" titulo={<>Prepare seu <em>encontro.</em></>} descricao="Selecione as vagas e use apenas cenários sintéticos. Nenhum nome, documento ou contato real é solicitado." />
      <div className="demo-grade demo-grade--checkout">
        <CartaoDemo>
          <span className="demo-etiqueta">PARTICIPANTES DE TESTE</span>
          <label className="demo-campo">
            Quantidade de ingressos
            <select value={quantidade} onChange={(evento) => alterarQuantidade(Number(evento.target.value))}>
              {Array.from({ length: MAXIMO_INGRESSOS_POR_COMPRA }, (_, indice) => indice + 1).map((numero) => <option key={numero} value={numero}>{numero} {numero === 1 ? "ingresso" : "ingressos"}</option>)}
            </select>
          </label>
          <div className="demo-lista-participantes">
            {Array.from({ length: quantidade }, (_, indice) => (
              <label className="demo-participante" key={indice}>
                <span className="demo-participante__numero">0{indice + 1}</span>
                <span><strong>Pessoa fictícia {indice + 1}</strong><small>Identidade de teste gerada pelo sistema</small></span>
                <span className="demo-campo demo-campo--compacto">
                  <span>Idade no dia</span>
                  <select value={menores[indice] ? "menor" : "adulto"} onChange={(evento) => setMenores((anterior) => anterior.map((valor, posicao) => posicao === indice ? evento.target.value === "menor" : valor))}>
                    <option value="adulto">18 anos ou mais</option>
                    <option value="menor">Menor de 18 (teste de bloqueio)</option>
                  </select>
                </span>
              </label>
            ))}
          </div>
          <p className="demo-ajuda">O protótipo valida a regra de maioridade usando datas sintéticas. Não digite CPF, telefone, e-mail ou nome verdadeiro.</p>
          <BotaoDemo onClick={confirmar} disabled={vagas < quantidade}>Criar reserva de demonstração <span aria-hidden="true">↗</span></BotaoDemo>
          {vagas < quantidade && <p className="demo-erro">Não há vagas suficientes neste cenário.</p>}
          <MensagemDemo texto={mensagem} />
          <AvisoSimulado />
        </CartaoDemo>
        <aside className="demo-resumo">
          <div className="demo-resumo__arte"><span>✳</span><small>ARTEAR CLUB · EXPERIÊNCIA</small></div>
          <span className="demo-etiqueta">SEU RESUMO</span>
          <h2>{experiencia.titulo}</h2>
          <p>{experiencia.data} · {experiencia.horario}</p>
          <div className="demo-linha-resumo"><span>Valor por pessoa</span><strong>{formatarMoeda(experiencia.preco)}</strong></div>
          <div className="demo-linha-resumo"><span>Vagas</span><strong>{quantidade}</strong></div>
          <div className="demo-total"><span>Total ilustrativo</span><strong>{formatarMoeda(total)}</strong></div>
          <small>Valor fictício. Nenhuma transação será iniciada.</small>
        </aside>
      </div>
    </main>
  );
}
