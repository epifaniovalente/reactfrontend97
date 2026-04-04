function Button({text, variant, onClick }) {
    const styles={
        primary: 'bg-green-500 text-white',
        secondary: 'bg-gray-500 text-white',
        danger: 'bg-red-500 text-white'
    }

    return(

        <button type="button" onClick={onClick} className={`px-3 py-2 rounded-lg ${styles[variant]} cursor-pointer`}>
            {text}
        </button>

    )


}

export default Button