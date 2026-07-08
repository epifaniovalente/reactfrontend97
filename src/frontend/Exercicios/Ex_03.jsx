import CartaoComputador from "../components/layouts/CartaoComputador"
import { produtos } from "../mocks/produtosMocks"

export default function Ex_03() {
    
    return(
        <section>
            <CartaoComputador infoDados={produtos[1]}/>
        </section>
    )
}