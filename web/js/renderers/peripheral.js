import { clear, getSize } from './utils.js';

export function register(renderers) {
// --- Hermann Grid ---
renderers.hermannGrid = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    clear(ctx, canvas);

    const n = controls.gridSize || 6;
    const gap = controls.gap || 8;
    const totalGap = (n - 1) * gap;
    const squareSize = (s * 0.85 - totalGap) / n;
    const startX = (canvas.width - (n * squareSize + totalGap)) / 2;
    const startY = (canvas.height - (n * squareSize + totalGap)) / 2;

    ctx.fillStyle = '#e8e8f0';
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            const x = startX + c * (squareSize + gap);
            const y = startY + r * (squareSize + gap);
            ctx.fillRect(x, y, squareSize, squareSize);
        }
    }
};

// --- Lilac Chaser (animated) ---
renderers.lilacChaser = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const interval = controls.speed || 100;
    const numDots = 12;
    const dotR = s * 0.04;
    const ringR = s * 0.3;
    let missing = 0;
    let timerId;

    const draw = () => {
        clear(ctx, canvas, '#c0c0c0');

        for (let i = 0; i < numDots; i++) {
            if (i === missing) continue;
            const a = (i / numDots) * Math.PI * 2 - Math.PI / 2;
            const x = cx + Math.cos(a) * ringR;
            const y = cy + Math.sin(a) * ringR;

            const grad = ctx.createRadialGradient(x, y, 0, x, y, dotR);
            grad.addColorStop(0, 'rgba(200, 100, 200, 0.9)');
            grad.addColorStop(1, 'rgba(200, 100, 200, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(x, y, dotR, 0, Math.PI * 2);
            ctx.fill();
        }

        // Center cross
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        const crossSize = s * 0.02;
        ctx.beginPath();
        ctx.moveTo(cx - crossSize, cy);
        ctx.lineTo(cx + crossSize, cy);
        ctx.moveTo(cx, cy - crossSize);
        ctx.lineTo(cx, cy + crossSize);
        ctx.stroke();

        missing = (missing + 1) % numDots;
    };

    draw();
    timerId = setInterval(draw, interval);
    return () => clearInterval(timerId);
};

// --- Scintillating Grid ---
renderers.scintillatingGrid = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const n = controls.gridSize || 5;

    clear(ctx, canvas, '#333340');

    const squareSize = s * 0.1;
    const gap = squareSize * 0.25;
    const totalW = n * squareSize + (n - 1) * gap;
    const startX = (canvas.width - totalW) / 2;
    const startY = (canvas.height - totalW) / 2;
    const dotR = gap * 0.4;

    // Dark squares
    ctx.fillStyle = '#0a0a14';
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            ctx.fillRect(
                startX + c * (squareSize + gap),
                startY + r * (squareSize + gap),
                squareSize, squareSize
            );
        }
    }

    // White dots at intersections
    ctx.fillStyle = '#e8e8f0';
    for (let r = 0; r <= n; r++) {
        for (let c = 0; c <= n; c++) {
            const x = startX + c * (squareSize + gap) - gap / 2;
            const y = startY + r * (squareSize + gap) - gap / 2;
            ctx.beginPath();
            ctx.arc(x, y, dotR, 0, Math.PI * 2);
            ctx.fill();
        }
    }
};

// --- Extinction Illusion ---
renderers.extinctionIllusion = (ctx, canvas) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    clear(ctx, canvas, '#f0f0f0');

    const gridW = s * 0.85;
    const cols = 13;
    const rows = 13;
    const cellW = gridW / cols;
    const cellH = gridW / rows;
    const startX = (canvas.width - gridW) / 2;
    const startY = (canvas.height - gridW) / 2;

    ctx.strokeStyle = '#888';
    ctx.lineWidth = Math.max(2, s * 0.004);

    // Draw grid of crossing lines
    for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
            const x = startX + c * cellW;
            const y = startY + r * cellH;

            // Horizontal
            if (c < cols) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + cellW, y);
                ctx.stroke();
            }

            // Diagonal lines within cells
            if (c < cols && r < rows) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + cellW, y + cellH);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(x + cellW, y);
                ctx.lineTo(x, y + cellH);
                ctx.stroke();
            }

            // Vertical
            if (r < rows) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + cellH);
                ctx.stroke();
            }
        }
    }

    // Place 12 black dots at specific intersections
    const dotPositions = [
        [3, 2], [6, 2], [9, 2],
        [3, 5], [6, 5], [9, 5],
        [3, 8], [6, 8], [9, 8],
        [3, 11], [6, 11], [9, 11],
    ];

    ctx.fillStyle = '#000';
    const dotR = Math.max(3, s * 0.008);
    for (const [c, r] of dotPositions) {
        ctx.beginPath();
        ctx.arc(startX + c * cellW, startY + r * cellH, dotR, 0, Math.PI * 2);
        ctx.fill();
    }
};

// --- Motion-Induced Blindness (animated) ---
renderers.motionInducedBlindness = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const speed = (controls.speed || 2) * 0.005;
    let angle = 0;
    let animId;

    const draw = () => {
        clear(ctx, canvas, '#000820');
        angle += speed;

        // Rotating blue cross pattern
        const gridSize = 8;
        const gridSpacing = s * 0.07;
        ctx.strokeStyle = '#1144aa';
        ctx.lineWidth = 1;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);

        for (let i = -gridSize; i <= gridSize; i++) {
            for (let j = -gridSize; j <= gridSize; j++) {
                const x = i * gridSpacing;
                const y = j * gridSpacing;
                const crossR = gridSpacing * 0.2;
                ctx.beginPath();
                ctx.moveTo(x - crossR, y);
                ctx.lineTo(x + crossR, y);
                ctx.moveTo(x, y - crossR);
                ctx.lineTo(x, y + crossR);
                ctx.stroke();
            }
        }
        ctx.restore();

        // Stationary yellow dots
        const dotR = s * 0.018;
        const dotDist = s * 0.2;
        ctx.fillStyle = '#dddd00';

        const dotPositions = [
            [cx - dotDist, cy - dotDist * 0.5],
            [cx + dotDist, cy - dotDist * 0.5],
            [cx, cy + dotDist * 0.7],
        ];

        for (const [x, y] of dotPositions) {
            ctx.beginPath();
            ctx.arc(x, y, dotR, 0, Math.PI * 2);
            ctx.fill();
        }

        // Center fixation dot
        ctx.fillStyle = '#22cc22';
        ctx.beginPath();
        ctx.arc(cx, cy, 3, 0, Math.PI * 2);
        ctx.fill();

        animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
};
}
