<?php
declare(strict_types=1);

/**
 * Partial Banner Identitas Server / Node Mahasiswa — tampilan Lanyard.
 * Kartu ID tergantung pada tali (fisika verlet), bisa diseret; klik membuka GitHub.
 * Kalimat wajib "Anda dilayani oleh laman <nama> (<NIM>)" tetap berupa teks HTML.
 */

if (!defined('MEMBER_NAMA') || !defined('MEMBER_NIM') || !defined('MEMBER_ROUTE')) {
    $identityPath = __DIR__ . '/../../identity.php';
    if (file_exists($identityPath)) {
        require_once $identityPath;
    }
}

$servedNama = defined('MEMBER_NAMA') ? htmlspecialchars((string) MEMBER_NAMA, ENT_QUOTES, 'UTF-8') : 'Unknown Member';
$servedNim = defined('MEMBER_NIM') ? htmlspecialchars((string) MEMBER_NIM, ENT_QUOTES, 'UTF-8') : '000000000000';
$servedRoute = defined('MEMBER_ROUTE') ? htmlspecialchars((string) MEMBER_ROUTE, ENT_QUOTES, 'UTF-8') : 'm0';
$servedKelas = defined('MEMBER_KELAS') ? htmlspecialchars((string) MEMBER_KELAS, ENT_QUOTES, 'UTF-8') : 'IF-48-05';

