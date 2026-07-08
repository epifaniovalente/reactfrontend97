export default function Input({ type, id, value, onChange, placeholder }) {
    return(
        <input type={type} 
        id={id}
        value={value} 
        onChange={onChange} 
        placeholder={placeholder}
            className=" w-full py-2.5 pr-4 pl-9 rounded-lg outline-none text-gray-600 border border-gray-300 focus:border-gray-400 focus:bg-white shadow transition-all duration-300 ease-in-out"
            maxLength="30"
        />
    )
}