import { PackagePlus } from 'lucide-react'
import añadirAlCarrito from '../services/carritoService'

function Producto({ producto, productosCarrito, setProductosCarrito }) {    

    return (
        <article className="producto">

            <img
                src={producto.thumbnail}
                alt={producto.title}
            />

            <h3>{producto.title}</h3>

            <p>Precio: {producto.price} €</p>

            <button onClick={() => añadirAlCarrito(producto, productosCarrito, setProductosCarrito)}>
                <PackagePlus size={18} />
                Añadir al carrito              
            </button>

        </article>
        

    )

}

export default Producto

