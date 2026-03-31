import { clear, getSize } from './utils.js';

export function register(renderers) {
// --- Checker Shadow ---
renderers.checkerShadow = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    clear(ctx, canvas, '#3a3a4a');

    const boardSize = 8;
    const tileSize = s * 0.065;
    const boardW = boardSize * tileSize;
    const startX = cx - boardW / 2;
    const startY = cy - boardW / 2 - s * 0.05;

    // Draw board with perspective-ish
    const lightTile = '#b8b8b0';
    const darkTile = '#5a5a52';
    const targetGray = '#787870';

    for (let r = 0; r < boardSize; r++) {
        for (let c = 0; c < boardSize; c++) {
            const isDark = (r + c) % 2 === 1;
            const inShadow = c >= 3 && c <= 6 && r >= 2 && r <= 5;

            let color;
            if (r === 3 && c === 1) {
                color = targetGray; // Square A
            } else if (r === 3 && c === 5) {
                color = targetGray; // Square B (same gray!)
            } else if (inShadow) {
                color = isDark ? '#3a3a34' : '#6a6a62';
            } else {
                color = isDark ? darkTile : lightTile;
            }

            ctx.fillStyle = color;
            ctx.fillRect(startX + c * tileSize, startY + r * tileSize, tileSize, tileSize);
        }
    }

    // Shadow overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.fillRect(startX + 3 * tileSize, startY + 2 * tileSize, 4 * tileSize, 4 * tileSize);

    // Re-draw target squares on top of shadow
    ctx.fillStyle = targetGray;
    ctx.fillRect(startX + 1 * tileSize, startY + 3 * tileSize, tileSize, tileSize);
    ctx.fillRect(startX + 5 * tileSize, startY + 3 * tileSize, tileSize, tileSize);

    // Labels
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${s * 0.035}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('A', startX + 1.5 * tileSize, startY + 3.6 * tileSize);
    ctx.fillText('B', startX + 5.5 * tileSize, startY + 3.6 * tileSize);

    if (controls.showProof) {
        ctx.fillStyle = targetGray;
        const ax = startX + 2 * tileSize;
        const bx = startX + 5 * tileSize;
        const y = startY + 3 * tileSize + tileSize * 0.35;
        ctx.fillRect(ax, y, bx - ax, tileSize * 0.3);
    }

    // Caption
    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.028}px Inter, sans-serif`;
    ctx.fillText('Squares A and B are the exact same color', cx, startY + boardW + s * 0.06);
};

// --- Simultaneous Contrast ---
renderers.simultaneousContrast = (ctx, canvas) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const blockW = s * 0.35;
    const blockH = s * 0.4;
    const gap = s * 0.05;
    const squareSize = s * 0.1;

    clear(ctx, canvas);

    // Dark background
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(cx - blockW - gap / 2, cy - blockH / 2, blockW, blockH);

    // Light background
    ctx.fillStyle = '#e0e0e0';
    ctx.fillRect(cx + gap / 2, cy - blockH / 2, blockW, blockH);

    // Identical gray squares
    ctx.fillStyle = '#808080';
    ctx.fillRect(cx - blockW / 2 - gap / 2 - squareSize / 2, cy - squareSize / 2, squareSize, squareSize);
    ctx.fillRect(cx + gap / 2 + blockW / 2 - squareSize / 2, cy - squareSize / 2, squareSize, squareSize);

    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.028}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Both gray squares are identical', cx, cy + blockH / 2 + s * 0.06);
};

// --- White's Illusion ---
renderers.whiteIllusion = (ctx, canvas) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const stripeH = s * 0.045;
    const numStripes = Math.ceil(s / stripeH);
    const startY = cy - (numStripes * stripeH) / 2;
    const patchW = stripeH * 2;
    const patchH = stripeH * 2;

    clear(ctx, canvas);

    // Draw stripes
    for (let i = 0; i < numStripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#e8e8f0' : '#1a1a2e';
        ctx.fillRect(0, startY + i * stripeH, canvas.width, stripeH);
    }

    // Gray patches
    const grayVal = '#808080';
    const patchY1 = cy - patchH / 2;
    // Left patch on white stripe
    ctx.fillStyle = grayVal;
    ctx.fillRect(cx - s * 0.2 - patchW / 2, patchY1, patchW, patchH);
    // Right patch on black stripe
    ctx.fillRect(cx + s * 0.2 - patchW / 2, patchY1 + stripeH, patchW, patchH);

    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.028}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Both gray patches are identical', cx, cy + s * 0.4);
};

// --- Color Assimilation Rings (seeded random, static with slow rotation) ---
renderers.colorAssimilationRings = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const speed = (controls.speed || 1) * 0.002;
    let phase = 0;
    let animId;

    // Seeded random for stable dot positions
    function mulberry32(a) {
        return function() {
            a |= 0; a = a + 0x6D2B79F5 | 0;
            let t = Math.imul(a ^ a >>> 15, 1 | a);
            t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
            return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
    }

    const draw = () => {
        clear(ctx, canvas, '#000000');
        phase += speed;

        const numRings = 5;
        const maxR = s * 0.44;
        const colors = ['#e74c3c', '#3498db'];

        for (let ring = numRings; ring >= 1; ring--) {
            const outerR = (ring / numRings) * maxR;
            const innerR = ((ring - 0.7) / numRings) * maxR;
            const colorIdx = ring % 2;
            const rng = mulberry32(ring * 1337);

            const numDots = Math.floor(outerR * 4);
            ctx.fillStyle = colors[colorIdx];

            const rotOffset = phase * (ring % 2 === 0 ? 1 : -1);

            for (let d = 0; d < numDots; d++) {
                const baseA = rng() * Math.PI * 2;
                const r = innerR + rng() * (outerR - innerR);
                const a = baseA + rotOffset;
                const dotX = cx + Math.cos(a) * r;
                const dotY = cy + Math.sin(a) * r;
                const dotSize = 1.5 + rng() * 1.5;
                ctx.fillRect(dotX, dotY, dotSize, dotSize);
            }
        }

        animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
};

// --- Cornsweet ---
renderers.cornsweet = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const edgeW = ((controls.edgeWidth || 15) / 100) * s * 0.3;
    const hideEdge = controls.hideEdge;

    const gray = 128;
    clear(ctx, canvas);

    // Fill both halves with identical gray
    ctx.fillStyle = `rgb(${gray}, ${gray}, ${gray})`;
    ctx.fillRect(s * 0.05, cy - s * 0.3, s * 0.9, s * 0.6);

    if (!hideEdge) {
        // Draw Cornsweet edge at center
        const edgeStart = cx - edgeW;
        const edgeEnd = cx + edgeW;
        for (let x = edgeStart; x <= edgeEnd; x++) {
            const t = (x - edgeStart) / (edgeEnd - edgeStart);
            // Smooth gradient: left side slightly lighter, right side slightly darker at the edge
            let brightness;
            if (t < 0.5) {
                brightness = gray + 40 * (1 - t * 2);
            } else {
                brightness = gray - 40 * ((t - 0.5) * 2);
            }
            ctx.fillStyle = `rgb(${brightness}, ${brightness}, ${brightness})`;
            ctx.fillRect(x, cy - s * 0.3, 1, s * 0.6);
        }
    }

    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.028}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Both halves are the exact same gray', cx, cy + s * 0.4);
};

// --- Bezold Effect ---
renderers.bezoldEffect = (ctx, canvas) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    clear(ctx, canvas);

    const blockW = s * 0.35;
    const blockH = s * 0.5;
    const gap = s * 0.06;
    const stripeH = s * 0.018;

    const lx = cx - gap / 2 - blockW;
    const ly = cy - blockH / 2;
    for (let y = 0; y < blockH; y += stripeH * 2) {
        ctx.fillStyle = '#cc3333';
        ctx.fillRect(lx, ly + y, blockW, stripeH);
        ctx.fillStyle = '#000000';
        ctx.fillRect(lx, ly + y + stripeH, blockW, stripeH);
    }

    const rx = cx + gap / 2;
    for (let y = 0; y < blockH; y += stripeH * 2) {
        ctx.fillStyle = '#cc3333';
        ctx.fillRect(rx, ly + y, blockW, stripeH);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(rx, ly + y + stripeH, blockW, stripeH);
    }

    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.026}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Both reds are identical', cx, cy + blockH / 2 + s * 0.06);
};

// --- Contrast Sensitivity Grating ---
renderers.contrastGrating = (ctx, canvas) => {
    const s = getSize(canvas);
    const w = canvas.width;
    const h = canvas.height;
    const margin = s * 0.05;

    clear(ctx, canvas, '#808080');

    for (let x = margin; x < w - margin; x++) {
        for (let y = margin; y < h - margin; y++) {
            const freq = 0.5 + ((x - margin) / (w - 2 * margin)) * 40;
            const contrast = ((h - margin - y) / (h - 2 * margin));
            const val = 128 + contrast * 127 * Math.sin(x * freq * 0.02);
            ctx.fillStyle = `rgb(${val},${val},${val})`;
            ctx.fillRect(x, y, 1, 1);
        }
    }

    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.022}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Spatial frequency \u2192', w / 2, h - margin * 0.3);

    ctx.save();
    ctx.translate(margin * 0.3, h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Contrast \u2192', 0, 0);
    ctx.restore();
};

// --- Color Dove Illusion ---
renderers.colorDove = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const showProof = controls.showProof;

    clear(ctx, canvas);

    const blockW = s * 0.35;
    const blockH = s * 0.5;
    const gap = s * 0.06;
    const diamondR = s * 0.07;

    const lx = cx - gap / 2 - blockW / 2;
    const warmGrad = ctx.createLinearGradient(lx - blockW / 2, 0, lx + blockW / 2, 0);
    warmGrad.addColorStop(0, '#cc5522');
    warmGrad.addColorStop(1, '#dd7744');
    ctx.fillStyle = warmGrad;
    ctx.fillRect(lx - blockW / 2, cy - blockH / 2, blockW, blockH);

    const rx = cx + gap / 2 + blockW / 2;
    const coolGrad = ctx.createLinearGradient(rx - blockW / 2, 0, rx + blockW / 2, 0);
    coolGrad.addColorStop(0, '#2266aa');
    coolGrad.addColorStop(1, '#4488cc');
    ctx.fillStyle = coolGrad;
    ctx.fillRect(rx - blockW / 2, cy - blockH / 2, blockW, blockH);

    const targetColor = '#888888';
    const drawDiamond = (x, y) => {
        ctx.fillStyle = targetColor;
        ctx.beginPath();
        ctx.moveTo(x, y - diamondR);
        ctx.lineTo(x + diamondR, y);
        ctx.lineTo(x, y + diamondR);
        ctx.lineTo(x - diamondR, y);
        ctx.closePath();
        ctx.fill();
    };

    drawDiamond(lx, cy);
    drawDiamond(rx, cy);

    if (showProof) {
        ctx.fillStyle = targetColor;
        ctx.fillRect(lx + diamondR, cy - s * 0.01, rx - diamondR - lx - diamondR, s * 0.02);
    }

    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.026}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Both diamonds are the same gray', cx, cy + blockH / 2 + s * 0.06);
};
}
