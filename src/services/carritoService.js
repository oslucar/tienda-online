export default function añadirAlCarrito(producto, productosCarrito, setProductosCarrito) {

    // Buscamos si el producto ya está en el carrito
    const productoExiste = productosCarrito.find(
        productoCarrito => productoCarrito.id === producto.id
    )

    if (productoExiste) {
        // Si existe, aumentamos su cantidad
        setProductosCarrito(
            productosCarrito.map(productoCarrito =>
                productoCarrito.id === producto.id
                    ? { ...productoCarrito, cantidad: productoCarrito.cantidad + 1 }
                    : productoCarrito 
            )
        )
    } else {
        // Si no existe, lo añadimos con cantidad 1
        setProductosCarrito([
            ...productosCarrito,
            { ...producto, cantidad: 1 }
        ])
    }
}


export function quitarDelCarrito(producto, productosCarrito, setProductosCarrito) {

    // Buscamos si el producto está en el carrito
    const productoExiste = productosCarrito.find(
        productoCarrito => productoCarrito.id === producto.id
    ) 

    if (productoExiste.cantidad > 1) {

        // Si tiene más de una unidad, reducimos su cantidad
        setProductosCarrito(
            productosCarrito.map(productoCarrito =>
                productoCarrito.id === producto.id
                    ? { ...productoCarrito, cantidad: productoCarrito.cantidad - 1 }
                    : productoCarrito 
            )
        )

    } else {

         // Si solo queda una unidad, eliminamos el producto
        setProductosCarrito(
            productosCarrito.filter(
                productoCarrito => productoCarrito.id !== producto.id
            )
        )
    }
}


