import { useEffect, useState } from "react"

export const useFetch = (url) => {
    const [dados, setDados] = useState(null)
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        // AbortController - ferramenta nativa do JS para cancelar pedidos HTTP
        const abortador = new AbortController();

        const fazerPedido = async () => {
            setCarregando(true)

            try {
                const resposta = await fetch(url, { signal: abortador.signal })

                if (!resposta.ok) {
                    throw new Error("Falha ao sncronizar com o servidor!");
                }

                const resultado = await resposta.json();
                setDados(resultado);
                setErro(null);

            } catch (err) {
                // ignorar erros de interrupção
                if (err.name !== 'AbortError') {
                    setErro(err.message)
                }
            } finally {
                setCarregando(false)
            }
        }

        fazerPedido();

        return () => abortador.abort();
    }, [url])

    return (
        { dados, carregando, erro }
    )
}