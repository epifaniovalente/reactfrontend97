import { BrowserRouter, Link, Routes } from "react-router-dom";
import { Links } from "../data/Links";

export default function Navbar() {



    return(
        <BrowserRouter>
        <nav>
            {Links.map((link)=>(
                <Link key={link.id} to={link.label}>{link.label}</Link>
            ))}        
        </nav>

        <Routes>
            
        </Routes>
        </BrowserRouter>
    )
}