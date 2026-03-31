import { clear, getSize } from './utils.js';

export function register(renderers) {
// --- Ebbinghaus ---
renderers.ebbinghaus = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cy = canvas.height / 2;
    const centerR = s * 0.045;
    const surroundRatio = (controls.surroundSize || 50) / 100;

    clear(ctx, canvas);

    const drawCluster = (cx, surroundR, count) => {
        const dist = centerR + surroundR + s * 0.02;
        ctx.fillStyle = '#4a6fa5';
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, surroundR, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(cx, cy, centerR, 0, Math.PI * 2);
        ctx.fill();
    };

    // Left: large surrounds
    drawCluster(canvas.width * 0.3, centerR * (1 + surroundRatio), 6);
    // Right: small surrounds
    drawCluster(canvas.width * 0.7, centerR * (1 - surroundRatio * 0.6), 10);

    if (controls.showEqual) {
        ctx.strokeStyle = 'rgba(108, 92, 231, 0.6)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(canvas.width * 0.3, cy, centerR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(canvas.width * 0.7, cy, centerR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
    }
};

// --- Ponzo ---
renderers.ponzo = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const conv = ((controls.convergence || 25) / 100) * s * 0.35;

    clear(ctx, canvas);

    ctx.strokeStyle = '#4a4a6a';
    ctx.lineWidth = Math.max(2, s * 0.005);

    // Converging lines
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.35, cy + s * 0.35);
    ctx.lineTo(cx - conv * 0.3, cy - s * 0.35);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + s * 0.35, cy + s * 0.35);
    ctx.lineTo(cx + conv * 0.3, cy - s * 0.35);
    ctx.stroke();

    const lineLen = s * 0.2;
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = Math.max(3, s * 0.008);

    // Upper line
    ctx.beginPath();
    ctx.moveTo(cx - lineLen / 2, cy - s * 0.15);
    ctx.lineTo(cx + lineLen / 2, cy - s * 0.15);
    ctx.stroke();

    // Lower line
    ctx.beginPath();
    ctx.moveTo(cx - lineLen / 2, cy + s * 0.15);
    ctx.lineTo(cx + lineLen / 2, cy + s * 0.15);
    ctx.stroke();

    if (controls.showGuides) {
        ctx.strokeStyle = 'rgba(108, 92, 231, 0.5)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx - lineLen / 2, cy - s * 0.2);
        ctx.lineTo(cx - lineLen / 2, cy + s * 0.2);
        ctx.moveTo(cx + lineLen / 2, cy - s * 0.2);
        ctx.lineTo(cx + lineLen / 2, cy + s * 0.2);
        ctx.stroke();
        ctx.setLineDash([]);
    }
};

// --- Jastrow ---
renderers.jastrow = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const curv = ((controls.curvature || 40) / 100) * s * 0.2;
    const showEqual = controls.showEqual;

    clear(ctx, canvas);

    const drawShape = (x, y, color) => {
        const w = s * 0.45;
        const h = s * 0.12;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x - w / 2, y);
        ctx.quadraticCurveTo(x, y - curv, x + w / 2, y);
        ctx.quadraticCurveTo(x, y - curv + h, x - w / 2, y);
        ctx.closePath();

        // Create the arc shape
        ctx.beginPath();
        ctx.moveTo(x - w / 2, y);
        ctx.quadraticCurveTo(x, y - curv, x + w / 2, y);
        ctx.lineTo(x + w / 2 - s * 0.02, y + h * 0.4);
        ctx.quadraticCurveTo(x, y - curv + h, x - w / 2 + s * 0.02, y + h * 0.4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
    };

    // Upper shape
    drawShape(cx, cy - s * 0.08, '#4a6fa5');
    // Lower shape (identical, positioned so short edge meets long edge)
    drawShape(cx, cy + s * 0.08, '#5a8fc5');

    if (showEqual) {
        ctx.strokeStyle = 'rgba(231, 76, 60, 0.7)';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        const w = s * 0.45;
        // Outline upper
        ctx.beginPath();
        ctx.moveTo(cx - w / 2, cy - s * 0.08);
        ctx.quadraticCurveTo(cx, cy - s * 0.08 - curv, cx + w / 2, cy - s * 0.08);
        ctx.stroke();
        // Outline lower
        ctx.beginPath();
        ctx.moveTo(cx - w / 2, cy + s * 0.08);
        ctx.quadraticCurveTo(cx, cy + s * 0.08 - curv, cx + w / 2, cy + s * 0.08);
        ctx.stroke();
        ctx.setLineDash([]);
    }
};

// --- Delboeuf ---
renderers.delboeuf = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cy = canvas.height / 2;
    const dotR = s * 0.05;
    const ringRatio = (controls.ringRatio || 50) / 100;

    clear(ctx, canvas);

    const drawCircle = (cx, ringR) => {
        // Ring
        ctx.strokeStyle = '#4a6fa5';
        ctx.lineWidth = Math.max(2, s * 0.005);
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.stroke();
        // Inner dot
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
        ctx.fill();
    };

    // Left: tight ring (makes dot look bigger)
    drawCircle(canvas.width * 0.3, dotR * (1 + ringRatio * 0.5));
    // Right: large ring (makes dot look smaller)
    drawCircle(canvas.width * 0.7, dotR * (1 + ringRatio * 3));

    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.028}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Both red circles are identical', canvas.width / 2, cy + s * 0.35);
};

