import { CONFIG } from '../game/Config.js';

export class Pollutant {
    constructor(x, y, subtype) {
        this.x = x;
        this.y = y;
        this.width = CONFIG.ITEM_SIZE;
        this.height = CONFIG.ITEM_SIZE;
        this.type = 'pollutant';
        this.subtype = subtype; // 'trash', 'oil', 'plastic'
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 3;
    }

    update(deltaTime, speed) {
        this.y += speed * deltaTime;
        this.rotation += this.rotationSpeed * deltaTime;
    }

    draw(ctx) {
        ctx.save();
        
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;

        // Apply rotation
        ctx.translate(centerX, centerY);
        ctx.rotate(this.rotation);
        ctx.translate(-centerX, -centerY);

        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(centerX + 2, centerY + 2, this.width / 2 - 3, this.width / 2 - 3, 0, 0, Math.PI * 2);
        ctx.fill();

        if (this.subtype === 'trash') {
            // Draw trash bag with gradient
            const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.height);
            gradient.addColorStop(0, '#6A6A6A');
            gradient.addColorStop(1, CONFIG.COLORS.TRASH);
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(this.x + 5, this.y + 5, this.width - 10, this.height - 10, 3);
            ctx.fill();
            
            ctx.strokeStyle = '#404040';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Tie at top
            ctx.fillStyle = '#8B0000';
            ctx.beginPath();
            ctx.ellipse(centerX, this.y + 8, 8, 4, 0, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (this.subtype === 'oil') {
            // Draw oil barrel with gradient
            const gradient = ctx.createRadialGradient(centerX - 5, centerY - 5, 0, centerX, centerY, this.width / 2);
            gradient.addColorStop(0, '#34495E');
            gradient.addColorStop(1, CONFIG.COLORS.OIL);
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(centerX, centerY, this.width / 2 - 5, 0, Math.PI * 2);
            ctx.fill();
            
            // Barrel rings
            ctx.strokeStyle = '#1C1C1C';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(centerX, centerY - 8, this.width / 2 - 5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(centerX, centerY + 8, this.width / 2 - 5, 0, Math.PI * 2);
            ctx.stroke();
            
            // Hazard symbol
            ctx.fillStyle = '#E74C3C';
            ctx.font = 'bold 22px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('☠', centerX, centerY);
            
        } else if (this.subtype === 'plastic') {
            // Draw plastic bottle with gradient
            const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.height);
            gradient.addColorStop(0, '#F5B041');
            gradient.addColorStop(0.5, CONFIG.COLORS.PLASTIC);
            gradient.addColorStop(1, '#D68910');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(this.x + 10, this.y + 5, this.width - 20, this.height - 10, 2);
            ctx.fill();
            
            // Bottle cap
            ctx.fillStyle = '#E74C3C';
            ctx.beginPath();
            ctx.roundRect(this.x + 12, this.y, this.width - 24, 8, 2);
            ctx.fill();
            
            // Shine
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.fillRect(this.x + 13, this.y + 8, 4, this.height - 15);
            
            // Label
            ctx.strokeStyle = '#DAA520';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x + 12, this.y + 15, this.width - 24, 10);
        }

        ctx.restore();
    }
}
