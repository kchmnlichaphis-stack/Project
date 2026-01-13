import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../utils/translations';

const RouteDetail = ({ route, onClose }) => {
    const { language, t } = useLanguage();
    if (!route) return null;

    return (
        <div className="route-detail-overlay fade-in" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end', // Slide from right
            zIndex: 1000,
            animation: 'fadeIn 0.3s ease-out'
        }}>
            <div className="route-detail-card slide-in-right" style={{
                backgroundColor: 'var(--white)',
                width: '100%',
                maxWidth: '500px',
                height: '100%',
                overflowY: 'auto',
                position: 'relative',
                boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                animation: 'slideInRight 0.4s ease-out'
            }}>
                <div style={{
                    padding: '40px 30px 20px',
                    background: `linear-gradient(135deg, ${route.color} 0%, #2c3e50 100%)`,
                    color: 'white',
                    position: 'relative'
                }}>
                    <button
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            top: '20px',
                            right: '20px',
                            background: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '50%',
                            width: '35px',
                            height: '35px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '20px'
                        }}
                        onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
                        onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
                    >
                        ✕
                    </button>
                    <h2 style={{ fontSize: '1.8rem', marginBottom: '5px' }}>
                        {language === 'th' ? route.route_name_th : route.route_name_en}
                    </h2>
                    <p style={{ opacity: 0.9, fontSize: '1.1rem', fontWeight: '300' }}>
                        {language === 'th' ? route.route_name_en : route.route_name_th}
                    </p>
                </div>

                <div style={{ padding: '20px 30px', background: '#f8f9fa', borderBottom: '1px solid #eee' }}>
                    <p style={{ marginBottom: '15px', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                        {language === 'th' ? route.description_th : route.description_en}
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <div style={{ fontSize: '0.85rem' }}>
                            <div style={{ color: 'var(--text-secondary)', marginBottom: '3px' }}>🕒 {language === 'th' ? 'เวลาทำการ' : 'Operating Hours'}</div>
                            <div style={{ fontWeight: '600' }}>{route.hours}</div>
                        </div>
                        <div style={{ fontSize: '0.85rem' }}>
                            <div style={{ color: 'var(--text-secondary)', marginBottom: '3px' }}>💵 {language === 'th' ? 'ราคา' : 'Price'}</div>
                            <div style={{ fontWeight: '600' }}>{route.price}</div>
                        </div>
                    </div>
                </div>

                <div style={{ padding: '30px', flex: 1 }}>
                    <h3 style={{ marginBottom: '25px', color: 'var(--text-primary)', borderBottom: '2px solid #f0f0f0', paddingBottom: '10px' }}>
                        📍 {t('sequence_label', translations)}
                    </h3>

                    <div style={{ position: 'relative', paddingLeft: '30px' }}>
                        {/* Connecting Line */}
                        <div style={{
                            position: 'absolute',
                            left: '11px',
                            top: '10px',
                            bottom: '10px',
                            width: '2px',
                            background: '#eee',
                            zIndex: 0
                        }}></div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            {route.stops.map((stop, index) => (
                                <div key={stop.stop_id} style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', position: 'relative', zIndex: 1 }}>
                                    <div style={{
                                        width: '24px',
                                        height: '24px',
                                        borderRadius: '50%',
                                        backgroundColor: index === 0 || index === route.stops.length - 1 ? 'var(--primary-color)' : 'white',
                                        border: `2px solid ${index === 0 || index === route.stops.length - 1 ? 'var(--primary-color)' : '#ddd'}`,
                                        color: index === 0 || index === route.stops.length - 1 ? 'white' : 'var(--text-secondary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.7rem',
                                        fontWeight: 'bold',
                                        flexShrink: 0,
                                        marginTop: '4px'
                                    }}>
                                        {index === 0 ? 'S' : index === route.stops.length - 1 ? 'E' : stop.sequence}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '1.1rem' }}>
                                            {language === 'th' ? stop.stop_name_th : stop.stop_name_en}
                                        </div>
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                            {language === 'th' ? stop.stop_name_en : stop.stop_name_th}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ padding: '20px 30px', borderTop: '1px solid #f0f0f0', background: '#fcfcfc' }}>
                    <button
                        onClick={onClose}
                        style={{
                            width: '100%',
                            padding: '15px',
                            background: 'var(--text-primary)',
                            color: 'white',
                            fontSize: '1rem'
                        }}
                    >
                        {t('close', translations)}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RouteDetail;
