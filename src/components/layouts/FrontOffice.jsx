import './frontoffice.css';
import '../../pages/homepage.css';
import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from '../../contexts/AuthContext';



export default function FrontOffice() {

    const { logout, user } = useAuth();

    return (
        <div>
            <nav className="navbar navbar-dark bg-transparent py-3 border-bottom border-white border-opacity-10">
                <div className="container">
                    <Link className="navbar-brand home-marca" to="/">O Nosso Restaurante</Link>

                    <div className="d-flex align-items-center gap-3 ms-auto">
                        {!user ? (
                            <>
                                <Link className="home-link" to="/registo">Criar conta</Link>
                                <Link className="home-botao" to="/login">Entrar</Link>
                            </>
                        ) : (
                            <>
                                <span className="text-light">Olá, {user.name}</span>
                                <button className="home-botao" onClick={logout}>Sair</button>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            <Outlet />

            <footer className="rodape">
                <div className="rodape-colunas">
                    <div>
                        <h5>O Nosso Restaurante</h5>
                        <p>Cozinha portuguesa, feita como em casa.</p>
                    </div>
                    <div>
                        <h5>Horário</h5>
                        <p>Terça a domingo<br />12h–15h e 19h–23h</p>
                    </div>
                    <div>
                        <h5>Contactos</h5>
                        <p>Rua das Oliveiras, 12, Lisboa<br />reservas@onossorestaurante.com</p>
                    </div>
                </div>
                <p className="rodape-fim">© {new Date().getFullYear()} · Bom apetite e até já.</p>
            </footer>
        </div>
    );
}