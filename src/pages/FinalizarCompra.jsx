import { useState } from 'react'
import "./FinalizarCompra.css"
import { useNavigate } from 'react-router-dom'
import { CheckCircle } from "lucide-react"

function FinalizarCompra({ productosCarrito }) {

    // Estados para controlar los campos del formulario
    const [nombre, setNombre] = useState("")
    const [apellidos, setApellidos] = useState("")
    const [email, setEmail] = useState("")
    const [direccion, setDireccion] = useState("")

    // Mensaje de confirmación del pedido
    const [mensaje, setMensaje] = useState("")

    const navigate = useNavigate()

    function enviarFormulario(event) {
        event.preventDefault() // Evita que el navegador recargue la página.        

        //            ------------ VALIDACIONES --------------
        // Comprobamos que los datos sean válidos y que el carrito no esté vacío
        if (
            nombre.trim() === "" ||
            apellidos.trim() === "" ||
            email.trim() === "" ||
            direccion.trim() === ""
        ) {
            alert("Todos los campos son obligatorios")
            return
        }      

        if (productosCarrito.length === 0) {
            alert("El carrito está vacío")
            return
        }
        //---------------------------------------------

        // Preparamos los datos del cliente
        const datosCliente = {
            nombre: nombre,
            apellidos: apellidos,
            email: email,
            direccion: direccion
        }       

        // Preparamos los productos incluidos en el pedido
        const detallesPedido = productosCarrito.map((producto) => ({
            producto_api_id: producto.id,
            nombre_producto: producto.title,
            imagen: producto.thumbnail,
            cantidad: producto.cantidad,
            precio: producto.price
        }))
      
        // Reunimos los datos del cliente y los productos en un único objeto
        const pedido = {
            datosCliente: datosCliente,
            detallesPedido: detallesPedido
        }      

        // Enviamos el pedido al backend mediante una petición POST
        fetch("http://localhost/tienda-online/backend/api/crear_pedido.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json" 
            },
            body: JSON.stringify(pedido) 
        })
            .then(respuesta => respuesta.text())
            .then(datos => {              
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
                )} 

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