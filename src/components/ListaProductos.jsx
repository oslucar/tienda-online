import Producto from './Producto'

// Componente para mostrar los productos filtrados
export default function ListaProductos({ productos, categoriaSeleccionada, precio,
    productosCarrito, setProductosCarrito }) {

    // Filtrar productos por categoría
    const productosFiltrados = productos.filter(producto =>
        (categoriaSeleccionada === "" || producto.category === categoriaSeleccionada) &&
        (precio === "" || producto.price <= precio)
    ) /*
        La primera vez que se renderiza la App no hay ninguna categoría seleccionada.

        Por tanto, todos los productos cumplen la primera condición
        (categoriaSeleccionada === ""), ya que su valor inicial es "".

        De esta manera, se muestran todos los productos.
        */

    return (
        <div className="productos-container">

            {productosFiltrados.map(producto => (
                <Producto
                    key={producto.id}
                    producto={producto}
                    productosCarrito={productosCarrito}
                    setProductosCarrito={setProductosCarrito}
                />
            ))}

        </div>
    )
}