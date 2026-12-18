import {useState} from 'react'
import { addProductos } from '../services/serviceProducto'
import './Form.css'

function Form(){



    const [producto, setProducto] = useState(
        
        { 
            nombre: "", 
            cantidad: "", 
            precio: "" 
        }
    
    )

    function handleChange(e){
        setProducto({ ...producto, [e.target.name]: e.target.value })
    }


    function handleSubmit(){
        addProductos(producto)
    }


    return(

        <div className="formulario-container">
            <form className="formulario" onSubmit={(e) => e.preventDefault()}>

                <p className="titulo-formulario">Ingreso de productos</p>

                <input name="nombre" type="text" placeholder="Nombre" className="input-formulario" onChange={handleChange} value={producto.nombre}/>
                <input name="cantidad" type="number" placeholder="Cantidad" className="input-formulario" onChange={handleChange} value={producto.cantidad}/>
                <input name="precio" type="number" placeholder="Precio" className="input-formulario" onChange={handleChange} value={producto.precio}/>

                <button className="boton-formulario" onClick={handleSubmit}>Agregar</button>
            </form>
        </div>    

    )
}

export default Form;
