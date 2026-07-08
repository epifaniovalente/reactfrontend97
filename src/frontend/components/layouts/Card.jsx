const Card = ({ title, children }) => {
    return (
        <article className="card-container" style={{
            border: '1px solid #e0e0e0', borderRadius: '8px', padding: '16px', margin: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
            <h1 className="card-title" style={{ marginTop: 0, color: '#2c3e50', borderBottom: '2px solid #3498db', paddingBottom: '8px' }}>
                {title}
            </h1>
            <div className="card-content" style={{ marginTop: '12px', color: '#555' }}>
            {children}
            </div>
        </article>
    )
}

export default Card;