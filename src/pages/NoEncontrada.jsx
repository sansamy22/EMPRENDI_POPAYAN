import { Link } from 'react-router'
import './noEncontrada.css'

export default function NoEncontrada() {
  return (
    <section className="not-found-page">
      <div className="not-found-card">
        <p className="not-found-code">404</p>
        <h1>Página no encontrada</h1>
        <p>No encontramos la página que buscas.</p>
        <Link className="not-found-link" to="/">
          Volver a mensajes
        </Link>
      </div>
    </section>
  )
}
