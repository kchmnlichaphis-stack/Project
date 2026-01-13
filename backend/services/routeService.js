const db = require('../config/db');

// Verified Nakhon Si Thammarat Songthaew Data
const MOCK_ROUTES = [
    {
        route_id: 1,
        route_name_th: 'สาย 1 (สีฟ้า): หัวถนน - สนามกีฬา',
        route_name_en: 'Route 1 (Blue): Hua Thanon - Stadium',
        color: '#3498db',
        price: '10 THB',
        hours: '06:00 - 18:30',
        status: 'Active',
        description_th: 'วิ่งเส้นราชดำเนิน ผ่านวัดพระธาตุและย่านท่าวัง',
        description_en: 'Runs through Ratchadamnoen Rd, passing Wat Phra Mahathat and Tha Wang'
    },
    {
        route_id: 2,
        route_name_th: 'สายบขส. - มรภ.นครศรีฯ (สีแดง)',
        route_name_en: 'Route: Bus Terminal - Rajabhat (Red)',
        color: '#e74c3c',
        price: '10-15 THB',
        hours: '06:30 - 18:30',
        status: 'Active',
        description_th: 'เริ่มจากบขส.หัวอิฐ ผ่านสี่แยกเบญจมฯ ไปมหาวิทยาลัยราชภัฏ',
        description_en: 'Starts from Hua It Bus Terminal, passing Benjama Intersection to Rajabhat Univ.'
    },
    {
        route_id: 3,
        route_name_th: 'สายคีรีวง (สีเหลือง)',
        route_name_en: 'Route: Kiriwong Village (Yellow)',
        color: '#f39c12',
        price: '25-30 THB',
        hours: '07:00 - 16:30',
        status: 'Active',
        description_th: 'ขึ้นรถได้ที่บริเวณหน้าวิทยาลัยอาชีวะหรือเจดีย์ยักษ์ ไปสุดสายที่วัดคีรีวง',
        description_en: 'Available at Vocational College/Giant Pagoda area, ends at Wat Kiriwong'
    },
    {
        route_id: 4,
        route_name_th: 'สายนคร - ม.วลัยลักษณ์ (สีน้ำเงินเข้ม)',
        route_name_en: 'Route: Nakhon - Walailak University (Dark Blue)',
        color: '#2c3e50',
        price: '30-40 THB',
        hours: '06:30 - 18:00',
        status: 'Active',
        description_th: 'คิวรถอยู่ที่ท่าวัง (หน้าธนาคารกรุงไทย) ไปมหาวิทยาลัยวลัยลักษณ์ ท่าศาลา',
        description_en: 'Queue located at Tha Wang (in front of Krungthai Bank) to Walailak Univ.'
    }
];

const MOCK_STOPS = [
    { stop_id: 1, stop_name_th: 'หัวถนน (7-11)', stop_name_en: 'Hua Thanon (7-11)', latitude: 8.4065, longitude: 99.9692 },
    { stop_id: 2, stop_name_th: 'วัดศาลามีชัย', stop_name_en: 'Wat Sala Mi Chai', latitude: 8.4110, longitude: 99.9670 },
    { stop_id: 3, stop_name_th: 'วัดพระมหาธาตุฯ', stop_name_en: 'Wat Phra Mahathat', latitude: 8.4112, longitude: 99.9664 },
    { stop_id: 4, stop_name_th: 'ศาลากลางจังหวัด', stop_name_en: 'Provincial Hall', latitude: 8.4234, longitude: 99.9642 },
    { stop_id: 5, stop_name_th: 'วิทยาลัยอาชีวะ (เจดีย์ยักษ์)', stop_name_en: 'Vocational College (Giant Pagoda)', latitude: 8.4385, longitude: 99.9588 },
    { stop_id: 6, stop_name_th: 'ท่าวัง (สหไทยพลาซ่า)', stop_name_en: 'Tha Wang (Sahathai Plaza)', latitude: 8.4411, longitude: 99.9605 },
    { stop_id: 7, stop_name_th: 'สนามกีฬา (วชิราวุธ)', stop_name_en: 'Stadium (Wajirawut)', latitude: 8.4552, longitude: 99.9551 },
    { stop_id: 8, stop_name_th: 'สถานีขนส่ง (บขส. หัวอิฐ)', stop_name_en: 'Bus Terminal (Hua It)', latitude: 8.4358, longitude: 99.9382 },
    { stop_id: 9, stop_name_th: 'สี่แยกเบญจมฯ', stop_name_en: 'Benjama Intersection', latitude: 8.4522, longitude: 99.9258 },
    { stop_id: 10, stop_name_th: 'มหาวิทยาลัยราชภัฏฯ', stop_name_en: 'Rajabhat University', latitude: 8.4831, longitude: 99.9245 },
    { stop_id: 11, stop_name_th: 'อำเภอลานสกา', stop_name_en: 'Lan Saka District', latitude: 8.4485, longitude: 99.8241 },
    { stop_id: 12, stop_name_th: 'หมู่บ้านคีรีวง (วัดคีรีวง)', stop_name_en: 'Kiriwong Village (Wat Kiriwong)', latitude: 8.4442, longitude: 99.7895 },
    { stop_id: 13, stop_name_th: 'มหาวิทยาลัยวลัยลักษณ์', stop_name_en: 'Walailak University', latitude: 8.6425, longitude: 99.8972 }
];

