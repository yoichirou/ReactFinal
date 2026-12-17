import { Link } from "react-router-dom";
import "./Homepage.css"; // ajusta o caminho

export default function ErrorPage() {
    return (
        <div className="container text-center text-light py-5">
            <div className="homepage-card">
                <div className="display-1">🧭</div>
                <h1 className="display-6">Estás perdido?</h1>
                <p className="lead">
                    Este prato não está na carta. A página que procuras não existe.
                </p>
                <Link to="/" className="home-botao d-inline-block mt-3">
                    Voltar ao início
                </Link>
            </div>
        </div>
    );
}