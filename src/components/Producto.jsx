import './Producto.css'

function Producto(){

    return(
        <div className="producto-card">
            <p className='producto-text'>ID: </p>
            <p className='producto-text'>Nombre: </p>
            <p className='producto-text'>Cantidad: </p>
            <p className='producto-text'>Precio: </p>
        </div>
    )
}

export default Producto;