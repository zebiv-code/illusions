import { clear, getSize } from './utils.js';

export function register(renderers) {
// --- Müller-Lyer ---
renderers.mullerLyer = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const lineLen = s * 0.5;
    const finLen = s * 0.08;
    const angle = (controls.finAngle || 35) * Math.PI / 180;

    clear(ctx, canvas);
    ctx.strokeStyle = '#e8e8f0';
    ctx.lineWidth = Math.max(2, s * 0.006);
    ctx.lineCap = 'round';

    const y1 = cy - s * 0.1;
    const y2 = cy + s * 0.1;
    const x1 = cx - lineLen / 2;
    const x2 = cx + lineLen / 2;

    // Line 1 with outward fins (appears longer)
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y1);
    ctx.stroke();
    // Outward fins
    for (const [x, dir] of [[x1, -1], [x2, 1]]) {
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x + dir * finLen * Math.cos(angle), y1 - finLen * Math.sin(angle));
        ctx.moveTo(x, y1);
        ctx.lineTo(x + dir * finLen * Math.cos(angle), y1 + finLen * Math.sin(angle));
        ctx.stroke();
    }

    // Line 2 with inward fins (appears shorter)
    ctx.beginPath();
    ctx.moveTo(x1, y2);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    // Inward fins
    for (const [x, dir] of [[x1, 1], [x2, -1]]) {
        ctx.beginPath();
        ctx.moveTo(x, y2);
        ctx.lineTo(x + dir * finLen * Math.cos(angle), y2 - finLen * Math.sin(angle));
        ctx.moveTo(x, y2);
        ctx.lineTo(x + dir * finLen * Math.cos(angle), y2 + finLen * Math.sin(angle));
        ctx.stroke();
    }

    if (controls.showGuides) {
        ctx.strokeStyle = 'rgba(108, 92, 231, 0.5)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(x1, y1 - s * 0.05);
        ctx.lineTo(x1, y2 + s * 0.05);
        ctx.moveTo(x2, y1 - s * 0.05);
        ctx.lineTo(x2, y2 + s * 0.05);
        ctx.stroke();
        ctx.setLineDash([]);
    }
};

// --- Café Wall ---
renderers.cafeWall = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    clear(ctx, canvas, '#888888');

    const tileW = s * 0.1;
    const tileH = s * 0.06;
    const mortarH = Math.max(2, s * 0.005);
    const offsetPct = (controls.offset ?? 25) / 100;
    const rows = Math.ceil(canvas.height / (tileH + mortarH)) + 1;
    const cols = Math.ceil(canvas.width / tileW) + 2;
    const startY = (canvas.height - rows * (tileH + mortarH)) / 2;

    for (let r = 0; r < rows; r++) {
        const y = startY + r * (tileH + mortarH);
        const rowOffset = (r % 2) * tileW * offsetPct;

        for (let c = -1; c < cols; c++) {
            const x = c * tileW + rowOffset;
            ctx.fillStyle = (c % 2 === 0) ? '#1a1a2e' : '#e8e8f0';
            ctx.fillRect(x, y, tileW, tileH);
        }
    }

    if (controls.showLines) {
        ctx.strokeStyle = '#ff4444';
        ctx.lineWidth = 1;
        for (let r = 0; r <= rows; r++) {
            const y = startY + r * (tileH + mortarH) - mortarH / 2;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    }
};

// --- Zöllner ---
renderers.zollner = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const hashAngle = ((controls.hashAngle || 40) * Math.PI) / 180;
    const hideHashes = controls.hideHashes;

    clear(ctx, canvas);

    const numLines = 7;
    const spacing = s * 0.1;
    const startY = (canvas.height - (numLines - 1) * spacing) / 2;
    const lineLen = s * 0.7;
    const hashLen = s * 0.03;

    ctx.lineWidth = Math.max(2, s * 0.005);

    for (let i = 0; i < numLines; i++) {
        const y = startY + i * spacing;
        const x1 = cx - lineLen / 2;
        const x2 = cx + lineLen / 2;

        ctx.strokeStyle = '#e8e8f0';
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        if (!hideHashes) {
            const dir = i % 2 === 0 ? 1 : -1;
            ctx.strokeStyle = '#6a6a8a';
            ctx.lineWidth = Math.max(1, s * 0.003);
            for (let x = x1; x <= x2; x += s * 0.025) {
                ctx.beginPath();
                ctx.moveTo(x - hashLen * Math.cos(hashAngle), y - dir * hashLen * Math.sin(hashAngle));
                ctx.lineTo(x + hashLen * Math.cos(hashAngle), y + dir * hashLen * Math.sin(hashAngle));
                ctx.stroke();
            }
            ctx.lineWidth = Math.max(2, s * 0.005);
        }
    }
};

