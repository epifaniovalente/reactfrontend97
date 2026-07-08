import { BrowserRouter } from "react-router-dom";
import Index from "./pages/Login";

export default function App() {

    return (
        <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center">
            <BrowserRouter>
            <Index/>
            </BrowserRouter>
        </div>
    )
}