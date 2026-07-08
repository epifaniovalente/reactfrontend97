import { AuthProvider } from "../contexts/AuthContext";
import SaudacaoPerfil from "./layouts/SaudacaoPerfil";

export default function Aula_11() {
    return (
        <section>
            <AuthProvider>
                <SaudacaoPerfil/>
            </AuthProvider>
        </section>
    )
}