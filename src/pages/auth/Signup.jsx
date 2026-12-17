import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Signup() {
    const [passMatch, setPassMatch] = useState(true);
    const navigate = useNavigate();



    async function registUser(event) {
        event.preventDefault();

        //recebemos os dados do form
        const formData = new FormData(event.target);

        //fazemos as validações de frontend
        if (formData.get("password") !== formData.get("passwordConfirmation")) {
            setPassMatch(false);
            return;
        }

        //enviamos a api para registar o user.
        const user = {
            name: formData.get("name"),
            email: formData.get("email"),
            password: formData.get("password"),
            termsAndConditions: true,
            role: "consumidor",
        };

        //pedido á api
        try {
            const response = await fetch("http://localhost:3000/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user),
            });

            if (!response.ok) {
                throw new Error("Falha no registo");
            }

            navigate("/", { state: { message: "User adicionado com sucesso!" } });
        } catch (error) {
            console.error(error.message);
            // opcional: mostrar erro ao utilizador com um useState
        }

    }


    return (
        <div className="painel" id="form">
            <h6>Registo de Users</h6>
            <form onSubmit={registUser}>
                <div className="control-row mb-3">
                    <label for="exampleInputEmail1" className="form-label">
                        Nome
                    </label>
                    <input
                        name="name"
                        type="text"
                        className="form-control"
                        id="exampleInputEmail1"
                        aria-describedby="emailHelp"
                    />
                    <label for="exampleInputEmail1" className="form-label">
                        Email address
                    </label>
                    <input
                        name="email"
                        type="email"
                        className="form-control"
                        id="exampleInputEmail1"
                        aria-describedby="emailHelp"
                    />
                </div>
                <div className="control-row mb-3">
                    <label for="exampleInputPassword1" className="form-label">
                        Password
                    </label>
                    <input
                        name="password"
                        type="password"
                        className="form-control"
                        id="exampleInputPassword1"
                    />
                </div>
                <div className="mb-3">
                    <label for="exampleInputPassword1" className="form-label">
                        Confirme a pass:
                    </label>
                    <input
                        name="passwordConfirmation"
                        type="password"
                        className="form-control"
                        id="exampleInputPassword1"
                    />
                </div>
                {!passMatch && (
                    <p className="text-danger text-center">
                        Atenção que as passwords não coincidem
                    </p>
                )}
                <div className="mb-3 form-check d-flex justify-content-center gap-2 ps-0">
                    <input
                        required
                        type="checkbox"
                        className="form-check-input ms-0"
                        id="exampleCheck1"
                    />
                    <label className="form-check-label" for="exampleCheck1">
                        Aceito os termos e condições
                    </label>
                </div>
                <button type="submit" className="btn btn-primary">
                    Submit
                </button>
            </form>
        </div>
    );
}
