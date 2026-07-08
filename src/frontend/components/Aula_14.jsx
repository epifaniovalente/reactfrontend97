import { BrowserRouter } from "react-router-dom"
import { PaginaLogin } from "./layouts/PaginaLogin"
import { RotaProtegida } from "./layouts/RotaProtegida"
import { AuthProvider } from "../contexts/AuthContext"

const Aula_14 =()=>{
    return(
        <section>
            <BrowserRouter>
            <h2 className="text-lg font-semibold text-cyan-700 uppercase">
                Aula 14 - CAPITULO 09
            </h2>
            <AuthProvider>
            <PaginaLogin/>
            </AuthProvider>
            {/* <RotaProtegida/> */}
            
            </BrowserRouter>
        </section>
    )
}

export default Aula_14