"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorProps) {
  return (
    <main className="pagina-erro">
      <span className="pagina-erro__selo" aria-hidden="true">✳</span>
      <p className="sobretitulo">UM PEQUENO IMPREVISTO</p>
      <h1>Vamos tentar<br /><em>mais uma vez?</em></h1>
      <p>Algo não saiu como esperado. Nenhuma operação real foi realizada.</p>
      <button className="botao botao--terracota" type="button" onClick={reset}>
        Tentar novamente ↗
      </button>
    </main>
  );
}
