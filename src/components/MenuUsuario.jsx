import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

function MenuUsuario() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [feedback, setFeedback] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    useEffect(() => {
        let isCurrent = true;

        async function loadSession() {
            try {
                const response = await fetch("/api/session", { credentials: "same-origin" });
                if (response.status === 401) {
                    if (isCurrent) {
                        setUsername("");
                    }
                    return;
                }
                if (!response.ok) {
                    throw new Error("No se pudo consultar la sesión.");
                }
                const result = await response.json();
                if (isCurrent) {
                    setUsername(result.username);
                }
            } catch (error) {
                if (isCurrent) {
                    setFeedback(error.message || "No se pudo contactar al servidor.");
                }
            } finally {
                if (isCurrent) {
                    setIsLoading(false);
                }
            }
        }

        loadSession();
        return () => {
            isCurrent = false;
        };
    }, []);

    async function handleLogout() {
        setFeedback("");
        setIsLoggingOut(true);

        try {
            const response = await fetch("/api/logout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({})
            });
            if (!response.ok) {
                throw new Error("No se pudo cerrar la sesión. Inténtalo de nuevo.");
            }
            navigate("/login");
        } catch (error) {
            setFeedback(error.message || "No se pudo contactar al servidor.");
        } finally {
            setIsLoggingOut(false);
        }
    }

    if (isLoading) {
        return <p className="user-menu-status">Cargando sesión...</p>;
    }

    return (
        <div className="user-menu">
            {username ? (
                <>
                    <span className="user-greeting">Hola, {username}</span>
                    <Link to="/perfil">Mi perfil</Link>
                    <Link to="/configuracion">Configuración</Link>
                    <button type="button" onClick={handleLogout} disabled={isLoggingOut}>
                        {isLoggingOut ? "Cerrando..." : "Cerrar sesión"}
                    </button>
                </>
            ) : (
                <>
                    <Link to="/login">Iniciar sesión</Link>
                    <Link className="user-register-link" to="/registro">Crear cuenta</Link>
                </>
            )}
            {feedback && <span className="user-menu-error" role="alert">{feedback}</span>}
        </div>
    );
}

export default MenuUsuario;
