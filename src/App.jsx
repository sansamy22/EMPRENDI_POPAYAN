import { Outlet, Route, Routes } from "react-router";
import Encabezado from "./components/Encabezado.jsx";
import MenuUsuario from "./components/MenuUsuario.jsx";
import PiePagina from "./components/PiePagina.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Accesibilidad from "./pages/Accesibilidad.jsx";
import Ayuda from "./pages/Ayuda.jsx";
import Configuracion from "./pages/Configuracion.jsx";
import Contacto from "./pages/Contacto.jsx";
import Inicio from "./pages/Inicio.jsx";
import Login from "./pages/Login.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";
import Perfil from "./pages/Perfil.jsx";
import Registro from "./pages/Registro.jsx";
import Recursos from "./pages/Recursos.jsx";
import Tecnologias from "./pages/Tecnologias.jsx";
import Terminos from "./pages/Terminos.jsx";
import "./App.css";

function DashboardLayout() {
    return (
        <div className="app-shell">
            <Encabezado>
                <MenuUsuario />
            </Encabezado>
            <div className="app-body">
                <Sidebar />
                <main className="main-content">
                    <Outlet />
                </main>
            </div>
            <PiePagina />
        </div>
    );
}

function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/" element={<DashboardLayout />}>
                <Route index element={<Inicio />} />
                <Route path="perfil" element={<Perfil />} />
                <Route path="tecnologias" element={<Tecnologias />} />
                <Route path="recursos" element={<Recursos />} />
                <Route path="contacto" element={<Contacto />} />
                <Route path="configuracion" element={<Configuracion />} />
                <Route path="terminos-y-condiciones" element={<Terminos />} />
                <Route path="accesibilidad" element={<Accesibilidad />} />
                <Route path="ayuda-pqr" element={<Ayuda />} />
                <Route path="*" element={<NoEncontrada />} />
            </Route>
        </Routes>
    );
}

export default App;
