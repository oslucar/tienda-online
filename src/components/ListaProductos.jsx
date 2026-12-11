import Producto from './Producto'

export default function ListaProductos({ productos, categoriaSeleccionada, precio,
    productosCarrito, setProductosCarrito }) {

    // Filtrar productos por categoría
    const productosFiltrados = productos.filter(producto =>
        (categoriaSeleccionada === "" || producto.category === categoriaSeleccionada) &&
        (precio === "" || producto.price <= precio)
    ) 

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