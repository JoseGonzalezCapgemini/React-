import React, { useEffect, useState } from 'react'


export const AjaxComponent = () => {

  const [user, setUser] = useState([]);

  const [loading, setLoader] = useState(true);

  const [errores, setErrores] = useState([]);

  const getUsersAjax = () => {
    fetch("http://localhost:3001/users")
      .then(response => response.json())
      .then(
        final_response => {
          console.log(final_response);
          //setUser(final_response);
          setUser(final_response.map(u => u.data))
        },
        error => {
          console.log(error);
        })
  }

  const getUserAjaxAsync = () => {
    setTimeout(async() => {
      try {
        const peticion = await fetch("http://localhost:3001/users");
        const result = await peticion.json();

        console.log(result.map(u => u.data));
        setUser(result.map(u => u.data));
        setLoader(false);

      } catch (error) {
        
        const mensaje = error instanceof Error 
                ? error.message 
                : "Error desconocido";

        console.log(mensaje);
        setErrores(mensaje);

      }
    }, 2000);
    
  }

  useEffect(() =>{
    getUserAjaxAsync();
  }, []);

  if(errores.length > 0){
    // CUando pasa algun error
    return (
      <div className='errores'>
        {errores}
      </div>
    );

  }else if(loading === true){
      // Cuando todo esta cargando

    return (
      <div className='cargando'>
        Cargando datos...
      </div>
    );
  }else if(loading === false && errores.length === 0){
    // Cuando todo ha ido bien 
    return (
      <div>
        <h2>Listado de usuarios via Ajax</h2>
        <ol className='user'>
          {
            user.map(u => (
              <li key={u.id}>
                {u.first_name}
              </li>
            ))
          }
        </ol>

      </div>
    )
  }
}
