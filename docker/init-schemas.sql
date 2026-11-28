-- ==============================================================================
-- EduPulse Academy: PostgreSQL Schema Initialization Script
-- Automatically executed on first boot when mounting to /docker-entrypoint-initdb.d/
-- ==============================================================================

-- Create isolated microservice schemas inside edupulse_db
CREATE SCHEMA IF NOT EXISTS auth;
CREATE SCHEMA IF NOT EXISTS student;
CREATE SCHEMA IF NOT EXISTS attendance;
CREATE SCHEMA IF NOT EXISTS result;

-- Ensure postgres user has full ownership and permissions on all schemas
GRANT ALL ON SCHEMA auth TO postgres;
GRANT ALL ON SCHEMA student TO postgres;
GRANT ALL ON SCHEMA attendance TO postgres;
GRANT ALL ON SCHEMA result TO postgres;