// --- Shepard Tables ---
renderers.shepardTables = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const showOverlay = controls.showOverlay;

    clear(ctx, canvas);

    // Table 1 — "long thin" (receding)
    const t1x = cx - s * 0.25;
    const t1y = cy;
    ctx.fillStyle = '#8B6914';
    ctx.strokeStyle = '#5a4510';
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(t1x - s * 0.06, t1y + s * 0.15);
    ctx.lineTo(t1x + s * 0.06, t1y - s * 0.15);
    ctx.lineTo(t1x + s * 0.12, t1y - s * 0.12);
    ctx.lineTo(t1x, t1y + s * 0.18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Legs for table 1
    ctx.strokeStyle = '#5a4510';
    ctx.lineWidth = Math.max(2, s * 0.008);
    ctx.beginPath();
    ctx.moveTo(t1x - s * 0.06, t1y + s * 0.15);
    ctx.lineTo(t1x - s * 0.08, t1y + s * 0.25);
    ctx.moveTo(t1x, t1y + s * 0.18);
    ctx.lineTo(t1x + s * 0.02, t1y + s * 0.28);
    ctx.moveTo(t1x + s * 0.06, t1y - s * 0.15);
    ctx.lineTo(t1x + s * 0.04, t1y - s * 0.05);
    ctx.moveTo(t1x + s * 0.12, t1y - s * 0.12);
    ctx.lineTo(t1x + s * 0.14, t1y - s * 0.02);
    ctx.stroke();

    // Table 2 — "short wide" (sideways)
    const t2x = cx + s * 0.25;
    const t2y = cy;
    ctx.fillStyle = '#8B6914';
    ctx.strokeStyle = '#5a4510';
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(t2x - s * 0.12, t2y - s * 0.03);
    ctx.lineTo(t2x + s * 0.06, t2y - s * 0.06);
    ctx.lineTo(t2x + s * 0.12, t2y + s * 0.03);
    ctx.lineTo(t2x - s * 0.06, t2y + s * 0.06);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Legs for table 2
    ctx.strokeStyle = '#5a4510';
    ctx.lineWidth = Math.max(2, s * 0.008);
    ctx.beginPath();
    ctx.moveTo(t2x - s * 0.12, t2y - s * 0.03);
    ctx.lineTo(t2x - s * 0.14, t2y + s * 0.08);
    ctx.moveTo(t2x - s * 0.06, t2y + s * 0.06);
    ctx.lineTo(t2x - s * 0.08, t2y + s * 0.17);
    ctx.moveTo(t2x + s * 0.06, t2y - s * 0.06);
    ctx.lineTo(t2x + s * 0.04, t2y + s * 0.05);
    ctx.moveTo(t2x + s * 0.12, t2y + s * 0.03);
    ctx.lineTo(t2x + s * 0.1, t2y + s * 0.14);
    ctx.stroke();

    if (showOverlay) {
        ctx.strokeStyle = 'rgba(231, 76, 60, 0.8)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        // Highlight both tabletops are same shape
        ctx.beginPath();
        ctx.moveTo(t2x - s * 0.12, t2y - s * 0.03);
        ctx.lineTo(t2x + s * 0.06, t2y - s * 0.06);
        ctx.lineTo(t2x + s * 0.12, t2y + s * 0.03);
        ctx.lineTo(t2x - s * 0.06, t2y + s * 0.06);
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
    }

    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.028}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Both tabletops are identical parallelograms', cx, cy + s * 0.4);
};

// --- Vertical-Horizontal Illusion ---
renderers.verticalHorizontal = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const len = ((controls.length || 50) / 100) * s * 0.6;
    const showGuides = controls.showGuides;

    clear(ctx, canvas);

    ctx.strokeStyle = '#e8e8f0';
    ctx.lineWidth = Math.max(3, s * 0.008);
    ctx.lineCap = 'round';

    // Inverted T shape
    // Horizontal line
    ctx.beginPath();
    ctx.moveTo(cx - len / 2, cy + len * 0.3);
    ctx.lineTo(cx + len / 2, cy + len * 0.3);
    ctx.stroke();

    // Vertical line (same length, bisects horizontal)
    ctx.beginPath();
    ctx.moveTo(cx, cy + len * 0.3);
    ctx.lineTo(cx, cy + len * 0.3 - len);
    ctx.stroke();

    if (showGuides) {
        ctx.strokeStyle = 'rgba(108, 92, 231, 0.5)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);

        // Arc showing equal length
        ctx.beginPath();
        ctx.arc(cx, cy + len * 0.3, len, -Math.PI / 2, 0);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = 'rgba(108, 92, 231, 0.8)';
        ctx.font = `${s * 0.025}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('Both lines are the same length', cx, cy + len * 0.3 + s * 0.08);
    }
};
}
