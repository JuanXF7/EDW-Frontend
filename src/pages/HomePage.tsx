import { useAuthContext } from "../context/AuthContext";

export default function HomePage() {
    const { user } = useAuthContext();

    return (
        <div style={{
            padding: '40px',
            fontFamily: 'Arial, sans-serif',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '80vh'
        }}>
            <div style={{
                maxWidth: '600px',
                width: '100%',
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '48px 40px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                border: '2px solid #000000',
                textAlign: 'center'
            }}>
                {/* Icono */}
                <div style={{
                    width: '72px',
                    height: '72px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px',
                    border: '1px solid #000000'
                }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36"
                        viewBox="0 0 24 24" fill="none" stroke="#000000"
                        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                </div>

                <h1 style={{ fontSize: '28px', color: '#000000', marginBottom: '12px', marginTop: 0 }}>
                    Bienvenido, {user?.username} 👋
                </h1>
                <p style={{ color: '#555555', fontSize: '16px', lineHeight: '1.6', marginBottom: '32px' }}>
                    Este es tu panel de usuario. Usa el menú lateral para
                    navegar por las secciones disponibles.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                    marginTop: '8px'
                }}>
                    {/* Card Actividades */}
                    <div style={{
                        backgroundColor: '#f9f9f9',
                        borderRadius: '12px',
                        padding: '20px',
                        border: '1px solid #cccccc',
                        textAlign: 'left'
                    }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                            viewBox="0 0 24 24" fill="none" stroke="#000000"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                        </svg>
                        <p style={{ fontWeight: '600', color: '#000000', margin: '10px 0 4px' }}>Actividades</p>
                        <p style={{ color: '#777777', fontSize: '13px', margin: 0 }}>Revisa tus actividades registradas</p>
                    </div>

                    {/* Card Info General */}
                    <div style={{
                        backgroundColor: '#f9f9f9',
                        borderRadius: '12px',
                        padding: '20px',
                        border: '1px solid #cccccc',
                        textAlign: 'left'
                    }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                            viewBox="0 0 24 24" fill="none" stroke="#000000"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        <p style={{ fontWeight: '600', color: '#000000', margin: '10px 0 4px' }}>Info General</p>
                        <p style={{ color: '#777777', fontSize: '13px', margin: 0 }}>Información del desarrollador</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
