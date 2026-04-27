export default function ActivitiesPage() {
    return (
        <div style={{
            padding: '40px',
            fontFamily: 'Arial, sans-serif',
        }}>
            <div style={{
                maxWidth: '800px',
                margin: '0 auto'
            }}>
                <h1 style={{
                    fontSize: '28px',
                    color: '#000000',
                    marginBottom: '8px',
                    marginTop: 0
                }}>
                    Actividades
                </h1>
                <p style={{ color: '#555555', marginBottom: '32px' }}>
                    Aquí puedes ver las actividades disponibles.
                </p>

                {/* Placeholder de contenido */}
                <div style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    padding: '40px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    border: '2px solid #000000',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '300px',
                    gap: '16px'
                }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56"
                        viewBox="0 0 24 24" fill="none" stroke="#999999"
                        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <p style={{ color: '#777777', fontSize: '16px', margin: 0 }}>
                        No hay actividades registradas aún.
                    </p>
                </div>
            </div>
        </div>
    );
}
