export default function Label({ htmlFor ,texto, color}){
    return(
        <label htmlFor={htmlFor} className={`text-sm font-medium mb-1.5 ${color}`}>
            {texto}
        </label>
    )
}