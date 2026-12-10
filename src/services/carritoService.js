export default function añadirAlCarrito(producto, productosCarrito, setProductosCarrito) {

    const productoExiste = productosCarrito.find(    
        productoCarrito => productoCarrito.id === producto.id
    )/*find() Cuando encuentra el producto, devuelve el objeto completo y lo guarda en productoExiste
       sino encuentra coincidencias devuelve undefined*/


    if (productoExiste) { // comprueba si ha encontrado algo sino undefinded(valor falsy)
        setProductosCarrito(
            productosCarrito.map(productoCarrito =>
                productoCarrito.id === producto.id
                    ? { ...productoCarrito, cantidad: productoCarrito.cantidad + 1 }
                    /*devolvemos una copia del producnto ...productoCarrito con todas las propiedades
                      originales del producto que recibimos de la API.
                      cantidad: 1 añade una propiedad nueva que no existía.*/
                    : productoCarrito
            )
        )
    } else {
        setProductosCarrito([
            ...productosCarrito,
            { ...producto, cantidad: 1 }
        ])
    }
}

// JavaScript solo permite un export default por archivo por lo tanto la 2ª fuunción tiene que ser una
// exportación normal
export function quitarDelCarrito(producto, productosCarrito, setProductosCarrito) {

    const productoExiste = productosCarrito.find(
        productoCarrito => productoCarrito.id === producto.id
    ) /*find() Cuando encuentra el producto, devuelve el objeto completo y lo guarda en productoExiste
        sino encuentra coincidencias devuelve undefined*/

    if (productoExiste.cantidad > 1) {

        setProductosCarrito(
            productosCarrito.map(productoCarrito =>
                productoCarrito.id === producto.id
                    ? { ...productoCarrito, cantidad: productoCarrito.cantidad - 1 }
                    : productoCarrito // Si no coincide el ID devolvemos el producto tal y como estaba
            )
        )

    } else {

        setProductosCarrito(
            productosCarrito.filter(
                productoCarrito => productoCarrito.id !== producto.id
            )
        )/*filter() crea un array nuevo conservando solamente los elementos que cumplen la condición
           queremos conservar todos los productos cuyo ID sea diferente al del producto que estamos
           eliminando*/

    }
}


/*
Operador spread:
Imagina que el carrito ya contiene dos productos:
productosCarrito = [producto1, producto2]


Ahora queremos añadir un tercero sin borrar los anteriores.

Para eso utilizamos el operador ... (spread):
setProductosCarrito([
    ...productosCarrito,
    producto
])


¿Qué estamos haciendo?
1. ...productosCarrito copia todos los productos que ya estaban en el carrito.
2. producto añade el nuevo producto al final.
3. setProductosCarrito actualiza el estado con el nuevo array.
*/