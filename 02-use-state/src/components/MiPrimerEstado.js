import React, {useState} from 'react'

export const MiPrimerEstado = () => {
    /*let nombre = "Yo";

    const cambiarNombre = e => {
        nombre = "Tu";
    }*/

    const [ nombre, setNombre ] = useState("Yo");

    const cambiarNombre = (e, nombreFijo) => {
        setNombre(nombreFijo);
        console.log(e.target);
    }

  return (
    <div>
        <h3>Componente: MiPrimerEstado</h3>

        <strong>
            {nombre}
        </strong>
        &nbsp;
        <button onClick={ e=> cambiarNombre(e, "Tu") }>Cambiar</button>

        &nbsp;
        <input type='text' onKeyUp={ e => cambiarNombre(e, e.target.value) } placeholder="Cambiar el nombre"/>
    </div>
  )
}
