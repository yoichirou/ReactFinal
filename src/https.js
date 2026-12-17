export async function updateMenu(userMenu) {
    const response = await fetch("http://localhost:3000/user-menu", {
        method: "PUT",
        body: JSON.stringify({ menu: userMenu }),
        headers: {
            "Content-Type": "application/json",
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Falha ao atualizar os lugares.");
    }

    return data.message;
}

