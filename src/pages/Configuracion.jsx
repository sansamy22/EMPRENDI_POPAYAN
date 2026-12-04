import { Link } from "react-router";
import Tarjeta from "../components/Tarjeta.jsx";

function Configuracion() {
    return (
        <Tarjeta eyebrow="Tu cuenta" title="Configuración">
            <p>Inicia sesión para consultar y administrar las opciones de tu cuenta.</p>
            <Link className="inline-link" to="/login">Iniciar sesión</Link>
        </Tarjeta>
    );
}

export default Configuracion;
