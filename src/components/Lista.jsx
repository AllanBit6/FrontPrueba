import Producto from "./Producto.jsx"

function Lista(){


        return(
            <div>
                <p>Lista de productos</p>
                <div>
                    <Producto/>
                    <Producto/>
                    <Producto/>
                </div>
            </div>
        )
}

export default Lista;