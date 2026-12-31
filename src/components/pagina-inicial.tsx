"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { experiencias } from "@/data/experiencias";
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
    [categoriaAtiva],
  );

  return (
    <main>
      <div className="aviso-demo" role="status">
        <span className="aviso-demo__ponto" />
        <span>Ambiente de demonstração <b>·</b> dados e operações fictícios</span>
      </div>

      <header className="cabecalho">
        <a className="marca" href="#inicio" aria-label="Artear Club, início">
          <span className="marca__selo">a.</span>
          <span className="marca__texto">artear<span>club</span></span>
        </a>
        <nav className="navegacao" aria-label="Navegação principal">
          <a href="#experiencias">Experiências</a>
          <a href="#sobre">Nosso jeito</a>
          <a href="#encontro">Como funciona</a>
        </nav>
        <a className="botao botao--escuro cabecalho__acao" href="#experiencias">
          Encontrar uma experiência <span aria-hidden="true">↗</span>
        </a>
        <button className="menu-mobile" type="button" aria-label="Abrir menu" onClick={() => document.getElementById("experiencias")?.scrollIntoView({ behavior: "smooth" })}>
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero__conteudo">
          <div className="sobretitulo"><span /> UM CLUBE PARA FAZER COM AS MÃOS</div>
          <h1>Menos tela.<br /><em>Mais sentir.</em></h1>
          <p className="hero__descricao">
            Encontros criativos para experimentar, descobrir e fazer algo bonito
            — sem precisar saber fazer.
          </p>
          <div className="hero__acoes">
            <a className="botao botao--terracota" href="#experiencias">
              Descobrir experiências <span aria-hidden="true">↗</span>
            </a>
            <a className="link-sutil" href="#sobre">Conheça o Artear <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero__nota">
            <div className="avatar-pilha" aria-hidden="true">
              <span>✳</span><span>✿</span><span>◒</span>
            </div>
            <p><strong>Um tempo que é seu.</strong><br />Criado para compartilhar.</p>
          </div>
        </div>

        <div className="hero__arte" aria-label="Composição ilustrada de flores e cerâmica">
          <div className="hero__cartao hero__cartao--vertical">
            <IlustracaoExperiencia cor="terracota" />
            <span className="cartao-legenda">01 / criar</span>
          </div>
          <div className="hero__cartao hero__cartao--flor">
            <IlustracaoExperiencia cor="lavanda" compacta />
            <span className="cartao-legenda">02 / florescer</span>
          </div>
          <div className="hero__carimbo">feito<br />por você<span>✳</span></div>
          <div className="hero__rabisco" aria-hidden="true">✳</div>
        </div>
        <div className="hero__rodape">
          <span>01 — experiências presenciais</span>
          <span>CRIATIVIDADE QUE APROXIMA <b>✳</b></span>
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
          {experienciasVisiveis.map((experiencia, indice) => (
            <article className="cartao-experiencia" key={experiencia.id}>
              <button
                className="cartao-experiencia__visual"
                type="button"
                onClick={() => setExperienciaSelecionada(experiencia)}
                aria-label={`Ver detalhes de ${experiencia.titulo}`}
              >
                <IlustracaoExperiencia cor={experiencia.cor} />
                <span className="cartao-experiencia__numero">0{indice + 1}</span>
                <span className="cartao-experiencia__selo">{experiencia.destaque}</span>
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
            <span aria-hidden="true">✳</span>
            <h3>Novas experiências estão florescendo.</h3>
            <p>Não há atividades nesta categoria no cenário atual.</p>
            <button className="link-sutil" type="button" onClick={() => setCategoriaAtiva("Todas")}>
              Ver todas as experiências ↗
            </button>
          </div>
        )}
      </section>

      <section className="convite" id="encontro">
        <div className="convite__grafismo" aria-hidden="true">
          <span className="convite__circulo" />
          <span className="convite__estrela">✳</span>
          <span className="convite__linha" />
        </div>
        <div className="convite__texto">
          <div className="sobretitulo sobretitulo--claro"><span /> UM JEITO MAIS LEVE DE SE ENCONTRAR</div>
          <h2>Você chega.<br /><em>A criatividade acontece.</em></h2>
          <p>Não precisa ter experiência, material ou ideia pronta. A gente prepara o espaço, os materiais e um momento para você.</p>
          <a className="botao botao--claro" href="#experiencias">Escolher meu encontro <span aria-hidden="true">↗</span></a>
        </div>
        <div className="convite__nota">um passo<br />de cada vez <span>✳</span></div>
      </section>

      <footer className="rodape">
        <a className="marca marca--rodape" href="#inicio">
          <span className="marca__selo">a.</span>
          <span className="marca__texto">artear<span>club</span></span>
        </a>
        <p>Feito para criar memórias, não pressa.</p>
        <span>© 2026 ARTEAR CLUB · DEMONSTRAÇÃO</span>
      </footer>

      {experienciaSelecionada && (
        <div className="modal-fundo" role="presentation" onMouseDown={(evento) => {
          if (evento.target === evento.currentTarget) setExperienciaSelecionada(null);
        }}>
          <section ref={modalRef} className="modal-experiencia" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
            <button ref={fecharModalRef} className="modal-fechar" type="button" onClick={() => setExperienciaSelecionada(null)} aria-label="Fechar detalhes">×</button>
            <div className="modal-experiencia__arte">
              <IlustracaoExperiencia cor={experienciaSelecionada.cor} />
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
              <button className="botao botao--terracota botao--largo" type="button" onClick={() => setExperienciaSelecionada(null)}>
                Fechar detalhes <span aria-hidden="true">↗</span>
              </button>
              <small>Nenhuma reserva ou cobrança será realizada.</small>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
