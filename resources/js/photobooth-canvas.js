// ============================================================================
// PHOTO STRIP RENDERER — setiap template punya layout, bentuk frame, dan
// ornamen sendiri (bukan satu kerangka dengan warna berbeda).
// ============================================================================

const TAU = Math.PI * 2;

function mulberry(seed) {
    let a = seed >>> 0;
    return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// ---------------------------------------------------------------- shape paths
function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
}

function heartPath(ctx, x, y, w, h) {
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y + h * 0.96);
    ctx.bezierCurveTo(x - w * 0.12, y + h * 0.56, x + w * 0.0, y - h * 0.06, x + w / 2, y + h * 0.3);
    ctx.bezierCurveTo(x + w * 1.0, y - h * 0.06, x + w * 1.12, y + h * 0.56, x + w / 2, y + h * 0.96);
    ctx.closePath();
}

function pathShape(ctx, shape, x, y, w, h, r) {
    if (shape === 'heart') heartPath(ctx, x, y, w, h);
    else roundRectPath(ctx, x, y, w, h, r || 0);
}

function starPath(ctx, r, k) {
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * k, -r * k, r, 0);
    ctx.quadraticCurveTo(r * k, r * k, 0, r);
    ctx.quadraticCurveTo(-r * k, r * k, -r, 0);
    ctx.quadraticCurveTo(-r * k, -r * k, 0, -r);
    ctx.closePath();
}

function star5Path(ctx, r, inner) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
        const rr = i % 2 === 0 ? r : r * inner;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
}

// ------------------------------------------------------------------- gradients
const CHROME_STOPS = [[0, '#ffffff'], [0.18, '#cfd6de'], [0.42, '#7a838e'], [0.52, '#2e343b'], [0.72, '#b9c1cb'], [0.9, '#ffffff'], [1, '#8c95a0']];
const HOLO_STOPS = [[0, '#ffb3e6'], [0.22, '#d3b3ff'], [0.42, '#b3e4ff'], [0.62, '#b8ffe0'], [0.8, '#fff3b0'], [1, '#ffb3e6']];

function grad(ctx, x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    return g;
}
const chromeGrad = (ctx, x0, y0, x1, y1) => grad(ctx, x0, y0, x1, y1, CHROME_STOPS);
const holoGrad = (ctx, x0, y0, x1, y1) => grad(ctx, x0, y0, x1, y1, HOLO_STOPS);

function drawCover(ctx, img, x, y, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const s = Math.max(w / iw, h / ih);
    const sw = w / s, sh = h / s;
    ctx.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, w, h);
}

// ------------------------------------------------------------ slot (1 foto)
// s: {cx,cy,w,h,rot,shape,r,matW,matFill,line:{w,color}}
function drawSlot(ctx, img, s) {
    ctx.save();
    ctx.translate(s.cx, s.cy);
    ctx.rotate(s.rot || 0);
    const x = -s.w / 2, y = -s.h / 2;

    if (s.matW) {
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.35)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 8;
        pathShape(ctx, s.shape, x, y, s.w, s.h, s.r);
        const f = typeof s.matFill === 'function' ? s.matFill(ctx, s.w, s.h) : (s.matFill || '#fff');
        ctx.fillStyle = f;
        ctx.fill();
        ctx.lineJoin = 'round';
        ctx.lineWidth = s.matW * 2;
        ctx.strokeStyle = f;
        ctx.stroke();
        ctx.restore();
    }

    ctx.save();
    pathShape(ctx, s.shape, x, y, s.w, s.h, s.r);
    ctx.clip();
    drawCover(ctx, img, x, y, s.w, s.h);
    const g = ctx.createLinearGradient(x, y, x + s.w, y + s.h);
    g.addColorStop(0, 'rgba(255,255,255,0.16)');
    g.addColorStop(0.45, 'rgba(255,255,255,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.10)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, s.w, s.h);
    ctx.restore();

    if (s.line) {
        pathShape(ctx, s.shape, x, y, s.w, s.h, s.r);
        ctx.lineJoin = 'round';
        ctx.lineWidth = s.line.w;
        ctx.strokeStyle = s.line.color;
        ctx.stroke();
    }
    ctx.restore();
}

// ================================================================ ORNAMEN
function drawSparkle(ctx, cx, cy, r, color, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    starPath(ctx, r, 0.16);
    ctx.fill();
    ctx.restore();
}

function drawChromeStar(ctx, cx, cy, r, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    starPath(ctx, r, 0.24);
    ctx.fillStyle = chromeGrad(ctx, -r, -r, r, r);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#3b4148';
    ctx.stroke();
    starPath(ctx, r * 0.55, 0.3);
    ctx.fillStyle = 'rgba(255,255,255,0.38)';
    ctx.fill();
    ctx.restore();
}

function drawStarSticker(ctx, cx, cy, r, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    star5Path(ctx, r, 0.5);
    ctx.lineJoin = 'round';
    ctx.lineWidth = r * 0.34;
    ctx.strokeStyle = '#f4f5f7';
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = grad(ctx, -r, -r, r, r, [[0, '#f6f8fa'], [0.35, '#bcc4ce'], [0.7, '#6f7782'], [1, '#d9dee4']]);
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(40,46,54,0.7)';
    ctx.stroke();
    ctx.restore();
}

function drawChromeHeart(ctx, cx, cy, s, rot = 0, drips = true) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    if (drips) {
        drawDrip(ctx, -s * 0.18, s * 0.38, s * 0.34, s * 0.13);
        drawDrip(ctx, s * 0.12, s * 0.4, s * 0.2, s * 0.1);
    }
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    heartPath(ctx, -s / 2, -s * 0.46, s, s * 0.92);
    const g = ctx.createRadialGradient(-s * 0.18, -s * 0.2, s * 0.04, 0, 0, s * 0.68);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.25, '#dfe5ec');
    g.addColorStop(0.55, '#8d97a3');
    g.addColorStop(0.8, '#3a4149');
    g.addColorStop(1, '#c5ccd5');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#2f353c';
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.ellipse(-s * 0.22, -s * 0.2, s * 0.12, s * 0.06, -0.6, 0, TAU);
    ctx.fill();
    ctx.restore();
}

