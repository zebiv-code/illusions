import { clear, getSize } from './utils.js';

export function register(renderers) {
// --- Necker Cube ---
renderers.neckerCube = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const size = (controls.size || 80) * s / 400;

    clear(ctx, canvas);

    const dx = size * 0.4;
    const dy = size * 0.3;

    // Front face
    const f = [
        [cx - size / 2, cy - size / 2],
        [cx + size / 2, cy - size / 2],
        [cx + size / 2, cy + size / 2],
        [cx - size / 2, cy + size / 2],
    ];
    // Back face
    const b = f.map(([x, y]) => [x + dx, y - dy]);

    ctx.strokeStyle = '#e8e8f0';
    ctx.lineWidth = Math.max(2, s * 0.005);

    if (controls.colorFaces) {
        ctx.fillStyle = 'rgba(108, 92, 231, 0.2)';
        ctx.beginPath();
        f.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(231, 92, 108, 0.2)';
        ctx.beginPath();
        b.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
        ctx.closePath();
        ctx.fill();
    }

    // Draw all edges
    const drawFace = (face) => {
        ctx.beginPath();
        face.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
        ctx.closePath();
        ctx.stroke();
    };

    drawFace(f);
    drawFace(b);

    // Connecting edges
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
        ctx.moveTo(f[i][0], f[i][1]);
        ctx.lineTo(b[i][0], b[i][1]);
    }
    ctx.stroke();
};

// --- Spinning Dancer (animated) ---
renderers.spinningDancer = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const speed = (controls.speed || 2) * 0.03;
    let angle = 0;
    let animId;

    const draw = () => {
        clear(ctx, canvas);
        angle += speed;

        const scale = s * 0.003;
        const sinA = Math.sin(angle);
        const cosA = Math.cos(angle);

        ctx.fillStyle = '#1a1a2e';
        ctx.strokeStyle = '#1a1a2e';

        // Head
        const headY = cy - s * 0.28;
        ctx.beginPath();
        ctx.arc(cx + sinA * s * 0.01, headY, s * 0.035, 0, Math.PI * 2);
        ctx.fill();

        // Body
        const bodyTop = headY + s * 0.035;
        const bodyBot = cy - s * 0.02;
        const bodyLean = sinA * s * 0.02;
        ctx.lineWidth = Math.max(3, s * 0.012);
        ctx.beginPath();
        ctx.moveTo(cx + bodyLean * 0.3, bodyTop);
        ctx.lineTo(cx + bodyLean, bodyBot);
        ctx.stroke();

        // Arms
        const armY = bodyTop + s * 0.06;
        const armSpan = s * 0.12;
        ctx.lineWidth = Math.max(2, s * 0.008);
        ctx.beginPath();
        ctx.moveTo(cx + bodyLean * 0.5 - armSpan * cosA, armY - s * 0.05 * Math.abs(sinA));
        ctx.quadraticCurveTo(cx + bodyLean * 0.5, armY, cx + bodyLean * 0.5 + armSpan * cosA, armY + s * 0.02 * Math.abs(sinA));
        ctx.stroke();

        // Legs
        const legLen = s * 0.2;
        const standLeg = sinA > 0 ? 1 : -1;
        // Standing leg
        ctx.lineWidth = Math.max(2, s * 0.01);
        ctx.beginPath();
        ctx.moveTo(cx + bodyLean, bodyBot);
        ctx.lineTo(cx + bodyLean - sinA * s * 0.01, bodyBot + legLen);
        ctx.stroke();
        // Raised leg (projects based on rotation)
        const raisedX = cx + bodyLean + cosA * s * 0.12;
        const raisedY = bodyBot + legLen * 0.3;
        ctx.beginPath();
        ctx.moveTo(cx + bodyLean, bodyBot);
        ctx.lineTo(raisedX, raisedY);
        ctx.stroke();
        // Foot on raised leg
        const footLen = s * 0.04;
        ctx.beginPath();
        ctx.moveTo(raisedX, raisedY);
        ctx.lineTo(raisedX + cosA * footLen, raisedY + s * 0.01);
        ctx.stroke();

        // Standing foot
        ctx.beginPath();
        ctx.moveTo(cx + bodyLean - sinA * s * 0.01, bodyBot + legLen);
        ctx.lineTo(cx + bodyLean - sinA * s * 0.01 + s * 0.025, bodyBot + legLen);
        ctx.stroke();

        // Reflection
        ctx.globalAlpha = 0.15;
        ctx.beginPath();
        ctx.ellipse(cx, bodyBot + legLen + s * 0.03, s * 0.08, s * 0.01, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
};

// --- Schröder Stairs (from X bookmark) ---
renderers.schroderStairs = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    clear(ctx, canvas, '#8a9cc0');

    const steps = controls.steps || 6;
    const stepW = s * 0.1;
    const stepH = s * 0.07;
    const stepD = s * 0.06;

    const startX = cx - (steps * stepW) / 2;
    const startY = cy + (steps * stepH) / 2;

    for (let i = 0; i < steps; i++) {
        const x = startX + i * stepW;
        const y = startY - i * stepH;

        // Top face (white)
        ctx.fillStyle = '#e8e8f0';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + stepW, y);
        ctx.lineTo(x + stepW + stepD, y - stepD);
        ctx.lineTo(x + stepD, y - stepD);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#8a9cc0';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Front face (dark blue)
        ctx.fillStyle = '#2a3a6a';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + stepW, y);
        ctx.lineTo(x + stepW, y + stepH);
        ctx.lineTo(x, y + stepH);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Side face (medium blue)
        ctx.fillStyle = '#4a5a8a';
        ctx.beginPath();
        ctx.moveTo(x + stepW, y);
        ctx.lineTo(x + stepW + stepD, y - stepD);
        ctx.lineTo(x + stepW + stepD, y - stepD + stepH);
        ctx.lineTo(x + stepW, y + stepH);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
};

