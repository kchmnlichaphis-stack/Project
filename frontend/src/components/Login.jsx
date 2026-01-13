import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../utils/translations';

const Login = ({ onLogin, onClose }) => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { t } = useLanguage();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock authentication logic
        if (email && password) {
            onLogin({ email, name: email.split('@')[0] });
        } else {
            alert('Please fill in all fields');
        }
    };

    return (
        <div className="login-overlay" onClick={onClose}>
            <div className="login-card" onClick={(e) => e.stopPropagation()}>
                <h2>{isSignUp ? t('signup_title', translations) || 'Join Us' : t('login_title', translations) || 'Welcome Back'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>{t('email_label', translations) || 'Email Address'}</label>
                        <input
                            type="email"
                            placeholder="traveler@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>{t('password_label', translations) || 'Password'}</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="login-btn">
                        {isSignUp ? t('signup_button', translations) || 'Sign Up' : t('login_button', translations) || 'Login'}
                    </button>
                </form>

                <p>
                    {isSignUp ? (
                        <>
                            {t('already_have_account', translations) || 'Already have an account? '}
                            <a href="#" onClick={(e) => { e.preventDefault(); setIsSignUp(false); }}>
                                {t('login_link', translations) || 'Login'}
                            </a>
                        </>
                    ) : (
                        <>
                            {t('no_account', translations) || "Don't have an account? "}
                            <a href="#" onClick={(e) => { e.preventDefault(); setIsSignUp(true); }}>
                                {t('signup_link', translations) || 'Sign Up'}
                            </a>
                        </>
                    )}
                </p>

                <button
                    onClick={onClose}
                    style={{
                        marginTop: '20px',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                    }}
                >
                    {t('cancel_button', translations) || 'Cancel'}
                </button>
            </div>
        </div>
    );
};

export default Login;
