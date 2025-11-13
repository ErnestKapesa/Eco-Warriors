import { CONFIG } from '../game/Config.js';

export class WaterDrop {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = CONFIG.ITEM_SIZE;
        this.height = CONFIG.ITEM_SIZE;
        this.type = 'water';
        this.wobble = Math.random() * Math.PI * 2;
        this.rotation = 0;
    }

    update(deltaTime, speed) {
        this.y += speed * deltaTime;
        this.wobble += deltaTime * 5;
        this.rotation += deltaTime * 2;
        this.x += Math.sin(this.wobble) * 0.5;
    }

    draw(ctx) {
        ctx.save();
        
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;

        // Glow effect
        const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, this.width);
        glow.addColorStop(0, 'rgba(74, 144, 226, 0.4)');
        glow.addColorStop(1, 'rgba(74, 144, 226, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(centerX, centerY, this.width, 0, Math.PI * 2);
        ctx.fill();

        // Water drop body with gradient
        const gradient = ctx.createRadialGradient(
            centerX - 5, centerY - 5, 0,
            centerX, centerY, this.width / 2
        );
        gradient.addColorStop(0, CONFIG.COLORS.WATER_SHINE);
        gradient.addColorStop(0.5, CONFIG.COLORS.WATER);
        gradient.addColorStop(1, '#2E5C8A');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, this.width / 2, 0, Math.PI * 2);
        ctx.fill();

        // Shine highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.beginPath();
        ctx.arc(centerX - 6, centerY - 6, this.width / 5, 0, Math.PI * 2);
        ctx.fill();

        // Secondary shine
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(centerX + 4, centerY + 4, this.width / 7, 0, Math.PI * 2);
        ctx.fill();

        // Drop tail
        ctx.fillStyle = CONFIG.COLORS.WATER;
        ctx.beginPath();
        ctx.moveTo(centerX, this.y);
        ctx.quadraticCurveTo(centerX - 8, this.y + 12, centerX, centerY - this.width / 2);
        ctx.quadraticCurveTo(centerX + 8, this.y + 12, centerX, this.y);
        ctx.fill();

        ctx.restore();
    }
}
