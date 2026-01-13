const RouteService = require('../services/routeService');

exports.searchRoutes = async (req, res) => {
    try {
        const { from, to } = req.query;
        const routes = await RouteService.searchRoutes(from, to);
        res.json({ success: true, count: routes.length, data: routes });
    } catch (error) {
        console.error('Search Error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

exports.getAllStops = async (req, res) => {
    try {
        const stops = await RouteService.getAllStops();
        res.json({ success: true, data: stops });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching stops' });
    }
};

exports.getRouteDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const route = await RouteService.getRouteById(id);

        if (!route) {
            return res.status(404).json({
                success: false,
                message: `ไม่พบข้อมูลสายรถสำหรับ ID: ${id}`
            });
        }

        res.json({
            success: true,
            data: route
        });
    } catch (error) {
        console.error('Controller Error (getRouteDetails):', error);
        res.status(500).json({
            success: false,
            message: 'เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์'
        });
    }
};
