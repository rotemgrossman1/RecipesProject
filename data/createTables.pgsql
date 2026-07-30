-- Create the users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(30) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password TEXT NOT NULL, -- Stores hashed password (e.g., bcrypt/argon2 output)
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Ensure username length is between 3 and 30 characters
    CONSTRAINT chk_username_length CHECK (char_length(username) >= 3 AND char_length(username) <= 30),
    
    -- Basic sanity check for valid email formatting
    CONSTRAINT chk_email_format CHECK (email LIKE '%@%.%')
);

-- Create an index on email and username for fast lookups during authentication
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);

-- 1. Create the ENUM type for difficulty
CREATE TYPE difficulty_level AS ENUM ('easy', 'medium', 'hard');

-- 2. Create the recipes table
CREATE TABLE recipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    ingredients JSONB NOT NULL DEFAULT '[]'::jsonb,
    instructions JSONB NOT NULL DEFAULT '[]'::jsonb,
    cooking_time INTEGER CHECK (cooking_time >= 0),
    servings INTEGER CHECK (servings > 0),
    difficulty difficulty_level,
    image_url TEXT,
    is_public BOOLEAN NOT NULL DEFAULT TRUE,
    user_id UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Foreign Key Constraint (Assumes 'users' table has a 'id' UUID primary key)
    CONSTRAINT fk_recipes_user 
        FOREIGN KEY (user_id) 
        REFERENCES users(id) 
        ON DELETE CASCADE
);
-- Create the junction/favorite table
CREATE TABLE saved_recipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    recipe_id UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Foreign key linking to the 'users' table
    CONSTRAINT fk_saved_recipes_user 
        FOREIGN KEY (user_id) 
        REFERENCES users(id) 
        ON DELETE CASCADE,

    -- Foreign key linking to the 'recipes' table
    CONSTRAINT fk_saved_recipes_recipe 
        FOREIGN KEY (recipe_id) 
        REFERENCES recipes(id) 
        ON DELETE CASCADE,

    -- Ensures a user cannot bookmark/save the same recipe more than once
    CONSTRAINT uq_user_recipe UNIQUE (user_id, recipe_id)
);

--change table name save_recipies to user_favorites
ALTER TABLE saved_recipes RENAME TO user_favorites;