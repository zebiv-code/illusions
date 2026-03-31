import { clear, getSize } from './utils.js';

export function register(renderers) {
// --- Penrose Triangle (WebGL) ---
renderers.penroseTriangle = (ctx, canvas, controls) => {
    const glCanvas = document.createElement('canvas');
    glCanvas.width = canvas.width;
    glCanvas.height = canvas.height;
    const gl = glCanvas.getContext('webgl', { antialias: true, alpha: false, preserveDrawingBuffer: true });
    if (!gl) { clear(ctx, canvas); return; }

    // Flat-color shader — no lighting, color baked per-face
    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, `
        attribute vec3 aP;
        attribute vec3 aC;
        uniform mat4 uMVP;
        varying vec3 vC;
        void main() { gl_Position = uMVP * vec4(aP, 1.0); vC = aC; }
    `);
    gl.compileShader(vs);
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, `
        precision mediump float;
        varying vec3 vC;
        void main() { gl_FragColor = vec4(vC, 1.0); }
    `);
    gl.compileShader(fs);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs);
    gl.linkProgram(prog); gl.useProgram(prog);
    const aP = gl.getAttribLocation(prog, 'aP');
    const aC = gl.getAttribLocation(prog, 'aC');
    const uMVP = gl.getUniformLocation(prog, 'uMVP');

    // Geometry
    const verts = [], cols = [];
    function tri(a,b,c,color) {
        verts.push(...a,...b,...c);
        cols.push(...color,...color,...color);
    }
    function quad(a,b,c,d,color) { tri(a,b,c,color); tri(a,c,d,color); }

    // Colors: 0=Red, 1=Gold, 2=Cyan, 3=Purple
    // Each has top (bright), side-right (medium), side-left (dark)
    const T = [[.90,.02,.02],[.82,.75,.02],[.02,.86,.90],[.42,.02,.72]];
    const M = [[.65,.01,.01],[.58,.52,.01],[.01,.58,.62],[.28,.01,.48]];
    const D = [[.38,.00,.00],[.35,.30,.00],[.00,.34,.38],[.15,.00,.28]];

    function addCube(x, y, z, ci) {
        const h = 0.5, t = T[ci], m = M[ci], d = D[ci];
        const v = (a,b,c) => [x+a, y+b, z+c];
        // +Y top (bright)
        quad(v(-h,h,-h), v(-h,h,h), v(h,h,h), v(h,h,-h), t);
        // -Y bottom (dark)
        quad(v(-h,-h,-h), v(h,-h,-h), v(h,-h,h), v(-h,-h,h), d);
        // -Z back (medium) — visible from iso right
        quad(v(h,-h,-h), v(-h,-h,-h), v(-h,h,-h), v(h,h,-h), m);
        // +Z front (dark)
        quad(v(-h,-h,h), v(h,-h,h), v(h,h,h), v(-h,h,h), d);
        // +X right (medium) — visible from iso right
        quad(v(h,-h,-h), v(h,h,-h), v(h,h,h), v(h,-h,h), m);
        // -X left (dark)
        quad(v(-h,-h,h), v(-h,h,h), v(-h,h,-h), v(-h,-h,-h), d);
    }

    // === Connected path: 3 beams along 3 orthogonal axes ===
    //
    // Beam 1 along +Y:  (0,0,0)→(0,4,0)  — left side going up
    // Beam 2 along +X:  (0,4,0)→(4,4,0)  — top going right
    // Beam 3 along +Z:  (4,4,0)→(4,4,4)  — right side going into screen
    //
    // KEY: from the (1,1,1) camera direction, point (4,4,4)
    // projects to the EXACT same screen position as (0,0,0).
    // This is what creates the impossible closed triangle!

    const N = 4; // 4 steps per beam = 5 cubes including shared corners
    const cubes = [];

    // Beam 1: +Y (left side, going up) — R, Y, C, P, R
    for (let i = 0; i <= N; i++) cubes.push([0, i, 0, i % 4]);

    // Beam 2: +X (top, going right) — skip shared corner, then Y, C, P, R
    for (let i = 1; i <= N; i++) cubes.push([i, N, 0, (N + i) % 4]);

    // Beam 3: +Z (right side, going into screen) — 4 cubes: Y, C, P, R
    // Ends at (N,N,N) so gap = (N,N,N) = perfectly along (1,1,1)
    const beam3Colors = [1, 2, 3, 0]; // Gold, Cyan, Purple, Red
    for (let i = 1; i <= N; i++) cubes.push([N, N, i, beam3Colors[i-1]]);

    // Center on midpoint of (0,0,0) and (N,N,N) — the two overlapping endpoints
    const cx = N/2, cy = N/2, cz = N/2;
    for (const [x,y,z,ci] of cubes) addCube(x-cx, y-cy, z-cz, ci);

    // Buffers
    const vBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const cBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cols), gl.STATIC_DRAW);
    const nVerts = verts.length / 3;

    // Column-major matrices
    function ortho(sz, asp, near, far) {
        const ri = 1/(near-far);
        const w = sz * asp, h = sz;
        return new Float32Array([1/w,0,0,0, 0,1/h,0,0, 0,0,2*ri,0, 0,0,(near+far)*ri,1]);
    }
    function lookAt(e, c, u) {
        let zx=e[0]-c[0],zy=e[1]-c[1],zz=e[2]-c[2];
        let l=Math.sqrt(zx*zx+zy*zy+zz*zz); zx/=l;zy/=l;zz/=l;
        let xx=u[1]*zz-u[2]*zy, xy=u[2]*zx-u[0]*zz, xz=u[0]*zy-u[1]*zx;
        l=Math.sqrt(xx*xx+xy*xy+xz*xz); xx/=l;xy/=l;xz/=l;
        const yx=zy*xz-zz*xy, yy=zz*xx-zx*xz, yz=zx*xy-zy*xx;
        return new Float32Array([
            xx,yx,zx,0, xy,yy,zy,0, xz,yz,zz,0,
            -(xx*e[0]+xy*e[1]+xz*e[2]),
            -(yx*e[0]+yy*e[1]+yz*e[2]),
            -(zx*e[0]+zy*e[1]+zz*e[2]), 1]);
    }
    function mul(a, b) {
        const o=new Float32Array(16);
        for(let c=0;c<4;c++) for(let r=0;r<4;r++)
            o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];
        return o;
    }
    function rotY(a) {
        const c=Math.cos(a),s=Math.sin(a);
        return new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]);
    }
    // Rotate around (1,1,1) axis
    function rot111(a) {
        const c=Math.cos(a),s=Math.sin(a),t=1-c,k=1/Math.sqrt(3),kk=1/3;
        return new Float32Array([
            t*kk+c,     t*kk+k*s,   t*kk-k*s,   0,
            t*kk-k*s,   t*kk+c,     t*kk+k*s,   0,
            t*kk+k*s,   t*kk-k*s,   t*kk+c,     0,
            0,0,0,1]);
    }

    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0.97, 0.97, 0.95, 1);

    // Camera along (4,4,3) — the EXACT direction where the gap between
    // end of beam 3 at (4,4,3) and start of beam 1 at (0,0,0) disappears.
    // Narrow FOV for near-orthographic projection.
    // Camera along (1,1,1) — the standard isometric direction.
    // Gap is now (N,N,N) = N*(1,1,1), exactly along the view → perfect overlap.
    const magicDir = [1, 1, 1];
    const magicLen = Math.sqrt(3);
    const camDist = 25;

    function render() {
        const ang = ((controls.rotateY || 0) * Math.PI) / 180;

        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        const ex = magicDir[0]/magicLen * camDist;
        const ey = magicDir[1]/magicLen * camDist;
        const ez = magicDir[2]/magicLen * camDist;

        // Orthographic projection — no perspective distortion,
        // so points differing only along view direction overlap PERFECTLY
        const mvp = mul(
            ortho(4.5, glCanvas.width/glCanvas.height, 0.1, 100),
            mul(lookAt([ex, ey, ez],[0,0,0],[0,1,0]), rotY(ang))
        );

        gl.useProgram(prog);
        gl.uniformMatrix4fv(uMVP, false, mvp);
        gl.bindBuffer(gl.ARRAY_BUFFER, vBuf);
        gl.enableVertexAttribArray(aP);
        gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, cBuf);
        gl.enableVertexAttribArray(aC);
        gl.vertexAttribPointer(aC, 3, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLES, 0, nVerts);

        ctx.drawImage(glCanvas, 0, 0);
    }

    render();

    return () => {
        gl.deleteBuffer(vBuf); gl.deleteBuffer(cBuf);
        gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs);
    };
};

