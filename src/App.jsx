import { useState } from "react";
import "./style.css";

const PAGINAS = ["Inicio", "Experiencias", "Equipo", "Visítanos", "Contacto"];
const SERVICIOS = [
  {
    numero: "01",
    categoria: "PARA EMPEZAR",
    titulo: "Escuelita",
    texto:
      "Aprende desde cero. Conoce el arco, desarrolla una buena postura y descubre la técnica paso a paso, acompañado por un instructor. El equipo te lo prestamos.",
    fotos: ["escuelita1.jpg", "escuelita2.jpg"],
    nota: "No necesitas experiencia",
  },
  {
    numero: "02",
    categoria: "PARA SEGUIR",
    titulo: "Club",
    texto:
      "Si ya conoces el arco, encuentra un espacio para practicar, perfeccionar tu técnica y medir tu progreso sesión tras sesión.",
    fotos: ["club1.jpg", "g4.jpg"],
    nota: "Entrena a tu ritmo",
  },
  {
    numero: "03",
    categoria: "PARA COMPARTIR",
    titulo: "Torneos y convivencia",
    texto:
      "Participa en encuentros con otros arqueros, reta tus habilidades y forma parte de una comunidad que disfruta este deporte.",
    fotos: [
      "torneo1.jpg",
      "torneo2.jpg",
      "torneo3.jpg",
      "torneo4.jpg",
      "torneo5.jpg",
      "torneo6.jpg",
    ],
    nota: "Deporte y comunidad",
  },
  {
    numero: "04",
    categoria: "PARA CELEBRAR",
    titulo: "Eventos",
    texto:
      "También nos reunimos para celebrar fechas especiales y compartir nuestra pasión por la arquería.",
    fotos: ["eventos.jpg", "evento2.jpg"],
    nota: "Momentos que se comparten",
  },
];
const PROFESORES = [
  { nombre: "Alejandro Reyes", categoria: "Barebow", foto: "alejandro.png" },
  { nombre: "Erick", categoria: "Barebow", foto: "erick.png" },
  { nombre: "Adrián", categoria: "Longbow", foto: "adrian.jpg" },
  { nombre: "Ricardo", categoria: "Recurvo", foto: "ricardo.jpg" },
];
const HORAS = [
  ["Jueves", "6:00 pm – 7:30 pm"],
  ["Domingo", "10:00 am – 11:30 am"],
];
const DIRECCION = "C S/N, Valle Escondido, 31115 Chihuahua, Chih.";
const ENLACE_MAPA = "https://maps.app.goo.gl/tC3ScCLfxUPvCYWd7";
const MAPA =
  "https://www.google.com/maps?q=28.6626811,-106.1575943&z=17&output=embed";
const WHATSAPP = "https://wa.me/526140000000"; // Sustituir por el número oficial del club.

function Etiqueta({ children }) {
  return <span className="eyebrow">{children}</span>;
}
function Flecha() {
  return (
    <span className="arrow" aria-hidden="true">
      ↗
    </span>
  );
}
function Diana({ grande = false }) {
  return (
    <div
      className={`target ${grande ? "target-large" : ""}`}
      aria-label="Diana de arquería"
      role="img"
    >
      <span />
      <i />
      <b />
    </div>
  );
}

