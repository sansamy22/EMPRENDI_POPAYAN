import Tarjeta from "../components/Tarjeta.jsx";
import { tecnologias } from "../data/tecnologias.js";

function Tecnologias() {
    return (
        <div className="page-stack">
            <Tarjeta eyebrow="Proyecto" title="Tecnologías">
                <p>Herramientas que usamos para construir esta aplicación:</p>
            </Tarjeta>
            <div className="card-grid">
                {tecnologias.map((tecnologia) => (
                    <Tarjeta key={tecnologia.nombre} title={tecnologia.nombre} headingLevel="h2">
                        <p>{tecnologia.descripcion}</p>
                    </Tarjeta>
                ))}
            </div>
        </div>
    );
}

export default Tecnologias;
