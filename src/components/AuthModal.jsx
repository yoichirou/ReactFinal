import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./AuthModal.css";

export default function AuthModal({ children }) {
    const ref = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!ref.current.open) ref.current.showModal();
    }, []);

    const fechar = () => navigate("/");

    return (
        <dialog
            ref={ref}
            className="auth-modal"
            onCancel={(e) => { e.preventDefault(); fechar(); }}
        >
            <button type="button" className="auth-fechar" onClick={fechar} aria-label="Fechar">
                ✕
            </button>
            {children}
        </dialog>
    );
}