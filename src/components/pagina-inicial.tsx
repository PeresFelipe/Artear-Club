"use client";

import Link from "next/link";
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

const fotosJuntas = [
  {
    src: "/images/foto-donas-pintando.jpg",
    alt: "As três fundadoras do Artear pintando juntas à beira do lago",
    legenda: "criando ao ar livre",
    classe: "mural-donas__foto--um",
  },
  {
    src: "/images/foto-donas-abraco.jpg",
    alt: "As três fundadoras do Artear sorrindo e abraçadas no parque",
    legenda: "nossa energia",
    classe: "mural-donas__foto--dois",
  },
  {
    src: "/images/foto-donas-pose-1.jpg",
    alt: "As três fundadoras do Artear em pose descontraída durante o piquenique",
    legenda: "sempre juntas",
    classe: "mural-donas__foto--tres",
  },
  {
    src: "/images/foto-donas-pose-2.jpg",
    alt: "As três fundadoras do Artear celebrando o projeto no fim da tarde",
    legenda: "muito afeto",
    classe: "mural-donas__foto--quatro",
  },
];

const donas = [
  {
    nome: "Giulia (Sid)",
    subtitulo: "Economia, números & quadrinhos",
    src: "/images/dona-giulia.jpg",
    alt: "Cartão de apresentação de Giulia, vulgo Sid, sobre fundo azul celeste",
    cor: "azul",
  },
  {
    nome: "Bella",
    subtitulo: "Administração, crochê & pintura",
    src: "/images/dona-bella.jpg",
    alt: "Cartão de apresentação de Bella sobre fundo lilás criativo",
    cor: "lilas",
  },
  {
    nome: "Kamila",
    subtitulo: "Criatividade, cozinha & comunidade",
    src: "/images/dona-kamila.jpg",
    alt: "Cartão de apresentação de Kamila sobre fundo pink vivo",
    cor: "pink",
  },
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
          <a href="#sobre">Nosso jeito</a>
          <a href="#quem-faz">Quem faz</a>
          <a href="#encontro">Como funciona</a>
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
          <div className="sobretitulo"><span /> UM CLUBE PARA FAZER COM AS MÃOS</div>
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
            <a className="link-sutil" href="#quem-faz">Conheça quem faz <span aria-hidden="true">↓</span></a>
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
          {experienciasVisiveis.map((experiencia, indice) => (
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
            <span aria-hidden="true">✦</span>
            <h3>Novas experiências estão florescendo.</h3>
            <p>Não há atividades nesta categoria no cenário atual.</p>
            <button className="link-sutil" type="button" onClick={() => setCategoriaAtiva("Todas")}>
              Ver todas as experiências ↗
            </button>
          </div>
        )}
      </section>

      <section className="secao-donas" id="quem-faz" aria-labelledby="titulo-donas">
        <div className="secao-cabecalho">
          <div>
            <div className="sobretitulo"><span /> QUEM FAZ ACONTECER</div>
            <h2 id="titulo-donas">As pessoas por trás<br /><em>do Artear.</em></h2>
          </div>
          <p>Três amigas unindo criatividade, leveza e organização para transformar encontros em memórias reais.</p>
        </div>

        <div className="mural-donas" aria-label="Fotos das fundadoras juntas">
          {fotosJuntas.map((foto) => (
            <figure className={`mural-donas__foto ${foto.classe}`} key={foto.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={foto.src} alt={foto.alt} loading="lazy" />
              <figcaption>{foto.legenda}</figcaption>
            </figure>
          ))}
        </div>

        <div className="grade-donas" aria-label="Apresentação individual das fundadoras">
          {donas.map((dona) => (
            <article className={`cartao-dona cartao-dona--${dona.cor}`} key={dona.nome}>
              <div className="cartao-dona__imagem">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={dona.src} alt={dona.alt} loading="lazy" />
              </div>
              <div className="cartao-dona__rodape">
                <h3>{dona.nome}</h3>
                <p>{dona.subtitulo}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="convite" id="encontro">
        <div className="convite__grafismo" aria-hidden="true">
          <span className="convite__circulo" />
          <span className="convite__estrela">✦</span>
          <span className="convite__linha" />
        </div>
        <div className="convite__texto">
          <div className="sobretitulo sobretitulo--claro"><span /> UM JEITO MAIS LEVE DE SE ENCONTRAR</div>
          <h2>Você chega.<br /><em>A criatividade acontece.</em></h2>
          <p>Não precisa ter experiência, material ou ideia pronta. A gente prepara o espaço, os materiais e um momento para você.</p>
          <a className="botao botao--claro" href="#experiencias">Escolher meu encontro <span aria-hidden="true">↗</span></a>
        </div>
        <div className="convite__nota">um passo<br />de cada vez <span>✦</span></div>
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
