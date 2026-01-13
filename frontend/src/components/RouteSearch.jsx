import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../utils/translations';

const RouteSearch = ({ onSearch, stops }) => {
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const { t } = useLanguage();

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(from, to);
    };

    return (
        <div className="search-container fade-in" style={{
            padding: '30px',
            background: 'var(--white)',
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow)',
            marginTop: '-80px', // Pull up into hero
            position: 'relative',
            zIndex: 100,
            marginBottom: '40px'
        }}>
            <h2 style={{ marginBottom: '20px', color: 'var(--text-primary)', textAlign: 'center' }}>
                {t('search_title', translations)}
            </h2>
            <form onSubmit={handleSubmit} style={{
                display: 'flex',
                gap: '15px',
                flexWrap: 'wrap',
                alignItems: 'center'
            }}>
                <div style={{ flex: 1, position: 'relative', minWidth: '250px' }}>
                    <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>📍</span>
                    <input
                        type="text"
                        placeholder={t('from_placeholder', translations)}
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                        list="stops-list"
                        style={{
                            width: '100%',
                            padding: '15px 15px 15px 45px',
                            borderRadius: 'var(--radius)',
                            border: '1px solid #eee',
                            fontSize: '1rem',
                            outline: 'none',
                            transition: 'var(--transition)'
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'}
                        onBlur={(e) => e.target.style.borderColor = '#eee'}
                    />
                </div>

                <div style={{ flex: 1, position: 'relative', minWidth: '250px' }}>
                    <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🏁</span>
                    <input
                        type="text"
                        placeholder={t('to_placeholder', translations)}
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                        list="stops-list"
                        style={{
                            width: '100%',
                            padding: '15px 15px 15px 45px',
                            borderRadius: 'var(--radius)',
                            border: '1px solid #eee',
                            fontSize: '1rem',
                            outline: 'none',
                            transition: 'var(--transition)'
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'}
                        onBlur={(e) => e.target.style.borderColor = '#eee'}
                    />
                </div>

                <datalist id="stops-list">
                    {stops.map((stop, index) => (
                        <option key={index} value={stop} />
                    ))}
                </datalist>

                <button type="submit" style={{
                    padding: '15px 40px',
                    background: 'var(--primary-color)',
                    color: 'white',
                    fontSize: '1rem',
                    boxShadow: '0 4px 6px rgba(0,86,179,0.3)',
                    flexShrink: 0
                }}
                    onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    {t('search_button', translations)}
                </button>
            </form>
        </div>
    );
};

export default RouteSearch;
