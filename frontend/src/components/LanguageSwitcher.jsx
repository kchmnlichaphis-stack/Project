import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher = () => {
    const { language, toggleLanguage } = useLanguage();

    return (
        <div style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            backgroundColor: 'var(--white)',
            padding: '8px 16px',
            borderRadius: '25px',
            boxShadow: 'var(--shadow)',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: '600',
            userSelect: 'none',
            transition: 'var(--transition)',
            border: '1px solid #f0f0f0'
        }}
            onClick={toggleLanguage}
            onMouseOver={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-hover)'}
            onMouseOut={(e) => e.currentTarget.style.boxShadow = 'var(--shadow)'}
        >
            <span style={{ color: language === 'th' ? 'var(--primary-color)' : '#95a5a6' }}>TH</span>
            <span style={{ color: '#eee' }}>|</span>
            <span style={{ color: language === 'en' ? 'var(--primary-color)' : '#95a5a6' }}>EN</span>
            <span style={{ marginLeft: '5px', fontSize: '1.2rem' }}>
                {language === 'th' ? '🇹🇭' : '🇺🇸'}
            </span>
        </div>
    );
};

export default LanguageSwitcher;
