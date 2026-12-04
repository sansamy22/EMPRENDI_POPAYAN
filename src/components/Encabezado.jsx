import logo from "../Images/logo.svg";

function Encabezado({ children }) {
    return (
        <header className="site-header">
            <div className="header-brand">
                <img className="brand-mark" src={logo} alt="" />
                <span>Emprendi<strong>POP</strong></span>
            </div>
            {children}
        </header>
    );
}

export default Encabezado;
