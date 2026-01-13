-- PROFESSIONAL SONGTHAEW SCHEMA (GTFS-BASED)

-- 1. Enable PostGIS
CREATE EXTENSION IF NOT EXISTS postgis;

-- 2. Clean up (Optional - use with caution)
DROP TABLE IF EXISTS stop_times CASCADE;
DROP TABLE IF EXISTS trips CASCADE;
DROP TABLE IF EXISTS shapes CASCADE;
DROP TABLE IF EXISTS routes CASCADE;
DROP TABLE IF EXISTS stops CASCADE;
DROP TABLE IF EXISTS agency CASCADE;

-- 3. Agency (Operator Information)
CREATE TABLE agency (
    agency_id TEXT PRIMARY KEY,
    agency_name TEXT NOT NULL,
    agency_url TEXT,
    agency_timezone TEXT DEFAULT 'Asia/Bangkok'
);

-- 4. Routes (Songthaew Lines)
CREATE TABLE routes (
    route_id TEXT PRIMARY KEY,
    agency_id TEXT REFERENCES agency(agency_id),
    route_short_name TEXT NOT NULL, -- e.g., "S1"
    route_long_name TEXT NOT NULL,  -- e.g., "Hua Thanon - Stadium"
    route_desc TEXT,
    route_type INTEGER DEFAULT 3,   -- 3 = Bus
    route_color TEXT,               -- Hex code without #
    route_text_color TEXT           -- Hex code for text visibility
);

-- 5. Stops/Landmarks
CREATE TABLE stops (
    stop_id TEXT PRIMARY KEY,
    stop_name TEXT NOT NULL,
    stop_desc TEXT,
    location GEOGRAPHY(POINT, 4326) NOT NULL,
    stop_url TEXT,
    location_type INTEGER DEFAULT 0 -- 0=Stop, 1=Station/Terminal
);

-- 6. Shapes (The actual line paths on map)
CREATE TABLE shapes (
    shape_id TEXT,
    shape_pt_lat DOUBLE PRECISION NOT NULL,
    shape_pt_lon DOUBLE PRECISION NOT NULL,
    shape_pt_sequence INTEGER NOT NULL,
    PRIMARY KEY (shape_id, shape_pt_sequence)
);

-- 7. Trips
CREATE TABLE trips (
    trip_id TEXT PRIMARY KEY,
    route_id TEXT REFERENCES routes(route_id),
    service_id TEXT, -- For schedule variation (not used in simple version)
    trip_headsign TEXT,
    direction_id INTEGER, -- 0 for inbound, 1 for outbound
    shape_id TEXT
);

-- 8. Stop Times (Order of stops in a trip)
CREATE TABLE stop_times (
    trip_id TEXT REFERENCES trips(trip_id),
    stop_id TEXT REFERENCES stops(stop_id),
    stop_sequence INTEGER NOT NULL,
    arrival_time INTERVAL,
    departure_time INTERVAL,
    PRIMARY KEY (trip_id, stop_sequence)
);

-- 9. Real-time Vehicle Tracking
CREATE TABLE vehicles (
    vehicle_id TEXT PRIMARY KEY,
    trip_id TEXT REFERENCES trips(trip_id),
    current_location GEOGRAPHY(POINT, 4326),
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status TEXT -- 'running', 'stopped', 'off_duty'
);

-- SPATIAL FUNCTIONS (RPC)

-- Find nearby stops
CREATE OR REPLACE FUNCTION find_nearby_stops(user_lat FLOAT, user_lon FLOAT, radius_meters FLOAT DEFAULT 1000)
RETURNS TABLE (
    id TEXT, 
    name TEXT, 
    distance_meters FLOAT, 
    lat DOUBLE PRECISION, 
    lon DOUBLE PRECISION
) 
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        stop_id, 
        stop_name, 
        ST_Distance(location, ST_SetSRID(ST_MakePoint(user_lon, user_lat), 4326)::geography) as distance_meters,
        ST_Y(location::geometry) as lat,
        ST_X(location::geometry) as lon
    FROM stops
    WHERE ST_DWithin(location, ST_SetSRID(ST_MakePoint(user_lon, user_lat), 4326)::geography, radius_meters)
    ORDER BY distance_meters ASC;
END;
$$;

-- Get full route shape as GeoJSON
CREATE OR REPLACE FUNCTION get_route_shape(r_id TEXT)
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'type', 'Feature',
        'geometry', ST_AsGeoJSON(ST_MakeLine(ST_SetSRID(ST_MakePoint(shape_pt_lon, shape_pt_lat), 4326)::geometry ORDER BY shape_pt_sequence))::json,
        'properties', json_build_object('route_id', r_id)
    ) INTO result
    FROM shapes s
    JOIN trips t ON s.shape_id = t.shape_id
    WHERE t.route_id = r_id;
    
    RETURN result;
END;
$$;
