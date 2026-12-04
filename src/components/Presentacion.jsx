import { Link } from "react-router";

function Presentacion() {
    return (
        <section className="presentation">
            <p className="eyebrow">Emprendimiento local</p>
            <h1>Emprende, conecta y crece en Popayán.</h1>
            <p>
                Un espacio para acercar a los emprendimientos de nuestra ciudad
                con las personas que quieren descubrirlos.
            </p>
            <div className="presentation-actions">
                <Link className="button-link button-primary" to="/registro">Crear cuenta</Link>
                <Link className="button-link button-secondary" to="/login">Iniciar sesión</Link>
            </div>
        </section>
    );
}

export default Presentacion;
