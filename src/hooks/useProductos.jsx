import { useState } from 'react'
import { addProductos, getProductos  } from '../services/serviceProducto'

export default function useProductos(){
    const [productos, setProductos] = useState(getProductos)

    function subirProducto(producto){
        addProductos(producto)
        setProductos(getProductos())
    }

    function obtenerProductos(){
        return productos
    }

    return { subirProducto, obtenerProductos }
}
