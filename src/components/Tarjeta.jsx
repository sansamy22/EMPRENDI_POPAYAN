function Tarjeta({ eyebrow, title, children, className = "", headingLevel = "h1" }) {
    const Heading = headingLevel === "h2" ? "h2" : "h1";

    return (
        <section className={`content-card ${className}`.trim()}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <Heading>{title}</Heading>
            {children}
        </section>
    );
}

export default Tarjeta;
