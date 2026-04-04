import { useState } from "react";
import { FaDesktop, FaGraduationCap } from "react-icons/fa";

const [classe, setClasse] = useState("");
const [curso, setCurso] = useState("");

// const dataSchool = {
//   "10ª Classe": ["Informatica", "Eletrônica"],
//   "11ª Classe": ["Dev. de Software", "Design UI/UX"],
//   "12ª Classe": ["Cyber Segurança", "Inteligência Artificial"]
// }

function Home() {
  return (
    <section className="text-slate-600">
      <form method="get">
        <div>
          <label
            htmlFor="curso"
            className="flex items-center gap-2 font-bold text-sm"
          >
            <FaDesktop className="text-blue-500" />
            Curso
          </label>
          <select name="curso" id="curso">
            <option value="" disabled>
              Selecione o curso
            </option>
          </select>
        </div>
        <div>
          <label
            htmlFor="classe"
            className="flex items-center gap-2 font-bold text-sm"
          >
            <FaGraduationCap className="text-green-500 inline" />
            Classe
          </label>
          <select name="classe" id="classe">
            <option value="" disabled>
              Selecione a classe
            </option>
          </select>
        </div>
      </form>
    </section>
  );
}

export default Home;
