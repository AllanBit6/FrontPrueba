import Producto from "./Producto.jsx"
import './Lista.css'

function Lista(){


        return(
            <div className="lista-container">
                <p className="titulo-lista">Lista de productos</p>
                <div className="lista-productos">
                    <Producto id={1} nombre="Producto 1" cantidad={10} precio={19.99}/>
                    <Producto id={2} nombre="Producto 2" cantidad={5} precio={29.99}/>
                    <Producto id={3} nombre="Producto 3" cantidad={20} precio={9.99}/>
                    <Producto id={4} nombre="Producto 4" cantidad={15} precio={39.99}/>
                    <Producto id={5} nombre="Producto 5" cantidad={8} precio={49.99}/>
                </div>
            </div>
        )
}

export default Lista;