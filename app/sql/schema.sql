-- ============================================================================
-- SKEMA DATABASE & KONFIGURASI USER LOKAL
-- Proyek   : Personal Page dan Aplikasi Bersama (Pra-UTS)
-- Database : kelompok_db
-- DBMS     : MySQL 8.x / MariaDB 10.4+ (XAMPP)
-- ============================================================================

-- 1. Buat Database
CREATE DATABASE IF NOT EXISTS `kelompok_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `kelompok_db`;

-- 2. Buat User Lokal & Berikan Hak Akses (DML: SELECT, INSERT, UPDATE, DELETE)
CREATE USER IF NOT EXISTS 'app_local'@'127.0.0.1' IDENTIFIED BY 'password_lokal';
CREATE USER IF NOT EXISTS 'app_local'@'localhost' IDENTIFIED BY 'password_lokal';

GRANT SELECT, INSERT, UPDATE, DELETE ON `kelompok_db`.* TO 'app_local'@'127.0.0.1';
GRANT SELECT, INSERT, UPDATE, DELETE ON `kelompok_db`.* TO 'app_local'@'localhost';
FLUSH PRIVILEGES;

-- 3. Buat Tabel `anggota`
CREATE TABLE IF NOT EXISTS `anggota` (
    `route_id` VARCHAR(10) NOT NULL,
    `nim` VARCHAR(20) NOT NULL,
    `nama` VARCHAR(120) NOT NULL,
    PRIMARY KEY (`route_id`),
    UNIQUE KEY `uq_anggota_nim` (`nim`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Buat Tabel `guestbook`
CREATE TABLE IF NOT EXISTS `guestbook` (
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `route_id` VARCHAR(10) NOT NULL,
    `nama` VARCHAR(100) NOT NULL,
    `pesan` TEXT NOT NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_guestbook_route` (`route_id`),
    KEY `idx_guestbook_created_at` (`created_at`),
    CONSTRAINT `fk_guestbook_anggota`
        FOREIGN KEY (`route_id`) REFERENCES `anggota` (`route_id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Seed Data Dummy Anggota Kelompok (m0 - m5)
INSERT INTO `anggota` (`route_id`, `nim`, `nama`) VALUES
    ('m0', '103012400134', 'Zulfa Almajid Basyaasyah'),
    ('m1', '103012400106', 'Glen David Hadiono'),
    ('m2', '103012400299', 'Meyneza Ari Dwi Astuti'),
    ('m3', '104012430028', 'Dini Nadia Mawaddah'),
    ('m4', '103012400045', 'Yuriko Astiani'),
    ('m5', '103012400117', 'Ravananda Nadhzief Atthalah')
ON DUPLICATE KEY UPDATE
    `nim` = VALUES(`nim`),
    `nama` = VALUES(`nama`);

-- 6. Seed Data Dummy Pesan Guestbook Awal (Idempoten, > 5 Entri untuk Pengujian Paginasi & Filter m0-m5)
INSERT IGNORE INTO `guestbook` (`id`, `route_id`, `nama`, `pesan`, `created_at`) VALUES
    (1, 'm0', 'Zulfa Almajid Basyaasyah', 'Halo semuanya! Node m0 aktif dan siap melayani integrasi Guestbook Kelompok Terdistribusi IF-48-05.', DATE_SUB(NOW(), INTERVAL 6 HOUR)),
    (2, 'm1', 'Glen David Hadiono', 'Tes integrasi database bersama dari node m1. Koneksi PDO dan prepared statement berjalan lancar tanpa kendala!', DATE_SUB(NOW(), INTERVAL 5 HOUR)),
    (3, 'm2', 'Meyneza Ari Dwi Astuti', 'Halo tim! Sudah cek fitur guestbook, pencarian, pengurutan, dan validasi inputnya. Siap untuk demo Pra-UTS!', DATE_SUB(NOW(), INTERVAL 4 HOUR)),
    (4, 'm3', 'Dini Nadia Mawaddah', 'Semangat terus untuk seluruh tim IF-48-05! Fitur filter per node dan paginasi sudah berjalan dengan baik.', DATE_SUB(NOW(), INTERVAL 3 HOUR)),
    (5, 'm4', 'Yuriko Astiani', 'Paginasi, validasi client-server, dan proteksi XSS sudah aman. Good job untuk seluruh anggota kelompok!', DATE_SUB(NOW(), INTERVAL 2 HOUR)),
    (6, 'm5', 'Ravananda Nadhzief Atthalah', 'Tes kirim pesan dari node m5 untuk memastikan seluruh 6 node anggota (m0 - m5) terintegrasi dengan baik.', DATE_SUB(NOW(), INTERVAL 90 MINUTE)),
    (7, 'm0', 'Dosen Pengampu', 'Struktur direktori rapi, pemisahan kredensial di config/db.php sudah tepat sesuai standar keamanan.', DATE_SUB(NOW(), INTERVAL 1 HOUR));
