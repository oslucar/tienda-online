import { Trash2 } from 'lucide-react'
import { Plus, Minus } from 'lucide-react'
import { CreditCard } from 'lucide-react'
import añadirAlCarrito from '../services/carritoService'
import { quitarDelCarrito } from '../services/carritoService'
import { useNavigate } from 'react-router-dom' 

function Carrito({ productosCarrito, setProductosCarrito }) {

    const navigate = useNavigate()
  
    // Calculamos el total de todos los productos del carrito
    const totalCarrito = productosCarrito.reduce((acumulador, producto) => {
        return acumulador + (producto.price * producto.cantidad)
    }, 0) 

    return (
        <div className="carrito">
            <h2>Mi carrito</h2>

            <div className="carrito-productos">                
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


