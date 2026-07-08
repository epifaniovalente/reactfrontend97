const BadgeUtilizador = ({ nome, cargo, estaAtivo }) => {
    return (
        <article className="user-badge" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <strong>Nome:{nome}</strong>
            <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Cargo: {cargo}</span>
            {estaAtivo && (

                <span style={{ backgroundColor: '#2ecc71', color: '#fff', fontSize: '0.75rem', padding: '2px 6px', borderRadius: '4px', width: 'fit-content', marginTop: '4px' }}>
                    Conta Verificada/Activa
                </span>
            )}

        </article>
    )
}

export default BadgeUtilizador;