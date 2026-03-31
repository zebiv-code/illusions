import { clear, getSize } from './utils.js';

export function register(renderers) {
// --- Rotating Snakes ---
renderers.rotatingSnakes = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const numRings = controls.rings || 4;

    clear(ctx, canvas, '#e0e0e0');

    // The critical color sequence: black → dark-color → white → light-color
    // This asymmetric luminance profile is what creates the motion signal
    const colors = ['#000000', '#0044cc', '#ffffff', '#88bbff'];
    const segmentsPerRing = 36;

    // Multiple disk centers for a more dramatic effect (like Kitaoka's original)
    const diskR = s * 0.2;
    const centers = [
        [canvas.width * 0.3, canvas.height * 0.3],
        [canvas.width * 0.7, canvas.height * 0.3],
        [canvas.width * 0.3, canvas.height * 0.7],
        [canvas.width * 0.7, canvas.height * 0.7],
    ];

    for (const [diskCx, diskCy] of centers) {
        for (let ring = numRings; ring >= 1; ring--) {
            const outerR = (ring / numRings) * diskR;
            const innerR = ((ring - 0.75) / numRings) * diskR;
            const dir = ring % 2 === 0 ? 1 : -1;

            for (let seg = 0; seg < segmentsPerRing; seg++) {
                const a1 = (seg / segmentsPerRing) * Math.PI * 2;
                const a2 = ((seg + 1) / segmentsPerRing) * Math.PI * 2;
                const colorIdx = dir > 0 ? seg % 4 : (segmentsPerRing - seg) % 4;

                ctx.fillStyle = colors[colorIdx];
                ctx.beginPath();
                ctx.arc(diskCx, diskCy, outerR, a1, a2);
                ctx.arc(diskCx, diskCy, innerR, a2, a1, true);
                ctx.closePath();
                ctx.fill();
            }
        }

        // Center dot
        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.arc(diskCx, diskCy, s * 0.008, 0, Math.PI * 2);
        ctx.fill();
    }
};

// --- Moiré Pattern (animated) ---
renderers.moirePattern = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const speed = (controls.speed || 3) * 0.001;
    const density = controls.density || 7;
    let angle = 0;
    let animId;

    const drawGrid = (rotation) => {
        const gap = s / density / 4;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rotation);
        ctx.strokeStyle = 'rgba(232, 232, 240, 0.5)';
        ctx.lineWidth = 1;
        const extent = s * 0.8;
        for (let x = -extent; x <= extent; x += gap) {
            ctx.beginPath();
            ctx.moveTo(x, -extent);
            ctx.lineTo(x, extent);
            ctx.stroke();
        }
        ctx.restore();
    };

    const draw = () => {
        clear(ctx, canvas);
        angle += speed;
        drawGrid(0);
        drawGrid(angle);
        animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
};

