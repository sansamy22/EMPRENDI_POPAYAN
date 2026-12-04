import Presentacion from "../components/Presentacion.jsx";
import Tarjeta from "../components/Tarjeta.jsx";

function Inicio() {
    return (
        <div className="page-stack">
            <Presentacion />
            <Tarjeta eyebrow="EmprendiPOP" title="Una comunidad que crece contigo" headingLevel="h2">
                <p>
                    Estamos construyendo este espacio para visibilizar emprendimientos
                    locales. Explora las secciones y crea una cuenta para continuar.
                </p>
            </Tarjeta>
        </div>
    );
}

export default Inicio;
