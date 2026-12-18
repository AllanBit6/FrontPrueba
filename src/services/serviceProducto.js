const url = 'http://localhost:3000/productos'

export const getProductos = () => fetch(url).then(res => res.json())

export const addProductos = producto => fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(producto),
})
