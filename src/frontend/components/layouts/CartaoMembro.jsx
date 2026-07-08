import { FaStar } from "react-icons/fa"

const CartaoMembro = ({ nome, eVIP = false }) => {
    return (
        <article className="w-sm bg-white rounded flex items-center justify-between gap-1.5 p-2 mt-0.5">
            <p className="text-slate-600 text-sm">
                Nome:
                <span className="font-semibold text-slate-800">{nome}</span>
            </p>
            {
                eVIP && (
                    <span className="flex items-center gap-0.5">
                        <FaStar className="text-amber-400 font-bold" />
                        <FaStar className="text-amber-400 font-bold" />
                        <FaStar className="text-amber-400 font-bold" />
                    </span>
                )
            }
        </article>
    )
}

export default CartaoMembro