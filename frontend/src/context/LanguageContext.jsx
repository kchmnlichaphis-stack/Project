import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    // Load saved language from localStorage, default to 'th'
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('app_lang') || 'th';
    });

    useEffect(() => {
        localStorage.setItem('app_lang', language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'th' ? 'en' : 'th'));
    };

    const t = (key, translations) => {
        if (!translations[key]) return key;
        return translations[key][language] || translations[key]['th'];
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