// --- Rubin's Vase ---
renderers.rubinsVase = (ctx, canvas) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    clear(ctx, canvas, '#e8e8f0');

    // Draw the vase/faces shape
    const h = s * 0.7;
    const w = s * 0.6;
    const top = cy - h / 2;
    const bot = cy + h / 2;

    ctx.fillStyle = '#1a1a2e';

    // Left face / right side of vase
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(cx, 0);
    // Forehead
    ctx.lineTo(cx, top);
    // Forehead to nose bridge
    ctx.bezierCurveTo(cx - w * 0.15, top + h * 0.1, cx - w * 0.2, top + h * 0.15, cx - w * 0.15, top + h * 0.25);
    // Nose
    ctx.bezierCurveTo(cx - w * 0.25, top + h * 0.3, cx - w * 0.3, top + h * 0.35, cx - w * 0.2, top + h * 0.42);
    // Upper lip
    ctx.bezierCurveTo(cx - w * 0.15, top + h * 0.44, cx - w * 0.12, top + h * 0.48, cx - w * 0.18, top + h * 0.52);
    // Lower lip
    ctx.bezierCurveTo(cx - w * 0.22, top + h * 0.56, cx - w * 0.2, top + h * 0.58, cx - w * 0.15, top + h * 0.6);
    // Chin
    ctx.bezierCurveTo(cx - w * 0.1, top + h * 0.65, cx - w * 0.18, top + h * 0.75, cx - w * 0.25, top + h * 0.8);
    // Neck
    ctx.bezierCurveTo(cx - w * 0.3, top + h * 0.85, cx - w * 0.2, top + h * 0.95, cx, bot);
    // Bottom
    ctx.lineTo(cx, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    // Right face (mirror)
    ctx.beginPath();
    ctx.moveTo(canvas.width, 0);
    ctx.lineTo(cx, 0);
    ctx.lineTo(cx, top);
    ctx.bezierCurveTo(cx + w * 0.15, top + h * 0.1, cx + w * 0.2, top + h * 0.15, cx + w * 0.15, top + h * 0.25);
    ctx.bezierCurveTo(cx + w * 0.25, top + h * 0.3, cx + w * 0.3, top + h * 0.35, cx + w * 0.2, top + h * 0.42);
    ctx.bezierCurveTo(cx + w * 0.15, top + h * 0.44, cx + w * 0.12, top + h * 0.48, cx + w * 0.18, top + h * 0.52);
    ctx.bezierCurveTo(cx + w * 0.22, top + h * 0.56, cx + w * 0.2, top + h * 0.58, cx + w * 0.15, top + h * 0.6);
    ctx.bezierCurveTo(cx + w * 0.1, top + h * 0.65, cx + w * 0.18, top + h * 0.75, cx + w * 0.25, top + h * 0.8);
    ctx.bezierCurveTo(cx + w * 0.3, top + h * 0.85, cx + w * 0.2, top + h * 0.95, cx, bot);
    ctx.lineTo(cx, canvas.height);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.closePath();
    ctx.fill();
};