// --- Kanizsa Triangle ---
renderers.kanizsaTriangle = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const pacR = ((controls.pacSize || 40) / 100) * s * 0.15;
    const showFull = controls.showFull;
    const triR = s * 0.25;

    clear(ctx, canvas, '#e8e8f0');

    // Pac-man inducers
    ctx.fillStyle = '#1a1a2e';
    for (let i = 0; i < 3; i++) {
        const a = (i * 2 * Math.PI) / 3 - Math.PI / 2;
        const px = cx + Math.cos(a) * triR;
        const py = cy + Math.sin(a) * triR;

        if (showFull) {
            ctx.beginPath();
            ctx.arc(px, py, pacR, 0, Math.PI * 2);
            ctx.fill();
        } else {
            const mouthAngle = Math.PI / 3;
            const toCenter = Math.atan2(cy - py, cx - px);
            ctx.beginPath();
            ctx.arc(px, py, pacR, toCenter + mouthAngle / 2, toCenter - mouthAngle / 2 + Math.PI * 2);
            ctx.lineTo(px, py);
            ctx.closePath();
            ctx.fill();
        }
    }

    // Line segments with gaps
    if (!showFull) {
        ctx.strokeStyle = '#1a1a2e';
        ctx.lineWidth = Math.max(1, s * 0.004);
        const innerTriR = triR * 0.55;
        for (let i = 0; i < 3; i++) {
            const a1 = (i * 2 * Math.PI) / 3 + Math.PI / 6;
            const a2 = ((i + 1) * 2 * Math.PI) / 3 + Math.PI / 6;
            const midA = (a1 + a2) / 2;
            // Just draw line with gap in middle
            const x1 = cx + Math.cos(a1) * innerTriR * 0.7;
            const y1 = cy + Math.sin(a1) * innerTriR * 0.7;
            const x2 = cx + Math.cos(a2) * innerTriR * 0.7;
            const y2 = cy + Math.sin(a2) * innerTriR * 0.7;
        }
    }
};

// --- Hering ---
renderers.hering = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const numRays = controls.numRays || 18;
    const hideRays = controls.hideRays;

    clear(ctx, canvas);

    // Radiating lines
    if (!hideRays) {
        ctx.strokeStyle = '#4a4a6a';
        ctx.lineWidth = 1;
        for (let i = 0; i < numRays; i++) {
            const a = (i / numRays) * Math.PI;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(a) * s * 0.5, cy - Math.sin(a) * s * 0.5);
            ctx.lineTo(cx + Math.cos(a) * s * 0.5, cy + Math.sin(a) * s * 0.5);
            ctx.stroke();
        }
    }

    // Two parallel horizontal lines
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = Math.max(2, s * 0.006);
    const lineY = s * 0.12;
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.4, cy - lineY);
    ctx.lineTo(cx + s * 0.4, cy - lineY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.4, cy + lineY);
    ctx.lineTo(cx + s * 0.4, cy + lineY);
    ctx.stroke();
};

// --- Fraser Spiral ---
renderers.fraserSpiral = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const numRings = controls.rings || 5;

    clear(ctx, canvas, '#e8e8f0');

    for (let ring = 1; ring <= numRings; ring++) {
        const r = (ring / numRings) * s * 0.4;
        const segments = 60;
        const tiltW = s * 0.015;

        for (let seg = 0; seg < segments; seg++) {
            const a1 = (seg / segments) * Math.PI * 2;
            const a2 = ((seg + 1) / segments) * Math.PI * 2;
            const dir = seg % 2 === 0 ? 1 : -1;

            ctx.strokeStyle = dir > 0 ? '#1a1a2e' : '#8a8a9e';
            ctx.lineWidth = Math.max(4, s * 0.018);
            ctx.beginPath();
            ctx.arc(cx, cy, r + dir * tiltW * Math.sin(seg * 0.5), a1, a2);
            ctx.stroke();
        }
    }
};

