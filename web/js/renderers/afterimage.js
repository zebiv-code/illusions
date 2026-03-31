import { clear, getSize } from './utils.js';

export function register(renderers) {
// --- Motion Aftereffect (animated) ---
renderers.motionAftereffect = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const speed = (controls.speed || 2) * 0.02;
    let phase = 0;
    let animId;

    const draw = () => {
        clear(ctx, canvas);
        phase += speed;

        const numArms = 6;
        const numRings = 12;

        for (let ring = numRings; ring >= 1; ring--) {
            const r = (ring / numRings) * s * 0.42;
            const segments = numArms * 2;
            for (let seg = 0; seg < segments; seg++) {
                const a1 = (seg / segments) * Math.PI * 2 + phase * (ring % 2 === 0 ? 1 : -1);
                const a2 = ((seg + 1) / segments) * Math.PI * 2 + phase * (ring % 2 === 0 ? 1 : -1);
                ctx.fillStyle = seg % 2 === 0 ? '#e8e8f0' : '#1a1a2e';
                ctx.beginPath();
                ctx.arc(cx, cy, r, a1, a2);
                ctx.arc(cx, cy, r - s * 0.033, a2, a1, true);
                ctx.closePath();
                ctx.fill();
            }
        }

        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();

        animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
};

// --- Troxler's Fading ---
renderers.troxlerFading = (ctx, canvas) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    clear(ctx, canvas, '#c0c0c0');

    // Blurry colored ring
    const ringR = s * 0.25;
    const ringW = s * 0.08;

    const grad = ctx.createRadialGradient(cx, cy, ringR - ringW, cx, cy, ringR + ringW);
    grad.addColorStop(0, 'rgba(192, 192, 192, 1)');
    grad.addColorStop(0.3, 'rgba(180, 120, 200, 0.6)');
    grad.addColorStop(0.5, 'rgba(160, 100, 180, 0.8)');
    grad.addColorStop(0.7, 'rgba(180, 120, 200, 0.6)');
    grad.addColorStop(1, 'rgba(192, 192, 192, 1)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, ringR + ringW, 0, Math.PI * 2);
    ctx.fill();

    // Center fixation dot
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fill();
};

// --- Negative Afterimage ---
renderers.negativeAfterimage = (ctx, canvas) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    let phase = 0;
    let timerId;

    const draw = () => {
        if (phase === 0) {
            // Show colored image
            clear(ctx, canvas);

            // Colored circles in complementary arrangement
            const r = s * 0.15;
            ctx.fillStyle = '#00cccc';  // Cyan -> afterimage will be red
            ctx.beginPath();
            ctx.arc(cx - r, cy - r * 0.4, r, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#cc00cc';  // Magenta -> afterimage will be green
            ctx.beginPath();
            ctx.arc(cx + r, cy - r * 0.4, r, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#cccc00';  // Yellow -> afterimage will be blue
            ctx.beginPath();
            ctx.arc(cx, cy + r * 0.6, r, 0, Math.PI * 2);
            ctx.fill();

            // Center fixation
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(cx, cy, 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#888';
            ctx.font = `${s * 0.024}px Inter, sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('Stare at the white dot for 20 seconds...', cx, cy + s * 0.4);

            phase = 1;
            timerId = setTimeout(draw, 20000);
        } else {
            // Show white screen for afterimage
            clear(ctx, canvas, '#f0f0f0');

            ctx.fillStyle = '#333';
            ctx.beginPath();
            ctx.arc(cx, cy, 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#888';
            ctx.font = `${s * 0.024}px Inter, sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('Now stare at the dot — see the afterimage!', cx, cy + s * 0.4);

            phase = 0;
            timerId = setTimeout(draw, 10000);
        }
    };

    draw();
    return () => clearTimeout(timerId);
};
}
