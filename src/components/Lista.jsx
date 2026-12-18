import Producto from "./Producto.jsx"
import './Lista.css'

function Lista(){


    //Lista de productos
    let productos = [

        {
            id: 1,
            nombre: "Producto 1",
            cantidad: 10,
            precio: 19.99
        },
        {
            id: 2,
            nombre: "Producto 2",
            cantidad: 5,
            precio: 29.99
        },
        {
            id: 3,
            nombre: "Producto 3",
            cantidad: 8,
            precio: 14.99
        }
    ]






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