import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../utils/translations';

const MapContainer = ({ routes, onSelect }) => {
    const { language, t } = useLanguage();

    return (
        <div className="map-wrapper fade-in" style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(300px, 1fr) 2fr',
            gap: '30px',
            marginTop: '20px'
        }}>
            <div className="results-list" style={{
                maxHeight: '600px',
                overflowY: 'auto',
                paddingRight: '10px'
            }}>
                <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{t('results_title', translations)}</span>
                    <span style={{ fontSize: '0.9rem', background: 'var(--primary-color)', color: 'white', padding: '2px 10px', borderRadius: '20px' }}>
                        {routes.length}
                    </span>
                </h3>

                {routes.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', background: '#fff', borderRadius: 'var(--radius)', border: '1px dashed #ccc' }}>
                        <p style={{ color: 'var(--text-secondary)' }}>{t('no_results', translations)}</p>
                    </div>
                ) : (
                    routes.map(route => (
                        <div key={route.route_id}
                            onClick={() => onSelect(route)}
                            style={{
                                borderLeft: `6px solid ${route.color}`,
                                background: 'var(--white)',
                                padding: '20px',
                                marginBottom: '15px',
                                borderRadius: 'var(--radius)',
                                cursor: 'pointer',
                                transition: 'var(--transition)',
                                boxShadow: 'var(--shadow)',
                                borderTop: '1px solid #f0f0f0',
                                borderRight: '1px solid #f0f0f0',
                                borderBottom: '1px solid #f0f0f0'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-3px)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'var(--shadow)';
                            }}
                        >
                            <h4 style={{ margin: '0 0 8px 0', fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                                {language === 'th' ? route.route_name_th : route.route_name_en}
                            </h4>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '12px', fontStyle: 'italic' }}>
                                {language === 'th' ? route.route_name_en : route.route_name_th}
                            </p>

                            <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                                <span style={{
                                    fontSize: '0.75rem',
                                    padding: '3px 8px',
                                    background: '#fcf8e3',
                                    color: '#8a6d3b',
                                    borderRadius: '5px',
                                    fontWeight: 'bold',
                                    border: '1px solid #faebcc'
                                }}>
                                    💰 {route.price}
                                </span>
                                <span style={{
                                    fontSize: '0.75rem',
                                    padding: '3px 8px',
                                    background: route.status === 'Active' ? '#dff0d8' : '#f2dede',
                                    color: route.status === 'Active' ? '#3c763d' : '#a94442',
                                    borderRadius: '5px',
                                    fontWeight: 'bold',
                                    border: `1px solid ${route.status === 'Active' ? '#d6e9c6' : '#ebccd1'}`
                                }}>
                                    ● {route.status}
                                </span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--primary-color)', fontWeight: '600', fontSize: '0.9rem' }}>
                                <span>🔍</span> {t('click_to_view', translations)}
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="map-placeholder" style={{
                background: '#e9ecef',
                height: '600px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius)',
                boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)',
                border: '1px solid #dee2e6',
                position: 'sticky',
                top: '100px'
            }}>
                <div style={{ textAlign: 'center', color: '#6c757d' }}>
                    <div style={{ fontSize: '60px', marginBottom: '15px' }}>🌍</div>
                    <h3 style={{ marginBottom: '5px' }}>Interactive Transport Map</h3>
                    <p style={{ maxWidth: '300px', margin: '0 auto', fontSize: '0.9rem' }}>
                        Live route tracking and stops will be visualized here.
                    </p>
                    <button style={{
                        marginTop: '20px',
                        padding: '10px 25px',
                        background: 'var(--white)',
                        color: 'var(--primary-color)',
                        border: '2px solid var(--primary-color)'
                    }}>
                        Enable Location
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MapContainer;
