import { motion } from 'framer-motion';

export default function BotaoSubmit({ type, texto, onClick, variant }) {
    const styles = {
        primary: 'bg-white text-red-500 cursor-pointer shadow-sm',
        secondary: 'bg-red-500 text-white cursor-pointer shadow-lg shadow-red-400',
        inativo: 'bg-gray-300 text-gray-400 cursor-pointer',
        danger: ''
    }

    return (
        <motion.button
            whilehover={{ opacity: .7 }}
            whileTap={{ scale: .9 }}
            transition={{ transition: .3 }}
            type={type}
            onClick={onClick}
            className={`w-full outline-none border-transparent transition-all duration-200 ease-in-out py-2 px-2.5 rounded-lg text-sm flex items-center justify-center font-semibold ${styles[variant]}`}>
            {texto}
        </motion.button>
    )
}