const MOCK_ROUTE_STOPS = [
    // Route 1 stops (Hua Thanon - Stadium)
    { route_id: 1, stop_id: 1, sequence: 1 },
    { route_id: 1, stop_id: 2, sequence: 2 },
    { route_id: 1, stop_id: 3, sequence: 3 },
    { route_id: 1, stop_id: 4, sequence: 4 },
    { route_id: 1, stop_id: 5, sequence: 5 },
    { route_id: 1, stop_id: 6, sequence: 6 },
    { route_id: 1, stop_id: 7, sequence: 7 },

    // Route 2 stops (Bus Terminal - Rajabhat)
    { route_id: 2, stop_id: 8, sequence: 1 },
    { route_id: 2, stop_id: 9, sequence: 2 },
    { route_id: 2, stop_id: 10, sequence: 3 },

    // Route 3 stops (Kiriwong)
    { route_id: 3, stop_id: 5, sequence: 1 },
    { route_id: 3, stop_id: 9, sequence: 2 },
    { route_id: 3, stop_id: 11, sequence: 3 },
    { route_id: 3, stop_id: 12, sequence: 4 },

    // Route 4 stops (Nakhon - Walailak)
    { route_id: 4, stop_id: 6, sequence: 1 },
    { route_id: 4, stop_id: 5, sequence: 2 },
    { route_id: 4, stop_id: 13, sequence: 3 }
];

class RouteService {
    static async searchRoutes(from, to) {
        const startLower = from ? from.trim().toLowerCase() : '';
        const endLower = to ? to.trim().toLowerCase() : '';

        // If no search terms, return all routes but marked as "Featured"
        if (!startLower && !endLower) {
            return MOCK_ROUTES;
        }

        // Smart Search Logic: Match across multiple fields and languages
        const matchedRoutes = MOCK_ROUTES.filter(route => {
            const routeStops = MOCK_ROUTE_STOPS.filter(rs => rs.route_id === route.route_id);
            const stopDetails = routeStops.map(rs => MOCK_STOPS.find(s => s.stop_id === rs.stop_id));

            const matchStop = (searchTerm) => {
                if (!searchTerm) return true;
                return stopDetails.some(s =>
                    s.stop_name_th.toLowerCase().includes(searchTerm) ||
                    s.stop_name_en.toLowerCase().includes(searchTerm)
                );
            };

            const hasStart = matchStop(startLower);
            const hasEnd = matchStop(endLower);

            return hasStart && hasEnd;
        });

        return matchedRoutes;
    }

    static async getRouteById(id) {
        const routeId = parseInt(id);
        const route = MOCK_ROUTES.find(r => r.route_id === routeId);

        if (!route) return null;

        const routeStops = MOCK_ROUTE_STOPS
            .filter(rs => rs.route_id === routeId)
            .sort((a, b) => a.sequence - b.sequence);

        const stops = routeStops.map(rs => {
            const stop = MOCK_STOPS.find(s => s.stop_id === rs.stop_id);
            return { ...stop, sequence: rs.sequence };
        });

        return { ...route, stops };
    }

    static async getAllStops() {
        const stopNames = new Set();
        MOCK_STOPS.forEach(s => {
            stopNames.add(s.stop_name_th);
            stopNames.add(s.stop_name_en);
        });
        return Array.from(stopNames).sort();
    }
}

module.exports = RouteService;
