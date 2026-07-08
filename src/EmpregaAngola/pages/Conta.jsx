import { FaMailBulk, FaPhone, FaUser } from "react-icons/fa"
import Input from "../common/Input"
import { FormControl } from "../common/FormControl";
import { FaLocationDot } from "react-icons/fa6";

const Conta = () => {


    return (
        <section>
            <form action="" method="post" className="pt-7 px-8 pb-8">
                <FormControl style={`gap-3`}>
                    <div className="w-full rounded-lg bg-gray-100 relative flex items-center overflow-hidden">
                        <FaUser className="absolute left-3.5 pointer-events-none w-4 h-4 text-gray-400" />
                        <Input type="text" placeholder="Apelido" />
                    </div>
                    <div className="w-full rounded-lg bg-gray-100 relative flex items-center overflow-hidden">
                        <FaUser className="absolute left-3.5 pointer-events-none w-4 h-4 text-gray-400" />
                        <Input type="text" placeholder="Apelido" />
                    </div>
                </FormControl>
                <FormControl>
                    <div className="w-full rounded-lg bg-gray-100 relative flex items-center overflow-hidden">
                        <FaMailBulk className="absolute left-3.5 pointer-events-none w-4 h-4 text-gray-400" />
                        <Input type="email" placeholder="oseu@email.com" />
                    </div>
                </FormControl>
                <FormControl style="gap-3">
                    <div className="w-full rounded-lg bg-gray-100 relative flex items-center overflow-hidden">
                        <FaPhone className="absolute left-3.5 pointer-events-none w-4 h-4 text-gray-400 " />
                        <Input type="text" placeholder="9xx xxx xxx"/>
                    </div>
                    <div className="w-full rounded-lg bg-gray-100 relative flex items-center overflow-hidden">
                        <FaLocationDot className="absolute left-3.5 pointer-events-none w-4 h-4 text-gray-400 " />
                        
                    </div>
                </FormControl>
            </form>
        </section>
    )
}

export default Conta;