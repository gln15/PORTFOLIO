<?php
declare(strict_types=1);

/**
 * Aplikasi Bersama (Kelompok) - Starter & Placeholder Slot
 * Proyek: Personal Page dan Aplikasi Bersama (Pra-UTS Komputasi Awan)
 * 
 * File ini merupakan titik masuk (entry point) aplikasi bersama yang berada di folder `app/`.
 * Routing dari personal page telah terhubung ke file ini baik via iframe embed (?embed=1)
 * maupun tampilan mandiri.
 */

// Muat identitas lokal mahasiswa
$identityPath = __DIR__ . '/../identity.php';
if (file_exists($identityPath)) {
    require_once $identityPath;
}

$servedNama   = defined('MEMBER_NAMA') ? (string) MEMBER_NAMA : 'Glen David Hadiono';
$servedNim    = defined('MEMBER_NIM') ? (string) MEMBER_NIM : '103012400106';
$servedRoute  = defined('MEMBER_ROUTE') ? (string) MEMBER_ROUTE : 'm1';
$servedProdi  = defined('MEMBER_PRODI') ? (string) MEMBER_PRODI : 'S1 Informatika - Telkom University';
$servedKelas  = defined('MEMBER_KELAS') ? (string) MEMBER_KELAS : 'IF-48-05';

$isEmbed = isset($_GET['embed']) && $_GET['embed'] === '1';
?>
<!DOCTYPE html>
<html lang="id" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Aplikasi Bersama (Slot Terdistribusi) · Node <?= htmlspecialchars($servedRoute, ENT_QUOTES, 'UTF-8') ?></title>
    <link rel="icon" type="image/png" href="../favicon.png">
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,300..700&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../styles/main.css">

    <style>
        :root {
            --app-bg: #0c0d0e;
            --app-surface: #141618;
            --app-border: rgba(255, 255, 255, 0.08);
            --app-accent: #3b82f6;
            --app-accent-glow: rgba(59, 130, 246, 0.2);
            --app-text: #f3f4f6;
            --app-muted: #9ca3af;
        }

        body.app-body {
            background-color: var(--app-bg);
            color: var(--app-text);
            font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 0;
            padding: <?= $isEmbed ? '18px' : '0' ?>;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            box-sizing: border-box;
        }

        .app-container {
            width: 100%;
            max-width: <?= $isEmbed ? '100%' : '880px' ?>;
            margin: <?= $isEmbed ? '0' : '40px auto 60px' ?>;
            padding: <?= $isEmbed ? '0' : '0 20px' ?>;
            box-sizing: border-box;
        }

        .app-card {
            background: var(--app-surface);
            border: 1px solid var(--app-border);
            border-radius: 14px;
            padding: <?= $isEmbed ? '24px 20px' : '36px 32px' ?>;
            box-shadow: 0 10px 30px rgba(0,0,0,0.35);
            position: relative;
            overflow: hidden;
        }

        .app-card::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: linear-gradient(90deg, #3b82f6, #10b981, #6366f1);
        }

        .badge-slot {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: rgba(59, 130, 246, 0.12);
            color: #60a5fa;
            border: 1px solid rgba(59, 130, 246, 0.3);
            border-radius: 999px;
            padding: 5px 12px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            margin-bottom: 16px;
        }

        .badge-slot .dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background-color: #3b82f6;
            box-shadow: 0 0 8px #3b82f6;
            animation: pulse-dot 2s infinite ease-in-out;
        }

        @keyframes pulse-dot {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(0.85); }
        }

        h1.app-title {
            font-size: clamp(20px, 3vw, 28px);
            font-weight: 700;
            margin: 0 0 10px;
            color: #ffffff;
            letter-spacing: -0.02em;
        }

        p.app-desc {
            color: var(--app-muted);
            font-size: 15px;
            line-height: 1.6;
            margin: 0 0 24px;
        }

        .app-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 14px;
            margin: 24px 0;
        }

        .info-box {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: 10px;
            padding: 14px 16px;
        }

        .info-box .label {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #6b7280;
            margin-bottom: 4px;
        }

        .info-box .value {
            font-size: 14px;
            font-weight: 600;
            color: #e5e7eb;
            font-family: 'JetBrains Mono', monospace;
        }

        .checklist {
            background: rgba(16, 185, 129, 0.05);
            border: 1px solid rgba(16, 185, 129, 0.2);
            border-radius: 10px;
            padding: 16px 20px;
            margin-top: 24px;
        }

        .checklist h3 {
            margin: 0 0 10px;
            font-size: 14px;
            color: #34d399;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .checklist ul {
            margin: 0;
            padding-left: 20px;
            color: #d1d5db;
            font-size: 13px;
            line-height: 1.65;
        }

        .checklist li code {
            background: rgba(255, 255, 255, 0.08);
            padding: 2px 6px;
            border-radius: 4px;
            color: #93c5fd;
            font-family: 'JetBrains Mono', monospace;
            font-size: 12px;
        }

        .app-actions {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-top: 28px;
            flex-wrap: wrap;
        }

        .btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 9px 18px;
            border-radius: 8px;
            font-size: 13px;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.2s ease;
            cursor: pointer;
        }

        .btn-primary {
            background: #2563eb;
            color: #ffffff;
            border: 1px solid #3b82f6;
        }
        .btn-primary:hover {
            background: #1d4ed8;
            box-shadow: 0 4px 14px rgba(37, 99, 235, 0.4);
        }

        .btn-outline {
            background: transparent;
            color: #d1d5db;
            border: 1px solid rgba(255, 255, 255, 0.15);
        }
        .btn-outline:hover {
            background: rgba(255, 255, 255, 0.06);
            color: #ffffff;
        }

        /* Banner identitas include */
        .served-by-banner {
            margin-bottom: 20px;
        }
    </style>
