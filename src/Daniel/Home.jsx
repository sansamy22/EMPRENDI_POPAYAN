
import './style.css';

function Home() {
  return (
    <div className="home">

      <header className="navbar">
        <h2 className="logo">EMPRENDI<span>POP</span></h2>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#emprendimientos">Emprendimientos</a>
          <a href="#nosotros">Nosotros</a>
        </nav>

        <button className="btn-login">Iniciar sesión</button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <p className="subtitle">TALENTO LOCAL, GRANDES IDEAS</p>

            <h1>Descubre y apoya los emprendimientos de Popayán</h1>

            <p>
              Conoce los productos, servicios e historias
              de quienes hacen crecer nuestra región.
            </p>

            <a href="#emprendimientos" className="btn-primary">
              Explorar emprendimientos
            </a>
          </div>
        </section>

        <section className="featured" id="emprendimientos">
          <div className="section-title">
            <p>HECHO EN NUESTRA REGIÓN</p>
            <h2>Emprendimientos destacados</h2>
            <span>
              Descubre propuestas locales y apoya el talento de nuestra gente.
            </span>
          </div>

          <div className="cards">
            <article className="card">
              <div className="card-image image-one"></div>
              <div className="card-info">
                <h3>Artesanías locales</h3>
                <p>Creatividad y tradición en cada detalle.</p>
              </div>
            </article>

            <article className="card">
              <div className="card-image image-two"></div>
              <div className="card-info">
                <h3>Gastronomía</h3>
                <p>Sabores que representan nuestra región.</p>
              </div>
            </article>

            <article className="card">
              <div className="card-image image-three"></div>
              <div className="card-info">
                <h3>Productos locales</h3>
                <p>Ideas que se convierten en oportunidades.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="about" id="nosotros">
          <h2>Apoyar lo local transforma nuestra comunidad</h2>
          <p>
            EmprendiPOP es un espacio para conectar
            a los emprendedores con nuevas oportunidades.
          </p>
        </section>
      </main>

      <footer>
        <p>© 2026 EmprendiPOP - Apoyando el talento local.</p>
        <p><a className="privacy-link" href="/privacidad.html">políticas de privacidad</a></p>
        <div className="social-links" aria-label="Redes sociales">
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
            </svg>
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle className="social-icon-dot" cx="17.7" cy="6.5" r="1" />
            </svg>
          </a>
          <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-5a8.4 8.4 0 1 1 16.1-3.8Z" />
              <path d="M9 8.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-.9 2.3.1 1.4 1 2.7 1.2 2.9.2.2 1.8 2.9 4.4 3.9 2.2.9 2.7.7 3.2.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3l-1.9-.9c-.3-.1-.5-.2-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5L9 8.2Z" />
            </svg>
          </a>
        </div>

      </footer>

    </div>
  );
}

export default Home;
