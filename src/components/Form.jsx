import './Form.css'

function Form(){

    return(

        <div className="formulario-container">
            <form className="formulario">

                <p className="titulo-formulario">Ingreso de productos</p>

                <input type="text" placeholder="Nombre" className="input-formulario"/>
                <input type="number" placeholder="Cantidad" className="input-formulario"/>
                <input type="number" placeholder="Precio" className="input-formulario"/>

                <button className="boton-formulario">Agregar</button>
            </form>
        </div>    

    )
}

export default Form;