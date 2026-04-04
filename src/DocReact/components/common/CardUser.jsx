export default function CardUser({name,age,email,status}) {
    return(
        <div className="border p-4 rounded-lg shadow text-slate-500">
            <h3 className="text-xl font-medium text-red-500">{name}</h3>
            <p>Idade: {age}</p>
            <p>Email: {email}</p>
            <p>Status: <span className={`${status ? 'bg-green-500 p-1 rounded-xl text-white font-semibold':'bg-red-500 p-1 rounded-xl text-white font-semibold'}`}>{status ? 'Activo':'Desativado'}</span> </p>
        </div>
    )
}
