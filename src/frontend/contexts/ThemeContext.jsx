import { createContext, useState } from "react";

export const ThemeContext = createContext({})

export function ThemeProvider({ children }) {

    const [darkMode, setDarkMode] = useState(false);
    const [openModal, setOpenModal] = useState(false)

    const trocarTema=()=> {
        setDarkMode((theme) => !theme)
    }

    const AbrirModal = () => {
        setOpenModal(true)
    }

    const FecharNodal=()=> {
        setOpenModal(false)
    }

    return (
        <ThemeContext.Provider value={{ darkMode, openModal, trocarTema, AbrirModal, FecharNodal }}>
            {children}
        </ThemeContext.Provider>
    )
}