</head>
<body class="app-body">

    <?php if (!$isEmbed): ?>
        <!-- Banner Identitas Wajib (Halaman Mandiri) -->
        <?php 
        if (file_exists(__DIR__ . '/partials/served_by.php')) {
            require_once __DIR__ . '/partials/served_by.php';
        }
        ?>
    <?php endif; ?>

    <main class="app-container">
        <section class="app-card">
            <div class="badge-slot">
                <span class="dot"></span>
                <span>Slot Routing Aplikasi Bersama</span>
            </div>

            <h1 class="app-title">Aplikasi Bersama Kelompok (Pra-UTS)</h1>
            <p class="app-desc">
                Direktori <code>app/</code> ini merupakan ruang kerja terisolasi untuk aplikasi bersama kelompok. Seluruh routing, tautan navigasi, dan frame embed dari <strong>Personal Page</strong> telah terkonfigurasi secara relatif menuju endpoint ini dan siap menerima implementasi aplikasi baru <em>from scratch</em>.
            </p>

            <div class="app-grid">
                <div class="info-box">
                    <div class="label">Node ID Pelayan</div>
                    <div class="value"><?= htmlspecialchars($servedRoute, ENT_QUOTES, 'UTF-8') ?></div>
                </div>
                <div class="info-box">
                    <div class="label">Nama Mahasiswa</div>
                    <div class="value"><?= htmlspecialchars($servedNama, ENT_QUOTES, 'UTF-8') ?></div>
                </div>
                <div class="info-box">
                    <div class="label">NIM Mahasiswa</div>
                    <div class="value"><?= htmlspecialchars($servedNim, ENT_QUOTES, 'UTF-8') ?></div>
                </div>
                <div class="info-box">
                    <div class="label">Database Bersama</div>
                    <div class="value">kelompok_db</div>
                </div>
            </div>

            <div class="checklist">
                <h3>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"></path></svg>
                    Kesiapan Integrasi / Checklist Kelompok
                </h3>
                <ul>
                    <li>Routing Personal Page ke <code>app/</code> dipertahankan (<code>./app/index.php</code>, <code>./app/index.php?embed=1</code>).</li>
                    <li>Banner identitas wajib tersedia di <code>app/partials/served_by.php</code> dan terhubung dengan <code>identity.php</code>.</li>
                    <li>Koneksi PDO modular siap pakai tersedia di <code>app/lib/db.php</code> membaca kredensial dari <code>config/db.php</code>.</li>
                    <li>Template skema SQL basis data tersedia di <code>app/sql/schema.sql</code>.</li>
                    <li>Ketika aplikasi bersama baru selesai dibuat, cukup letakkan file kode kelompok ke dalam folder <code>app/</code> ini.</li>
                </ul>
            </div>

            <?php if (!$isEmbed): ?>
                <div class="app-actions">
                    <a href="../" class="btn btn-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path></svg>
                        Kembali ke Personal Page
                    </a>
                    <a href="../cv.pdf" class="btn btn-outline" download="Glen David Hadiono - CV.pdf">Unduh CV Glen</a>
                </div>
            <?php endif; ?>
        </section>
    </main>

</body>
</html>

