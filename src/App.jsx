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

    // Estado carrito
    const [carritoAbierto, setCarritoAbierto] = useState(false) // false carrito cerrado

    const [productosCarrito, setProductosCarrito] = useState(recuperarCarrito) // se ejecuta la función y se recuperan los productos 
    // del carrito y se actualiza el estado de productosCarrito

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

    // Guardamos los productos del carrito en localstorage
    useEffect(() => {
        localStorage.setItem("productos", JSON.stringify(productosCarrito))
    }, [productosCarrito]) // convertimos el array de objeto a json localstorage solo admite texto

    /*. En el primer renderizado se vuelven a guardar los mismos productos que acabamos de recuperar.

            El flujo es:
            1. useState(recuperarCarrito) recupera los productos de localStorage.
            2. React inicializa productosCarrito con esos productos.
            3. Se renderiza App.
            4. Se ejecuta el useEffect y vuelve a guardar esos mismos productos.
            No se pierden ni se duplican: simplemente hacemos una escritura innecesaria en ese primer momento.

            Después, el efecto sí resulta útil porque guarda los cambios cuando añadimos o quitamos productos.*/


    // Recuperamos los productos del localstorage
    function recuperarCarrito() {
        const carritoGuardado = localStorage.getItem("productos")

        if (carritoGuardado) {
            return JSON.parse(carritoGuardado)
        }

        return [] // si no hay productos guardados todavia en localstorage
        // no entramos en el if y devolvemos un array vacio
    }


    return (
        <Routes>
            {/*Routes es el componente de React Router que agrupa las distintas rutas de nuestra aplicación
               y se encarga de seleccionar cuál debe mostrarse según la URL actual*/}

            <Route path="/" element={ // Esta ruta te lleva a la tienda
           /*
                path="/" indica la URL que utilizaremos: http://localhost:5173/

                element={...} indica qué contenido se debe renderizar.

                En este caso estamos escribiendo directamente el JSX dentro de element.
                Es decir, React Router renderiza ese <div> con todo su contenido
                cuando entramos en la página principal.
            */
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
                                />{/*el valor de un <input type="range"> llega como texto (string), aunque represente
                         un número*/}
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
            {/* Esta ruta te lleva a finalizar la compra

                /finalizar-compra muestra el componente FinalizarCompra.

                path="/finalizar-compra" -> define la ruta que queremos utilizar.
                Podemos poner el nombre que queramos.

                http://localhost:5173/finalizar-compra -> es la URL que utilizaremos
                para acceder a esa página.

                React Router asocia esa URL con el componente que queremos mostrar.
            */}

        </Routes>
    )

}

export default App
