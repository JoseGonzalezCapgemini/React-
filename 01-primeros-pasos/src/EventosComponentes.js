import React from "react";

export const EventosComponente = () => {
    const hasDadoClick = (e, nombre) => {
        alert("Has dado click al boton !! "+ nombre)
    }

    const dobleClick = (e) => {
        alert("Has dado doble Click");
    }
    
    const hasEvent =(e, accion) => {
        console.log(`Has ${accion} a la caja con el mouse`);
    }

    const estasDentro = e => {
        console.log("Estas dentro del input, mete tu nombre");
    }

    const estasFuera = e => {
        console.log("EStas fuera del input");
    }
    
    return (
        <div>
            <h1>
                Eventos en React
            </h1>
            <p>
                <button onClick={ e => hasDadoClick(e,"Tu") }>Dame click!</button>
            </p>
            
            <p>
                <button onDoubleClick={ dobleClick }>Dame doble click!</button>
            </p>
            
            <div id="caja">
                onMouseEnter={ e => hasEvent(e, "Entrado") }
                onMouseLeave= { e => hasEvent(e, "Salido") }
                {/* Evento onMouseEnter y onMouseLeave */}
                pasa por encima
            </div>

            <p>
                <input type="text" onFocus={ estasDentro } onBlur={ estasFuera } placeholder="Introduce tu nombre" />
            </p>
        </div>
    )
}