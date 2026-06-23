// Importar modulos de react / dependencias
import React, {Fragment} from "react";

// Funcion del componente
const MiComponente =  () =>{

    /*const nombre = "Jose";
    let web = "youtube.com";*/
    let user ={
        nombre: "Jose",
        apellido: "Glez",
        web: "youtube.com"
    }
    return (
        <>
            <hr/>
            <p>Este es mi primer componente</p>
            <ul>
                <li>
                    Nombre: <strong>{JSON.stringify(user.nombre)}</strong>
                </li>
                <li>
                    Apellido: <strong>{JSON.stringify(user.apellido)}</strong>
                </li>
                <li>
                    Web: <strong>{JSON.stringify(user.web)}</strong>
                </li>
            </ul>
        </>
    );
}

// Export
export default MiComponente;