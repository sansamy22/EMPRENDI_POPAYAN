function NoEncontrada() {
    return (
        <section className="not-found-card" aria-labelledby="not-found-title">
            <p className="eyebrow">Error 404</p>
            <h1 id="not-found-title">Disculpa no encontramos lo que buscas</h1>
            <button className="button-primary" type="button">Volver al inicio</button>
        </section>
    );
}

export default NoEncontrada;
