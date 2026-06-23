import React, {useState} from 'react'
import PropTypes from "prop-types"

export const Ejercicio = ({year}) => {
    
    const [yearA, setYear] = useState(year);

    const actions = (e, action) =>{
        if(action === 1) setYear(yearA+1);
        else setYear(yearA-1);
    }
    
    const changeYear = e => {
        let data = parseInt(e.target.value);

        if(Number.isInteger(data)){setYear(data);}
        else{ alert("No valido"); setYear(year);}
    }

    return (
    <div>
        <h2>Ejercicioscon Eventos y UseState</h2>
        <strong className='label label-green'>
            {yearA}
        </strong>
        <p>
            <button onClick={e => actions(e, 1)}>Siguiente</button>
            &nbsp;
            <button onClick={e => actions(e, 0)}>Anterior</button>
        </p>
        <p> Cambiar Año
            <input
                onChange={ e => changeYear(e) }
                type='text' 
                placeholder='Cambiar el año'
            />
        </p>
        
    </div>
  )
}

Ejercicio.propTypes = {
    year: PropTypes.number.isRequired
}
