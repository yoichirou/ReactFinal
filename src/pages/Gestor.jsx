import { useLocation, useNavigate } from "react-router-dom";
import AddPlate from "../components/AddPlate";
import UserRoles from "../components/UsersUpdate";
import { useEffect } from "react";



export default function Gestor() {

    const location = useLocation();
    const navigate = useNavigate();
    const message = location.state?.message;

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(
            () => navigate(location.pathname, { replace: true, state: null }),
            3000
        );
        return () => clearTimeout(timer);
    }, [location.key]);

    return (
        <div>
            {message && <div className="aviso-sucesso" role="status">{message}</div>}
            <div className="d-flex flex-column flex-lg-row gap-4">
                <AddPlate TipoMenu="Entradas" categoria="entradas" />
                <AddPlate TipoMenu="Prato Principal" categoria="pratoPrincipal" />
                <AddPlate TipoMenu="Sobremesas" categoria="sobremesas" />
            </div>
            <div>
                <UserRoles />
            </div>
        </div>
    )
}