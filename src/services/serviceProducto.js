//Lista de productos
    let productos = [

        {
            id: 1,
            nombre: "Producto 1",
            cantidad: 10,
            precio: 19.99
        },
        {
            id: 2,
            nombre: "Producto 2",
            cantidad: 5,
            precio: 29.99
        },
        {
            id: 3,
            nombre: "Producto 3",
            cantidad: 8,
            precio: 14.99
        }
    ]



export function getProductos(){

    return productos
}

export function addProductos(producto){

    productos=[...productos, producto]

}