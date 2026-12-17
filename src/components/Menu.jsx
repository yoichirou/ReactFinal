    import './Menu.css'

    export default function Menu({ title, restaurantData = [], fallbackText, onSelectMenu, onUpdateEstado  }) {
        return (
            <section className="menu-category">
                <h2>{title}</h2>
                {(restaurantData.length === 0) && <p className="fallback-text">{fallbackText}</p>}
                {restaurantData && restaurantData.length > 0 && (
                    <ul className="menu">
                        {restaurantData.map((item) => (
                            <li key={item.id} className="menu-item">
                                <button onClick={() => onSelectMenu(item)}>
                                    <img src={`http://localhost:3000/${item.image.src}`} alt={item.image.alt} />
                                    <h3>{item.title}</h3>
                                </button>
                                {onUpdateEstado && (
                                <div className="estado-pedido">
                                    <p>Estado: {item.estado ?? "pendente"}</p>
                                    <button aria-pressed={item.estado === "em confeção"} onClick={() => onUpdateEstado(item.id, "em confeção")}>
                                        Em confeção
                                    </button>
                                    <button aria-pressed={item.estado === "entregue"} onClick={() => onUpdateEstado(item.id, "entregue")}>
                                        Entregue
                                    </button>
                                </div>
                            )}
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        );
    } 