-- Initialize LinkedIn Agent Database
-- This script runs when the PostgreSQL container starts for the first time

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- For text search optimization

-- Create custom types
DO $$ BEGIN
    CREATE TYPE reminder_type AS ENUM (
        'congratulate',
        'follow_up',
        'engage_content',
        'reconnect',
        'opportunity'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE reminder_status AS ENUM (
        'pending',
        'viewed',
        'completed',
        'dismissed'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE activity_type AS ENUM (
        'post',
        'job_change',
        'work_anniversary',
        'shared_article',
        'company_update',
        'education_update'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Grant privileges to the application user
GRANT ALL PRIVILEGES ON DATABASE linkedin_agent TO linkedin_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO linkedin_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO linkedin_user;

-- Create indexes for better performance (will be created by Alembic migrations)
-- This is just a placeholder for database initialization

-- Set timezone
SET timezone = 'UTC';

-- Log initialization
INSERT INTO pg_stat_statements_info (dealloc) VALUES (0) ON CONFLICT DO NOTHING;
