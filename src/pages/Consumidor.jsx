import { useEffect, useState } from "react";
import Menu from "../components/Menu";
import { useLocation } from "react-router-dom";
import { updateMenu } from "../https";
import { useAuth } from "../contexts/AuthContext";


export default function EscolherMenu() {

    const [availableMenu, setAvailableMenu] = useState({
        entradas: [],
        pratoPrincipal: [],
        sobremesas: [],
    });

    const location = useLocation();
    const message = location.state?.message;   
    const { user } = useAuth(); 
    const [userMenu, setUserMenu] = useState([]);

   
    // carregamento dos Menus
    useEffect(() => {

        const getJson = (url) =>
            fetch(url)
                .then((response) => {
                    if (!response.ok) {
                        throw new Error(`Erro HTTP ${response.status}`);
                    }
                    return response.json();
                });
        Promise.all([
            getJson("http://localhost:3000/entradas"),
            getJson("http://localhost:3000/pratoP"),
            getJson("http://localhost:3000/sobremesas"),
        ])
            .then(([e, p, s]) => {
                setAvailableMenu({
                    entradas: e.entradas,
                    pratoPrincipal: p.pratoP,
                    sobremesas: s.sobremesas,
                });
            })
            .catch((err) => {
                console.warning(err.message);
            });
    }, []);

    // carregamento dos lugares guardados
    useEffect(() => {
        fetch("http://localhost:3000/user-menu")
            .then((response) => response.json())
            .then((resData) => {
                setUserMenu(resData.menu);
            })
    }, []);

    //Actualizar dados visualmente de acordo com o que o user selecionou
    function updateVisualUserMenu(selectedPlace) {                

        const prevMenu = userMenu || [];

        if (prevMenu.some((menu) => menu.id === selectedPlace.id)) {
            return;
        }

        const MenuComUser = {...selectedPlace, userID: user.name}

        // if user.name = user.name
        const updatedMenu = [MenuComUser, ...prevMenu];

        setUserMenu(updatedMenu);

        // Atualizar dados no servidor, para que quando eu faca refresh ele carregue os dados 'guardados'

        updateMenu(updatedMenu);
    }

    //função que remove o lugar
    function removeMenu(placeToDelete) {
        // O filter() percorre o arraye devolve uma lista nova APENAS com os lugares cujo 'id' seja diferente do lugar em que acabaste de clicar.
        const updatedMenu = userMenu.filter((menu) => menu.id !== placeToDelete.id);

        //Atualiza o para remover a imagem imediatamente visualmente
        setUserMenu(updatedMenu);

        // Manda a lista atualizada  para a API
        updateMenu(updatedMenu);
    } 

    //Mostrar só o menu do ID Logado.
    const meusPedidos = userMenu.filter((menu) => menu.userID === user?.name);

    return (
        <div>
            {message && <div className="d-inline-block text-center"><p className="border border-success rounded-pill text-success d-inline-block py-2 px-3 mb-0">{message}</p></div>}
            <h1 className="mt-2">Menu</h1>

            <Menu
                title='Escolha'
                fallbackText='Não existe items selecionados.'
                restaurantData={meusPedidos}
                onSelectMenu={removeMenu}

            />


            <Menu
                title='Entradas'
                fallbackText='Não existem Entradas'
                restaurantData={availableMenu.entradas}
                onSelectMenu={updateVisualUserMenu}
            />

            <Menu
                title='Prato Principal'
                fallbackText='Não existem Pratos-Principal'
                restaurantData={availableMenu.pratoPrincipal}
                onSelectMenu={updateVisualUserMenu}
            />

            <Menu
                title='Sobremesa'
                fallbackText='Não existem Sobremesas'
                restaurantData={availableMenu.sobremesas}
                onSelectMenu={updateVisualUserMenu}
            />
        </div>
    )
}