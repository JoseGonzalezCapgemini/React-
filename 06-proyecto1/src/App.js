import { useState } from "react";
import { Buscador } from "./components/Buscador";
import { Crear } from "./components/Crear";
import { Listado } from "./components/Listado";

function App() {
    const [listState, setListState] = useState([]);

  return (
      <div className="layout">
          <header className="header">
              <div className="logo">
                  <div className="play"></div>
              </div>
              <h1>Movies</h1>
          </header>
          
          <nav className="nav">
              <ul>
                  <li><a href="/#">Inicio</a></li>
                  <li><a href="/#">Peliculas</a></li>
                  <li><a href="/#">Blog</a></li>
                  <li><a href="/#">Contacto</a></li>
              </ul>
          </nav>
          
          {/* <!--Contenido Principal--> */}
          <section className="content">
              {/* Aqui va el listado de peliculas */}
              <Listado listState={listState} setListState={setListState}/>
          </section>

          <aside className="lateral">
              <Buscador />

              <Crear setListState={setListState}/>
          </aside>

          <footer>
              &copy; Master en JS ES12 y TS
          </footer>
      </div>
  );
}

export default App;
