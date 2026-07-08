export function Navbar({titulo}) {
    return(
        <nav className="w-full h-16 bg-gray-800 text-white flex items-center justify-between px-8">
            <h1 className="text-xl font-medium">
                {titulo}
            </h1>
            <ul className="flex gap-4">
                <li className="hover:text-blue-400 cursor-pointer transition-all">Home</li>
                <li className="hover:text-blue-400 cursor-pointer transition-all">Sobre</li>
                <li className="hover:text-blue-400 cursor-pointer transition-all">Blog</li>
            </ul>
        </nav>
    )
}