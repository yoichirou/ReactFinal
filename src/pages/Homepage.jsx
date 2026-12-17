import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import '../pages/homepage.css'
import { useEffect } from "react";




export default function Homepage(){

    const location = useLocation();
    const navigate = useNavigate();
    const message = location.state?.message;
    const { user } = useAuth();

    useEffect(() => {
            if (!message) return;
            const timer = setTimeout(
                () => navigate(location.pathname, { replace: true, state: null }),
                3000
            );
            return () => clearTimeout(timer);
        }, [location.key]);

    return (
        <div className="container text-center text-light py-5">
            {message && <div className="aviso-sucesso">{message}</div>}

            <div className="homepage-card" style={{ maxWidth: "40rem" }}>
                <div className="display-1">🍽️</div>
                <h1 className="display-5 fw-bold text-warning">Bem-vindo</h1>
                <p className="lead">Cozinha portuguesa, feita como em casa.</p>

                {user?.role === "consumidor" &&
                    <Link className="btn btn-warning btn-lg m-2" to="/consumidor">Cliente</Link>
                }
                {user?.role === "gestor" &&
                    <Link className="btn btn-warning btn-lg m-2" to="/gestor">Gestor</Link>
                }
                {user?.role === "cozinheiro" &&
                    <Link className="btn btn-warning btn-lg m-2" to="/cozinha">Cozinha</Link>
                }
            </div>
        </div>
    );
}