"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDemonstracao } from "@/demo/contexto";
import type { PapelDemo } from "@/domain/demonstracao";
import { AvisoSimulado, BotaoDemo, CabecalhoDemo, CartaoDemo, MensagemDemo } from "./elementos";

const papeis: { valor: PapelDemo; nome: string; explicacao: string }[] = [
  { valor: "cliente", nome: "Cliente", explicacao: "Explorar, reservar e consultar ingressos fictícios." },
  { valor: "proprietaria", nome: "Proprietária", explicacao: "Acessar eventos, sessões e operação demonstrativa." },
  { valor: "financeiro", nome: "Financeiro", explicacao: "Consultar indicadores e estados de pagamento simulados." },
  { valor: "checkin", nome: "Operação de check-in", explicacao: "Validar códigos fictícios sem acesso financeiro." },
];

export function TelaLogin() {
  const [papel, setPapel] = useState<PapelDemo>("cliente");
  const [codigo, setCodigo] = useState("");
  const [erro, setErro] = useState("");
  const { definirPapel, mensagem, limparMensagem } = useDemonstracao();
  const roteador = useRouter();

  function entrar() {
    if (codigo.trim() !== "246810") {
      setErro("Use o código fictício exibido nesta tela: 246810.");
      return;
    }
    const retornoInformado = new URLSearchParams(window.location.search).get("returnTo");
    const retornoValido = Boolean(retornoInformado?.startsWith("/") && !retornoInformado.startsWith("//") && !retornoInformado.includes("\\"));
    const retorno = retornoValido ? retornoInformado : null;
    const fluxoCliente = Boolean(retorno && (/^\\/checkout\\//.test(retorno) || /^\\/lista-de-espera\\//.test(retorno) || /^\\/(?:minha-conta|pagamento|confirmacao)(?:\\/|$)/.test(retorno)));
    if (fluxoCliente && papel !== "cliente") {
      setErro("Este fluxo exige o perfil Cliente. Selecione Cliente para continuar.");
      return;
    }
    setErro("");
    definirPapel(papel);
    limparMensagem();
    roteador.replace(retorno ?? (papel === "cliente" ? "/minha-conta" : papel === "checkin" ? "/admin/checkin" : "/admin"));
  }

  return (
    <main className="demo-pagina">
      <CabecalhoDemo secao="Acesso de demonstração" titulo={<>Entre para <em>experimentar.</em></>} descricao="Escolha um perfil fictício. Não informe telefone, e-mail, senha ou qualquer dado pessoal." />
      <div className="demo-coluna-central">
        <CartaoDemo>
          <span className="demo-etiqueta">PERFIL DE ACESSO</span>
          <div className="demo-opcoes-papel">
            {papeis.map((item) => (
              <label key={item.valor} className={papel === item.valor ? "demo-opcao demo-opcao--ativa" : "demo-opcao"}>
                <input type="radio" name="papel" value={item.valor} checked={papel === item.valor} onChange={() => setPapel(item.valor)} />
                <span><strong>{item.nome}</strong><small>{item.explicacao}</small></span>
              </label>
            ))}
          </div>
          <div className="demo-codigo">
            <span>CÓDIGO DE ACESSO FICTÍCIO</span>
            <strong aria-label="Código demonstrativo 246810">246 810</strong>
            <small>O código aparece aqui porque esta sessão é inteiramente simulada.</small>
          </div>
          <label className="demo-campo">Digite o código demonstrativo<input inputMode="numeric" autoComplete="off" value={codigo} onChange={(evento) => setCodigo(evento.target.value)} placeholder="246810" /></label>
          {erro && <p className="demo-erro" role="alert">{erro}</p>}
          <BotaoDemo onClick={entrar}>Entrar na demonstração <span aria-hidden="true">↗</span></BotaoDemo>
          <MensagemDemo texto={mensagem} />
          <AvisoSimulado />
        </CartaoDemo>
      </div>
    </main>
  );
}
