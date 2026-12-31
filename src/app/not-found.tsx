import Link from "next/link";

export default function NotFound() {
  return (
    <main className="pagina-erro">
      <span className="pagina-erro__selo" aria-hidden="true">404</span>
      <p className="sobretitulo">CAMINHO NÃO ENCONTRADO</p>
      <h1>Essa página<br /><em>não existe.</em></h1>
      <p>Mas ainda há muitas experiências esperando por você.</p>
      <Link className="botao botao--terracota" href="/">
        Voltar ao início ↗
      </Link>
    </main>
  );
}
