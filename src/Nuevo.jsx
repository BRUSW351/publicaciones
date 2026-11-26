import { useState } from "react";

function Nuevo(){
    const[contador,setContador]=useState(0);
    //funciones necesarias
    const sumar=() => 
    {
        setContador(contador+1);
    }
    const restar=() => 
    {
        setContador(contador-1);
    }


    return(
        <div>
            <h1>Contador de Brus</h1>
            <h2>{contador}</h2>
            <button onClick={sumar}>
                Clik para aumentar el contador
            </button>
            <button onClick={restar}>
                Clik para aumentar el restar
            </button>

        </div>
    );
}

export default Nuevo;