import React, { useState } from 'react'

export const FormComponent = () => {
    const [user, setUser] = useState({});
    const getFormData = e => {
        e.preventDefault();

        let data = e.target;

        let user1 = {
            nombre: data.nombre.value,
            apellido: data.apellido.value,
            genero: data.genero.value,
            bio: data.bio.value,
            enviar: data.enviar.value
        }
        setUser(user1);
        console.log(user1);
    }

    const cambiarDatos = e => {
        let name = e.target.name;
        let modUser = user;

        //modUser[name] = e.target.value;

        // setUser(lastState => {
        //     return{
        //         ...lastState,
        //         [name]: e.target.value
        //     }
        // });
        setUser(lastState => ({
            ...lastState,
            [name]: e.target.value
        }))
    }
    
    return (
        <div>
            <h1>Formularios Con React</h1>
            
            {user.bio && user.bio.length >= 1 && (
                <div className='info_user label'>
                    {user.nombre} {user.apellido} es un {user.genero} y su biografia es la siguiente {user.bio}
                </div>
            )}

            <form onSubmit={getFormData}>
                <input type="text"
                        placeholder='Nombre' 
                        name="nombre"
                        onChange={cambiarDatos}/>
                <input type='text' 
                       placeholder='Apellido' 
                       name="apellido"
                       onChange={cambiarDatos}/>
                <select name='genero' onChange={cambiarDatos}>
                    <option value="hombre">Hombre</option>
                    <option value="mujer">Mujer</option>
                </select>
                <textarea placeholder='Biografia'
                          name='bio'
                          onChange={cambiarDatos}></textarea>
                <input type='submit' value='Enviar' name='enviar' />
            </form>
        </div>
    )
}
