// URL de la API de productos
const API_URL = 'https://dummyjson.com/products'

// Obtener todos los productos
export async function obtenerProductos() {

    const respuesta = await fetch(API_URL)
    if (!respuesta.ok) {
        throw new Error('Error al obtener los productos')
    }
    console.log(respuesta)
    const datos = await respuesta.json()
    return datos.products
}

/*
response.ok es true para códigos entre 200 y 299.

fetch() hace una petición al servidor.

El navegador recibe la respuesta HTTP y crea un objeto
llamado Response para que podamos trabajar con ella.

ok -> Es una propiedad del objeto Response.

Sería algo parecido a esto:

    {
        ok: true,
        status: 200,
        statusText: "OK",
        headers: Headers,
        body: ReadableStream
    }

Propiedades y métodos de Response:

    response.ok        -> true si el código HTTP está entre 200 y 299.
    response.status    -> Código HTTP (200, 404, 500...).
    response.statusText -> Texto asociado al código (OK, Not Found...).
    response.headers   -> Cabeceras de la respuesta.
    response.body      -> Cuerpo de la respuesta (flujo de datos).
    response.json()    -> Método que lee el cuerpo JSON y lo convierte
                          en un objeto JavaScript. Devuelve una Promise.

Dentro de Response tenemos:

    1. Información de la respuesta:
       ok, status, statusText, headers, etc.

    2. Contenido de la respuesta:
       body, donde vienen los datos que ha enviado el servidor
       en formato JSON.
*/

