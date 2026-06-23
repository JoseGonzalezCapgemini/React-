import React, { useEffect, useState } from 'react'
import { AvisoComponent } from './AvisoComponent';

export const PruebasComponents = () => {
    const [usuario, setUsuario] = useState("Yo");
    const [fecha, setFecha] = useState("05-26-2026");
    const [contador, setContador] = useState(0);
    
    const modUser = e => {
        setUsuario(e.target.value);
        console.log("User Change")
    }

    const dateChange = e => {
        setFecha(new Date().toLocaleDateString());
    }

    // Se ejecuta solo una vez
    useEffect(() => {
        console.log("Pruebas Component");
    }, []);

    // Se ejecuta cuando cambia usuario o fecha
    useEffect(() => {
        setContador(c => c + 1);
        console.log("User Change");
    }, [usuario, fecha]);

    return (
        <div>
            <h1>El efecto - Hook UseEffect</h1>

            <strong className={contador >= 10 ? 'label label-green' : 'label'}>
                {usuario}
            </strong>

            <strong>{fecha}</strong>

            <p>
                <input 
                    type='text' 
                    onChange={modUser} 
                    placeholder='Cambia el nombre' 
                />

                <button onClick={dateChange}>
                    Cambiar Fecha
                </button>
            </p>
            
            {usuario === "Yo" && <AvisoComponent />}
        </div>
    )
}