import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import logo from "../Images/logo.svg";
import PiePagina from "../components/PiePagina.jsx";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [feedback, setFeedback] = useState(location.state?.message || "");
    const [isError, setIsError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setFeedback("");
        setIsError(false);

        const errors = {};
        if (!identifier.trim()) {
            errors.identifier = "Introduce tu teléfono, usuario o correo.";
        }
        if (!password) {
            errors.password = "Introduce tu contraseña.";
        }
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) {
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({ identifier: identifier.trim(), password })
            });
            const result = await response.json();
            if (!response.ok) {
                if (result.field === "identifier" || result.field === "password") {
                    setFieldErrors({ [result.field]: result.message });
                } else {
                    setFeedback(result.message || "No se pudo iniciar sesión.");
                    setIsError(true);
                }
                return;
            }
            navigate("/", { replace: true });
        } catch {
            setFeedback("No se pudo contactar al servidor. Inicia la aplicación con npm run dev e inténtalo de nuevo.");
            setIsError(true);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card" aria-labelledby="login-title">
                <p className="auth-brand">
                    <img src={logo} alt="" />
                    <span>EmprendiPOP</span>
                </p>
                <h1 id="login-title">Inicia sesión en EmprendiPOP</h1>
                <p className="auth-description">Impulsa tus sueños y descubre emprendimientos locales.</p>
                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    <div className="form-field">
                        <label htmlFor="login-identifier">Teléfono, usuario o correo</label>
                        <input
                            id="login-identifier"
                            type="text"
                            autoComplete="username"
                            value={identifier}
                            aria-invalid={Boolean(fieldErrors.identifier)}
                            aria-describedby={fieldErrors.identifier ? "login-identifier-error" : undefined}
                            onChange={(event) => {
                                setIdentifier(event.target.value);
                                setFieldErrors((current) => ({ ...current, identifier: "" }));
                            }}
                        />
                        {fieldErrors.identifier && <p className="field-error" id="login-identifier-error">{fieldErrors.identifier}</p>}
                    </div>
                    <div className="form-field">
                        <label htmlFor="login-password">Contraseña</label>
                        <input
                            id="login-password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            aria-invalid={Boolean(fieldErrors.password)}
                            aria-describedby={fieldErrors.password ? "login-password-error" : undefined}
                            onChange={(event) => {
                                setPassword(event.target.value);
                                setFieldErrors((current) => ({ ...current, password: "" }));
                            }}
                        />
                        {fieldErrors.password && <p className="field-error" id="login-password-error">{fieldErrors.password}</p>}
                    </div>
                    <button className="auth-text-button" type="button" onClick={() => {
                        setFeedback("La recuperación por correo o teléfono requiere configurar el servicio de envío.");
                        setIsError(true);
                    }}>
                        ¿Olvidaste tu contraseña?
                    </button>
                    <button className="button-primary auth-submit" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Ingresando..." : "Iniciar sesión"}
                    </button>
                    <p className="auth-divider">o continúa con</p>
                    <button
                        className="button-secondary auth-google"
                        type="button"
                        onClick={() => {
                            setFeedback("El inicio de sesión con Google requiere configurar OAuth y aún no está disponible.");
                            setIsError(true);
                        }}
                    >
                        Iniciar sesión con Google
                    </button>
                    {feedback && <p className={`form-feedback${isError ? " is-error" : ""}`} role={isError ? "alert" : "status"}>{feedback}</p>}
                </form>
                <p className="auth-switch">¿Aún no tienes cuenta? <Link to="/registro">Crear cuenta</Link></p>
                <button className="auth-home" type="button">Volver al inicio</button>
                <p className="brand-footer">EmprendiPOP.com</p>
                <PiePagina />
            </section>
        </main>
    );
}

export default Login;
