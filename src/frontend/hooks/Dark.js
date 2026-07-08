import { useContext } from "react"
import { ThemeContext } from "../contexts/ThemeContext"

export const Dark =()=>{
    const provider = useContext(ThemeContext);

    if(!provider) {
        throw new Error("houve um erro");
        
    };
    return (provider);
}