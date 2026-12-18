import { useEffect, useState } from 'react'
import { addProductos, getProductos } from '../services/serviceProducto'

export default function useProductos(){
    const [productos, setProductos] = useState([])

    useEffect(() => {
        getProductos().then(setProductos).catch(console.error)
    }, [])

    async function subirProducto(producto){
        await addProductos(producto)
        setProductos(await getProductos())
    }

    function obtenerProductos(){
        return productos
    }

    return { subirProducto, obtenerProductos }
}
