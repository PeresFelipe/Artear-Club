"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDemonstracao } from "@/demo/contexto";
import type { CategoriaExperiencia, Experiencia } from "@/domain/tipos";
import { formatarMoeda } from "@/domain/formatacao";
import { IlustracaoExperiencia } from "@/components/ilustracao-experiencia";

const categorias: CategoriaExperiencia[] = [
  "Todas",
  "Arte",
  "Cerâmica",
  "Pintura",
  "Bem-estar",
];

export function PaginaInicial() {
  const experiencias = useDemonstracao().listarExperienciasPublicadas();
  const [categoriaAtiva, setCategoriaAtiva] =
    useState<CategoriaExperiencia>("Todas");
  const [experienciaSelecionada, setExperienciaSelecionada] =
    useState<Experiencia | null>(null);
  const modalRef = useRef<HTMLElement>(null);
  const fecharModalRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!experienciaSelecionada) return;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    fecharModalRef.current?.focus();

    function tratarTeclado(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        setExperienciaSelecionada(null);
        return;
      }

      if (evento.key !== "Tab" || !modalRef.current) return;

      const elementos = modalRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      const primeiro = elementos.item(0);
      const ultimo = elementos.item(elementos.length - 1);

      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault();
        ultimo?.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro?.focus();
      }
    }

    document.addEventListener("keydown", tratarTeclado);
    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", tratarTeclado);
    };
  }, [experienciaSelecionada]);

  const experienciasVisiveis = useMemo(
    () =>
      categoriaAtiva === "Todas"
        ? experiencias
        : experiencias.filter((item) => item.categoria === categoriaAtiva),
    [categoriaAtiva, experiencias],
  );

  return (
    <main>
      <header className="cabecalho">
        <a className="marca" href="#inicio" aria-label="Artear Club, início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-artear.png"
            alt="Artear"
            className="marca__logo"
          />
        </a>
        <nav className="navegacao" aria-label="Navegação principal">
          <Link href="/experiencias">Experiências</Link>
          <Link href="/experiencias#nosso-jeito">Nosso jeito</Link>
          <Link href="/login">Minha conta</Link>
        </nav>
        <Link className="botao botao--escuro cabecalho__acao" href="/demonstracao">
          Testar demonstração <span aria-hidden="true">↗</span>
        </Link>
        <button
          className="menu-mobile"
          type="button"
          aria-label="Ir para experiências"
          onClick={() => document.getElementById("experiencias")?.scrollIntoView({ behavior: "smooth" })}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero__conteudo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-artear-club.png"
            alt="Artear Club — conexão que vira arte"
            className="hero__logo"
          />
          <h1>Menos tela.<br /><em>Mais sentir.</em></h1>
          <p className="hero__descricao">
            Encontros criativos para experimentar, descobrir e fazer algo bonito
            — sem precisar saber fazer.
          </p>
          <div className="hero__acoes">
            <a className="botao botao--terracota" href="#experiencias">
              Descobrir experiências <span aria-hidden="true">↗</span>
            </a>
            <Link className="link-sutil" href="/experiencias#nosso-jeito">Conheça nosso jeito <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="hero__nota">
            <div className="avatar-pilha" aria-hidden="true">
              <span>✦</span><span>✿</span><span>♥</span>
            </div>
            <p><strong>Um tempo que é seu.</strong><br />Criado para compartilhar.</p>
          </div>
        </div>

        <div className="hero__arte">
          <div className="hero__cartao hero__cartao--vertical">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/foto-hero-tela.jpg"
              alt="Tela pintada à mão com Artear conexão que vira arte sobre toalha xadrez azul"
              className="hero__foto"
            />
            <span className="cartao-legenda">01 / criar junto</span>
          </div>
          <div className="hero__cartao hero__cartao--flor">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/foto-encontro-tacas.jpg"
              alt="Participantes pintando taças em um encontro presencial do Artear"
              className="hero__foto"
            />
            <span className="cartao-legenda">02 / florescer</span>
          </div>
          <div className="hero__carimbo" aria-hidden="true">feito<br />por você<span>✦</span></div>
          <div className="hero__rabisco" aria-hidden="true">✦</div>
        </div>
        <div className="hero__rodape">
          <span>01 — experiências presenciais</span>
          <span>CONEXÃO QUE VIRA ARTE <b>✦</b></span>
        </div>
      </section>

      <section className="faixa-manifesto" id="sobre">
        <p>Um convite para <em>desacelerar</em>, experimentar e lembrar que criar também é uma forma de cuidar.</p>
        <span className="faixa-manifesto__selo">ARTE<br />+ AFETO</span>
      </section>

      <section className="secao-experiencias" id="experiencias">
        <div className="secao-cabecalho">
          <div>
            <div className="sobretitulo"><span /> AGENDA ABERTA</div>
            <h2>Seu próximo momento<br /><em>começa aqui.</em></h2>
          </div>
          <p>Escolha uma experiência, venha como você é e deixe o resto acontecer.</p>
        </div>

        <div className="filtros" aria-label="Filtrar experiências">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              type="button"
              className={categoriaAtiva === categoria ? "filtro filtro--ativo" : "filtro"}
              aria-pressed={categoriaAtiva === categoria}
              onClick={() => setCategoriaAtiva(categoria)}
            >
              {categoria}
            </button>
          ))}
          <span className="filtros__contador">{experienciasVisiveis.length} experiências</span>
        </div>

        {experienciasVisiveis.length > 0 ? (
        <div className="grade-experiencias" aria-live="polite">
          {experienciasVisiveis.map((experiencia) => (
            <article className="cartao-experiencia" key={experiencia.id}>
              <button
                className="cartao-experiencia__visual"
                type="button"
                onClick={() => setExperienciaSelecionada(experiencia)}
                aria-label={`Ver detalhes de ${experiencia.titulo}`}
              >
                <IlustracaoExperiencia
                  cor={experiencia.cor}
                  experienciaId={experiencia.id}
                  titulo={experiencia.titulo}
                />
              </button>
              <div className="cartao-experiencia__corpo">
                <div className="cartao-experiencia__meta">
                  <span>{experiencia.categoria}</span>
                  <span>{experiencia.data}</span>
                </div>
                <h3>{experiencia.titulo}</h3>
                <p>{experiencia.descricao}</p>
                <div className="cartao-experiencia__rodape">
                  <div><strong>{formatarMoeda(experiencia.preco)}</strong><span> / pessoa</span></div>
                  <button
                    className="botao-circular"
                    type="button"
                    onClick={() => setExperienciaSelecionada(experiencia)}
                    aria-label={`Abrir ${experiencia.titulo}`}
                  >
                    ↗
                  </button>
                </div>
                {experiencia.estado === "esgotado" && <span className="estado-esgotado">Esgotado · lista de espera demonstrativa</span>}
              </div>
            </article>
          ))}
        </div>
        ) : (
          <div className="estado-vazio">
            <span aria-hidden="true">✦</span>
            <h3>Novas experiências estão florescendo.</h3>
            <p>Não há atividades nesta categoria no cenário atual.</p>
            <button className="link-sutil" type="button" onClick={() => setCategoriaAtiva("Todas")}>
              Ver todas as experiências ↗
            </button>
          </div>
        )}
      </section>

      <footer className="rodape">
        <a className="marca marca--rodape" href="#inicio" aria-label="Voltar ao topo do Artear Club">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-artear.png"
            alt="Artear"
            className="marca__logo marca__logo--rodape"
          />
        </a>
        <p>Feito para criar memórias, não pressa.</p>
        <span>© 2027 ARTEAR CLUB · DEMONSTRAÇÃO</span>
      </footer>

      {experienciaSelecionada && (
        <div className="modal-fundo" role="presentation" onMouseDown={(evento) => {
          if (evento.target === evento.currentTarget) setExperienciaSelecionada(null);
        }}>
          <section ref={modalRef} className="modal-experiencia" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
            <button ref={fecharModalRef} className="modal-fechar" type="button" onClick={() => setExperienciaSelecionada(null)} aria-label="Fechar detalhes">×</button>
            <div className="modal-experiencia__arte">
              <IlustracaoExperiencia
                cor={experienciaSelecionada.cor}
                experienciaId={experienciaSelecionada.id}
                titulo={experienciaSelecionada.titulo}
              />
            </div>
            <div className="modal-experiencia__conteudo">
              <span className="sobretitulo"><span /> {experienciaSelecionada.categoria.toUpperCase()} · {experienciaSelecionada.data}</span>
              <h2 id="modal-titulo">{experienciaSelecionada.titulo}</h2>
              <p>{experienciaSelecionada.descricao}</p>
              <div className="modal-detalhes">
                <span>◷ {experienciaSelecionada.horario}</span>
                <span>⌁ {experienciaSelecionada.duracao}</span>
                <span>♧ {experienciaSelecionada.vagas > 0 ? `${experienciaSelecionada.vagas} vagas demonstrativas` : "Sem vagas no cenário"}</span>
              </div>
              <div className="modal-preco">
                <strong>{formatarMoeda(experienciaSelecionada.preco)}</strong>
                <span>por pessoa · valor ilustrativo</span>
              </div>
              <Link className="botao botao--terracota botao--largo" href={`/experiencias/${experienciaSelecionada.id}`}>
                Ver experiência e sessões <span aria-hidden="true">↗</span>
              </Link>
              <small>Nenhuma reserva ou cobrança será realizada.</small>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
