const CardStatus = ({ tituloServidor, enderecoIP, status }) => {
    let textoStatus = status.toUpperCase();
    let corStatus='';
    // Verde vibrante 
    if (status == 'online') corStatus = '#05c46b';
    // Amarelo/Laranja 
    if (status == 'manutencao') corStatus = '#ffa801';
    // Vermelho
    if (status == 'offline') corStatus = '#ff5e57';
    return (
        <article style={{ backgroundColor: '#fff', borderRadius: '6px', padding: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: `6px solid ${corStatus}`, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h4 style={{ margin: 0, color: '#1e272e', fontSize: '1.1rem' }}>
                {tituloServidor}
            </h4>
            <code style={{ backgroundColor: '#f1f2f6', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem', color: '#57606f', width: 'fit-content' }}>
                IP: {enderecoIP}
            </code>
            <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: corStatus, display: 'inline-block' }}>
                </span>
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#1e272e' }}>
                    Estado:
                    <span style={{ color: corStatus }}>{textoStatus}</span>
                </span>
            </div>

        </article>
    )
}

export default CardStatus