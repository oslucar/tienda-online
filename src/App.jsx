import { useState, useEffect } from 'react'
import Header from './components/Header'
import { obtenerProductos } from './services/productosService'
import ListaProductos from './components/ListaProductos'
import Carrito from './components/Carrito'
import { Routes, Route } from 'react-router-dom'
import FinalizarCompra from './pages/FinalizarCompra'
import './App.css'
import './index.css'

function App() {

    // Estado donde guardaremos los productos
    const [productos, setProductos] = useState([])

    // Estado para guardar la categoría seleccionada
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("")

    // Estado para guardar el criterio de precio
    const [precio, setPrecio] = useState("")

   // Controla si el panel del carrito está abierto o cerrado
    const [carritoAbierto, setCarritoAbierto] = useState(false) 

    // Inicializamos el carrito recuperando los datos guardados.
    const [productosCarrito, setProductosCarrito] = useState(recuperarCarrito) 


    // Ejecutar la petición cuando se carga el componente
    useEffect(() => {

        obtenerProductos()

            .then(productosObtenidos => {
                setProductos(productosObtenidos)
            })

            .catch(error => {
                console.error('Error:', error.message)
            })

    }, [])

    // Guardamos el carrito en localStorage cada vez que cambia.
    useEffect(() => {
        localStorage.setItem("productos", JSON.stringify(productosCarrito))
    }, [productosCarrito]) 

    // Recuperamos los productos guardados en localStorage
    function recuperarCarrito() {
        const carritoGuardado = localStorage.getItem("productos")

        if (carritoGuardado) {
            return JSON.parse(carritoGuardado)
        }

        return [] 
    }


    return (
        <Routes> {/* Definimos las rutas de la aplicación */}           

            <Route path="/" element={ 
         
                <div>

                    <Header abrirCarrito={() => setCarritoAbierto(!carritoAbierto)} />

                    {carritoAbierto && <Carrito productosCarrito={productosCarrito}
                        setProductosCarrito={setProductosCarrito} />}

                    <div className='titulos'>

                        <h2>Bienvenido a nuestra tienda</h2>

                        <h3>Productos disponibles</h3>

                        <div className='categoria-precio'>

                            {/* Filtro por precio máximo */}
                            <div>
                                <label htmlFor='precio'>Precio máximo: {precio} €</label>

                                <input
                                    id='precio'
                                    type="range"
                                    min="0"
                                    max={
                                        categoriaSeleccionada === "beauty" ? 20 :
                                            categoriaSeleccionada === "groceries" ? 50 :
                                                categoriaSeleccionada === "fragrances" ? 200 :
                                                    categoriaSeleccionada === "furniture" ? 2500 :
                                                        2500
                                    } // el último 2500 entra cuando no haya categoría seleccionada
                                    value={precio}
                                    onChange={(e) => setPrecio(e.target.value)}
                                />{/*el valor de un <input type="range"> llega como texto (string), aunque
                                     represente un número*/}
                            </div>

                            {/* Selector de categorías */}
                            <select
                                value={categoriaSeleccionada}
                                onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                            >
                                <option value="">Todas las categorías</option>
                                <option value="beauty">Belleza</option>
                                <option value="fragrances">Perfumes</option>
                                <option value="furniture">Muebles</option>
                                <option value="groceries">Alimentación</option>
                            </select>

                        </div>

                    </div>

                    {/* Listado de productos */}
                    <ListaProductos
                        productos={productos}
                        categoriaSeleccionada={categoriaSeleccionada}
                        precio={precio}
                        productosCarrito={productosCarrito}
                        setProductosCarrito={setProductosCarrito}
                    />

                </div>

            } />
          
            <Route path="/finalizar-compra" element={<FinalizarCompra productosCarrito={productosCarrito} />} />            
         
        </Routes>
    )

}

export default App
