function Header({ titulo, links }) {
    return (
        <header className="bg-gray-200 p-2 shadow-md w-full">
            <section className="flex justify-between items-center gap-4 max-w-5xl m-auto">

                <h1 className="text-lg font-bold text-green-800">
                    {titulo}
                </h1>

                <nav className="flex gap-4">
                    {
                        links.map(link => (
                            <a key={link.href} href={link.href} className="hover:underline transition-all duration-300 ease-in-out cursor-pointer">
                                {link.label}
                            </a>
                        ))
                    }
                </nav>
            </section>
        </header>
    )
}

export default Header;