// --- Curvature Blindness / Dot Path (animated, from X bookmark) ---
renderers.curvatureBlindness = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const speed = (controls.speed || 2) * 0.01;
    let phase = 0;
    let animId;

    const draw = () => {
        clear(ctx, canvas, '#808080');
        phase += speed;

        const numWaves = 8;
        const waveW = s * 0.09;
        const amp = s * 0.2;
        const startX = cx - (numWaves * waveW) / 2;

        // Draw wavy lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.lineWidth = Math.max(2, s * 0.005);
        for (let w = 0; w < numWaves; w++) {
            const wx = startX + w * waveW;
            ctx.beginPath();
            for (let y = 0; y <= canvas.height; y += 2) {
                const x = wx + Math.sin(y * 0.02 + w * 0.5) * waveW * 0.3;
                y === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.stroke();
        }

        // Draw red dots moving horizontally
        const numDots = numWaves;
        ctx.fillStyle = '#e74c3c';
        for (let d = 0; d < numDots; d++) {
            const dotX = startX + d * waveW + Math.sin(d * 0.7) * waveW * 0.3;
            const dotY = cy + Math.sin(phase + d * 0.3) * 0; // Straight line!
            ctx.beginPath();
            ctx.arc(dotX, cy, s * 0.015, 0, Math.PI * 2);
            ctx.fill();
        }

        // Center cross
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        const cs = s * 0.02;
        ctx.beginPath();
        ctx.moveTo(cx - cs, cy);
        ctx.lineTo(cx + cs, cy);
        ctx.moveTo(cx, cy - cs);
        ctx.lineTo(cx, cy + cs);
        ctx.stroke();

        animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
};

// --- Straight Lines, Circular Path (animated) ---
renderers.straightLineCircle = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const numBalls = controls.numBalls || 8;
    const speed = (controls.speed || 2) * 0.02;
    const showLines = controls.showLines;
    let phase = 0;
    let animId;

    const draw = () => {
        clear(ctx, canvas, '#0d1525');
        phase += speed;

        const radius = s * 0.32;

        // Draw circle outline
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < numBalls; i++) {
            const lineAngle = (i / numBalls) * Math.PI;
            const t = Math.sin(phase + (i / numBalls) * Math.PI * 2);

            // Ball position along its diameter
            const bx = cx + Math.cos(lineAngle) * radius * t;
            const by = cy + Math.sin(lineAngle) * radius * t;

            // Show the straight-line path
            if (showLines) {
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(cx + Math.cos(lineAngle) * radius, cy + Math.sin(lineAngle) * radius);
                ctx.lineTo(cx - Math.cos(lineAngle) * radius, cy - Math.sin(lineAngle) * radius);
                ctx.stroke();

                // Trail
                ctx.strokeStyle = 'rgba(108, 92, 231, 0.3)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(bx, by);
                ctx.stroke();
            }

            // Ball
            ctx.fillStyle = '#e8e8f0';
            ctx.beginPath();
            ctx.arc(bx, by, s * 0.018, 0, Math.PI * 2);
            ctx.fill();
        }

        animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
};

// --- Kitaoka Moving Globe ---
renderers.kitaokaGlobe = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const tileSize = controls.tileSize || 14;

    clear(ctx, canvas);

    const colors = ['#e888b0', '#f0a0c8', '#d06898', '#f8c0d8'];
    const globeR = s * 0.35;

    // Draw background checkerboard
    for (let y = 0; y < canvas.height; y += tileSize) {
        for (let x = 0; x < canvas.width; x += tileSize) {
            const row = Math.floor(y / tileSize);
            const col = Math.floor(x / tileSize);
            const idx = (row + col) % 2;
            ctx.fillStyle = colors[idx];
            ctx.fillRect(x, y, tileSize, tileSize);

            // Add small dark dot at corners for motion signal
            ctx.fillStyle = '#333';
            const dotSize = tileSize * 0.15;
            if ((row + col) % 3 === 0) {
                ctx.fillRect(x, y, dotSize, dotSize);
            }
        }
    }

    // Draw globe with offset checkerboard
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, globeR, 0, Math.PI * 2);
    ctx.clip();

    const offset = tileSize * 0.5;
    for (let y = 0; y < canvas.height; y += tileSize) {
        for (let x = 0; x < canvas.width; x += tileSize) {
            const row = Math.floor(y / tileSize);
            const col = Math.floor(x / tileSize);

            // Spherical distortion
            const dx = (x + tileSize / 2 - cx) / globeR;
            const dy = (y + tileSize / 2 - cy) / globeR;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 1) continue;

            const idx = (row + col + 1) % 2; // Offset phase
            ctx.fillStyle = colors[idx + 2];

            const scale = 1 + 0.3 * (1 - dist);
            const ts = tileSize * scale;
            ctx.fillRect(x + offset * (1 - dist), y + offset * (1 - dist), ts, ts);

            ctx.fillStyle = '#555';
            const dotSize = ts * 0.15;
            if ((row + col + 1) % 3 === 0) {
                ctx.fillRect(x + offset * (1 - dist) + ts - dotSize, y + offset * (1 - dist) + ts - dotSize, dotSize, dotSize);
            }
        }
    }

    ctx.restore();

    // Globe outline
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, globeR, 0, Math.PI * 2);
    ctx.stroke();
};

