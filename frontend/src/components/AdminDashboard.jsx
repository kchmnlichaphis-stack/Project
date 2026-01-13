import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../utils/translations';

const AdminDashboard = () => {
    const { language } = useLanguage();

    // Mock stats for presentation
    const stats = [
        { label: language === 'th' ? 'จำนวนเส้นทาง' : 'Total Routes', value: '12', color: '#3498db' },
        { label: language === 'th' ? 'จำนวนจุดจอด' : 'Total Stops', value: '45', color: '#27ae60' },
        { label: language === 'th' ? 'ผู้ใช้งานวันนี้' : 'Active Users Today', value: '1,240', color: '#f39c12' },
        { label: language === 'th' ? 'สถานะระบบ' : 'System Status', value: 'Operational', color: '#e74c3c' }
    ];

    return (
        <div style={{ padding: '40px', background: '#f0f2f5', minHeight: '100vh' }}>
            <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ color: '#1a1a1a', margin: 0 }}>📊 Management Dashboard</h1>
                <button style={{ padding: '10px 20px', background: 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
                    + {language === 'th' ? 'เพิ่มเส้นทางใหม่' : 'Add New Route'}
                </button>
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                {stats.map((stat, i) => (
                    <div key={i} style={{ background: 'white', padding: '25px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                        <div style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '10px' }}>{stat.label}</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: stat.color }}>{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* Analytics Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '30px', marginBottom: '40px' }}>
                <div style={{ background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ marginBottom: '20px' }}>📈 {language === 'th' ? 'สถิติการใช้งานรายสัปดาห์' : 'Weekly Usage Analytics'}</h3>
                    <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '15px', padding: '10px' }}>
                        {[60, 80, 45, 90, 70, 85, 95].map((h, i) => (
                            <div key={i} style={{ flex: 1, background: 'var(--primary-color)', height: `${h}%`, borderRadius: '5px 5px 0 0', position: 'relative' }}>
                                <small style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.7rem' }}>
                                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                                </small>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ marginBottom: '20px' }}>🗺️ {language === 'th' ? 'พื้นที่ความหนาแน่นสูงสุด' : 'Peak Density Areas'}</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {[
                            { name: language === 'th' ? 'ตลาดท่าวัง' : 'Tha Wang', p: 85 },
                            { name: language === 'th' ? 'วัดพระมหาธาตุ' : 'Wat Phra Mahathat', p: 65 },
                            { name: language === 'th' ? 'บขส. หัวอิฐ' : 'Bus Terminal', p: 50 }
                        ].map((area, i) => (
                            <div key={i}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '0.85rem' }}>
                                    <span>{area.name}</span>
                                    <span>{area.p}%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: '#eee', borderRadius: '4px' }}>
                                    <div style={{ width: `${area.p}%`, height: '100%', background: '#e67e22', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div style={{ background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <h2 style={{ marginBottom: '20px', fontSize: '1.3rem' }}>{language === 'th' ? 'รายการเส้นทางล่าสุด' : 'Recent Routes List'}</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                            <th style={{ padding: '15px 10px', color: '#7f8c8d' }}>ID</th>
                            <th style={{ padding: '15px 10px', color: '#7f8c8d' }}>Route Name</th>
                            <th style={{ padding: '15px 10px', color: '#7f8c8d' }}>Price</th>
                            <th style={{ padding: '15px 10px', color: '#7f8c8d' }}>Status</th>
                            <th style={{ padding: '15px 10px', color: '#7f8c8d' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ borderBottom: '1px solid #f9f9f9' }}>
                            <td style={{ padding: '15px 10px' }}>001</td>
                            <td style={{ padding: '15px 10px', fontWeight: '600' }}>สาย 1: หัวถนน - สนามกีฬา</td>
                            <td style={{ padding: '15px 10px' }}>10 THB</td>
                            <td style={{ padding: '15px 10px' }}><span style={{ color: '#27ae60' }}>● Active</span></td>
                            <td style={{ padding: '15px 10px' }}><button style={{ color: 'var(--primary-color)', background: 'none', border: 'none', cursor: 'pointer' }}>Edit</button></td>
                        </tr>
                        {/* More rows... */}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
