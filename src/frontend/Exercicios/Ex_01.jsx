import CardStatus from "../components/layouts/CardStatus";
import DashboardLayout from "../components/layouts/DashboardLayout";

export default function Ex_01() {
    return (
        <section>
            <DashboardLayout>
                <article className="mb-8">
                    <h3 style={{ color: '#1e272e', margin: '0 0 10px 0' }}>
                        Visão geral do nós de Rede
                    </h3>
                    <p style={{ color: '#1e272e', margin: '0 0 10px 0' }}>
                        Estado actualizado em tempo real via reconcilhação virtual
                    </p>
                </article>
                <article style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px'}}>
                    <CardStatus tituloServidor="Servidor de Authenticação Centarl(OAuth)" enderecoIP="192.168.1.105" status="online" />
                </article>
            </DashboardLayout>
        </section>
    )
}