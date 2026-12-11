// URL de la API de productos
const API_URL = 'https://dummyjson.com/products'

// Obtener todos los productos
export async function obtenerProductos() {

    const respuesta = await fetch(API_URL)

    // Comprobamos si la respuesta HTTP ha sido correcta
    if (!respuesta.ok) {
        throw new Error('Error al obtener los productos')
    }
      
    const datos = await respuesta.json()
    return datos.products
}



