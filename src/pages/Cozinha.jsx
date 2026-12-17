import { useEffect, useState } from "react";
import Menu from "../components/Menu";



export default function Cozinha(){
    
    const [userMenu, setUserMenu] = useState([]);


    // carregamento dos lugares guardados
    useEffect(() => {
        fetch("http://localhost:3000/user-menu")
            .then((response) => response.json())
            .then((resData) => {
                setUserMenu(resData.menu);
            })
    }, []);

    const userIDs = [...new Set(userMenu.map((prato) => prato.userID))];

    async function atualizarEstado(id, estado) {
    try {
        const response = await fetch(`http://localhost:3000/user-menu/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ estado }),
        });

        if (!response.ok) throw new Error("Falha ao atualizar");

        setUserMenu((anteriores) =>
            anteriores.map((p) => (p.id === id ? { ...p, estado } : p))
        );
    } catch (error) {
        alert(error.message);
    }
    }


    if (userIDs.length === 0) {
        return <p>Não existem Menus</p>;
    }
    

    return(
        userIDs.map((userID) => (
        <Menu
                    key={userID}
                    title={userID}
                    fallbackText="Não existem Menus"
                    restaurantData={userMenu.filter((prato) => prato.userID === userID)}
                    onUpdateEstado={atualizarEstado}
                />
        ))
    )
}