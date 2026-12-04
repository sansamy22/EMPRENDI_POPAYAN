import { NavLink } from "react-router";
import { opcionesMenu } from "../data/menu.js";

function Sidebar() {
    return (
        <aside className="sidebar">
            <p className="sidebar-title">Explora</p>
            <nav aria-label="Enlaces de información">
                {opcionesMenu.map((opcion) => (
                    <NavLink
                        key={opcion.path}
                        to={opcion.path}
                        end={opcion.path === "/"}
                        className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
                    >
                        <span aria-hidden="true">{opcion.icon}</span>
                        {opcion.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;
