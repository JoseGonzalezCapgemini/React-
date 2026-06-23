import React, { useEffect } from 'react'

export const AvisoComponent = () => {

    useEffect (() =>{
        alert("El componente esta montado");

        return () => {
            alert("Componente desmontado");
        }
    },[]);

  return (
    <div>
        <hr />
        <h3>Hemos superado los 20 cambios</h3>
        <button onClick={ e => {alert( "kiubo")}}>Mostrar Alerta</button>
    </div>
  )
}
