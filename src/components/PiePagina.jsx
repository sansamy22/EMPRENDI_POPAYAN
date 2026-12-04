import { Link } from "react-router";

function PiePagina() {
    return (
        <footer className="site-footer">
            <nav aria-label="Enlaces del pie de página">
                <Link to="/contacto">Contáctanos</Link>
                <Link to="/terminos-y-condiciones">Términos y condiciones</Link>
                <Link to="/accesibilidad">Accesibilidad</Link>
                <Link to="/ayuda-pqr">Ayuda / PQR</Link>
            </nav>
            <p>EmprendiPOP.com</p>
        </footer>
    );
}

export default PiePagina;
