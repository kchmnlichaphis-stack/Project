-- Database Schema for Songthaew Smart Route (Enterprise Edition)
-- This schema is influenced by GTFS (General Transit Feed Specification)

CREATE TABLE agencies (
    agency_id SERIAL PRIMARY KEY,
    agency_name VARCHAR(255) NOT NULL,
    agency_url VARCHAR(255),
    agency_timezone VARCHAR(50) DEFAULT 'Asia/Bangkok',
    agency_phone VARCHAR(20)
);

CREATE TABLE routes (
    route_id SERIAL PRIMARY KEY,
    agency_id INTEGER REFERENCES agencies(agency_id),
    route_short_name VARCHAR(50),
    route_long_name_th VARCHAR(255) NOT NULL,
    route_long_name_en VARCHAR(255),
    route_desc TEXT,
    route_type INTEGER DEFAULT 3, -- 3 for Bus/Songthaew
    route_color VARCHAR(7),
    route_text_color VARCHAR(7) DEFAULT '#FFFFFF',
    price_info VARCHAR(100),
    operating_hours VARCHAR(100),
    status VARCHAR(20) DEFAULT 'Active'
);

CREATE TABLE stops (
    stop_id SERIAL PRIMARY KEY,
    stop_name_th VARCHAR(255) NOT NULL,
    stop_name_en VARCHAR(255),
    stop_lat DECIMAL(9,6) NOT NULL,
    stop_lon DECIMAL(9,6) NOT NULL,
    location_type INTEGER DEFAULT 0 -- 0: stop, 1: station
);

CREATE TABLE trips (
    trip_id SERIAL PRIMARY KEY,
    route_id INTEGER REFERENCES routes(route_id),
    service_id VARCHAR(100), -- Linked to calendar for holidays/weekends
    trip_headsign VARCHAR(255),
    direction_id INTEGER -- 0: Inbound, 1: Outbound
);

CREATE TABLE stop_times (
    stop_time_id SERIAL PRIMARY KEY,
    trip_id INTEGER REFERENCES trips(trip_id),
    stop_id INTEGER REFERENCES stops(stop_id),
    stop_sequence INTEGER NOT NULL,
    arrival_time TIME,
    departure_time TIME
);

-- Indices for performance
CREATE INDEX idx_route_agency ON routes(agency_id);
CREATE INDEX idx_trip_route ON trips(route_id);
CREATE INDEX idx_stop_time_trip ON stop_times(trip_id);
CREATE INDEX idx_stop_time_stop ON stop_times(stop_id);
