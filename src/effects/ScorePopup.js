export class ScorePopup {
    constructor(x, y, value, color) {
        this.x = x;
        this.y = y;
        this.value = value;
        this.color = color;
        this.life = 1.0;
        this.vy = -2;
        this.isText = typeof value === 'string';
    }

    update(deltaTime) {
        this.y += this.vy;
        this.vy += 0.05; // slow down
        this.life -= 0.015;
        return this.life > 0;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life;
        
        if (this.isText) {
            ctx.font = 'bold 32px Arial';
        } else {
            ctx.font = 'bold 24px Arial';
        }
        
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        const displayText = this.isText ? this.value : ((this.value > 0 ? '+' : '') + this.value);
        ctx.fillText(displayText, this.x + 2, this.y + 2);
        
        // Text
        ctx.fillStyle = this.color;
        ctx.fillText(displayText, this.x, this.y);
        ctx.restore();
    }
}
