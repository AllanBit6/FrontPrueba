const url = 'http://localhost:3000/productos'

export async function getProductos() {
  const response = await fetch(url)
  return response.json()
}

export async function addProductos(producto) {
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  })
}
