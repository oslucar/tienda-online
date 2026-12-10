import { ShoppingCart } from 'lucide-react' // biblioteca de iconos para React y requiere de instalación
                                            // dentro del proeyecto -> npm install lucide-react

function Header({ abrirCarrito }) {

    return (
        <header className="header">

            <h1>Tienda Online</h1>

            <nav>
                <a
                    href="#"
                    onClick={ abrirCarrito }  // abrirCarrito es setCarritoAbierto(!carritoAbierto)
                    aria-label="Abrir carrito" /* arial-label="Abrir carrito" :
                                                    - No modifica el aspecto visual.
                                                    - No interviene en la lógica de React.
                                                    - Ayuda a las personas que utilizan lectores de pantalla.*/
                >
                    <ShoppingCart size={26} />
                </a>
            </nav>

        </header>
    )
}

export default Header