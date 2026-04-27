export default function AboutPage() {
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
                display: 'flex',
                gap: '40px',
                maxWidth: '800px',
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '40px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                border: '2px solid #000000'
            }}>
                {/* Foto a la izquierda */}
                <div style={{
                    flex: '0 0 200px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <div style={{
                        width: '200px',
                        height: '250px',
                        backgroundColor: '#f5f5f5',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        color: '#333333',
                        border: '1px solid #000000'
                    }}>
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="80" 
                            height="80" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="1.5"
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                        >
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                        <span style={{ marginTop: '10px', fontSize: '14px' }}>Foto</span>
                    </div>
                </div>

                {/* Información a la derecha */}
                <div style={{ flex: '1', color: '#333333' }}>
                    <h1 style={{  
                        fontSize: '32px',
                        marginBottom: '20px',
                        marginTop: '0',
                        color: '#000000'
                    }}>
                        Juan Felipe Guzman Rueda
                    </h1>
                    
                    <div style={{ marginBottom: '20px' }}>
                        <span style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '8px',
                            color: '#555555',
                            fontWeight: '600'
                        }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                            Ingeniería de Sistemas
                        </span>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <p style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px', color: '#333333' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                            <strong style={{ color: '#333333' }}>Teléfono:</strong> 123456789
                        </p>
                        <p style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px', color: '#333333' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                            <strong style={{ color: '#333333' }}>Email:</strong> juan951juan951@udenar.edu.co
                        </p>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#333333' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                            <strong style={{ color: '#333333' }}>Ubicación:</strong> Nariño, Colombia
                        </p>
                    </div>

                    <hr style={{ border: 'none', borderTop: '1px solid #cccccc', margin: '20px 0' }} />

                    <div>
                        <h2 style={{ 
                            color: '#000000', 
                            fontSize: '20px',
                            marginBottom: '12px' 
                        }}>
                            Sobre Mí
                        </h2>
                        <p style={{ lineHeight: '1.6', color: '#333333' }}>
                            Estudiante de Ingeniería de Sistemas con pasión por el desarrollo de software 
                            y las tecnologías emergentes. Durante mi formación he trabajado en proyectos 
                            de desarrollo web y aplicaciones móviles, siempre buscando innovar y crear 
                            soluciones que generen impacto positivo.
                        </p>
                    </div>

                    <div style={{ marginTop: '20px' }}>
                        <h2 style={{ 
                            color: '#000000', 
                            fontSize: '20px',
                            marginBottom: '12px' 
                        }}>
                            Intereses
                        </h2>
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                            <span style={{
                                backgroundColor: '#f5f5f5',
                                color: '#333333',
                                padding: '6px 12px',
                                borderRadius: '20px',
                                fontSize: '14px',
                                border: '1px solid #999999'
                            }}>Desarrollo Web</span>
                            <span style={{
                                backgroundColor: '#f5f5f5',
                                color: '#333333',
                                padding: '6px 12px',
                                borderRadius: '20px',
                                fontSize: '14px',
                                border: '1px solid #999999'
                            }}>Inteligencia Artificial</span>
                            <span style={{
                                backgroundColor: '#f5f5f5',
                                color: '#333333',
                                padding: '6px 12px',
                                borderRadius: '20px',
                                fontSize: '14px',
                                border: '1px solid #999999'
                            }}>Modelamiento 3D </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}