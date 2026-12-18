import {useState} from 'react'
import './Form.css'

function Form(){



    const [producto, setProducto] = useState({ nombre: "", cantidad: "", precio: "" })

    function handleChange(e){
        setProducto({ ...producto, [e.target.name]: e.target.value })
    }



    return(

        <div className="formulario-container">
            <form className="formulario" onSubmit={(e) => e.preventDefault()}>

                <p className="titulo-formulario">Ingreso de productos</p>

                <input name="nombre" type="text" placeholder="Nombre" className="input-formulario" onChange={handleChange} value={producto.nombre}/>
                <input name="cantidad" type="number" placeholder="Cantidad" className="input-formulario" onChange={handleChange} value={producto.cantidad}/>
                <input name="precio" type="number" placeholder="Precio" className="input-formulario" onChange={handleChange} value={producto.precio}/>

                <button className="boton-formulario">Agregar</button>
            </form>
        </div>    

    )
}

export default Form;
