import React, { useEffect, useState } from 'react'
import { GetStorage } from '../helper/GetStorage';
import { Edit } from './Edit';

export const Listado = ({listState, setListState}) => {
    // const [listState, setListState] = useState([]);

    const [edit, setEdit] = useState(0);
    useEffect(() =>{
        console.log("Component loaded");
        getMovies();
    }, []);

    const getMovies = () => {
        setListState(GetStorage("movies"));
    }
    const deleteMovie = (id) => {
        let movies = GetStorage("movies");

        let newMovies = movies.filter( movie => movie.id !== parseInt(id))
        console.log(newMovies);

        setListState(newMovies);

        localStorage.setItem("movies", JSON.stringify(newMovies));
    }
    if(listState === null || listState.length === 0  || listState === undefined) return <h2>There are no Available Movies</h2>
    return (
        <>
           {
                
                listState.map(movie => {
                    return(
                        <article key={movie.id} className="movie-item">
                            <h3 className="title">
                                {movie.title}
                            </h3>

                            <p className="description">
                                {movie.description}
                            </p>

                            <button className="edit" onClick={ () => setEdit(movie.id) }>Edit</button>
                            <button className="delete" onClick={ () => deleteMovie(movie.id) }>Delete</button>

                            {/* Aparece Formulario de editar */}
                            { edit === movie.id && (
                                <Edit />
                            )}
                        </article>
                    );
                        
                })
                // listState != null ?
                //     listState.map(movie => {
                //         return(
                //             <article key={movie.id} className="movie-item">
                //                 <h3 className="title">
                //                     {movie.title}
                //                 </h3>

                //                 <p className="description">
                //                     {movie.description}
                //                 </p>

                //                 <button className="edit">Edit</button>
                //                 <button className="delete">Delete</button>
                //             </article>
                //         );
                            
                //     })
                // : <h2>There are No Available Movies</h2>
            }
                    
        </>
    )
}
