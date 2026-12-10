import { Trash2 } from 'lucide-react'
import { Plus, Minus } from 'lucide-react'
import { CreditCard } from 'lucide-react'
import añadirAlCarrito from '../services/carritoService'
import { quitarDelCarrito } from '../services/carritoService'
import { useNavigate } from 'react-router-dom' // hook de React Router que permite navegar a otra ruta mediante código

function Carrito({ productosCarrito, setProductosCarrito }) {

    const navigate = useNavigate()/*Al ejecutar el hook, nos devuelve una función que permite cambiar de ruta.
                                    const navigate guarda esa función en una constante para poder utilizarla después.*/

    // Calculamos el total de todos los productos del carrito
    // reduce() no intenta acceder a las propiedades de ningún producto si el array está vacío esto ocurre cuando
    // estamos hablando del primer renderizado
    const totalCarrito = productosCarrito.reduce((acumulador, producto) => {
        return acumulador + (producto.price * producto.cantidad)
    }, 0) // acumulador inicialmente es cero

    return (
        <div className="carrito">
            <h2>Mi carrito</h2>

            <div className="carrito-productos">
                {/*La 1ª vez que renderiza map no ejecuta la función interna porque no hay elementos que recorrer*/}
                {productosCarrito.map(producto => (
                    <div key={producto.id}>
                        <img
                            src={producto.thumbnail}
                            alt={producto.title}
                        />

                        <h3>{producto.title}</h3>

                        <p>Precio: {producto.price} €</p>

                        <p>Cantidad: {producto.cantidad}</p>

                        <p>Subtotal: {(producto.price * producto.cantidad).toFixed(2)} €</p>

                        <div className="botones-cantidad">
                            <button onClick={() => añadirAlCarrito(producto, productosCarrito, setProductosCarrito)}>
                                <Plus size={18} />
                            </button>

                            <button onClick={() => quitarDelCarrito(producto, productosCarrito, setProductosCarrito)}>
                                <Minus size={18} />
                            </button>
                        </div>

                    </div>
                ))}
            </div>

            <h3>Total del carrito: {totalCarrito.toFixed(2)} €</h3>
            {/*toFixed(2) muestra dos decimales.*/}

            <div className="boton-accion">

                <button className='boton-comprar'
                        onClick={() => navigate('finalizar-compra')}>
                    <CreditCard size={18} />
                    Comprar
                </button>

                <button onClick={() => setProductosCarrito([])}>
                    <Trash2 size={18} />
                    Vaciar carrito
                </button>

            </div>

        </div>
    )
}

export default Carrito

/*IMPORTANTE

    React no modifica directamente todo el DOM cada vez que cambia un estado.

    Primero calcula qué ha cambiado y después actualiza los nodos necesarios del DOM.

    Por tanto, recuerda esta distinción:

        - DOM: árbol de nodos que representa el documento HTML.
        - Renderizado de React: proceso de calcular cómo debe quedar la interfaz(Calcula que ha cambiado).
        - Actualización del DOM: aplicación de los cambios necesarios.
        - Pintado del navegador: representación visual de esos cambios en pantalla.*/


/*
    React sigue el concepto de SPA (Single Page Application),
    es decir, aplicación de página única.

    No elimina toda la aplicación ni vuelve a cargarla desde cero.

    En nuestro caso:
    1. Entramos en la tienda y añadimos productos.
    2. productosCarrito guarda esos productos.
    3. Navegamos a FinalizarCompra.
    4. BrowserRouter detecta el cambio de URL.
    5. Routes busca la ruta (Route) correspondiente.
    6. El contenido de la tienda deja de mostrarse,
       pero el estado de App permanece.
    7. React renderiza el componente FinalizarCompra.
    8. La aplicación sigue funcionando y mantiene los estados
       de los componentes que continúan montados.

    Por lo tanto, podemos utilizar ese mismo carrito
    en la página de compra.

    Y aquí está la ventaja para nuestra tienda:
    podemos cambiar de vista sin recargar el documento HTML
    y conservar el carrito.
*/
