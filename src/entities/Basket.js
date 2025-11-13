import { CONFIG } from '../game/Config.js';

export class Basket {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.targetX = x;
        this.width = CONFIG.BASKET_WIDTH;
        this.height = CONFIG.BASKET_HEIGHT;
        this.scale = 1.0;
        this.targetScale = 1.0;
    }

    update(deltaTime) {
        // Smooth movement with lerp
        this.x += (this.targetX - this.x) * CONFIG.BASKET_LERP;
        
        // Smooth scale animation
        this.scale += (this.targetScale - this.scale) * 0.2;
    }

    setTargetX(x) {
        this.targetX = x;
    }

    playCollectAnimation() {
        this.targetScale = 1.2;
        setTimeout(() => {
            this.targetScale = 1.0;
        }, 100);
    }

    draw(ctx) {
        ctx.save();
        
        // Apply scale from center
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        ctx.translate(centerX, centerY);
        ctx.scale(this.scale, this.scale);
        ctx.translate(-centerX, -centerY);

        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(this.x + this.width / 2, this.y + this.height + 5, this.width / 2, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Basket body with gradient
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.height);
        gradient.addColorStop(0, CONFIG.COLORS.BASKET_LIGHT);
        gradient.addColorStop(0.5, CONFIG.COLORS.BASKET);
        gradient.addColorStop(1, CONFIG.COLORS.BASKET_DARK);
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y + this.height);
        ctx.lineTo(this.x + 10, this.y);
        ctx.lineTo(this.x + this.width - 10, this.y);
        ctx.lineTo(this.x + this.width, this.y + this.height);
        ctx.closePath();
        ctx.fill();

        // Basket weave pattern
        ctx.strokeStyle = CONFIG.COLORS.BASKET_DARK;
        ctx.lineWidth = 2;
        for (let i = 0; i <= 6; i++) {
            const xPos = this.x + (this.width / 6) * i;
            ctx.beginPath();
            ctx.moveTo(xPos, this.y + 5);
            ctx.lineTo(xPos, this.y + this.height);
            ctx.stroke();
        }

        // Horizontal weave
        for (let i = 0; i <= 4; i++) {
            const yPos = this.y + (this.height / 4) * i;
            ctx.beginPath();
            ctx.moveTo(this.x + 10, yPos);
            ctx.lineTo(this.x + this.width - 10, yPos);
            ctx.stroke();
        }

        // Basket rim with highlight
        ctx.strokeStyle = CONFIG.COLORS.GOLD;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(this.x + 10, this.y);
        ctx.lineTo(this.x + this.width - 10, this.y);
        ctx.stroke();

        // Rim shadow
        ctx.strokeStyle = CONFIG.COLORS.BASKET_DARK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.x + 10, this.y + 2);
        ctx.lineTo(this.x + this.width - 10, this.y + 2);
        ctx.stroke();

        ctx.restore();
    }
}