function drawDrip(ctx, x, y, len, w) {
    ctx.save();
    const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    [[0, '#7c8590'], [0.3, '#ffffff'], [0.6, '#aab3be'], [1, '#4a525b']].forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g;
    // bentuk tetesan: leher ramping yang melebar jadi bulatan di ujung
    const wn = w * 0.42, bulb = w * 0.72;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.9, y);
    ctx.quadraticCurveTo(x - wn / 2, y + 2, x - wn / 2, y + len * 0.35);
    ctx.lineTo(x - wn / 2, y + len * 0.55);
    ctx.bezierCurveTo(x - wn / 2, y + len * 0.8, x - bulb, y + len * 0.78, x - bulb, y + len);
    ctx.arc(x, y + len, bulb, Math.PI, 0, true);
    ctx.bezierCurveTo(x + bulb, y + len * 0.78, x + wn / 2, y + len * 0.8, x + wn / 2, y + len * 0.55);
    ctx.lineTo(x + wn / 2, y + len * 0.35);
    ctx.quadraticCurveTo(x + wn / 2, y + 2, x + w * 0.9, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.ellipse(x - bulb * 0.3, y + len - bulb * 0.2, bulb * 0.16, bulb * 0.3, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
}

function drawDisco(ctx, cx, cy, r, seed = 3, string = 140) {
    const rnd = mulberry(seed);
    ctx.save();
    if (string) {
        ctx.strokeStyle = '#7d8590';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.lineTo(cx, cy - r - string);
        ctx.stroke();
    }
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#7b838d';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.clip();
    const lat = 9, lon = 14;
    for (let i = 0; i < lat; i++) {
        const p0 = -Math.PI / 2 + (Math.PI * i) / lat;
        const p1 = -Math.PI / 2 + (Math.PI * (i + 1)) / lat;
        for (let j = 0; j < lon; j++) {
            const l0 = -Math.PI / 2 + (Math.PI * j) / lon;
            const l1 = -Math.PI / 2 + (Math.PI * (j + 1)) / lon;
            const pts = [[p0, l0], [p0, l1], [p1, l1], [p1, l0]].map(([p, l]) => [cx + r * Math.cos(p) * Math.sin(l), cy + r * Math.sin(p)]);
            const qx = (pts[0][0] + pts[2][0]) / 2, qy = (pts[0][1] + pts[2][1]) / 2;
            const d = Math.hypot((qx - (cx - r * 0.35)) / r, (qy - (cy - r * 0.35)) / r);
            const v = Math.max(70, Math.min(250, 238 - d * 120 + (rnd() - 0.5) * 80));
            ctx.fillStyle = `rgb(${v | 0},${v | 0},${Math.min(255, v + 8) | 0})`;
            ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1]);
            pts.slice(1).forEach(([px, py]) => ctx.lineTo(px, py));
            ctx.closePath();
            ctx.fill();
            ctx.lineWidth = 0.8;
            ctx.strokeStyle = 'rgba(30,35,40,0.55)';
            ctx.stroke();
        }
    }
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.38, cy - r * 0.4, r * 0.16, r * 0.09, -0.7, 0, TAU);
    ctx.fill();
    ctx.restore();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#3a4149';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.stroke();
    ctx.restore();
}

function drawChain(ctx, x0, y0, x1, y1, sag, count) {
    const cxm = (x0 + x1) / 2, cym = (y0 + y1) / 2 + sag * 2;
    const pt = (t) => [
        (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cxm + t * t * x1,
        (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cym + t * t * y1,
    ];
    for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const [px, py] = pt(t);
        const [ax, ay] = pt(Math.max(0, t - 0.01));
        const [bx, by] = pt(Math.min(1, t + 0.01));
        const ang = Math.atan2(by - ay, bx - ax);
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ang);
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetY = 3;
        ctx.lineWidth = 7;
        ctx.strokeStyle = chromeGrad(ctx, -18, -10, 18, 10);
        ctx.beginPath();
        if (i % 2 === 0) ctx.ellipse(0, 0, 17, 10, 0, 0, TAU);
        else ctx.ellipse(0, 0, 17, 4, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
    }
}

function drawChromeRing(ctx, cx, cy, R, w) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 5;
    ctx.lineWidth = w;
    ctx.strokeStyle = chromeGrad(ctx, cx - R, cy - R, cx + R, cy + R);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = '#2b3138';
    ctx.beginPath(); ctx.arc(cx, cy, R + w / 2, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, R - w / 2, 0, TAU); ctx.stroke();
    ctx.restore();
}

function drawChromeBang(ctx, cx, cy, s, rot) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = chromeGrad(ctx, -16, -90, 16, 50);
    ctx.beginPath();
    ctx.moveTo(-16, -84);
    ctx.quadraticCurveTo(0, -94, 16, -84);
    ctx.lineTo(8, 8);
    ctx.quadraticCurveTo(0, 14, -8, 8);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 40, 15, 0, TAU);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#2f353c';
    ctx.stroke();
    ctx.restore();
}

function drawChromeFlame(ctx, x, baseY, w, h, lean) {
    const tongue = (sc) => {
        const ww = w * sc, hh = h * sc, ln = lean * sc;
        ctx.beginPath();
        ctx.moveTo(x - ww / 2, baseY);
        ctx.bezierCurveTo(x - ww / 2, baseY - hh * 0.3, x - ww * 0.25, baseY - hh * 0.42, x - ww * 0.05 + ln * 0.3, baseY - hh * 0.62);
        ctx.bezierCurveTo(x + ln * 0.2, baseY - hh * 0.78, x + ln * 0.7, baseY - hh * 0.86, x + ln, baseY - hh);
        ctx.bezierCurveTo(x + ln + ww * 0.18, baseY - hh * 0.72, x + ww * 0.5, baseY - hh * 0.5, x + ww / 2, baseY);
        ctx.closePath();
    };
    ctx.save();
    tongue(1);
    ctx.fillStyle = grad(ctx, 0, baseY - h, 0, baseY, [[0, '#ffffff'], [0.4, '#9db6d0'], [0.75, '#dcecfa'], [1, '#7f97b1']]);
    ctx.fill();
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#4f5a66';
    ctx.stroke();
    tongue(0.55);
    ctx.fillStyle = 'rgba(190,225,255,0.75)';
    ctx.fill();
    ctx.restore();
}

function drawBarcode(ctx, x, y, w, h, seed) {
    const rnd = mulberry(seed);
    ctx.fillStyle = '#454c54';
    let cx = x;
    while (cx < x + w) {
        const bw = 1 + Math.floor(rnd() * 4);
        ctx.fillRect(cx, y, bw, h);
        cx += bw + 1 + Math.floor(rnd() * 3);
    }
}

// ---- Holo
function drawHoloHeart(ctx, cx, cy, s, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(120,90,200,0.4)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;
    heartPath(ctx, -s / 2, -s * 0.46, s, s * 0.92);
    ctx.fillStyle = holoGrad(ctx, -s / 2, -s / 2, s / 2, s / 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.ellipse(-s * 0.24, -s * 0.22, s * 0.13, s * 0.07, -0.6, 0, TAU);
    ctx.fill();
    ctx.restore();
}

function drawBlob(ctx, cx, cy, r) {
    ctx.save();
    ctx.shadowColor = 'rgba(120,90,200,0.35)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.05, cx, cy, r);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.3, '#ffc9ee');
    g.addColorStop(0.55, '#c9b8ff');
    g.addColorStop(0.8, '#a8e6ff');
    g.addColorStop(1, '#b9ffe1');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.stroke();
    ctx.restore();
}

function drawCrown(ctx, cx, cy, w, h, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(120,90,200,0.4)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    ctx.beginPath();
    ctx.moveTo(-w / 2, 0);
    ctx.lineTo(-w / 2, -h * 0.65);
    ctx.lineTo(-w / 4, -h * 0.28);
    ctx.lineTo(0, -h);
    ctx.lineTo(w / 4, -h * 0.28);
    ctx.lineTo(w / 2, -h * 0.65);
    ctx.lineTo(w / 2, 0);
    ctx.closePath();
    ctx.fillStyle = holoGrad(ctx, -w / 2, -h, w / 2, 0);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.stroke();
    [[-w / 2, -h * 0.65], [0, -h], [w / 2, -h * 0.65]].forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, h * 0.1, 0, TAU);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
    });
    ctx.restore();
}