function Inicio({ ir }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <Etiqueta>Club de arquería · Chihuahua, México</Etiqueta>
          <h1>
            Encuentra tu
            <br />
            <em>punto</em> de mira.
          </h1>
          <p className="hero-lead">
            Un lugar para aprender, entrenar y compartir la emoción de la
            arquería.
          </p>
          <div className="hero-actions">
            <button
              className="button button-light"
              onClick={() => ir("Contacto")}
            >
              Conoce tu primera clase <Flecha />
            </button>
            <button className="text-link" onClick={() => ir("Experiencias")}>
              Explorar el club <span>↓</span>
            </button>
          </div>
          <div className="hero-bottom">
            <span>APRENDE · ENTRENA · CONVIVE</span>
            <span>28°39'45.6"N&nbsp; 106°09'27.3"W</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-photo" />
          <Diana grande />
          <div className="hero-stamp">
            ARQUEROS
            <br />
            DEL SOL <span>CHIHUAHUA · MX</span>
          </div>
          <span className="vertical-note">PRECISIÓN QUE SE DISFRUTA</span>
        </div>
      </section>

      <section className="intro section-pad">
        <div className="intro-label">
          <Etiqueta>Más que dar en el blanco</Etiqueta>
          <span>01 / 04</span>
        </div>
        <div className="intro-content">
          <h2>
            La arquería se vive
            <br />
            mejor <em>en equipo.</em>
          </h2>
          <div>
            <p>
              Ven como eres: con curiosidad, con experiencia o con ganas de
              probar algo nuevo. Aquí encontrarás acompañamiento para dar tus
              primeros pasos y una comunidad para seguir creciendo.
            </p>
            <button className="underlined-link" onClick={() => ir("Equipo")}>
              Conoce a nuestros instructores <Flecha />
            </button>
          </div>
        </div>
        <div className="value-grid">
          <article>
            <b>01</b>
            <h3>Aprende</h3>
            <p>Empieza desde cero con orientación y equipo prestado.</p>
          </article>
          <article>
            <b>02</b>
            <h3>Entrena</h3>
            <p>Practica técnica, constancia y concentración.</p>
          </article>
          <article>
            <b>03</b>
            <h3>Conecta</h3>
            <p>Comparte el campo con personas que disfrutan lo mismo.</p>
          </article>
        </div>
      </section>

      <section className="experience-section section-pad" id="experiencias">
        <div className="section-heading">
          <div>
            <Etiqueta>Lo que puedes vivir</Etiqueta>
            <h2>
              Tu manera de
              <br />
              <em>ser arquero.</em>
            </h2>
          </div>
          <p>
            Hay muchas formas de acercarte a la arquería. Encuentra la tuya.
          </p>
        </div>
        <div className="service-grid">
          {SERVICIOS.map((s, i) => (
            <article className={`service-card service-${i + 1}`} key={s.numero}>
              <div className="service-image">
                <img
                  src={`/imagenes/${s.fotos[0]}`}
                  alt={s.titulo}
                  loading="lazy"
                />
                {s.fotos[1] && (
                  <img
                    className="image-overlap"
                    src={`/imagenes/${s.fotos[1]}`}
                    alt=""
                    loading="lazy"
                  />
                )}
              </div>
              <div className="service-meta">
                <span>
                  {s.numero} / {s.categoria}
                </span>
                <span>{s.nota}</span>
              </div>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
              <button
                className="underlined-link"
                onClick={() => ir("Contacto")}
              >
                Quiero saber más <Flecha />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="quote-band">
        <div className="quote-mark">“</div>
        <p>
          No se trata solo de acertar al blanco.
          <br />
          <em>Se trata de disfrutar cada flecha.</em>
        </p>
        <span>ARQUEROS DEL SOL · CHIHUAHUA</span>
      </section>

      <section className="team-teaser section-pad">
        <div className="team-teaser-copy">
          <Etiqueta>Personas que acompañan</Etiqueta>
          <h2>
            Tu primer tiro
            <br />
            no lo haces <em>solo.</em>
          </h2>
          <p>
            Conoce a los instructores que comparten su experiencia y te
            acompañan en el camino.
          </p>
          <button className="button button-dark" onClick={() => ir("Equipo")}>
            Conocer al equipo <Flecha />
          </button>
        </div>
        <div className="team-teaser-image">
          <img
            src="/imagenes/profesores/alejandro.png"
            alt="Instructor del club"
            loading="lazy"
          />
          <span>
            EXPERIENCIA
            <br />
            QUE ACOMPAÑA
          </span>
        </div>
      </section>
      <section className="final-cta">
        <Etiqueta>Tu próxima experiencia comienza aquí</Etiqueta>
        <h2>
          ¿Listo para
          <br />
          <em>soltar la primera flecha?</em>
        </h2>
        <button className="button button-light" onClick={() => ir("Contacto")}>
          Hablemos <Flecha />
        </button>
      </section>
    </>
  );
}

function Experiencias({ ir }) {
  return (
    <div className="inner-page section-pad">
      <div className="page-intro">
        <Etiqueta>Descubre el club</Etiqueta>
        <h1>
          Una experiencia
          <br />
          <em>a tu medida.</em>
        </h1>
        <p>
          Desde tu primer contacto con el arco hasta los encuentros y torneos:
          hay un lugar para ti.
        </p>
      </div>
      {SERVICIOS.map((s, i) => (
        <section
          className={`experience-row ${i % 2 ? "reverse" : ""}`}
          key={s.numero}
        >
          <div className="experience-row-image">
            <img
              src={`/imagenes/${s.fotos[0]}`}
              alt={s.titulo}
              loading="lazy"
            />
          </div>
          <div className="experience-row-copy">
            <span>
              {s.numero} / {s.categoria}
            </span>
            <h2>{s.titulo}</h2>
            <p>{s.texto}</p>
            <button className="underlined-link" onClick={() => ir("Contacto")}>
              Consultar disponibilidad <Flecha />
            </button>
          </div>
        </section>
      ))}
    </div>
  );
}
function Equipo() {
  return (
    <div className="inner-page section-pad">
      <div className="page-intro">
        <Etiqueta>Conoce a quienes te guían</Etiqueta>
        <h1>
          El equipo
          <br />
          <em>del club.</em>
        </h1>
        <p>Instructores y arqueros que comparten su pasión por este deporte.</p>
      </div>
      <div className="people-grid">
        {PROFESORES.map((p, i) => (
          <article className="person" key={p.nombre}>
            <div className="person-photo">
              <img
                src={`/imagenes/profesores/${p.foto}`}
                alt={`Foto de ${p.nombre}`}
                loading="lazy"
              />
            </div>
            <span>
              0{i + 1} / {p.categoria}
            </span>
            <h2>{p.nombre}</h2>
          </article>
        ))}
      </div>
    </div>
  );
}
function Visitanos() {
  return (
    <div className="inner-page section-pad">
      <div className="page-intro">
        <Etiqueta>Encuentra tu camino</Etiqueta>
        <h1>
          Nos vemos
          <br />
          <em>en el campo.</em>
        </h1>
        <p>Ven a conocernos y descubre dónde entrenamos.</p>
      </div>
      <div className="visit-grid">
        <div className="visit-info">
          <Etiqueta>Campo de práctica</Etiqueta>
          <h2>
            Chihuahua,
            <br />
            <em>Chihuahua.</em>
          </h2>
          <p>{DIRECCION}</p>
          <div className="hours">
            {HORAS.map(([d, h]) => (
              <div key={d}>
                <b>{d}</b>
                <span>{h}</span>
              </div>
            ))}
          </div>
          <a
            className="button button-dark"
            href={ENLACE_MAPA}
            target="_blank"
            rel="noreferrer"
          >
            Cómo llegar <Flecha />
          </a>
          <small>
            Los horarios pueden estar sujetos a cambios. Confirma antes de
            visitarnos.
          </small>
        </div>
        <div className="map-frame">
          <iframe
            title="Ubicación del campo de práctica"
            src={MAPA}
            loading="lazy"
          />
        </div>
      </div>
      <div className="field-gallery">
        {["campo1.jpg", "campo2.jpg", "campo3.jpg"].map((f) => (
          <img
            key={f}
            src={`/imagenes/${f}`}
            alt="Campo de práctica"
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}
function Contacto() {
  return (
    <div className="contact-page">
      <div className="contact-copy">
        <Etiqueta>Nos encantará conocerte</Etiqueta>
        <h1>
          La primera
          <br />
          flecha es <em>tuya.</em>
        </h1>
        <p>
          Escríbenos para resolver tus dudas y preguntar por tu primera clase.
          No necesitas comprar equipo: te lo prestamos.
        </p>
        <a
          className="button button-light"
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
        >
          Escríbenos por WhatsApp <Flecha />
        </a>
        <span className="contact-city">CHIHUAHUA, CHIHUAHUA · MÉXICO</span>
      </div>
      <div className="contact-social">
        <a
          href="https://www.facebook.com/ArquerosDelSolChihuahua"
          target="_blank"
          rel="noreferrer"
        >
          Facebook <Flecha />
        </a>
        <a
          href="https://www.instagram.com/arquerosdelsolcuu/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram <Flecha />
        </a>
        <p>También puedes encontrarnos en nuestras redes sociales.</p>
      </div>
    </div>
  );
}

export default function App() {
  const [pagina, setPagina] = useState("Inicio");
  const [menuAbierto, setMenuAbierto] = useState(false);
  const ir = (destino) => {
    setPagina(destino);
    setMenuAbierto(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="site-shell">
      <header className="site-header">
        <button
          className="brand"
          onClick={() => ir("Inicio")}
          aria-label="Arqueros del Sol, inicio"
        >
          <img src="/imagenes/logo.png" alt="Arqueros del Sol" />
          <span>
            ARQUEROS
            <br />
            DEL SOL
          </span>
        </button>
        <button
          className="menu-toggle"
          aria-label="Abrir menú"
          aria-expanded={menuAbierto}
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <span />
          <span />
        </button>
        <nav className={menuAbierto ? "nav-open" : ""}>
          {PAGINAS.map((p) => (
            <button
              key={p}
              className={pagina === p ? "nav-active" : ""}
              onClick={() => ir(p)}
            >
              {p}
            </button>
          ))}
          <button className="nav-contact" onClick={() => ir("Contacto")}>
            Únete al club <Flecha />
          </button>
        </nav>
      </header>
      <main>
        {pagina === "Inicio" && <Inicio ir={ir} />}
        {pagina === "Experiencias" && <Experiencias ir={ir} />}
        {pagina === "Equipo" && <Equipo />}
        {pagina === "Visítanos" && <Visitanos />}
        {pagina === "Contacto" && <Contacto />}
      </main>
      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <span className="footer-brand">
              ARQUEROS
              <br />
              <em>DEL SOL.</em>
            </span>
            <p>La arquería se vive mejor en equipo.</p>
          </div>
          <div>
            <span className="footer-label">EXPLORA</span>
            {PAGINAS.map((p) => (
              <button key={p} onClick={() => ir(p)}>
                {p}
              </button>
            ))}
          </div>
          <div>
            <span className="footer-label">ENCUÉNTRANOS</span>
            <p>{DIRECCION}</p>
            <a href={ENLACE_MAPA} target="_blank" rel="noreferrer">
              Ver ubicación <Flecha />
            </a>
            <a
              href="https://www.instagram.com/arquerosdelsolcuu/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <Flecha />
            </a>
            <a
              href="https://www.facebook.com/ArquerosDelSolChihuahua"
              target="_blank"
              rel="noreferrer"
            >
              Facebook <Flecha />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Arqueros del Sol Chihuahua</span>
          <span>APRENDE · ENTRENA · CONVIVE</span>
        </div>
      </footer>
    </div>
  );
}
