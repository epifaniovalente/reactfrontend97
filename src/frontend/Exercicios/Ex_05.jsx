import CartaoMembro from "../components/layouts/CartaoMembro";

export default function Ex_05() {

    const skills =['React','TailwindCSS','PHP','MySQL'];

    return (
        <section>
            <h2 className="text-slate-800 text-lg font-semibold">
                Apresento as Minhas Skills:
            </h2>

            <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside">
                {
                    skills.map((skill)=>(
                        <li key={skill}>{skill}</li>
                    ))
                }
            </ul>

            <h2 className="text-slate-800 text-lg font-semibold">
                Apresento os membros da equipe:
            </h2>
            <CartaoMembro nome="Lúcio Fortunato" eVIP={false}/>
            <CartaoMembro nome="Lukenia Abreu" eVIP={true}/>
            <CartaoMembro nome="Mário Salomão" eVIP={true}/>
        </section>
    )
}