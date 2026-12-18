import {useState} from 'react'
import './Form.css'

function Form(){



    const[nombre, setNombre] = useState("") 
    const[cantidad, setCantidad] = useState("")
    const[precio, setPrecio] = useState("")
    
    function handleChange1(e){
        setNombre(e.target.value)
    }
    function handleChange2(e){
        setCantidad(e.target.value)
    }
    function handleChange3(e){
        setPrecio(e.target.value)
    }



    return(

        <div className="formulario-container">
            <form className="formulario" onSubmit={(e) => e.preventDefault()}>

                <p className="titulo-formulario">Ingreso de productos</p>

                <input type="text" placeholder="Nombre" className="input-formulario" onChange={handleChange1} value={nombre}/>
                <input type="number" placeholder="Cantidad" className="input-formulario" onChange={handleChange2} value={cantidad}/>
                <input type="number" placeholder="Precio" className="input-formulario" onChange={handleChange3} value={precio}/>

                <button className="boton-formulario">Agregar</button>
            </form>
        </div>    

    )
}

export default Form;