// --- Penrose Stairs ---
renderers.penroseStairs = (ctx, canvas, controls) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const sz = ((controls.size || 70) / 100) * s * 0.4;

    clear(ctx, canvas);

    const stepsPerSide = 4;
    const colors = ['#4a6fa5', '#5a8fc5', '#3a5a8a', '#6aafdd'];

    // Draw a simplified impossible staircase
    // Outer square with steps on each edge
    const half = sz;
    const stepH = (half * 2) / stepsPerSide * 0.15;
    const depth = sz * 0.15;

    // Draw the four flights of stairs
    for (let side = 0; side < 4; side++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((side * Math.PI) / 2);

        const startX = -half;
        const startY = -half;
        const stepW = (half * 2) / stepsPerSide;

        for (let i = 0; i < stepsPerSide; i++) {
            const x = startX + i * stepW;
            const y = startY - i * stepH;

            // Top face
            ctx.fillStyle = colors[0];
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + stepW, y);
            ctx.lineTo(x + stepW + depth * 0.3, y - depth);
            ctx.lineTo(x + depth * 0.3, y - depth);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#1a1a2e';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Front face
            ctx.fillStyle = colors[side];
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + stepW, y);
            ctx.lineTo(x + stepW, y + depth * 0.6);
            ctx.lineTo(x, y + depth * 0.6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }

        ctx.restore();
    }
};

