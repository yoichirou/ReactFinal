import { useEffect, useState } from "react";

const ROLES = ["consumidor", "gestor", "cozinheiro"];

export default function UserRoles() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:3000/users-roles")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Erro HTTP ${response.status}`);
                }
                return response.json();
            })
            .then((data) => setUsers(data.users))
            .catch((err) => setError(err.message));
    }, []);

    async function changeRole(name, role) {
        try {
            const response = await fetch("http://localhost:3000/user-update", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, role }),
            });

            if (!response.ok) {
                throw new Error("Falha ao atualizar a role");
            }

            setUsers((prev) =>
                prev.map((u) => (u.name === name ? { ...u, role } : u))
            );
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="painel roles" id="form">
            <h6>Roles dos utilizadores</h6>
            {error && <p className="text-danger">{error}</p>}
            <ul className="list-unstyled">
                {users.map((u) => (
                    <li key={u.name} className="d-flex justify-content-between gap-3 mb-2">
                        <span>{u.name}</span>
                        <select className="form-select"
                            value={u.role}
                            onChange={(e) => changeRole(u.name, e.target.value)}
                        >
                            {ROLES.map((r) => (
                                <option key={r} value={r}>{r}</option>
                            ))}
                        </select>
                    </li>
                ))}
            </ul>
        </div>
    );
}