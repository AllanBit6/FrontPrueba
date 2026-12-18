import './Producto.css'

function Producto({ id, nombre, cantidad, precio }){

    return(
        <div className="producto-card">
            <p className='producto-text'>ID: <span className='producto-value'>{id}</span></p>
            <p className='producto-text'>Nombre: <span className='producto-value'>{nombre}</span></p>
            <p className='producto-text'>Cantidad: <span className='producto-value'>{cantidad}</span></p>
            <p className='producto-text'>Precio: <span className='producto-value'>Q{precio}</span></p>
        </div>
    )
}

export default Producto;