// --- Poggendorff ---
renderers.poggendorff = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const angle = ((controls.angle || 45) * Math.PI) / 180;
    const barW = ((controls.width || 50) / 100) * s * 0.3;
    const showTrue = controls.showTrue;

    clear(ctx, canvas);

    // Gray rectangle
    ctx.fillStyle = '#3a3a5a';
    ctx.fillRect(cx - barW / 2, cy - s * 0.35, barW, s * 0.7);

    // Diagonal line (left side)
    const lineLen = s * 0.3;
    const dx = Math.cos(angle) * lineLen;
    const dy = Math.sin(angle) * lineLen;

    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = Math.max(2, s * 0.006);
    ctx.lineCap = 'round';

    // Left segment
    const lx = cx - barW / 2;
    const ly = cy;
    ctx.beginPath();
    ctx.moveTo(lx - dx, ly + dy);
    ctx.lineTo(lx, ly);
    ctx.stroke();

    // Right segment (appears misaligned but is correct continuation)
    const rx = cx + barW / 2;
    const ry = cy - Math.tan(angle) * barW;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + dx, ry - dy);
    ctx.stroke();

    // Show true alignment
    if (showTrue) {
        ctx.strokeStyle = 'rgba(108, 92, 231, 0.6)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(rx, ry);
        ctx.stroke();
        ctx.setLineDash([]);
    }
};

// --- Wundt Illusion ---
renderers.wundt = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const numRays = controls.numRays || 18;
    const hideRays = controls.hideRays;

    clear(ctx, canvas);

    // Radiating lines from center
    if (!hideRays) {
        ctx.strokeStyle = '#4a4a6a';
        ctx.lineWidth = 1;
        for (let i = 0; i < numRays; i++) {
            const a = (i / numRays) * Math.PI;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(a) * s * 0.5, cy - Math.sin(a) * s * 0.5);
            ctx.lineTo(cx + Math.cos(a) * s * 0.5, cy + Math.sin(a) * s * 0.5);
            ctx.stroke();
        }
    }

    // Two parallel vertical lines (inside the fan — opposite of Hering)
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = Math.max(2, s * 0.006);
    const lineX = s * 0.12;
    ctx.beginPath();
    ctx.moveTo(cx - lineX, cy - s * 0.4);
    ctx.lineTo(cx - lineX, cy + s * 0.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + lineX, cy - s * 0.4);
    ctx.lineTo(cx + lineX, cy + s * 0.4);
    ctx.stroke();
};

// --- Orbison Illusion ---
renderers.orbison = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const numRays = controls.numRays || 20;
    const hideRays = controls.hideRays;

    clear(ctx, canvas);

    // Radiating lines from center
    if (!hideRays) {
        ctx.strokeStyle = '#4a4a6a';
        ctx.lineWidth = 1;
        for (let i = 0; i < numRays; i++) {
            const a = (i / numRays) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * s * 0.5, cy + Math.sin(a) * s * 0.5);
            ctx.stroke();
        }
    }

    // Perfect square
    const sq = s * 0.25;
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = Math.max(2, s * 0.006);
    ctx.strokeRect(cx - sq / 2, cy - sq / 2, sq, sq);
};

// --- Leaning Tower Illusion ---
renderers.leaningTower = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const gap = ((controls.gap || 15) / 100) * s * 0.2;

    clear(ctx, canvas, '#87CEEB');

    const drawTower = (x) => {
        const towerW = s * 0.12;
        const towerH = s * 0.5;
        const taper = towerW * 0.15;
        const base = cy + towerH * 0.3;

        // Tower body (trapezoid tapering up)
        ctx.fillStyle = '#d4c4a0';
        ctx.strokeStyle = '#8a7a60';
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(x - towerW / 2, base);
        ctx.lineTo(x - towerW / 2 + taper, base - towerH);
        ctx.lineTo(x + towerW / 2 - taper, base - towerH);
        ctx.lineTo(x + towerW / 2, base);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Floors
        const floors = 7;
        for (let i = 1; i < floors; i++) {
            const t = i / floors;
            const y = base - t * towerH;
            const w = towerW / 2 - taper * t;
            ctx.strokeStyle = '#8a7a60';
            ctx.beginPath();
            ctx.moveTo(x - w, y);
            ctx.lineTo(x + w, y);
            ctx.stroke();

            // Arches
            const archW = w * 0.3;
            const archH = towerH / floors * 0.4;
            for (let a = -1; a <= 1; a++) {
                ctx.beginPath();
                ctx.arc(x + a * w * 0.5, y + towerH / floors * 0.5, archW, Math.PI, 0);
                ctx.stroke();
            }
        }
    };

    drawTower(cx - gap - s * 0.06);
    drawTower(cx + gap + s * 0.06);

    // Ground
    ctx.fillStyle = '#7ab648';
    ctx.fillRect(0, cy + s * 0.3 * 0.5 + s * 0.15, canvas.width, s * 0.2);

    ctx.fillStyle = '#555';
    ctx.font = `${s * 0.024}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Both towers are identical and parallel', cx, cy + s * 0.44);
};
}
