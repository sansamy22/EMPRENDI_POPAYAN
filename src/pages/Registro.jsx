import { useState } from "react";
import { Link, useNavigate } from "react-router";
import logo from "../Images/logo.svg";
import PiePagina from "../components/PiePagina.jsx";

const meses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

function Registro() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        contact: "",
        fullName: "",
        username: "",
        password: "",
        day: "",
        month: "",
        year: ""
    });
    const [fieldErrors, setFieldErrors] = useState({});
    const [feedback, setFeedback] = useState("");
    const [isError, setIsError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    function updateField(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        setFieldErrors((current) => ({
            ...current,
            [name]: "",
            ...(name === "day" || name === "month" || name === "year" ? { birthDate: "" } : {})
        }));
        setFeedback("");
    }

    function validate() {
        const errors = {};
        const contact = form.contact.trim();
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
        const digits = contact.replace(/\D/g, "");
        const validPhone = /^\+?[0-9][0-9\s().-]*$/.test(contact)
            && digits.length >= 7
            && digits.length <= 15;
        if (!validEmail && !validPhone) {
            errors.contact = "Introduce un correo o número de móvil válido.";
        }
        if (!form.fullName.trim() || form.fullName.trim().length > 100) {
            errors.fullName = "Introduce un nombre completo válido.";
        }
        if (!form.username.trim() || form.username.trim().length > 32) {
            errors.username = "El nombre de usuario debe tener entre 1 y 32 caracteres.";
        }
        if (form.password.length < 9 || form.password.length > 128 || !/[A-ZÁÉÍÓÚÜÑ]/.test(form.password)) {
            errors.password = "Usa al menos 9 caracteres e incluye una letra mayúscula.";
        }

        const day = Number(form.day);
        const month = Number(form.month);
        const year = Number(form.year);
        const birthday = new Date(year, month - 1, day);
        if (!day || !month || !year
            || birthday.getFullYear() !== year
            || birthday.getMonth() !== month - 1
            || birthday.getDate() !== day) {
            errors.birthDate = "Selecciona una fecha de nacimiento válida.";
        } else {
            const today = new Date();
            const eighteenthBirthday = new Date(year + 18, month - 1, day);
            if (eighteenthBirthday > today) {
                errors.birthDate = "Necesitas ser mayor de edad para crear tu cuenta.";
            }
        }
        return errors;
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setFeedback("");
        setIsError(false);
        const errors = validate();
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) {
            return;
        }

        const birthDate = `${form.year}-${form.month.padStart(2, "0")}-${form.day.padStart(2, "0")}`;
        setIsSubmitting(true);
        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({
                    contact: form.contact.trim(),
                    full_name: form.fullName.trim(),
                    username: form.username.trim(),
                    password: form.password,
                    birth_date: birthDate
                })
            });
            const result = await response.json();
            if (!response.ok) {
                const errorField = result.field === "full_name"
                    ? "fullName"
                    : result.field === "birth_date"
                        ? "birthDate"
                        : result.field;
                if (["contact", "username", "password", "birthDate", "fullName"].includes(errorField)) {
                    setFieldErrors((current) => ({ ...current, [errorField]: result.message }));
                } else {
                    setFeedback(result.message || "No se pudo crear la cuenta.");
                    setIsError(true);
                }
                return;
            }
            navigate("/login", { state: { message: "Cuenta creada. Ya puedes iniciar sesión." } });
        } catch {
            setFeedback("No se pudo contactar al servidor. Inicia la aplicación con npm run dev e inténtalo de nuevo.");
            setIsError(true);
        } finally {
            setIsSubmitting(false);
        }
    }

    const currentYear = new Date().getFullYear();

    return (
        <main className="auth-page">
            <section className="auth-card auth-card-wide" aria-labelledby="register-title">
                <p className="auth-brand">
                    <img src={logo} alt="" />
                    <span>EmprendiPOP</span>
                </p>
                <h1 id="register-title">Crea tu cuenta</h1>
                <p className="auth-description">Únete a la comunidad de emprendedores de Popayán.</p>
                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    <div className="form-field">
                        <label htmlFor="register-contact">Correo electrónico o número de móvil</label>
                        <input id="register-contact" name="contact" autoComplete="email" value={form.contact} onChange={updateField} aria-invalid={Boolean(fieldErrors.contact)} aria-describedby={fieldErrors.contact ? "register-contact-error" : undefined} />
                        {fieldErrors.contact && <p className="field-error" id="register-contact-error">{fieldErrors.contact}</p>}
                    </div>
                    <div className="form-field">
                        <label htmlFor="register-full-name">Nombre completo</label>
                        <input id="register-full-name" name="fullName" autoComplete="name" value={form.fullName} onChange={updateField} aria-invalid={Boolean(fieldErrors.fullName)} aria-describedby={fieldErrors.fullName ? "register-name-error" : undefined} />
                        {fieldErrors.fullName && <p className="field-error" id="register-name-error">{fieldErrors.fullName}</p>}
                    </div>
                    <div className="form-field">
                        <label htmlFor="register-username">Nombre de usuario</label>
                        <input id="register-username" name="username" autoComplete="username" value={form.username} onChange={updateField} aria-invalid={Boolean(fieldErrors.username)} aria-describedby={fieldErrors.username ? "register-username-error" : undefined} />
                        {fieldErrors.username && <p className="field-error" id="register-username-error">{fieldErrors.username}</p>}
                    </div>
                    <div className="form-field">
                        <label htmlFor="register-password">Contraseña</label>
                        <input id="register-password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={updateField} aria-invalid={Boolean(fieldErrors.password)} aria-describedby={fieldErrors.password ? "register-password-hint register-password-error" : "register-password-hint"} />
                        <span className="field-hint" id="register-password-hint">Mínimo 9 caracteres y una mayúscula.</span>
                        {fieldErrors.password && <p className="field-error" id="register-password-error">{fieldErrors.password}</p>}
                    </div>
                    <fieldset className="form-field birth-field">
                        <legend>Fecha de nacimiento</legend>
                        <div className="birth-date">
                            <select aria-label="Día" name="day" value={form.day} onChange={updateField}>
                                <option value="">Día</option>
                                {Array.from({ length: 31 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}
                            </select>
                            <select aria-label="Mes" name="month" value={form.month} onChange={updateField}>
                                <option value="">Mes</option>
                                {meses.map((mes, index) => <option key={mes} value={index + 1}>{mes}</option>)}
                            </select>
                            <select aria-label="Año" name="year" value={form.year} onChange={updateField}>
                                <option value="">Año</option>
                                {Array.from({ length: 121 }, (_, index) => currentYear - index).map((year) => <option key={year} value={year}>{year}</option>)}
                            </select>
                        </div>
                        {fieldErrors.birthDate && <p className="field-error" id="register-birth-error">{fieldErrors.birthDate}</p>}
                    </fieldset>
                    <button className="button-primary auth-submit" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
                    </button>
                    {feedback && <p className={`form-feedback${isError ? " is-error" : ""}`} role={isError ? "alert" : "status"}>{feedback}</p>}
                </form>
                <p className="auth-switch">¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link></p>
                <button className="auth-home" type="button">Volver al inicio</button>
                <p className="brand-footer">EmprendiPOP.com</p>
                <PiePagina />
            </section>
        </main>
    );
}

export default Registro;