function drawFacetStar(ctx, cx, cy, r, rot = 0) {
    const cols = ['#ffd1f0', '#cbb6ff', '#b6ecff', '#f6ffd1', '#ffb7e1', '#a9d4ff', '#e6c8ff', '#c9ffe9'];
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(120,90,200,0.4)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;
    const P = [[0, -r], [r, 0], [0, r], [-r, 0]];
    const k = r * 0.2;
    const M = [[k, -k], [k, k], [-k, k], [-k, -k]];
    let ci = 0;
    for (let i = 0; i < 4; i++) {
        const p = P[i], m = M[i], pn = P[(i + 1) % 4];
        ctx.fillStyle = cols[ci++ % cols.length];
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(p[0], p[1]); ctx.lineTo(m[0], m[1]); ctx.closePath(); ctx.fill();
        ctx.fillStyle = cols[ci++ % cols.length];
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(m[0], m[1]); ctx.lineTo(pn[0], pn[1]); ctx.closePath(); ctx.fill();
    }
    ctx.shadowColor = 'transparent';
    starPath(ctx, r, 0.2);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.stroke();
    ctx.restore();
}

// ---- Leopard
function drawLeopard(ctx, x, y, w, h, seed = 11) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = grad(ctx, x, y, x + w, y + h, [[0, '#dca64e'], [1, '#b8782d']]);
    ctx.fillRect(x, y, w, h);
    const rnd = mulberry(seed);
    const step = 32;
    let row = 0;
    for (let gy = y - step; gy < y + h + step; gy += step * 0.85, row++) {
        for (let gx = x - step; gx < x + w + step; gx += step) {
            const px = gx + (row % 2) * (step / 2) + (rnd() - 0.5) * 10;
            const py = gy + (rnd() - 0.5) * 8;
            const s = 0.75 + rnd() * 0.5;
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(rnd() * TAU);
            ctx.fillStyle = '#9a5f24';
            ctx.beginPath();
            ctx.ellipse(0, 0, 8 * s, 6 * s, 0, 0, TAU);
            ctx.fill();
            ctx.lineCap = 'round';
            ctx.strokeStyle = '#2b1a0b';
            ctx.lineWidth = 3.6 * s;
            ctx.beginPath();
            ctx.ellipse(0, 0, 10.5 * s, 8 * s, 0, 0.5, TAU - 0.6);
            ctx.stroke();
            ctx.restore();
        }
    }
    ctx.restore();
}

