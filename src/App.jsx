import Form from "./components/Form.jsx"
import Lista from "./components/Lista.jsx"
import useProductos from "./hooks/useProductos.jsx"
import './App.css'

function App() {
  const { subirProducto, obtenerProductos } = useProductos()

  return (
    <div className="App">
      
      <Form subirProducto={subirProducto}/>
      <Lista productos={obtenerProductos()}/>

    </div>
  )
}

export default App
