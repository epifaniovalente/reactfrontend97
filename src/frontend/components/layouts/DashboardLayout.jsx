const DashboardLayout = ({ children }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f5f6fa', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>


            <header style={{ backgroundColor: '#1e272e', color: '#fff', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0, fontSize: '1.4rem' }}>🛡️
                    Monitor de Infraestrutura Alpha
                </h2>
                <span style={{ fontSize: '0.85rem', color: '#05c46b' }}>
                    ● Sistema Operacional
                </span>

            </header>

            <main style={{ flex: 1, padding: '40px', maxWidth: '1200px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
                {children}
            </main>

            <footer style={{ backgroundColor: '#1e272e', color: '#808e9b', textAlign: 'center', padding: '15px', fontSize: '0.8rem', borderTop: '1px solid #2f3640' }}> © 2026 - Departamento de Engenharia e Arquitetura de Software. All rights reserved.
            </footer>

        </div>
    )
}

export default DashboardLayout