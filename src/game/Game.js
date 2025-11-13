import { CONFIG } from './Config.js';
import { Basket } from '../entities/Basket.js';
import { WaterDrop } from '../entities/WaterDrop.js';
import { Pollutant } from '../entities/Pollutant.js';
import { ParticleSystem } from '../effects/ParticleSystem.js';
import { ScorePopup } from '../effects/ScorePopup.js';
import { AudioManager } from '../audio/AudioManager.js';

export class Game {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.gameState = 'menu';
        this.score = 0;
        this.highScore = this.loadHighScore();
        this.level = 1;
        this.basket = null;
        this.fallingItems = [];
        this.lastSpawnTime = 0;
        this.spawnInterval = CONFIG.SPAWN_INTERVAL;
        this.lastTime = 0;
        this.touchX = null;
        this.particles = new ParticleSystem();
        this.scorePopups = [];
        this.audio = new AudioManager();
        this.shakeAmount = 0;
        this.shakeTime = 0;
        this.combo = 0;
        this.lastCollectTime = 0;
        this.proverbs = [
            { text: "Water is life, protect it with care", origin: "Swahili proverb" },
            { text: "A single bracelet does not jingle", origin: "Congolese proverb" },
            { text: "Smooth seas do not make skillful sailors", origin: "African proverb" },
            { text: "The earth is not a gift from our parents, but a loan from our children", origin: "African wisdom" },
            { text: "When the water is calm, one can see the bottom", origin: "African proverb" },
            { text: "A tree is known by its fruit", origin: "African wisdom" }
        ];
    }

    init() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        
        window.addEventListener('resize', () => this.resizeCanvas());
        this.setupEventListeners();
        this.updateHighScoreDisplay();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    setupEventListeners() {
        // Menu buttons
        document.getElementById('start-btn').addEventListener('click', () => {
            this.audio.playClick();
            this.startGame();
        });
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.audio.playClick();
            this.startGame();
        });
        document.getElementById('menu-btn').addEventListener('click', () => {
            this.audio.playClick();
            this.showMenu();
        });
        document.getElementById('pause-btn').addEventListener('click', () => this.pauseGame());

        // Touch controls
        this.canvas.addEventListener('touchstart', (e) => this.handleTouchStart(e));
        this.canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e));
        this.canvas.addEventListener('touchend', () => this.handleTouchEnd());

        // Mouse controls (for desktop testing)
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mouseup', () => this.handleMouseUp());
    }

    handleTouchStart(e) {
        e.preventDefault();
        if (this.gameState === 'playing') {
            const touch = e.touches[0];
            this.touchX = touch.clientX;
            this.audio.playClick();
        }
    }

    handleTouchMove(e) {
        e.preventDefault();
        if (this.gameState === 'playing' && this.touchX !== null) {
            const touch = e.touches[0];
            this.touchX = touch.clientX;
        }
    }

    handleTouchEnd() {
        this.touchX = null;
    }

    handleMouseDown(e) {
        if (this.gameState === 'playing') {
            this.touchX = e.clientX;
        }
    }

    handleMouseMove(e) {
        if (this.gameState === 'playing' && this.touchX !== null) {
            this.touchX = e.clientX;
        }
    }

    handleMouseUp() {
        this.touchX = null;
    }

    shake(intensity = CONFIG.SHAKE_INTENSITY) {
        this.shakeAmount = intensity;
        this.shakeTime = CONFIG.SHAKE_DURATION;
    }

    startGame() {
        this.gameState = 'playing';
        this.score = 0;
        this.level = 1;
        this.fallingItems = [];
        this.scorePopups = [];
        this.lastSpawnTime = 0;
        this.spawnInterval = CONFIG.SPAWN_INTERVAL;
        this.combo = 0;
        this.lastCollectTime = 0;
        
        this.basket = new Basket(this.canvas.width / 2 - CONFIG.BASKET_WIDTH / 2, this.canvas.height - 100);
        
        this.showScreen('game-screen');
        this.updateUI();
        this.audio.playClick();
        this.lastTime = performance.now();
        this.gameLoop(this.lastTime);
    }

    pauseGame() {
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
            document.getElementById('pause-btn').textContent = '▶';
        } else if (this.gameState === 'paused') {
            this.gameState = 'playing';
            document.getElementById('pause-btn').textContent = '⏸';
            this.lastTime = performance.now();
            this.gameLoop(this.lastTime);
        }
    }

    gameOver() {
        this.gameState = 'gameover';
        
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }
        
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('gameover-high-score').textContent = this.highScore;
        
        const randomProverb = this.proverbs[Math.floor(Math.random() * this.proverbs.length)];
        document.getElementById('proverb-text').textContent = `"${randomProverb.text}" - ${randomProverb.origin}`;
        
        this.showScreen('gameover-screen');
    }

    showMenu() {
        this.gameState = 'menu';
        this.showScreen('menu-screen');
        this.updateHighScoreDisplay();
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('level').textContent = this.level;
    }

    updateHighScoreDisplay() {
        document.getElementById('menu-high-score').textContent = this.highScore;
    }

    spawnItem(currentTime) {
        if (currentTime - this.lastSpawnTime > this.spawnInterval) {
            const x = Math.random() * (this.canvas.width - 100) + 50;
            const isWater = Math.random() < 0.7; // 70% water drops
            
            if (isWater) {
                this.fallingItems.push(new WaterDrop(x, -50));
            } else {
                const types = ['trash', 'oil', 'plastic'];
                const type = types[Math.floor(Math.random() * types.length)];
                this.fallingItems.push(new Pollutant(x, -50, type));
            }
            
            this.lastSpawnTime = currentTime;
        }
    }

    checkCollisions() {
        const currentTime = performance.now();
        
        for (let i = this.fallingItems.length - 1; i >= 0; i--) {
            const item = this.fallingItems[i];
            
            if (this.isColliding(this.basket, item)) {
                const itemCenterX = item.x + item.width / 2;
                const itemCenterY = item.y + item.height / 2;
                
                if (item.type === 'water') {
                    // Water collected
                    let points = CONFIG.WATER_POINTS;
                    
                    // Combo system
                    if (currentTime - this.lastCollectTime < 1000) {
                        this.combo++;
                        if (this.combo > 1) {
                            points += this.combo * 2;
                        }
                    } else {
                        this.combo = 0;
                    }
                    this.lastCollectTime = currentTime;
                    
                    this.score += points;
                    
                    // Effects
                    this.particles.createSplash(itemCenterX, itemCenterY);
                    this.scorePopups.push(new ScorePopup(itemCenterX, itemCenterY, points, '#4A90E2'));
                    this.basket.playCollectAnimation();
                    this.audio.playWaterCollect();
                    
                    this.checkLevelUp();
                } else {
                    // Pollutant hit
                    this.score += CONFIG.POLLUTANT_PENALTY;
                    if (this.score < 0) this.score = 0;
                    
                    this.combo = 0;
                    
                    // Effects
                    this.particles.createParticles(itemCenterX, itemCenterY, '#E74C3C', 8);
                    this.scorePopups.push(new ScorePopup(itemCenterX, itemCenterY, CONFIG.POLLUTANT_PENALTY, '#E74C3C'));
                    this.shake(15);
                    this.audio.playPollutantHit();
                    
                    // Haptic feedback
                    if (navigator.vibrate) {
                        navigator.vibrate(100);
                    }
                }
                
                this.fallingItems.splice(i, 1);
                this.updateUI();
            } else if (item.y > this.canvas.height) {
                this.fallingItems.splice(i, 1);
            }
        }
    }

    isColliding(basket, item) {
        return basket.x < item.x + item.width &&
               basket.x + basket.width > item.x &&
               basket.y < item.y + item.height &&
               basket.y + basket.height > item.y;
    }

    checkLevelUp() {
        const newLevel = Math.floor(this.score / 100) + 1;
        if (newLevel > this.level && newLevel <= CONFIG.MAX_LEVEL) {
            this.level = newLevel;
            this.spawnInterval = Math.max(
                CONFIG.MIN_SPAWN_INTERVAL,
                CONFIG.SPAWN_INTERVAL - (this.level - 1) * 100
            );
            
            // Level up effects
            this.audio.playLevelUp();
            this.particles.createParticles(
                this.canvas.width / 2,
                this.canvas.height / 2,
                CONFIG.COLORS.GOLD,
                20
            );
            
            // Show level up message
            this.scorePopups.push(new ScorePopup(
                this.canvas.width / 2,
                this.canvas.height / 3,
                'LEVEL ' + this.level,
                CONFIG.COLORS.GOLD
            ));
        }
    }

    update(deltaTime) {
        if (this.gameState !== 'playing') return;

        // Update basket position based on touch/mouse
        if (this.touchX !== null) {
            const targetX = this.touchX - this.basket.width / 2;
            const clampedX = Math.max(0, Math.min(this.canvas.width - this.basket.width, targetX));
            this.basket.setTargetX(clampedX);
        }
        
        this.basket.update(deltaTime);

        // Spawn items
        this.spawnItem(performance.now());

        // Update falling items
        const speed = CONFIG.BASE_FALL_SPEED + (this.level - 1) * 30;
        this.fallingItems.forEach(item => {
            item.update(deltaTime, speed);
        });

        // Update particles
        this.particles.update(deltaTime);

        // Update score popups
        for (let i = this.scorePopups.length - 1; i >= 0; i--) {
            if (!this.scorePopups[i].update(deltaTime)) {
                this.scorePopups.splice(i, 1);
            }
        }

        // Update screen shake
        if (this.shakeTime > 0) {
            this.shakeTime -= deltaTime * 1000;
            if (this.shakeTime <= 0) {
                this.shakeAmount = 0;
            }
        }

        // Check collisions
        this.checkCollisions();
    }

    render() {
        this.ctx.save();
        
        // Apply screen shake
        if (this.shakeAmount > 0) {
            const shakeX = (Math.random() - 0.5) * this.shakeAmount;
            const shakeY = (Math.random() - 0.5) * this.shakeAmount;
            this.ctx.translate(shakeX, shakeY);
        }

        // Draw gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, CONFIG.COLORS.SKY_TOP);
        gradient.addColorStop(1, CONFIG.COLORS.SKY_BOTTOM);
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw decorative pattern at bottom
        this.drawPattern();

        // Draw particles (behind items)
        this.particles.draw(this.ctx);

        // Draw falling items
        this.fallingItems.forEach(item => {
            item.draw(this.ctx);
        });

        // Draw basket
        if (this.basket) {
            this.basket.draw(this.ctx);
        }

        // Draw score popups
        this.scorePopups.forEach(popup => {
            popup.draw(this.ctx);
        });

        // Draw combo indicator
        if (this.combo > 1) {
            this.ctx.save();
            this.ctx.font = 'bold 20px Arial';
            this.ctx.fillStyle = CONFIG.COLORS.GOLD;
            this.ctx.strokeStyle = '#000';
            this.ctx.lineWidth = 3;
            this.ctx.textAlign = 'center';
            const comboText = `COMBO x${this.combo}!`;
            this.ctx.strokeText(comboText, this.canvas.width / 2, 100);
            this.ctx.fillText(comboText, this.canvas.width / 2, 100);
            this.ctx.restore();
        }

        this.ctx.restore();
    }

    drawPattern() {
        // African-inspired geometric pattern at bottom
        this.ctx.save();
        this.ctx.globalAlpha = 0.3;
        this.ctx.strokeStyle = CONFIG.COLORS.PATTERN;
        this.ctx.lineWidth = 3;
        
        const patternHeight = 60;
        const startY = this.canvas.height - patternHeight;
        const spacing = 30;
        
        // Zigzag pattern
        for (let x = 0; x < this.canvas.width; x += spacing) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, startY);
            this.ctx.lineTo(x + spacing / 2, startY + 20);
            this.ctx.lineTo(x + spacing, startY);
            this.ctx.stroke();
        }
        
        // Diamond pattern
        for (let x = spacing / 2; x < this.canvas.width; x += spacing) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, startY + 30);
            this.ctx.lineTo(x + 10, startY + 40);
            this.ctx.lineTo(x, startY + 50);
            this.ctx.lineTo(x - 10, startY + 40);
            this.ctx.closePath();
            this.ctx.stroke();
        }
        
        this.ctx.restore();
    }

    gameLoop(currentTime) {
        if (this.gameState !== 'playing') return;

        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;

        this.update(deltaTime);
        this.render();

        requestAnimationFrame((time) => this.gameLoop(time));
    }

    saveHighScore() {
        try {
            localStorage.setItem('ecoWarriorsHighScore', this.highScore.toString());
        } catch (e) {
            console.warn('Could not save high score:', e);
        }
    }

    loadHighScore() {
        try {
            const saved = localStorage.getItem('ecoWarriorsHighScore');
            return saved ? parseInt(saved, 10) : 0;
        } catch (e) {
            console.warn('Could not load high score:', e);
            return 0;
        }
    }
}
