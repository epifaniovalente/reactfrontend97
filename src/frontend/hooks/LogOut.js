import { useContext } from "react"
import { AuthContext } from "../contexts/AuthContext"

export const LogOut = () => {
    const provider = useContext(AuthContext);

    if (!provider) {
        throw new Error("Hove um erro!...");
    }
    return (provider)
}