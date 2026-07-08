import { useEffect, useState } from "react"

export const useFetch2 = (url) => {

    const [dados, setDados] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {

        const abortar = new AbortController();

        const requisicao = async () => {
            setCarregando(true);
            try {
                const resposta = await fetch(url, { signal: abortar.signal })

                if (!resposta.ok) {
                    throw new Error('Erro ao comunicar com o servidor...');
                }

                const resultado = await resposta.json();
                setDados(resultado);
                setErros(null)

            } catch (error) {
                if (error.name !== 'AbortError') {
                    setErro(error)
                }
            } finally {
                setCarregando(false)
            }
        }

        requisicao();

        return () => abortar.abort();

    }, [url])

    return (
        { dados, carregando, erro }
    )
}