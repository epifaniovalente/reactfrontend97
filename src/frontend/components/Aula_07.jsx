import BadgeUtilizador from "./layouts/BadgeUtilizador";
import Card from "./layouts/Card";

export default function Aula_07() {
    return (
        <section className="app-layout" style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <h2 style={{ textAlign: 'center', color: '#2c3e50' }}>
                Gestão de Equipas profissionais
            </h2>
            <p style={{ textAlign: 'center', color: '#7f8c8d' }}>
                Demostração de Arquitetura de Componentes e Composição no React Moderno.
            </p>

            <Card title="Administração do Sistema">
                <BadgeUtilizador nome="Lúcio Fortunato" cargo="Design UI/UX" estaAtivo={true} />
            </Card>

            <Card title="Administração do Sistema">
                <BadgeUtilizador nome="Lúcio Fortunato" cargo="Design UI/UX" estaAtivo={false} />
            </Card>

            <Card title="Administração do Sistema">
                <BadgeUtilizador nome="Lúcio Fortunato" cargo="Design UI/UX" estaAtivo={true} />
            </Card>
            <Card title="Informação do Servidor">
                <div style={{ backgroundColor: '#f8f9fa', padding: '10px', borderRadius: '4px' }}>
                    <p style={{ margin: 0 }}>
                        Status: <strong>Online</strong>
                    </p>
                    <p style={{ margin: '4px 0 0 0' }}>
                        Latência: 14ms
                    </p>
                </div>
            </Card>
        </section>
    )
}