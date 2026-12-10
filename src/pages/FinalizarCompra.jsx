import { useState } from 'react'
import "./FinalizarCompra.css"
import { useNavigate } from 'react-router-dom'
import { CheckCircle } from "lucide-react"

function FinalizarCompra({ productosCarrito }) {

    // Formulario de forma controlada
    const [nombre, setNombre] = useState("")
    const [apellidos, setApellidos] = useState("")
    const [email, setEmail] = useState("")
    const [direccion, setDireccion] = useState("")

    // para confirmar que la operacion se ha realizado con exito
    const [mensaje, setMensaje] = useState("")

    const navigate = useNavigate()

    function enviarFormulario(event) {
        event.preventDefault()  // Evita el comportamiento predeterminado del navegador
        // al enviar el formulario: recargar la página, lo que
        // provocaría la pérdida de los estados locales del componente.


        console.log("Nombre original:", JSON.stringify(nombre))
        console.log("Nombre después de trim:", JSON.stringify(nombre.trim()))

        // ------------ VALIDACIONES ------------------
        if (
            nombre.trim() === "" ||
            apellidos.trim() === "" ||
            email.trim() === "" ||
            direccion.trim() === ""
        ) {
            alert("Todos los campos son obligatorios")
            return
        }
        /*
        Por ejemplo un usuario rellena el formulario así:
        nombre = "   " 
        apellidos = "García"
        email = "garcia@gmail.com"
        direccion = "Calle Mayor 10"

        nombre.trim() elimina los espacios del principio y del final. En este
        caso, devuelve "" (una cadena vacía).
        */

        if (productosCarrito.length === 0) {
            alert("El carrito está vacío")
            return
        }
        //---------------------------------------------

        const datosCliente = {
            nombre: nombre,
            apellidos: apellidos,
            email: email,
            direccion: direccion
        } // Forma abreviada: const datosCliente = { nombre, apellidos, email, direccion }
        // Las propiedades coinciden con los nombres de los campos que utilizamos en el formulario.
        // También podríamos utilizar otros nombres, pero nos interesa que coincidan
        // con las columnas de MySQL para facilitar el envío de los datos a PHP.       

        const detallesPedido = productosCarrito.map((producto) => ({
            producto_api_id: producto.id,
            nombre_producto: producto.title,
            imagen: producto.thumbnail,
            cantidad: producto.cantidad,
            precio: producto.price
        }))/*
                map() siempre recorre un array y devuelve uno nuevo.
                A veces decidiremos guardarlo en una variable y otras no.

                A veces lo utilizamos para renderizar elementos en React.
                Otras veces, para crear un nuevo array con los datos
                transformados o con otra estructura.
            */

        // producto_api_id, nombre_producto, imagen, cantidad y precio
        // son nombres que hemos elegido nosotros   

        // reunimos en un único objeto los datos que se van a enviar después al PHP.
        const pedido = {
            datosCliente: datosCliente,
            detallesPedido: detallesPedido
        }

        console.log(pedido)

        fetch("http://localhost/tienda-online/backend/api/crear_pedido.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json" // indicamos al servidor qué formato de datos estamos enviando.
            },
            body: JSON.stringify(pedido) // convierte el objeto JavaScript en una cadena JSON
        })
            .then(respuesta => respuesta.text())
            .then(datos => {
                console.log("Respuesta de PHP:", datos);
                setMensaje("¡Pedido realizado correctamente!")
            })
            .catch(error => {
                console.error("Error al enviar el pedido:", error);
            });
    }

    return (
        <div className='finalizar-compra'>
            <h1>Finalizar compra</h1>
            <p>Formulario de datos del cliente</p>
            <form onSubmit={enviarFormulario}>
                <div className="campo-formulario">
                    <label htmlFor="nombre">Nombre</label>
                    <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                    />

                    <label htmlFor="apellidos">Apellidos</label>
                    <input
                        type="text"
                        id="apellidos"
                        name="apellidos"
                        value={apellidos}
                        onChange={(e) => setApellidos(e.target.value)}
                        required
                    />
                    <label htmlFor="email">Correo electrónico</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <label htmlFor="direccion">Dirección</label>
                    <input
                        type="text"
                        id="direccion"
                        name="direccion"
                        value={direccion}
                        onChange={(e) => setDireccion(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">Confirmar pedido</button>

                <button type="button" onClick={() => navigate("/")}>Volver a la tienda</button>

                {mensaje !== "" && (
                    <p className="mensaje-exito">
                        <CheckCircle size={20} />
                        {mensaje}
                    </p>
                )} {/*Renderizado condicional comprueba si mensaje es diferente de una cadena vacía.*/}

            </form>

            <div className="resumen-pedido">
                <h2>Resumen del pedido</h2>

                {productosCarrito.map((producto) => (
                    <div key={producto.id}>
                        <img src={producto.thumbnail} alt={producto.title}></img>
                        <p>{producto.title}</p>
                        <p>Cantidad: {producto.cantidad}</p>
                        <p>Precio: {producto.price} €</p>
                    </div>
                ))}

                <p>
                    Total: {productosCarrito.reduce((acumulador, producto) => {
                        return acumulador + (producto.price * producto.cantidad)
                    }, 0).toFixed(2)}
                </p>

            </div>
        </div>

    )
}

export default FinalizarCompra