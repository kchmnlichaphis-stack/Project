const supabase = require('../config/supabase');

class TransitService {
    /**
     * Get all active routes with their color and metadata
     */
    async getAllRoutes() {
        const { data, error } = await supabase
            .from('routes')
            .select('*');

        if (error) throw error;
        return data;
    }

    /**
     * Find stops near a specific coordinate
     */
    async findNearbyStops(lat, lon, radius = 1000) {
        const { data, error } = await supabase.rpc('find_nearby_stops', {
            user_lat: lat,
            user_lon: lon,
            radius_meters: radius
        });

        if (error) throw error;
        return data;
    }

    /**
     * Get the full shape of a route for map display
     */
    async getRouteShape(routeId) {
        const { data, error } = await supabase.rpc('get_route_shape', {
            r_id: routeId
        });

        if (error) throw error;
        return data;
    }

    /**
     * Update vehicle location (Simulated)
     */
    async updateVehicleLocation(vehicleId, lat, lon, status = 'running') {
        const { data, error } = await supabase
            .from('vehicles')
            .upsert({
                vehicle_id: vehicleId,
                current_location: `POINT(${lon} ${lat})`,
                status: status,
                last_updated: new Date().toISOString()
            });

        if (error) throw error;
        return data;
    }
}

module.exports = new TransitService();