// --- Impossible Trident ---
renderers.impossibleTrident = (ctx, canvas) => {
    const s = getSize(canvas);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    clear(ctx, canvas);

    const w = s * 0.5;
    const h = s * 0.6;
    const prongW = w * 0.12;
    const gap = w * 0.15;

    ctx.strokeStyle = '#e8e8f0';
    ctx.lineWidth = Math.max(2, s * 0.005);
    ctx.fillStyle = '#2a2a4a';

    const top = cy - h / 2;
    const bot = cy + h / 2;
    const midY = cy;
    const left = cx - w / 2;

    // Three prongs at top
    for (let i = 0; i < 3; i++) {
        const px = left + w * 0.15 + i * (w * 0.3);
        // Round prong top
        ctx.beginPath();
        ctx.arc(px, top + prongW, prongW, Math.PI, 0);
        ctx.lineTo(px + prongW, midY);
        ctx.lineTo(px - prongW, midY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }

    // Two channels at bottom
    for (let i = 0; i < 2; i++) {
        const px = left + w * 0.3 + i * (w * 0.3);
        ctx.fillStyle = '#2a2a4a';
        ctx.fillRect(px - prongW * 1.2, midY, prongW * 2.4, h / 2 - prongW);
        ctx.strokeRect(px - prongW * 1.2, midY, prongW * 2.4, h / 2 - prongW);
    }

    // Bottom bar connecting the two channels
    ctx.fillRect(left + w * 0.3 - prongW * 1.2, bot - prongW * 2, w * 0.3 + prongW * 2.4, prongW * 2);
    ctx.strokeRect(left + w * 0.3 - prongW * 1.2, bot - prongW * 2, w * 0.3 + prongW * 2.4, prongW * 2);
};
}