// --- Coffer Illusion ---
renderers.coffer = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const showCircles = controls.showCircles;

    clear(ctx, canvas, '#808080');

    const cols = 4;
    const rows = 4;
    const cellW = s * 0.2;
    const cellH = s * 0.18;
    const startX = (canvas.width - cols * cellW) / 2;
    const startY = (canvas.height - rows * cellH) / 2;
    const barW = cellW * 0.08;

    // Draw the pattern of horizontal and vertical bars forming coffers
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const x = startX + c * cellW;
            const y = startY + r * cellH;

            // Concentric rectangles with gradient shading
            for (let ring = 0; ring < 3; ring++) {
                const inset = ring * barW * 1.5;
                const shade = ring === 1 ? '#555' : (ring === 0 ? '#999' : '#666');
                const shade2 = ring === 1 ? '#aaa' : (ring === 0 ? '#666' : '#999');

                // Top bar
                ctx.fillStyle = shade;
                ctx.fillRect(x + inset, y + inset, cellW - inset * 2, barW);
                // Bottom bar
                ctx.fillStyle = shade2;
                ctx.fillRect(x + inset, y + cellH - inset - barW, cellW - inset * 2, barW);
                // Left bar
                ctx.fillStyle = shade;
                ctx.fillRect(x + inset, y + inset, barW, cellH - inset * 2);
                // Right bar
                ctx.fillStyle = shade2;
                ctx.fillRect(x + cellW - inset - barW, y + inset, barW, cellH - inset * 2);
            }
        }
    }

    // Overlay horizontal lines spanning full width to create the coffer context
    ctx.fillStyle = '#707070';
    for (let r = 0; r <= rows; r++) {
        const y = startY + r * cellH;
        ctx.fillRect(startX - s * 0.02, y - 1, cols * cellW + s * 0.04, 2);
    }

    if (showCircles) {
        ctx.strokeStyle = 'rgba(231, 76, 60, 0.8)';
        ctx.lineWidth = 2;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = startX + c * cellW + cellW / 2;
                const y = startY + r * cellH + cellH / 2;
                const rx = cellW * 0.38;
                const ry = cellH * 0.38;
                ctx.beginPath();
                ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
                ctx.stroke();
            }
        }
    }
};

