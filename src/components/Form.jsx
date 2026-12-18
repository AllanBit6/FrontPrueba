function Form(){

    return(

        <div>
            <form>

                <p>Ingreso de productos</p>

                <input type="text" placeholder="Nombre" />
                <input type="number" placeholder="Cantidad" />
                <input type="number" placeholder="Precio" />

                <button>Agregar</button>
            </form>
        </div>    

    )
}

export default Form;