// ---- Teks & badge
function drawStarburst(ctx, cx, cy, outerR, innerR, points, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    const step = Math.PI / points;
    for (let i = 0; i < points * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = i * step - Math.PI / 2;
        const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

function drawBubbleText(ctx, text, cx, y, size, fill, stroke, sw, font = 'Michroma, sans-serif') {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = `bold ${size}px ${font}`;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = sw;
    ctx.strokeText(text, cx, y);
    ctx.fillStyle = fill;
    ctx.fillText(text, cx, y);
    ctx.restore();
}

function drawPill(ctx, x, y, w, h, fill, border, bw = 2) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, h / 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (border) { ctx.strokeStyle = border; ctx.lineWidth = bw; ctx.stroke(); }
    ctx.restore();
}

function stamp() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}  ${p(d.getHours())}:${p(d.getMinutes())}`;
}

// ================================================================ TEMPLATES
const accentOf = (o) => ({ 'cyber-violet': '#B98BFF', chrome: '#9AA3AF' }[o.accentName] || '#3FC8F2');

const TEMPLATES = {
    // ------------------------------------------------------------------ 1
    'chrome-chain': {
        label: 'Chrome Chain',
        layout(n, o) {
            const W = 640, fw = 500, fh = 375, gap = 26, top = 175;
            const bottom = o.caption ? 235 : 195;
            const slots = [];
            for (let i = 0; i < n; i++) slots.push({ cx: W / 2, cy: top + fh / 2 + i * (fh + gap), w: fw, h: fh, shape: 'rect', r: 4 });
            return { W, H: top + n * fh + (n - 1) * gap + bottom, slots, bottom };
        },
        render(ctx, L, o, imgs) {
            const { W, H } = L;
            ctx.fillStyle = grad(ctx, 0, 0, W, H, [[0, '#eef1f5'], [0.25, '#b9c0ca'], [0.5, '#f4f6f9'], [0.75, '#9aa3af'], [1, '#e8ecf1']]);
            ctx.fillRect(0, 0, W, H);
            for (let y = 0; y < H; y += 4) {
                ctx.fillStyle = (y / 4) % 2 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.035)';
                ctx.fillRect(0, y, W, 2);
            }
            // rel kiri-kanan
            [0, W - 18].forEach((x) => {
                ctx.fillStyle = grad(ctx, x, 0, x + 18, 0, CHROME_STOPS);
                ctx.fillRect(x, 0, 18, H);
            });
            for (let y = 80; y < H; y += 140) {
                [9, W - 9].forEach((x) => {
                    ctx.fillStyle = '#4a525b';
                    ctx.beginPath(); ctx.arc(x, y, 3.4, 0, TAU); ctx.fill();
                });
            }
            // judul emboss
            ctx.textAlign = 'center';
            ctx.font = 'bold 24px Michroma, sans-serif';
            ctx.fillStyle = '#ffffff';
            ctx.fillText('Y2K PHOTOBOOTH', W / 2 + 1.5, 142.5);
            ctx.fillStyle = '#4a525b';
            ctx.fillText('Y2K PHOTOBOOTH', W / 2, 141);

            L.slots.forEach((s, i) => drawSlot(ctx, imgs[i], {
                ...s, matW: 11,
                matFill: (c, w, h) => chromeGrad(c, -w / 2, -h / 2, w / 2, h / 2),
                line: { w: 2, color: '#2d3339' },
            }));

            // rantai menggantung di atas frame pertama
            drawChain(ctx, -20, 40, W + 20, 40, 58, 22);
            // ornamen besar yang menimpa tepi frame
            const t = L.slots[0].cy - L.slots[0].h / 2;
            drawChromeRing(ctx, 52, t + 95, 34, 14);
            drawChromeStar(ctx, W - 36, t + 72, 30, 0.1);
            drawChromeStar(ctx, W - 28, t + 130, 21, 0.4);
            drawChromeStar(ctx, W - 40, t + 174, 15, 0);
            const mid = L.slots[Math.min(1, L.slots.length - 1)];
            drawChromeBang(ctx, 44, mid.cy + mid.h / 2 - 20, 0.8, -0.16);
            drawChromeStar(ctx, W - 46, mid.cy + mid.h / 2 + 4, 24, -0.2);

            // footer + api
            const yEnd = L.slots[L.slots.length - 1].cy + L.slots[L.slots.length - 1].h / 2;
            let ty = yEnd + 46;
            if (o.caption) {
                drawPill(ctx, W / 2 - 150, ty - 28, 300, 40, '#2c3238', accentOf(o), 2);
                ctx.fillStyle = '#ffffff';
                ctx.font = '600 20px JetBrains Mono, monospace';
                ctx.fillText(o.caption.toUpperCase(), W / 2, ty);
                ty += 40;
            }
            if (o.showTimestamp) {
                ctx.fillStyle = '#4a525b';
                ctx.font = '13px JetBrains Mono, monospace';
                ctx.fillText(stamp(), W / 2, ty);
            }
            drawBarcode(ctx, W - 160, H - 150, 120, 26, 5);
            const rnd = mulberry(9);
            for (let x = -30; x < W + 40; x += 64) drawChromeFlame(ctx, x + 32, H + 6, 78, 70 + rnd() * 40, (rnd() - 0.5) * 34);
            for (let x = 2; x < W + 40; x += 64) drawChromeFlame(ctx, x + 32, H + 6, 70, 52 + rnd() * 26, (rnd() - 0.5) * 28);
        },
    },

    // ------------------------------------------------------------------ 2
    'liquid-heart': {
        label: 'Liquid Heart',
        layout(n, o) {
            const W = 640, fw = 470, fh = 352, gap = 44, top = 150;
            const bottom = o.caption ? 215 : 175;
            const slots = [];
            for (let i = 0; i < n; i++) {
                slots.push({
                    cx: W / 2 + (i % 2 === 0 ? 14 : -14), cy: top + fh / 2 + i * (fh + gap),
                    w: fw, h: fh, shape: 'rect', r: 10, rot: (i % 2 === 0 ? -1 : 1) * 0.04,
                });
            }
            return { W, H: top + n * fh + (n - 1) * gap + bottom, slots };
        },
        render(ctx, L, o, imgs) {
            const { W, H } = L;
            ctx.fillStyle = '#d3d8e1';
            ctx.fillRect(0, 0, W, H);
            // pita cair
            const rnd = mulberry(21);
            const tones = ['rgba(248,250,253,0.8)', 'rgba(140,150,168,0.55)', 'rgba(228,232,240,0.8)', 'rgba(96,106,124,0.45)', 'rgba(250,252,255,0.7)', 'rgba(170,180,198,0.55)'];
            for (let k = 0; k < H / 70 + 2; k++) {
                const y0 = k * 70 - 40, amp = 30 + rnd() * 30, ph = rnd() * TAU, f = 0.006 + rnd() * 0.006;
                ctx.beginPath();
                ctx.moveTo(0, y0);
                for (let x = 0; x <= W; x += 10) ctx.lineTo(x, y0 + Math.sin(x * f + ph) * amp);
                for (let x = W; x >= 0; x -= 10) ctx.lineTo(x, y0 + 60 + Math.sin(x * f * 1.3 + ph + 1) * amp);
                ctx.closePath();
                ctx.fillStyle = tones[k % tones.length];
                ctx.fill();
            }
            // lelehan di tepi atas
            ctx.fillStyle = chromeGrad(ctx, 0, 0, W, 0);
            ctx.fillRect(0, 0, W, 22);
            const r2 = mulberry(4);
            for (let x = 26; x < W; x += 52 + r2() * 20) drawDrip(ctx, x, 14, 20 + r2() * 90, 15 + r2() * 5);

            L.slots.forEach((s, i) => drawSlot(ctx, imgs[i], {
                ...s, matW: 10,
                matFill: (c, w, h) => chromeGrad(c, -w / 2, -h / 2, w / 2, h / 2),
                line: { w: 2, color: '#2d3339' },
            }));

            const s0 = L.slots[0];
            drawDisco(ctx, W - 66, 112, 46, 8, 100);
            drawChromeStar(ctx, 52, s0.cy + s0.h / 2 + 22, 24, 0.2);
            const s1 = L.slots[Math.min(1, L.slots.length - 1)];
            drawChromeHeart(ctx, 58, s1.cy - s1.h / 2 + 54, 86, -0.2, true);
            drawChromeStar(ctx, W - 48, s1.cy + 14, 34, 0.15);
            drawChromeStar(ctx, W - 80, s1.cy + 62, 17, 0);
            const sl = L.slots[L.slots.length - 1];
            drawChromeHeart(ctx, W - 56, sl.cy + sl.h / 2 + 6, 60, 0.25, false);
            drawChromeStar(ctx, 56, sl.cy - 40, 20, -0.3);

            let ty = sl.cy + sl.h / 2 + 62;
            ctx.textAlign = 'center';
            if (o.caption) {
                drawPill(ctx, W / 2 - 150, ty - 28, 300, 40, 'rgba(255,255,255,0.9)', '#2d3339', 2);
                ctx.fillStyle = '#2d3339';
                ctx.font = '600 20px JetBrains Mono, monospace';
                ctx.fillText(o.caption.toUpperCase(), W / 2, ty);
                ty += 42;
            }
            if (o.showTimestamp) {
                ctx.fillStyle = '#3a4149';
                ctx.font = '13px JetBrains Mono, monospace';
                ctx.fillText(stamp(), W / 2, ty);
            }
        },
    },

    // ------------------------------------------------------------------ 3
    'holo-dream': {
        label: 'Holo Dream',
        layout(n, o) {
            const W = 640, fw = 490, fh = 368, gap = 34, top = 135;
            const bottom = o.caption ? 200 : 160;
            const slots = [];
            for (let i = 0; i < n; i++) slots.push({ cx: W / 2, cy: top + fh / 2 + i * (fh + gap), w: fw, h: fh, shape: 'rect', r: 34 });
            return { W, H: top + n * fh + (n - 1) * gap + bottom, slots };
        },
        render(ctx, L, o, imgs) {
            const { W, H } = L;
            ctx.fillStyle = holoGrad(ctx, 0, 0, W, H);
            ctx.fillRect(0, 0, W, H);
            // kilau diagonal
            for (let k = -H; k < W + H; k += 90) {
                ctx.fillStyle = 'rgba(255,255,255,0.14)';
                ctx.beginPath();
                ctx.moveTo(k, 0); ctx.lineTo(k + 40, 0); ctx.lineTo(k + 40 + H * 0.5, H); ctx.lineTo(k + H * 0.5, H);
                ctx.closePath(); ctx.fill();
            }
            [[80, 120, 220, 'rgba(255,170,230,0.45)'], [W - 40, H * 0.4, 260, 'rgba(160,230,255,0.5)'], [60, H * 0.78, 240, 'rgba(210,170,255,0.5)']].forEach(([x, y, r, c]) => {
                const g = ctx.createRadialGradient(x, y, 0, x, y, r);
                g.addColorStop(0, c); g.addColorStop(1, 'rgba(255,255,255,0)');
                ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
            });

            L.slots.forEach((s, i) => drawSlot(ctx, imgs[i], {
                ...s, matW: 10,
                matFill: (c, w, h) => holoGrad(c, -w / 2, -h / 2, w / 2, h / 2),
                line: { w: 3, color: 'rgba(255,255,255,0.95)' },
            }));

            const s0 = L.slots[0];
            const top0 = s0.cy - s0.h / 2;
            drawBlob(ctx, W - 54, 54, 40);
            drawBlob(ctx, W - 112, 96, 26);
            drawBlob(ctx, W - 30, 118, 22);
            drawHoloHeart(ctx, 66, top0 + 8, 128, -0.22);
            drawSparkle(ctx, 140, 60, 14, '#ffffff');
            drawSparkle(ctx, 190, 96, 8, '#ffffff');
            const s1 = L.slots[Math.min(1, L.slots.length - 1)];
            drawCrown(ctx, W - 66, s1.cy - s1.h / 2 + 14, 124, 92, 0.28);
            drawSparkle(ctx, 40, s1.cy + 40, 12, '#ffffff');
            drawHoloHeart(ctx, 44, s1.cy + s1.h / 2 + 10, 40, 0.3);
            const sl = L.slots[L.slots.length - 1];
            drawFacetStar(ctx, 52, H - 80, 92, -0.15);
            drawBlob(ctx, W - 56, H - 70, 30);
            drawSparkle(ctx, W - 110, H - 120, 12, '#ffffff');

            let ty = sl.cy + sl.h / 2 + 58;
            ctx.textAlign = 'center';
            if (o.caption) {
                drawPill(ctx, W / 2 - 150, ty - 28, 300, 40, 'rgba(255,255,255,0.88)', 'rgba(255,255,255,1)', 2);
                ctx.fillStyle = '#5b4a86';
                ctx.font = '600 20px JetBrains Mono, monospace';
                ctx.fillText(o.caption.toUpperCase(), W / 2, ty);
                ty += 42;
            }
            if (o.showTimestamp) {
                ctx.fillStyle = '#5b4a86';
                ctx.font = '13px JetBrains Mono, monospace';
                ctx.fillText(stamp(), W / 2, ty);
            }
        },
    },

    // ------------------------------------------------------------------ 4
    'polka-film': {
        label: 'Polka Film',
        layout(n, o) {
            const W = 480, fw = 368, fh = 276, gap = 14, top = 46;
            const bottom = 190;
            const slots = [];
            for (let i = 0; i < n; i++) slots.push({ cx: W / 2, cy: top + fh / 2 + i * (fh + gap), w: fw, h: fh, shape: 'rect', r: 2 });
            return { W, H: top + n * fh + (n - 1) * gap + bottom, slots };
        },
        render(ctx, L, o, imgs) {
            const { W, H } = L;
            ctx.fillStyle = '#fbfbfb';
            ctx.fillRect(0, 0, W, H);
            const rnd = mulberry(77);
            let row = 0;
            for (let y = -10; y < H + 40; y += 52, row++) {
                for (let x = -10 + (row % 2) * 26; x < W + 40; x += 52) {
                    ctx.fillStyle = '#0a0a0c';
                    ctx.beginPath();
                    ctx.arc(x + (rnd() - 0.5) * 8, y + (rnd() - 0.5) * 8, 8 + rnd() * 8, 0, TAU);
                    ctx.fill();
                }
            }
            L.slots.forEach((s, i) => drawSlot(ctx, imgs[i], { ...s, matW: 7, matFill: '#ffffff', line: { w: 2, color: '#0a0a0c' } }));

            const s0 = L.slots[0];
            drawStarSticker(ctx, W - 34, s0.cy - s0.h / 2 + 16, 36, 0.3);
            const sm = L.slots[Math.min(2, L.slots.length - 1)];
            drawStarSticker(ctx, 32, sm.cy + 8, 28, -0.25);
            const sl = L.slots[L.slots.length - 1];
            drawStarSticker(ctx, W - 40, sl.cy + sl.h / 2 + 10, 24, 0.15);

            // kartu label "newspaper photobooth"
            const cy = sl.cy + sl.h / 2 + 96;
            ctx.save();
            ctx.translate(W / 2, cy);
            ctx.rotate(-0.04);
            ctx.shadowColor = 'rgba(0,0,0,0.3)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetY = 4;
            ctx.fillStyle = '#f4f1ea';
            ctx.fillRect(-150, -52, 300, 104);
            ctx.shadowColor = 'transparent';
            ctx.strokeStyle = '#1b1b1b';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(-144, -46, 288, 92);
            ctx.beginPath(); ctx.moveTo(-144, -28); ctx.lineTo(144, -28); ctx.stroke();
            ctx.textAlign = 'center';
            ctx.fillStyle = '#1b1b1b';
            ctx.font = '600 9px JetBrains Mono, monospace';
            ctx.fillText('THE DAILY FRAME  ·  VOL. 01', 0, -34);
            ctx.font = 'bold 26px Georgia, "Times New Roman", serif';
            ctx.fillText('PHOTOBOOTH', 0, -4);
            ctx.font = 'italic 12px Georgia, serif';
            ctx.fillText(o.caption ? `"${o.caption}"` : 'keepsake of perfect moments', 0, 16);
            if (o.showTimestamp) {
                ctx.font = '10px JetBrains Mono, monospace';
                ctx.fillText(stamp(), 0, 34);
            }
            ctx.restore();
        },
    },

    // ------------------------------------------------------------------ 5
    'leopard-grid': {
        label: 'Leopard Grid',
        layout(n, o) {
            const W = 900, fw = 330, fh = 248, gap = 18, pad = 46, top = 78;
            const px = (W - (2 * fw + gap + 2 * pad)) / 2;
            const panel = { x: px, y: top, w: 2 * fw + gap + 2 * pad, h: 2 * fh + gap + 2 * pad };
            const slots = [];
            for (let i = 0; i < 4; i++) {
                const col = i % 2, row = Math.floor(i / 2);
                slots.push({
                    cx: panel.x + pad + fw / 2 + col * (fw + gap),
                    cy: panel.y + pad + fh / 2 + row * (fh + gap),
                    w: fw, h: fh, shape: 'rect', r: 3,
                });
            }
            return { W, H: top + panel.h + (o.caption ? 190 : 160), slots, panel, n };
        },
        render(ctx, L, o, imgs) {
            const { W, H, panel } = L;
            ctx.fillStyle = '#09090a';
            ctx.fillRect(0, 0, W, H);
            const rnd = mulberry(13);
            for (let i = 0; i < 160; i++) {
                ctx.fillStyle = `rgba(255,255,255,${0.05 + rnd() * 0.12})`;
                ctx.fillRect(rnd() * W, rnd() * H, 1.5, 1.5);
            }
            const pcx = panel.x + panel.w / 2, pcy = panel.y + panel.h / 2;
            ctx.save();
            ctx.translate(pcx, pcy);
            ctx.rotate(-0.028);
            ctx.translate(-pcx, -pcy);
            ctx.save();
            ctx.shadowColor = 'rgba(0,0,0,0.7)';
            ctx.shadowBlur = 28;
            ctx.shadowOffsetY = 14;
            ctx.fillStyle = '#b8782d';
            ctx.fillRect(panel.x, panel.y, panel.w, panel.h);
            ctx.restore();
            drawLeopard(ctx, panel.x, panel.y, panel.w, panel.h, 31);
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(255,240,210,0.5)';
            ctx.strokeRect(panel.x + 10, panel.y + 10, panel.w - 20, panel.h - 20);

            L.slots.forEach((s, i) => {
                if (i < imgs.length) {
                    drawSlot(ctx, imgs[i], { ...s, matW: 6, matFill: '#fbfaf6', line: { w: 1.5, color: 'rgba(0,0,0,0.5)' } });
                } else {
                    // sel ke-4 (saat 3 foto): kartu newspaper
                    ctx.save();
                    ctx.translate(s.cx, s.cy);
                    ctx.fillStyle = '#f4f1ea';
                    ctx.shadowColor = 'rgba(0,0,0,0.35)';
                    ctx.shadowBlur = 12;
                    ctx.fillRect(-s.w / 2, -s.h / 2, s.w, s.h);
                    ctx.shadowColor = 'transparent';
                    ctx.strokeStyle = '#1b1b1b';
                    ctx.lineWidth = 2;
                    ctx.strokeRect(-s.w / 2 + 12, -s.h / 2 + 12, s.w - 24, s.h - 24);
                    ctx.beginPath(); ctx.moveTo(-s.w / 2 + 12, -s.h / 2 + 44); ctx.lineTo(s.w / 2 - 12, -s.h / 2 + 44); ctx.stroke();
                    ctx.textAlign = 'center';
                    ctx.fillStyle = '#1b1b1b';
                    ctx.font = '600 11px JetBrains Mono, monospace';
                    ctx.fillText('THE DAILY FRAME  ·  VOL. 01', 0, -s.h / 2 + 34);
                    ctx.font = 'bold 40px Georgia, "Times New Roman", serif';
                    ctx.fillText('PHOTOBOOTH', 0, 6);
                    ctx.font = 'italic 16px Georgia, serif';
                    ctx.fillText('keepsake of perfect moments', 0, 38);
                    ctx.restore();
                }
            });
            // selotip
            [[panel.x + 30, panel.y + 6, -0.5], [panel.x + panel.w - 30, panel.y + 6, 0.5], [panel.x + 30, panel.y + panel.h - 6, 0.45], [panel.x + panel.w - 30, panel.y + panel.h - 6, -0.45]].forEach(([x, y, a]) => {
                ctx.save();
                ctx.translate(x, y); ctx.rotate(a);
                ctx.fillStyle = 'rgba(235,225,200,0.82)';
                ctx.fillRect(-42, -13, 84, 26);
                ctx.restore();
            });
            ctx.restore();

            drawStarSticker(ctx, W - 74, panel.y + 6, 50, 0.35);
            drawStarSticker(ctx, 64, panel.y + panel.h - 8, 40, -0.3);
            drawStarSticker(ctx, W - 110, panel.y + panel.h + 24, 28, 0.2);

            let ty = panel.y + panel.h + 66;
            ctx.textAlign = 'center';
            if (o.caption) {
                ctx.fillStyle = '#ffffff';
                ctx.font = '600 26px JetBrains Mono, monospace';
                ctx.fillText(o.caption.toUpperCase(), W / 2, ty);
                ty += 40;
            }
            if (o.showTimestamp) {
                ctx.fillStyle = '#9aa1ac';
                ctx.font = '14px JetBrains Mono, monospace';
                ctx.fillText(stamp(), W / 2, ty);
            }
        },
    },

    // ------------------------------------------------------------------ 6
    'pink-heart': {
        label: 'Pink Heart',
        layout(n, o) {
            const W = 640, rowH = 330, gap = 36, top = 178;
            const bottom = 230;
            const slots = [];
            for (let i = 0; i < n; i++) {
                const heart = i % 2 === 1;
                slots.push({
                    cx: W / 2, cy: top + rowH / 2 + i * (rowH + gap),
                    w: heart ? 388 : 440, h: rowH, shape: heart ? 'heart' : 'rect', r: 30,
                });
            }
            return { W, H: top + n * rowH + (n - 1) * gap + bottom, slots };
        },
        render(ctx, L, o, imgs) {
            const { W, H } = L;
            const cell = 40;
            for (let y = 0; y < H; y += cell) {
                for (let x = 0; x < W; x += cell) {
                    ctx.fillStyle = ((x / cell + y / cell) % 2 === 0) ? '#ff4fa3' : '#16101a';
                    ctx.fillRect(x, y, cell, cell);
                }
            }
            ctx.lineWidth = 14;
            ctx.strokeStyle = '#ffffff';
            roundRectPath(ctx, 7, 7, W - 14, H - 14, 28);
            ctx.stroke();

            drawBubbleText(ctx, 'PHOTOBOOTH', W / 2, 96, 44, '#ff2e88', '#ffffff', 14);
            drawBubbleText(ctx, 'Y2K  STRIP', W / 2, 142, 22, '#ffd84d', '#16101a', 8);

            L.slots.forEach((s, i) => drawSlot(ctx, imgs[i], {
                ...s, matW: 11, matFill: '#ffffff',
                line: { w: 3, color: '#ff2e88' },
            }));

            // ornamen
            drawStarburst(ctx, W - 66, 76, 52, 33, 14, '#ffffff');
            drawStarburst(ctx, W - 66, 76, 45, 29, 14, '#ffd84d');
            ctx.textAlign = 'center';
            ctx.fillStyle = '#b3115c';
            ctx.font = 'bold 20px Michroma, sans-serif';
            ctx.fillText('Y2K', W - 66, 83);
            const hearts = [[48, 70, 34, '#ffffff'], [92, 120, 20, '#ffd84d'], [38, 168, 18, '#ffffff']];
            hearts.forEach(([x, y, s, c]) => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 6; ctx.fillStyle = c; heartPath(ctx, x - s / 2, y, s, s * 0.9); ctx.fill(); ctx.restore(); });
            const s1 = L.slots[Math.min(1, L.slots.length - 1)];
            drawSparkle(ctx, 42, L.slots[0].cy + L.slots[0].h / 2 + 18, 18, '#ffffff', 0.2);
            drawSparkle(ctx, W - 40, L.slots[0].cy + L.slots[0].h / 2 + 20, 24, '#ffd84d', 0.1);
            drawSparkle(ctx, 34, s1.cy, 20, '#ffffff', 0);
            drawSparkle(ctx, W - 36, s1.cy + 40, 18, '#ffffff', 0);
            const sl = L.slots[L.slots.length - 1];

            // banner "Text here"
            const by = sl.cy + sl.h / 2 + 42;
            ctx.save();
            ctx.shadowColor = 'rgba(0,0,0,0.4)';
            ctx.shadowBlur = 10;
            drawPill(ctx, W / 2 - 230, by, 460, 78, '#ff2e88', '#ffffff', 6);
            ctx.restore();
            drawBubbleText(ctx, (o.caption || 'SAY CHEESE!').toUpperCase(), W / 2, by + 52, 28, '#ffffff', '#b3115c', 8, 'Michroma, sans-serif');
            if (o.showTimestamp) {
                drawPill(ctx, W / 2 - 110, by + 100, 220, 30, '#ffffff', null);
                ctx.fillStyle = '#b3115c';
                ctx.font = '13px JetBrains Mono, monospace';
                ctx.textAlign = 'center';
                ctx.fillText(stamp(), W / 2, by + 120);
            }
            drawSparkle(ctx, 70, by + 38, 22, '#ffd84d');
            drawSparkle(ctx, W - 70, by + 38, 22, '#ffffff');
            ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 6; ctx.fillStyle = '#ffffff'; heartPath(ctx, 38, by + 96, 30, 27); ctx.fill(); heartPath(ctx, W - 68, by + 100, 24, 22); ctx.fill(); ctx.restore();
        },
    },
};

const TEMPLATE_LIST = Object.entries(TEMPLATES).map(([id, t]) => ({ id, label: t.label }));

// ---------------------------------------------------------------- pipeline
const _imgCache = new Map();
function loadImage(src) {
    if (_imgCache.has(src)) return _imgCache.get(src);
    const p = new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => reject(new Error('Gagal memuat gambar.'));
        im.src = src;
    });
    _imgCache.set(src, p);
    if (_imgCache.size > 24) _imgCache.delete(_imgCache.keys().next().value);
    return p;
}

let _fontsReady = null;
function ensureFonts() {
    if (!_fontsReady) {
        _fontsReady = Promise.all([
            document.fonts?.load('bold 24px Michroma'),
            document.fonts?.load('600 20px "JetBrains Mono"'),
        ].filter(Boolean)).catch(() => {});
    }
    return _fontsReady;
}

// opts: {caption, showTimestamp, accentName}. scale: pengali ukuran logis.
function renderStrip(styleId, imgs, opts, scale = 1) {
    const tpl = TEMPLATES[styleId] || TEMPLATES['chrome-chain'];
    const n = Math.min(imgs.length, 4);
    const o = { ...opts, n, caption: (opts.caption || '').trim() };
    const L = tpl.layout(n, o);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(L.W * scale);
    canvas.height = Math.round(L.H * scale);
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.textAlign = 'center';
    tpl.render(ctx, L, o, imgs.slice(0, n));
    return canvas;
}

// ============================================================== ALPINE
let _previewTimer = null;
let _thumbTimer = null;

document.addEventListener('alpine:init', () => {
    Alpine.data('photobooth', () => ({
        stream: null,
        countdown: 0,
        isCapturing: false,
        cameraGranted: false,
        cameraError: null,
        isLoadingCamera: false,
        isExporting: false,
        photoFilter: 'none',
        showTimestamp: true,
        frames: [],
        localStripUrl: null,
        maxFrames: 3,
        downloadStatus: '',
        previewUrl: '',
        thumbs: {},

        frameCatalog: TEMPLATE_LIST,

        filterCatalog: [
            { id: 'none', label: 'Original' },
            { id: 'digicam', label: 'Digicam' },
            { id: 'dreamy', label: 'Dreamy' },
            { id: 'monochrome', label: 'Mono' },
            { id: 'lofi', label: 'Lofi' },
            { id: 'neon', label: 'Neon' },
        ],

        filterMeta: {
            none: { label: 'Original', cssFilter: 'none' },
            digicam: {
                label: 'Digicam',
                cssFilter: 'contrast(1.28) brightness(1.1) saturate(1.3)',
                blend: 'screen', opacity: 0.12, flatColor: 'rgba(255,255,255,1)',
            },
            dreamy: {
                label: 'Dreamy',
                cssFilter: 'brightness(1.16) contrast(0.86) saturate(1.18) blur(0.5px)',
                blend: 'soft-light', opacity: 0.38,
                gradientStops: [[0, 'rgba(255,214,240,1)'], [1, 'rgba(216,196,255,1)']],
            },
            monochrome: { label: 'Mono', cssFilter: 'grayscale(1) contrast(1.2) brightness(1.05)' },
            lofi: {
                label: 'Lofi',
                cssFilter: 'sepia(0.35) contrast(1.05) brightness(0.93) saturate(0.72)',
                blend: 'soft-light', opacity: 0.32,
                gradientStops: [[0, 'rgba(255,196,120,1)'], [1, 'rgba(150,100,55,1)']],
            },
            neon: {
                label: 'Neon',
                cssFilter: 'contrast(1.28) saturate(1.55) brightness(1.06)',
                blend: 'screen', opacity: 0.34,
                gradientStops: [[0, 'rgba(94,225,255,1)'], [1, 'rgba(185,139,255,1)']],
            },
        },

        getFilterCss(name = this.photoFilter) {
            return this.filterMeta[name]?.cssFilter || 'none';
        },

        getFilterOverlayStyle(name = this.photoFilter) {
            const def = this.filterMeta[name];
            if (!def || !def.blend) return { opacity: 0 };
            const background = def.gradientStops
                ? `linear-gradient(135deg, ${def.gradientStops.map(([o, c]) => `${c} ${o * 100}%`).join(', ')})`
                : def.flatColor;
            return { background, mixBlendMode: def.blend, opacity: def.opacity };
        },

        applyFilterOverlay(ctx, width, height, name = this.photoFilter) {
            const def = this.filterMeta[name];
            if (!def || !def.blend) return;
            ctx.save();
            ctx.globalAlpha = def.opacity ?? 1;
            ctx.globalCompositeOperation = def.blend;
            if (def.gradientStops) {
                const g = ctx.createLinearGradient(0, 0, width, height);
                def.gradientStops.forEach(([o, c]) => g.addColorStop(o, c));
                ctx.fillStyle = g;
            } else {
                ctx.fillStyle = def.flatColor;
            }
            ctx.fillRect(0, 0, width, height);
            ctx.restore();
        },

        // ------------------------------------------------ preview & thumbnail
        // timer disimpan di luar state reaktif supaya x-effect tidak looping
        schedulePreview() {
            clearTimeout(_previewTimer);
            _previewTimer = setTimeout(() => this.refreshPreview(), 140);
        },
        scheduleThumbs() {
            clearTimeout(_thumbTimer);
            _thumbTimer = setTimeout(() => this.refreshThumbs(), 220);
        },
        stripOpts() {
            return {
                caption: this.$wire.caption || '',
                showTimestamp: this.showTimestamp,
                accentName: this.$wire.accentColor,
            };
        },
        async refreshPreview() {
            if (!this.frames.length) return;
            try {
                await ensureFonts();
                const imgs = await Promise.all(this.frames.map(loadImage));
                const c = renderStrip(this.$wire.frameStyle, imgs, this.stripOpts(), 0.5);
                this.previewUrl = c.toDataURL('image/jpeg', 0.82);
            } catch (e) { console.warn('preview gagal', e); }
        },
        async refreshThumbs() {
            if (!this.frames.length) return;
            try {
                await ensureFonts();
                const imgs = await Promise.all(this.frames.map(loadImage));
                const next = {};
                TEMPLATE_LIST.forEach(({ id }) => {
                    next[id] = renderStrip(id, imgs, { caption: '', showTimestamp: false, accentName: this.$wire.accentColor }, 0.16).toDataURL('image/jpeg', 0.7);
                });
                this.thumbs = next;
            } catch (e) { console.warn('thumb gagal', e); }
        },

        // ---------------------------------------------------------- kamera
        async initCamera() {
            if (this.isLoadingCamera) return;
            this.cameraError = null;
            this.cameraGranted = false;
            this.isLoadingCamera = true;

            this.stopCamera();
            await new Promise(r => setTimeout(r, 1000));

            if (!navigator.mediaDevices?.getUserMedia) {
                this.cameraError = 'Browser tidak mendukung akses kamera.';
                this.isLoadingCamera = false;
                return;
            }

            try {
                let rawStream;
                const constraints = { video: { facingMode: 'user' }, audio: false };
                try {
                    rawStream = await navigator.mediaDevices.getUserMedia(constraints);
                } catch (err) {
                    if (err.name === 'AbortError' || err.name === 'NotReadableError') {
                        await new Promise(r => setTimeout(r, 1500));
                        rawStream = await navigator.mediaDevices.getUserMedia(constraints);
                    } else if (err.name === 'OverconstrainedError') {
                        rawStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
                    } else {
                        throw err;
                    }
                }
                this.stream = rawStream;
                this.cameraGranted = true;
                this.isLoadingCamera = false;
                this.attachStreamWithRetry();
            } catch (err) {
                let msg = 'Gagal memuat kamera: ';
                if (err.name === 'AbortError' || err.name === 'NotReadableError') msg += 'Kamera macet/terkunci. REFRESH halaman (F5) dan coba lagi.';
                else if (err.name === 'NotAllowedError') msg += 'Izin kamera ditolak.';
                else if (err.name === 'NotFoundError') msg += 'Perangkat ini tidak memiliki kamera.';
                else msg += err.message;
                this.cameraError = msg;
                this.cameraGranted = false;
                this.isLoadingCamera = false;
            }
        },

        attachStreamWithRetry(attempt = 0) {
            const video = this.$refs.video || this.$el?.querySelector('video') || document.querySelector('[data-photobooth-video]');
            if (!video) {
                if (attempt < 60) { setTimeout(() => this.attachStreamWithRetry(attempt + 1), 50); return; }
                this.cameraError = 'Preview kamera gagal dimuat. Refresh halaman.';
                this.cameraGranted = false;
                return;
            }
            if (!this.stream) return;
            video.srcObject = Alpine.raw(this.stream);
            video.play().catch(e => console.warn('[camera] play error:', e));
        },

        stopCamera() {
            if (this.stream) {
                this.stream.getTracks().forEach(t => { t.stop(); t.enabled = false; });
                this.stream = null;
            }
            document.querySelectorAll('video').forEach(v => {
                if (v.srcObject) { v.srcObject.getTracks().forEach(t => t.stop()); v.srcObject = null; }
            });
            this.cameraGranted = false;
        },

        startCaptureSequence(total) {
            this.maxFrames = total;
            this.frames = [];
            this.previewUrl = '';
            this.thumbs = {};
            this.captureNextFrame();
        },

        captureNextFrame() {
            if (this.frames.length >= this.maxFrames) {
                this.stopCamera();
                this.$wire.set('step', 3);
                return;
            }
            this.countdown = 3;
            this.isCapturing = true;
            const timer = setInterval(() => {
                this.countdown--;
                if (this.countdown <= 0) {
                    clearInterval(timer);
                    this.takeSnap();
                    this.isCapturing = false;
                    setTimeout(() => this.captureNextFrame(), 1000);
                }
            }, 1000);
        },

        takeSnap() {
            const video = this.$refs.video || this.$el?.querySelector('video') || document.querySelector('[data-photobooth-video]');
            if (!video) return;
            const maxWidth = 900;
            const vw = video.videoWidth || 640, vh = video.videoHeight || 480;
            const scale = Math.min(1, maxWidth / vw);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(vw * scale);
            canvas.height = Math.round(vh * scale);
            const ctx = canvas.getContext('2d');
            ctx.save();
            ctx.translate(canvas.width, 0);
            ctx.scale(-1, 1);
            ctx.filter = this.getFilterCss();
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            ctx.restore();
            ctx.filter = 'none';
            this.applyFilterOverlay(ctx, canvas.width, canvas.height);
            this.frames.push(canvas.toDataURL('image/jpeg', 0.9));
        },

        // ---------------------------------------------------------- export
        async renderFinalStrip() {
            this.isExporting = true;
            try {
                if (!this.frames.length) throw new Error('Tidak ada foto yang tertangkap.');
                await ensureFonts();
                const imgs = await Promise.all(this.frames.map(loadImage));
                const style = this.$wire.frameStyle;
                const baseW = 640;
                // target ~1000px lebar; leopard-grid & polka punya lebar logis berbeda
                const probe = (TEMPLATES[style] || TEMPLATES['chrome-chain']).layout(Math.min(imgs.length, 4), { caption: this.$wire.caption || '' });
                const scale = Math.min(2.2, 1000 / (probe.W || baseW));
                const canvas = renderStrip(style, imgs, this.stripOpts(), scale);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
                this.localStripUrl = dataUrl;
                this.downloadStatus = '';
                console.log('Payload:', Math.round(dataUrl.length / 1024), 'KB', canvas.width + 'x' + canvas.height);

                await this.$wire.saveTemporaryStrip(dataUrl);
                if (this.$wire.step !== 5) await this.$wire.set('step', 5);
            } catch (e) {
                console.error('RENDER ERROR:', e);
                alert('Gagal merender strip foto: ' + e.message);
            } finally {
                this.isExporting = false;
            }
        },

        // -------------------------------------------------- download & share
        async getStripBlob() {
            const url = this.localStripUrl || this.$wire.finalStripUrl;
            if (!url) throw new Error('Gambar belum tersedia. Silakan export dulu.');
            if (url.startsWith('data:')) {
                const [header, b64] = url.split(',');
                const mime = header.match(/:(.*?);/)?.[1] || 'image/jpeg';
                const bin = atob(b64);
                const bytes = new Uint8Array(bin.length);
                for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                return new Blob([bytes], { type: mime });
            }
            const res = await fetch(url);
            if (!res.ok) throw new Error('Server mengembalikan status ' + res.status);
            return await res.blob();
        },

        async downloadStrip() {
            this.downloadStatus = 'Menyiapkan file...';
            try {
                const blob = await this.getStripBlob();
                const objectUrl = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = objectUrl;
                a.download = `photobooth-y2k-${Date.now()}.jpg`;
                a.rel = 'noopener';
                a.style.display = 'none';
                document.body.appendChild(a);
                a.click();
                setTimeout(() => { a.remove(); URL.revokeObjectURL(objectUrl); }, 4000);
                this.downloadStatus = 'Unduhan dimulai — cek folder Downloads. Jika tidak muncul (iPhone/Safari), pakai tombol "Share / Simpan ke Foto".';
            } catch (e) {
                console.error('Download gagal:', e);
                this.downloadStatus = 'Gagal mengunduh: ' + e.message + '. Coba tombol "Share / Simpan ke Foto".';
            }
        },

        async shareStrip() {
            this.downloadStatus = 'Membuka menu share...';
            try {
                const blob = await this.getStripBlob();
                const file = new File([blob], `photobooth-y2k-${Date.now()}.jpg`, { type: blob.type || 'image/jpeg' });
                if (!navigator.canShare || !navigator.canShare({ files: [file] })) {
                    this.downloadStatus = 'Browser ini belum mendukung Share file. Gunakan tombol Download, atau tekan-tahan gambar lalu pilih Simpan.';
                    return;
                }
                await navigator.share({ files: [file], title: 'Y2K Photobooth Strip' });
                this.downloadStatus = 'Berhasil — pilih "Simpan Gambar" / "Save Image" di menu share.';
            } catch (e) {
                if (e.name === 'AbortError') { this.downloadStatus = ''; return; }
                console.error('Share gagal:', e);
                this.downloadStatus = 'Share gagal: ' + e.message + '. Coba tombol Download.';
            }
        },
    }));
});