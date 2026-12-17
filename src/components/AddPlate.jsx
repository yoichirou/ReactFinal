import { useNavigate } from "react-router-dom";

const labels = {
    entradas: "Nome da Entrada",
    pratoPrincipal: "Nome do Prato Principal",
    sobremesas: "Nome da Sobremesa",
};


export default function AddPlate( {TipoMenu, categoria} ) {    
    const navigate = useNavigate();    

    async function registMenu(event) {
        event.preventDefault();

        //recebemos os dados do form
        const formData = new FormData(event.target);        

        //enviamos a api para registar o user.
        const Menu = {            
            title: formData.get("title"),
            image: {src : "nophoto.jpg"},            
        };
        console.log(Menu)
        //pedido á api
        try {
            const response = await fetch(`http://localhost:3000/signup-Menu/${categoria}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Menu),
            });

            if (!response.ok) {
                throw new Error("Falha no registo");
            }

            navigate("/gestor", { state: { message: "Prato adicionado com sucesso!" } });
        } catch (error) {
            console.error(error.message);
            // opcional: mostrar erro ao utilizador com um useState
        }

    }


    return (
        <div className="flex-fill painel" id="form">
            <h6>Registo de {TipoMenu}</h6>
            <form onSubmit={registMenu}>
                <div className="control-row mb-3">                    
                    <label  className="form-label">
                        {labels[categoria]}
                    </label>
                    <input
                        name="title"
                        type="text"
                        className="form-control"
                        required                        
                    />  
                </div>             
                <button type="submit" className="counter">
                    Adicionar
                </button>
            </form>
        </div>
    );
}