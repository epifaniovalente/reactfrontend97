import BotaoAcao from "../components/layouts/BotaoAcao";
import PostSocial from "../components/layouts/PostSocial";
import { postDestaque } from "../mocks/DadosPosts";

export default function Ex_04() {
    
    return(
        <section>
            <BotaoAcao acao={()=>alert("Informação Guardada!")}/>
            <PostSocial post={postDestaque}/>
        </section>
    )
}