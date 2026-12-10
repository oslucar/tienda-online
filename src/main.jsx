
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'// BrowserRouter proporciona a nuestra tienda online el
                                                // sistema de navegación de React Router.
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
)

/*IMPORTANTE

BrowserRouter es el que pone en marcha y proporciona el sistema de navegación.

Routes gestiona las rutas.

Route define cada una de ellas.*/