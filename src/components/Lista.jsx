import Producto from "./Producto.jsx"
import './Lista.css'

function Lista(){


        return(
            <div className="lista-container">
                <p className="titulo-lista">Lista de productos</p>
                <div className="lista-productos">
                    <Producto/>
                    <Producto/>
                    <Producto/>
                    <Producto/>
                    <Producto/>
                </div>
            </div>
        )
}

export default Lista;