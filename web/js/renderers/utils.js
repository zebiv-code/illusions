// Shared utilities for illusion renderers

export function clear(ctx, canvas, color = '#0d0d18') {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

export function getSize(canvas) {
    return Math.min(canvas.width, canvas.height);
}
