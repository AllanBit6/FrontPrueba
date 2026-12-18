import Producto from "./Producto.jsx"
import './Lista.css'
import { getProductos } from "../services/serviceProducto.js";  

function Lista(){

    let productos = getProductos()

        return(
            <div className="lista-container">
                <p className="titulo-lista">Lista de productos</p>
                <div className="lista-productos">


                    
                    {
                        //Mapear cada producto de la lista e iterar en el componente
                        productos.map((producto) => (
                            <Producto 
                                key={producto.id}   
                                id={producto.id}
                                nombre={producto.nombre}
                                cantidad={producto.cantidad}
                                precio={producto.precio}
                            />
                        ))
                    }



                </div>
            </div>
        )
}

export default Lista;