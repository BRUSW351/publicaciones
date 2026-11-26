import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Nuevo from './Nuevo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Nuevo></Nuevo>
  </StrictMode>,

  //const[contador, setContador]=useState[0]; funcion de actualizacion
  //funcion flecha: const sumar = function(a,b) {retunr (a+b)};
  //como llamar: const sumar=(a,b) => a+b;
  //build construir la version final
  
)