// --- Pinna Rotating Wheels ---
renderers.pinnaWheels = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const numSquares = controls.numSquares || 28;

    clear(ctx, canvas, '#e8e8f0');

    const rings = [s * 0.35, s * 0.2];
    const squareSize = s * 0.025;

    for (let r = 0; r < rings.length; r++) {
        const radius = rings[r];
        const dir = r === 0 ? 1 : -1;

        for (let i = 0; i < numSquares; i++) {
            const angle = (i / numSquares) * Math.PI * 2;
            const x = cx + Math.cos(angle) * radius;
            const y = cy + Math.sin(angle) * radius;

            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle + dir * Math.PI * 0.15);

            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(-squareSize / 2, -squareSize / 2, squareSize, squareSize);

            ctx.restore();
        }
    }

    // Center fixation dot
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#666';
    ctx.font = `${s * 0.022}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Move your head toward and away from the screen', cx, cy + s * 0.44);
};

// --- Wagon Wheel Effect (animated) ---
renderers.wagonWheel = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const numSpokes = controls.spokes || 12;
    const speed = (controls.speed || 5) * 0.03;
    let angle = 0;
    let animId;

    const draw = () => {
        clear(ctx, canvas);
        angle += speed;

        const radius = s * 0.38;

        // Rim
        ctx.strokeStyle = '#8a8a9e';
        ctx.lineWidth = Math.max(3, s * 0.008);
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Inner rim
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 0.15, 0, Math.PI * 2);
        ctx.stroke();

        // Spokes
        ctx.strokeStyle = '#e8e8f0';
        ctx.lineWidth = Math.max(2, s * 0.005);
        for (let i = 0; i < numSpokes; i++) {
            const a = angle + (i / numSpokes) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * radius * 0.15, cy + Math.sin(a) * radius * 0.15);
            ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
            ctx.stroke();
        }

        // Hub
        ctx.fillStyle = '#4a4a6a';
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 0.08, 0, Math.PI * 2);
        ctx.fill();

        animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
};

// --- Peripheral Drift Circles ---
renderers.peripheralDriftCircles = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const numRings = controls.numRings || 5;

    clear(ctx, canvas, '#808080');

    // Draw multiple concentric rings with asymmetric luminance steps
    const colors = ['#000000', '#444444', '#ffffff', '#bbbbbb'];
    const segmentsPerRing = 32;

    // Multiple clusters
    const clusters = [
        [cx, cy],
        [cx - s * 0.3, cy - s * 0.25],
        [cx + s * 0.3, cy - s * 0.25],
        [cx - s * 0.3, cy + s * 0.25],
        [cx + s * 0.3, cy + s * 0.25],
    ];

    for (const [clx, cly] of clusters) {
        for (let ring = numRings; ring >= 1; ring--) {
            const outerR = (ring / numRings) * s * 0.13;
            const innerR = ((ring - 0.75) / numRings) * s * 0.13;
            const dir = ring % 2 === 0 ? 1 : -1;

            for (let seg = 0; seg < segmentsPerRing; seg++) {
                const a1 = (seg / segmentsPerRing) * Math.PI * 2;
                const a2 = ((seg + 1) / segmentsPerRing) * Math.PI * 2;
                const colorIdx = dir > 0 ? seg % 4 : (segmentsPerRing - seg) % 4;

                ctx.fillStyle = colors[colorIdx];
                ctx.beginPath();
                ctx.arc(clx, cly, outerR, a1, a2);
                ctx.arc(clx, cly, innerR, a2, a1, true);
                ctx.closePath();
                ctx.fill();
            }
        }
    }
};
}
