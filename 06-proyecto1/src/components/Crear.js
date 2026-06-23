import React, { useState } from 'react'

export const Crear = () => {

    const componentTitle = "Add Movie";
    const [movieState, setMovieState] = useState({
        title: "",
        description: ""
    });
    
    const { title, description } = movieState;

    const getFormData = e => {
        e.preventDefault();

        // Conseguir datos del form 
        let title = e.target.title.value;
        let description = e.target.description.value;

        // Crear Objeto de la pelicula a guardar
        let movie = {
            id: new Date().getTime(),
            title,
            description
        }

        // Guardar Estado
        setMovieState(movie);
        console.log(movieState);

        // Guardar en local Storage
        localStorage.setItem('movies', JSON.stringify([movie]));

    }
    return (
        <div className="add">
                  <h3 className="title">
                      {componentTitle}
                  </h3>
                  <strong>
                    { (title && description ) && "Has Creado la pelicula "+title }
                  </strong>
                  
                  <form onSubmit={getFormData}>
                        <input 
                            type="text"
                            id="title" 
                            name='titulo'
                            placeholder="Title" />

                        <textarea 
                            id="description"
                            name='description'
                            placeholder="Description">   
                        </textarea>

                        <input type="submit"
                            id="save"
                            value="Save" />

                  </form>
        </div>
    )
}
