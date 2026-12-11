-- Drop existing tables in reverse dependency order so you can re-run this script cleanly
DROP TABLE IF EXISTS deck_cards CASCADE;
DROP TABLE IF EXISTS decks CASCADE;
DROP TABLE IF EXISTS sports_cards CASCADE;
DROP TABLE IF EXISTS yugioh_cards CASCADE;
DROP TABLE IF EXISTS riftbound_cards CASCADE;
DROP TABLE IF EXISTS lorcana_cards CASCADE;
DROP TABLE IF EXISTS pokemon_cards CASCADE;
DROP TABLE IF EXISTS mtg_cards CASCADE;
DROP TABLE IF EXISTS user_cards CASCADE;
DROP TABLE IF EXISTS card_catalog CASCADE;
DROP TABLE IF EXISTS cards CASCADE;
DROP TABLE IF EXISTS games CASCADE;
DROP TABLE IF EXISTS user_profiles CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Creates the users table
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    account_status VARCHAR(20) DEFAULT 'ACTIVE'
        CHECK (account_status IN ('ACTIVE', 'SUSPENDED', 'DELETED'))
);

-- Creates the user_profiles table
CREATE TABLE user_profiles (
    user_id INT PRIMARY KEY,
    display_name VARCHAR(100),
    profile_image_url VARCHAR(500),
    bio TEXT,
    preferred_language VARCHAR(20) DEFAULT 'en',

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- Creates the games lookup table
CREATE TABLE games (
    game_id SERIAL PRIMARY KEY,
    game_name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(20) NOT NULL
        CHECK (category IN ('TCG', 'SPORTS')),
    active BOOLEAN DEFAULT TRUE
);

-- Inserts the currently supported games
INSERT INTO games (game_name, category)
VALUES
('Magic: The Gathering', 'TCG'),
('Pokemon', 'TCG'),
('Disney Lorcana', 'TCG'),
('Riftbound', 'TCG'),
('Yu-Gi-Oh!', 'TCG'),
('Sports Cards', 'SPORTS');

-- Creates the cards table
CREATE TABLE cards (
    card_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    game_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    set_code VARCHAR(25),
    set_name VARCHAR(255),
    collector_number VARCHAR(50),
    rarity VARCHAR(50),
    quantity INT NOT NULL DEFAULT 0,
    card_condition VARCHAR(30)
        CHECK (card_condition IN (
            'Mint',
            'Near Mint',
            'Lightly Played',
            'Moderately Played',
            'Heavily Played',
            'Damaged'
        )),

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    FOREIGN KEY (game_id)
        REFERENCES games(game_id)
);

-- Creates the card_catalog table
CREATE TABLE card_catalog (
    card_id SERIAL PRIMARY KEY,
    game_id INT NOT NULL,
    external_id VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    set_code VARCHAR(25),
    set_name VARCHAR(255),
    collector_number VARCHAR(50),
    rarity VARCHAR(50),
    image_url VARCHAR(500),
    thumbnail_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (game_id)
        REFERENCES games(game_id),

    UNIQUE(game_id, external_id)
);

-- Creates the user_cards table
CREATE TABLE user_cards (
    user_card_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    card_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    card_condition VARCHAR(30)
        CHECK (card_condition IN (
            'Mint',
            'Near Mint',
            'Lightly Played',
            'Moderately Played',
            'Heavily Played',
            'Damaged'
        )),
    purchase_price DECIMAL(10,2),
    acquired_date DATE,

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    FOREIGN KEY (card_id)
        REFERENCES card_catalog(card_id)
        ON DELETE CASCADE,

    UNIQUE(user_id, card_id)
);

-- Magic specific table
CREATE TABLE mtg_cards (
    card_id INT PRIMARY KEY,
    foil VARCHAR(20),
    scryfall_id VARCHAR(100),

    FOREIGN KEY (card_id)
        REFERENCES cards(card_id)
        ON DELETE CASCADE
);

-- Pokemon specific table
CREATE TABLE pokemon_cards (
    card_id INT PRIMARY KEY,
    hp INT,
    pokemon_type VARCHAR(50),
    holo BOOLEAN,

    FOREIGN KEY (card_id)
        REFERENCES cards(card_id)
        ON DELETE CASCADE
);

-- Lorcana specific table
CREATE TABLE lorcana_cards (
    card_id INT PRIMARY KEY,
    ink_cost INT,
    inkable BOOLEAN,
    lore_value INT,
    strength INT,
    willpower INT,
    card_type VARCHAR(50),
    ink_color VARCHAR(50),

    FOREIGN KEY (card_id)
        REFERENCES cards(card_id)
        ON DELETE CASCADE
);

-- Riftbound specific table
CREATE TABLE riftbound_cards (
    card_id INT PRIMARY KEY,
    champion VARCHAR(100),
    faction VARCHAR(50),
    card_type VARCHAR(50),
    cost INT,

    FOREIGN KEY (card_id)
        REFERENCES cards(card_id)
        ON DELETE CASCADE
);

-- Yu-Gi-Oh! specific table
CREATE TABLE yugioh_cards (
    card_id INT PRIMARY KEY,
    attribute_name VARCHAR(50),
    monster_type VARCHAR(100),
    level_rank INT,
    atk INT,
    def INT,
    card_type VARCHAR(100),

    FOREIGN KEY (card_id)
        REFERENCES cards(card_id)
        ON DELETE CASCADE
);

-- Sports Card specific table
CREATE TABLE sports_cards (
    card_id INT PRIMARY KEY,
    sport VARCHAR(50),
    player_name VARCHAR(255),
    team_name VARCHAR(255),
    manufacturer VARCHAR(100),
    season_year INT,
    rookie_card BOOLEAN,
    autograph BOOLEAN,
    memorabilia BOOLEAN,
    serial_number VARCHAR(50),

    FOREIGN KEY (card_id)
        REFERENCES cards(card_id)
        ON DELETE CASCADE
);

-- Decks table
CREATE TABLE decks (
    deck_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    deck_name VARCHAR(100) NOT NULL,
    format VARCHAR(50),

    UNIQUE(user_id, deck_name),

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- Deck cards table
CREATE TABLE deck_cards (
    deck_id INT,
    card_id INT,
    quantity INT NOT NULL DEFAULT 1,

    PRIMARY KEY (deck_id, card_id),

    FOREIGN KEY (deck_id)
        REFERENCES decks(deck_id)
        ON DELETE CASCADE,

    FOREIGN KEY (card_id)
        REFERENCES cards(card_id)
        ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_catalog_name ON card_catalog(name);
CREATE INDEX idx_catalog_game_name ON card_catalog(game_id, name);
CREATE INDEX idx_user_cards_user ON user_cards(user_id);
CREATE INDEX idx_user_cards_card ON user_cards(card_id);
CREATE INDEX idx_user_cards_user_card ON user_cards(user_id, card_id);
CREATE INDEX idx_decks_user ON decks(user_id);
CREATE INDEX idx_sports_player ON sports_cards(player_name);
