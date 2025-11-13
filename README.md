# Eco-Warriors - Water Conservation Game

A fast-paced arcade game that teaches water conservation through engaging gameplay. Collect clean water drops while avoiding pollutants!

## Features

- **Simple Controls**: Touch/drag or mouse to move the basket
- **Progressive Difficulty**: Game gets harder as you score more points
- **Educational**: African proverbs and environmental messages
- **Mobile-First**: Optimized for touch devices
- **High Score Tracking**: Saves your best score locally

## How to Play

1. Open `index.html` in a web browser
2. Click "Start Game"
3. Move the basket left/right to collect water drops (blue circles)
4. Avoid pollutants (trash, oil barrels, plastic bottles)
5. Score 100 points to level up!

## Scoring

- Water Drop: +10 points
- Pollutant: -5 points
- Level up every 100 points (max level 10)

## Running the Game

### Option 1: Direct Browser
Simply open `index.html` in any modern web browser.

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js
npx serve

# Then open http://localhost:8000
```

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Features Implemented

### Core Gameplay
✅ Core gameplay loop
✅ Smooth basket movement with easing
✅ Water drops and pollutants with rotation
✅ Collision detection
✅ Score system with combo multiplier
✅ Level progression (10 levels)
✅ High score persistence
✅ Game over screen with African proverbs
✅ Responsive design
✅ Mobile-optimized controls

### Visual Polish
✨ Particle effects (water splashes, explosions)
✨ Floating score pop-ups
✨ Screen shake on collisions
✨ Smooth animations with easing
✨ Gradient backgrounds and shadows
✨ African-inspired geometric patterns
✨ Glowing effects on water drops
✨ Animated basket with weave pattern
✨ Combo indicator display

### Audio
🎵 Sound effects using Web Audio API
🎵 Water collect sound (kalimba-style)
🎵 Pollutant hit sound (discordant)
🎵 Level up celebration sound
🎵 Button click feedback

### Game Feel
💥 Haptic feedback (vibration on mobile)
💥 Smooth lerp movement
💥 Scale animations on collection
💥 Screen shake effects
💥 Combo system (collect multiple in a row)
💥 Visual feedback for all actions

## Future Enhancements

- Three.js 3D graphics
- Sound effects and music
- Power-ups
- Achievements
- Multiplayer mode
- More educational content

## Credits

Based on the Eco-Warriors Game Design Document
