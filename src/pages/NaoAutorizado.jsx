import { Link } from "react-router-dom";
import "./Homepage.css";

export default function NaoAutorizado() {
    return (
        <div className="container text-center text-light py-5">
            <div className="homepage-card">
                <div className="display-1">🚫</div>
                <h1 className="display-6">Área reservada</h1>
                <p className="lead">A tua conta não tem acesso a esta página.</p>
                <Link to="/" className="home-botao d-inline-block mt-3">
                    Voltar ao início
                </Link>
            </div>
        </div>
    );
}