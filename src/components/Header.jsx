import { ShoppingCart } from 'lucide-react' // Icono del carrito

function Header({ abrirCarrito }) {

    return (
        <header className="header">

            <h1>Tienda Online</h1>

            <nav>
                <a
                    href="#"
                    onClick={ abrirCarrito }  
                    aria-label="Abrir carrito" // Texto accesible para lectores de pantalla
                >
                    <ShoppingCart size={26} />
                </a>
            </nav>

        </header>
    )
}

export default Header