// Path relatif ke root personal page, karena partial ini dipakai dari / dan dari /app/
$lyRoot = str_replace('\\', '/', (string) realpath(__DIR__ . '/../..'));
$lyDir = str_replace('\\', '/', (string) realpath(dirname($_SERVER['SCRIPT_FILENAME'] ?? __FILE__)));
$lyRel = trim(substr($lyDir, strlen($lyRoot)), '/');
$lyBase = $lyRel === '' ? './' : str_repeat('../', substr_count($lyRel, '/') + 1);
$lyStrapText = str_repeat("{$servedNama} · {$servedRoute} · TEL-U {$servedKelas} · ", 3);
?>
<style>
.ly{position:absolute;top:0;left:0;right:0;height:100vh;overflow:hidden;pointer-events:none;z-index:90}
.ly svg{position:absolute;inset:0;width:100%;height:100%}
.ly-strap{fill:none;stroke:#f2f2ec;stroke-width:20;stroke-linecap:round;filter:drop-shadow(0 0 1px rgba(0,0,0,.55))}
.ly-strap-text{font:700 9px 'JetBrains Mono',monospace;letter-spacing:.2em;fill:#0d0d0d}
.ly-card{position:absolute;left:0;top:0;box-sizing:border-box;width:220px;height:340px;padding:12px;display:flex;flex-direction:column;
  background:#f2f2ec;color:#0d0d0d;border-radius:16px;text-decoration:none;pointer-events:auto;touch-action:none;cursor:grab;
  user-select:none;-webkit-user-select:none;will-change:transform;box-shadow:0 30px 60px -20px rgba(0,0,0,.65),0 0 0 1px rgba(0,0,0,.08)}
.ly-card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:linear-gradient(135deg,rgba(255,255,255,.55) 0%,rgba(255,255,255,0) 40%)}
.ly-card.is-drag{cursor:grabbing}
.ly-card:focus-visible{outline:3px solid #f2f2ec;outline-offset:4px;box-shadow:0 0 0 7px #0d0d0d}
.ly-clip{position:absolute;top:-16px;left:50%;width:28px;height:24px;margin-left:-14px;border-radius:5px;
  background:linear-gradient(#f0f0f0,#8d8d8d);box-shadow:0 2px 4px rgba(0,0,0,.4)}
.ly-slot{align-self:center;width:38px;height:6px;border-radius:3px;background:rgba(0,0,0,.18)}
.ly-head{display:flex;justify-content:space-between;align-items:center;margin:8px 0 8px;font:700 9.5px 'JetBrains Mono',monospace;letter-spacing:.12em}
.ly-dot{display:inline-block;width:7px;height:7px;margin-right:6px;border-radius:50%;background:#0d0d0d;box-shadow:0 0 0 3px rgba(0,0,0,.18)}
.ly-photo{display:block;width:100%;height:150px;object-fit:cover;object-position:50% 32%;border-radius:10px;background:#cfcfc8;pointer-events:none}
.ly-served{margin:10px 0 0;font:500 9.5px/1.35 'JetBrains Mono',monospace;color:#4b4b45}
.ly-served strong{display:block;margin:2px 0;font:700 18px/1.1 'Space Grotesk','Bricolage Grotesque',system-ui,sans-serif;color:#0d0d0d}
.ly-nim{color:#33332e}
.ly-role{margin-top:5px;font:500 10.5px/1.3 system-ui,sans-serif;color:#33332e}
.ly-foot{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:7px;border-top:1px dashed rgba(0,0,0,.2);
  font:700 9.5px 'JetBrains Mono',monospace;letter-spacing:.06em}
.ly-gh{padding:2px 6px;border-radius:4px;background:#0d0d0d;color:#f2f2ec;box-shadow:inset 0 0 0 1px #0d0d0d;transition:background .2s,color .2s}
.ly-card:hover .ly-gh,.ly-card:focus-visible .ly-gh{background:transparent;color:#0d0d0d}
@media (max-width:640px){
  .ly-card{width:170px;height:268px;padding:10px;border-radius:13px}
  .ly-photo{height:104px}
  .ly-served strong{font-size:15px}
  .ly-role{display:none}
}
</style>
<div class="ly" id="ly" role="region" aria-label="Identitas Node Pelayan">
    <svg aria-hidden="true">
        <path id="ly-strap-path" class="ly-strap" d=""/>
        <text class="ly-strap-text" dy="3"><textPath href="#ly-strap-path"><?= $lyStrapText ?></textPath></text>
    </svg>
    <a class="ly-card" href="https://github.com/gln15" target="_blank" rel="noopener noreferrer" draggable="false"
       aria-label="Kartu identitas <?= $servedNama ?>, buka GitHub">
        <span class="ly-clip" aria-hidden="true"></span>
        <span class="ly-slot" aria-hidden="true"></span>
        <span class="ly-head"><span><span class="ly-dot" aria-hidden="true"></span>NODE // <?= $servedRoute ?></span><span>TEL-U</span></span>
        <img class="ly-photo" src="<?= $lyBase ?>images/portrait/glen-full.webp" alt="Foto <?= $servedNama ?>" width="682" height="1024" draggable="false">
        <p class="ly-served">Anda dilayani oleh laman <strong><?= $servedNama ?></strong> (<span class="ly-nim"><?= $servedNim ?></span>)</p>
        <span class="ly-role">Informatics student · Back-end developer &amp; QA tester</span>
        <span class="ly-foot"><span><?= $servedKelas ?></span><span class="ly-gh">GITHUB ↗</span></span>
    </a>
</div>
<script>
(function () {
    var root = document.getElementById('ly'), card = root.querySelector('.ly-card'), strap = root.querySelector('.ly-strap');
    var N = 9, G = 0.55, DAMP = 0.985, ITER = 14, STEP = 1000 / 60;
    var pts = [], L = 0, W = 0, H = 0, drag = null, moved = false, tilt = 0, lastCx = 0, lastT = 0, acc = 0, lastWidth = 0;

    function pt(x, y, w) { return { x: x, y: y, px: x, py: y, w: w }; }

    // Titik 0 = jangkar (w=0, diam), 1..N-1 = tali, N-1 = klip kartu, N = dasar kartu (lebih berat)
    function reset(kick) {
        W = card.offsetWidth; H = card.offsetHeight; lastWidth = innerWidth;
        var ax = root.clientWidth - (innerWidth <= 640 ? 105 : Math.max(150, innerWidth * 0.14));
        var len = Math.min(260, Math.max(110, innerHeight * 0.28));
        L = len / (N - 1); pts = [];
        for (var i = 0; i < N; i++) pts.push(pt(ax, -12 + i * L, i === 0 ? 0 : 1));
        pts[N - 1].w = 0.5;
        pts.push(pt(ax, -12 + len + H, 0.25));
        for (var j = 1; j < pts.length; j++) pts[j].px = pts[j].x - kick * j / pts.length;
        lastCx = ax;
    }

    // Tali hanya menahan tarikan (boleh kendur); badan kartu kaku
    function link(a, b, len, rigid) {
        var dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1e-6, s = a.w + b.w;
        if ((!rigid && d <= len) || !s) return;
        var k = (d - len) / d / s;
        a.x += dx * k * a.w; a.y += dy * k * a.w; b.x -= dx * k * b.w; b.y -= dy * k * b.w;
    }

    function step() {
        for (var i = 1; i < pts.length; i++) {
            var p = pts[i], vx = (p.x - p.px) * DAMP, vy = (p.y - p.py) * DAMP;
            p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + G;
        }
        var T = pts[N - 1], B = pts[N];
        for (var it = 0; it < ITER; it++) {
            for (var k = 0; k < N - 1; k++) link(pts[k], pts[k + 1], L, false);
            link(T, B, H, true);
            if (drag) {
                var ox = drag.x - (T.x + B.x) / 2, oy = drag.y - (T.y + B.y) / 2;
                T.x += ox; T.y += oy; B.x += ox; B.y += oy;
            }
        }
    }

    function render() {
        var T = pts[N - 1], B = pts[N], cx = (T.x + B.x) / 2, cy = (T.y + B.y) / 2;
        tilt += (Math.max(-35, Math.min(35, (cx - lastCx) * 3)) - tilt) * 0.15; lastCx = cx;
        card.style.transform = 'translate3d(' + (cx - W / 2) + 'px,' + (cy - H / 2) + 'px,0) rotate(' +
            (-Math.atan2(B.x - T.x, B.y - T.y)) + 'rad) perspective(800px) rotateY(' + tilt + 'deg)';
        var d = 'M' + pts[0].x + ' ' + pts[0].y;
        for (var i = 1; i < N - 1; i++) {
            var a = pts[i], b = pts[i + 1];
            d += ' Q' + a.x + ' ' + a.y + ' ' + (a.x + b.x) / 2 + ' ' + (a.y + b.y) / 2;
        }
        strap.setAttribute('d', d + ' L' + T.x + ' ' + T.y);
    }

    function frame(t) {
        acc += Math.min(100, t - (lastT || t)); lastT = t;
        while (acc >= STEP) { step(); acc -= STEP; }
        render();
        requestAnimationFrame(frame);
    }

    function local(e) { var r = root.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

    card.addEventListener('pointerdown', function (e) {
        if (e.button !== 0) return;
        e.preventDefault();
        var p = local(e), T = pts[N - 1], B = pts[N];
        drag = { ox: p.x - (T.x + B.x) / 2, oy: p.y - (T.y + B.y) / 2, sx: e.clientX, sy: e.clientY, x: 0, y: 0 };
        drag.x = p.x - drag.ox; drag.y = p.y - drag.oy; moved = false;
        card.setPointerCapture(e.pointerId); card.classList.add('is-drag');
    });
    card.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var p = local(e);
        drag.x = p.x - drag.ox; drag.y = p.y - drag.oy;
        if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 6) moved = true;
    });
    function release() { drag = null; card.classList.remove('is-drag'); }
    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);
    // Seret = mainkan kartu; klik tanpa seret = buka GitHub
    card.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } });
    // Abaikan resize dari address bar mobile (lebar tetap)
    addEventListener('resize', function () { if (innerWidth !== lastWidth) reset(0); });

    reset(matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 22);
    render();
    requestAnimationFrame(frame);
})();
</script>