// --- Hollow Face Illusion ---
renderers.hollowMask = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const rot = ((controls.rotation || 0) * Math.PI) / 180;
    const showHollow = controls.showHollow;

    clear(ctx, canvas, '#1a1a2e');

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    const faceW = s * 0.25;
    const faceH = s * 0.35;

    // Face outline (oval)
    const gradient = ctx.createRadialGradient(0, 0, faceW * 0.1, 0, 0, faceW * 1.2);
    if (showHollow) {
        // Inverted shading to show hollow
        gradient.addColorStop(0, '#3a3a4a');
        gradient.addColorStop(0.6, '#b8a898');
        gradient.addColorStop(1, '#d8c8b8');
    } else {
        // Normal convex shading
        gradient.addColorStop(0, '#d8c8b8');
        gradient.addColorStop(0.6, '#b8a898');
        gradient.addColorStop(1, '#3a3a4a');
    }

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, faceW, faceH, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    const eyeY = -faceH * 0.2;
    const eyeSpacing = faceW * 0.4;
    const eyeW = faceW * 0.2;
    const eyeH = faceH * 0.08;

    if (showHollow) {
        ctx.fillStyle = '#8a7a6a';
    } else {
        ctx.fillStyle = '#4a3a2a';
    }

    ctx.beginPath();
    ctx.ellipse(-eyeSpacing, eyeY, eyeW, eyeH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(eyeSpacing, eyeY, eyeW, eyeH, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows
    ctx.strokeStyle = showHollow ? '#9a8a7a' : '#5a4a3a';
    ctx.lineWidth = Math.max(2, s * 0.006);
    ctx.beginPath();
    ctx.arc(-eyeSpacing, eyeY - eyeH * 2, eyeW * 1.2, Math.PI * 0.8, Math.PI * 0.2, true);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(eyeSpacing, eyeY - eyeH * 2, eyeW * 1.2, Math.PI * 0.8, Math.PI * 0.2, true);
    ctx.stroke();

    // Nose
    ctx.strokeStyle = showHollow ? '#a89888' : '#8a7a6a';
    ctx.lineWidth = Math.max(1, s * 0.004);
    ctx.beginPath();
    ctx.moveTo(0, eyeY + eyeH * 2);
    ctx.quadraticCurveTo(faceW * 0.12, faceH * 0.1, 0, faceH * 0.15);
    ctx.stroke();

    // Nose shadow
    const noseShadow = showHollow ? 'rgba(200,180,160,0.3)' : 'rgba(100,80,60,0.3)';
    ctx.fillStyle = noseShadow;
    ctx.beginPath();
    ctx.ellipse(showHollow ? -faceW * 0.05 : faceW * 0.05, faceH * 0.12, faceW * 0.1, faceH * 0.04, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mouth
    ctx.strokeStyle = showHollow ? '#a89888' : '#7a5a4a';
    ctx.lineWidth = Math.max(2, s * 0.005);
    ctx.beginPath();
    ctx.arc(0, faceH * 0.3, faceW * 0.25, 0.1, Math.PI - 0.1);
    ctx.stroke();

    ctx.restore();

    ctx.fillStyle = '#888';
    ctx.font = `${s * 0.024}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(showHollow ? 'Hollow shading revealed' : 'Is this face convex or concave?', cx, cy + faceH + s * 0.1);
};

// --- Ames Window (animated) ---
renderers.amesWindow = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const speed = (controls.speed || 2) * 0.015;
    const taper = (controls.taper || 40) / 100;
    let angle = 0;
    let animId;

    const draw = () => {
        clear(ctx, canvas);
        angle += speed;

        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const halfW = s * 0.25;
        const halfH = s * 0.15;

        // Trapezoid corners (one end wider than other)
        const topLeft = halfH * (1 + taper);
        const topRight = halfH * (1 - taper);
        const projW = halfW * cosA;

        // 4 corners of trapezoid projected
        const points = [
            [cx - projW, cy - topLeft],    // top-left
            [cx + projW, cy - topRight],   // top-right
            [cx + projW, cy + topRight],   // bot-right
            [cx - projW, cy + topLeft],    // bot-left
        ];

        // Determine which side is "in front" for shading
        const frontShade = sinA > 0 ? '#b8a070' : '#d4c4a0';
        const backShade = sinA > 0 ? '#d4c4a0' : '#b8a070';

        ctx.fillStyle = cosA > 0 ? frontShade : backShade;
        ctx.strokeStyle = '#5a4a30';
        ctx.lineWidth = Math.max(1, s * 0.004);

        ctx.beginPath();
        points.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Window panes (horizontal and vertical dividers)
        const midX = cx;
        ctx.beginPath();
        ctx.moveTo(midX, points[0][1] + (points[1][1] - points[0][1]) * 0.5);
        ctx.lineTo(midX, points[3][1] + (points[2][1] - points[3][1]) * 0.5);
        ctx.stroke();

        // Horizontal divider
        const t = 0.5;
        ctx.beginPath();
        ctx.moveTo(points[0][0], points[0][1] + (points[3][1] - points[0][1]) * t);
        ctx.lineTo(points[1][0], points[1][1] + (points[2][1] - points[1][1]) * t);
        ctx.stroke();

        animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
};
}
