import React from "react";

export const SegundoComponente = () => {
    const libros = ["Harry Potter", "Juego de Tronos", "Clean Code"];

    return (
        <div className="segundo-componente">
            <ul>
                <li>
                    {libros[0]}
                </li>
                <li>
                    {libros[1]}
                </li>
                <li>
                    {libros[2]}
                </li>
            </ul>

        </div>
    )
}