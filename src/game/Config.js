export const CONFIG = {
    // Scoring
    WATER_POINTS: 10,
    POLLUTANT_PENALTY: -5,
    
    // Difficulty
    MAX_LEVEL: 10,
    BASE_FALL_SPEED: 150, // pixels per second
    SPAWN_INTERVAL: 1500, // milliseconds
    MIN_SPAWN_INTERVAL: 500,
    
    // Entity sizes
    BASKET_WIDTH: 80,
    BASKET_HEIGHT: 60,
    ITEM_SIZE: 40,
    
    // Animation
    BASKET_LERP: 0.15,
    SHAKE_INTENSITY: 10,
    SHAKE_DURATION: 300,
    
    // Colors - African-inspired palette
    COLORS: {
        WATER: '#4A90E2',
        WATER_SHINE: '#7EC8E3',
        BASKET: '#8B4513',
        BASKET_DARK: '#654321',
        BASKET_LIGHT: '#D2691E',
        TRASH: '#5A5A5A',
        OIL: '#2C3E50',
        PLASTIC: '#F39C12',
        GOLD: '#FFD700',
        EARTH: '#CD853F',
        SKY_TOP: '#87CEEB',
        SKY_BOTTOM: '#E0F6FF',
        PATTERN: '#D2691E'
    }
};
