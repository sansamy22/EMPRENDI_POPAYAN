import { Link } from "react-router";
import Tarjeta from "../components/Tarjeta.jsx";

function Perfil() {
    return (
        <Tarjeta eyebrow="Tu cuenta" title="Mi perfil">
            <p>Inicia sesión para consultar la información asociada a tu cuenta.</p>
            <Link className="inline-link" to="/login">Iniciar sesión</Link>
        </Tarjeta>
    );
}

export default Perfil;
