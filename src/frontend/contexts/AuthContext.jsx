import { createContext, useState } from "react";

export const AuthContext = createContext({});

export function AuthProvider({ children }) {

    const [user, setUser] = useState({})
    const texto = 'Pingadas Valente';

    const singIn = () => {
        setUser({
            id: 139,
            nome: 'PinGadas'
        })
    }

    const singOut =()=>{
        setUser({});
    }

    return (
        <AuthContext.Provider value={{ texto, user, singIn, singOut }}>
            {children}
        </AuthContext.Provider>
    )
}