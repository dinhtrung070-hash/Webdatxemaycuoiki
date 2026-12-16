-- Rong | 30 xe, mỗi xe có một ảnh đại diện. Chạy toàn bộ trong một tab riêng.
USE rong;
SET NAMES utf8mb4;
DROP TEMPORARY TABLE IF EXISTS rong_import_30;
CREATE TEMPORARY TABLE rong_import_30 (
    name VARCHAR(70) PRIMARY KEY, brand VARCHAR(30), kind VARCHAR(20),
    cc INT, price INT, description VARCHAR(500), original_code VARCHAR(10) UNIQUE,
    plate VARCHAR(18) UNIQUE, km INT, photo VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO rong_import_30
(name, brand, kind, cc, price, description, original_code, plate, km, photo)
VALUES
('Honda Vision 110', 'Honda', 'Xe tay ga', 110, 130000, 'Xe nhỏ gọn, tiết kiệm xăng, phù hợp đi phố', 'XE-001', '29-B1 238.56', 8500, '/vehiclesdatabase/Honda Vision 110.jpg'),
('Honda SH 160i', 'Honda', 'Xe tay ga', 160, 300000, 'Xe tay ga cao cấp, thiết kế sang trọng', 'XE-002', '29-A1 123.45', 5000, '/vehiclesdatabase/Honda SH 160i.jpg'),
('Honda Air Blade 125', 'Honda', 'Xe tay ga', 125, 170000, 'Thiết kế thể thao, vận hành linh hoạt', 'XE-003', '29-C1 672.81', 12400, '/vehiclesdatabase/Honda Air Blade 125.jpg'),
('Yamaha Janus 125', 'Yamaha', 'Xe tay ga', 125, 140000, 'Kiểu dáng trẻ trung, nhẹ nhàng, dễ điều khiển', 'XE-004', '29-D1 345.92', 6300, '/vehiclesdatabase/Yamaha Janus 125.jpg'),
('Yamaha NVX 155', 'Yamaha', 'Xe tay ga', 155, 220000, 'Xe tay ga thể thao, động cơ mạnh mẽ', 'XE-005', '29-E1 892.14', 9800, '/vehiclesdatabase/Yamaha NVX 155.jpg'),
('Piaggio Liberty 125', 'Piaggio', 'Xe tay ga', 125, 230000, 'Thiết kế thanh lịch, bánh xe kích thước lớn', 'XE-006', '29-F1 461.73', 7200, '/vehiclesdatabase/Piaggio Liberty 125.jpg'),
('Vespa Primavera 125', 'Vespa', 'Xe tay ga', 125, 280000, 'Xe phong cách cổ điển Ý, thời trang', 'XE-007', '29-G1 567.28', 4600, '/vehiclesdatabase/Vespa Primavera 125.jpg'),
('Vespa GTS SuperTech 300', 'Vespa', 'Xe tay ga', 300, 550000, 'Xe tay ga cao cấp, phong cách Grand Tourer', 'XE-008', '29-A2 781.32', 3900, '/vehiclesdatabase/Vespa GTS SuperTech 300.jpg'),
('Honda ADV350', 'Honda', 'Xe tay ga', 350, 600000, 'Xe tay ga adventure, phù hợp đi đường dài', 'XE-009', '29-A2 482.69', 11200, '/vehiclesdatabase/Honda ADV350.jpg'),
('Kymco Like 50Fi', 'Kymco', 'Xe tay ga', 50, 100000, 'Xe tay ga cỡ nhỏ với phong cách hoài cổ', 'XE-010', '29-AA 625.19', 3200, '/vehiclesdatabase/Kymco Like 50Fi.jpg'),
('Honda Wave Alpha 110', 'Honda', 'Xe số', 110, 90000, 'Xe số phổ thông, bền bỉ và tiết kiệm xăng', 'XE-011', '29-H1 321.87', 18500, '/vehiclesdatabase/Honda Wave Alpha 110.jpg'),
('Honda Wave RSX 110', 'Honda', 'Xe số', 110, 100000, 'Thiết kế thể thao, phù hợp đi lại hằng ngày', 'XE-012', '29-K1 746.25', 14200, '/vehiclesdatabase/Honda Wave RSX 110.jpg'),
('Honda Future 125 FI', 'Honda', 'Xe số', 125, 130000, 'Xe số cao cấp, vận hành êm ái', 'XE-013', '29-L1 159.68', 10800, '/vehiclesdatabase/Honda Future 125 FI.jpg'),
('Honda Super Cub C125', 'Honda', 'Xe số', 125, 250000, 'Xe số cao cấp mang phong cách cổ điển', 'XE-014', '29-M1 913.54', 4200, '/vehiclesdatabase/Honda Super Cub C125.jpg'),
('Yamaha Sirius 110', 'Yamaha', 'Xe số', 110, 90000, 'Xe số nhỏ gọn, linh hoạt trong đô thị', 'XE-015', '29-N1 284.73', 21500, '/vehiclesdatabase/Yamaha Sirius 110.jpg'),
('Yamaha Jupiter Finn 115', 'Yamaha', 'Xe số', 115, 110000, 'Xe số thực dụng, phù hợp di chuyển hằng ngày', 'XE-016', '29-P1 651.39', 8700, '/vehiclesdatabase/Yamaha Jupiter Finn 115.jpg'),
('Yamaha PG-1', 'Yamaha', 'Xe số', 115, 160000, 'Xe số phong cách dã ngoại, dáng xe cá tính', 'XE-017', '29-S1 438.91', 5600, '/vehiclesdatabase/Yamaha PG-1.jpg'),
('Suzuki Viva 115 FI', 'Suzuki', 'Xe số', 115, 90000, 'Xe số tiết kiệm nhiên liệu, kiểu dáng đơn giản', 'XE-018', '29-T1 729.46', 24800, '/vehiclesdatabase/Suzuki Viva 115 FI.jpg'),
('Suzuki Smash 110', 'Suzuki', 'Xe số', 110, 80000, 'Xe số bình dân, thiết kế gọn nhẹ', 'XE-019', '29-U1 385.62', 27300, '/vehiclesdatabase/Suzuki Smash 110.jpg'),
('SYM Elegant 50', 'SYM', 'Xe số', 50, 80000, 'Xe số phân khối nhỏ, dễ sử dụng', 'XE-020', '29-AA 852.41', 6800, '/vehiclesdatabase/SYM Elegant 50.jpg'),
('Honda Winner X 150', 'Honda', 'Xe côn tay', 150, 180000, 'Xe côn tay thể thao, hộp số 6 cấp', 'XE-021', '29-V1 583.26', 13500, '/vehiclesdatabase/Honda Winner X 150.jpg'),
('Yamaha Exciter 155 VVA', 'Yamaha', 'Xe côn tay', 155, 200000, 'Thiết kế thể thao, khả năng tăng tốc tốt', 'XE-022', '29-X1 912.47', 9600, '/vehiclesdatabase/Yamaha Exciter 155 VVA.jpg'),
('Suzuki Raider R150 FI', 'Suzuki', 'Xe côn tay', 150, 190000, 'Xe côn tay dáng Hyper Underbone, nhỏ gọn', 'XE-023', '29-Y1 674.83', 15600, '/vehiclesdatabase/Suzuki Raider R150 FI.jpg'),
('Yamaha YZF-R15 V4', 'Yamaha', 'Xe côn tay', 155, 320000, 'Sportbike cỡ nhỏ, thiết kế lấy cảm hứng từ xe đua', 'XE-024', '29-Z1 247.95', 7800, '/vehiclesdatabase/Yamaha YZF-R15 V4.jpg'),
('Royal Enfield Classic 350', 'Royal Enfield', 'Xe côn tay', 350, 450000, 'Mô tô cổ điển với thiết kế hoài cổ', 'XE-025', '29-A2 356.82', 6400, '/vehiclesdatabase/Royal Enfield Classic 350.jpg'),
('KTM 390 Duke', 'KTM', 'Xe côn tay', 390, 550000, 'Naked bike phong cách góc cạnh và thể thao', 'XE-026', '29-A2 741.56', 8200, '/vehiclesdatabase/KTM 390 Duke.jpg'),
('Kawasaki Ninja 400', 'Kawasaki', 'Xe côn tay', 400, 650000, 'Sportbike phân khối lớn, thiết kế khí động học', 'XE-027', '29-A2 268.94', 10500, '/vehiclesdatabase/Kawasaki Ninja 400.jpg'),
('Honda Rebel 500', 'Honda', 'Xe côn tay', 500, 750000, 'Mô tô cruiser, yên thấp, phong cách cổ điển', 'XE-028', '29-A2 893.17', 12300, '/vehiclesdatabase/Honda Rebel 500.jpg'),
('Kawasaki Z650', 'Kawasaki', 'Xe côn tay', 650, 900000, 'Naked bike phân khối lớn, kiểu dáng mạnh mẽ', 'XE-029', '29-A2 517.63', 9100, '/vehiclesdatabase/Kawasaki Z650.jpg'),
('BMW R 1250 GS', 'BMW', 'Xe côn tay', 1250, 2000000, 'Mô tô adventure cao cấp, chuyên đi đường dài', 'XE-030', '29-A2 936.48', 16800, '/vehiclesdatabase/BMW R 1250 GS.jpg');

START TRANSACTION;

INSERT INTO vehicle_types (name,brand,type,cc,daily_price,description)
SELECT s.name,s.brand,s.kind,s.cc,s.price,s.description
FROM rong_import_30 s LEFT JOIN vehicle_types t ON t.name=s.name
WHERE t.id IS NULL ORDER BY s.original_code;

INSERT INTO vehicles(code,plate,type_id,km)
SELECT s.original_code,s.plate,t.id,s.km
FROM rong_import_30 s JOIN vehicle_types t ON t.name=s.name
LEFT JOIN vehicles v ON v.plate=s.plate
WHERE v.id IS NULL ORDER BY s.original_code;

INSERT INTO vehicle_images(vehicle_id,image_url,sort_order)
SELECT v.id,s.photo,1
FROM rong_import_30 s JOIN vehicles v ON v.plate=s.plate
LEFT JOIN vehicle_images i ON i.vehicle_id=v.id AND i.sort_order=1
WHERE i.id IS NULL;

SELECT COUNT(*) INTO @matched
FROM rong_import_30 s
JOIN vehicle_types t ON t.name=s.name AND t.brand=s.brand AND t.cc=s.cc
    AND t.type=s.kind AND t.daily_price=s.price AND t.description=s.description
JOIN vehicles v ON v.type_id=t.id AND v.plate=s.plate AND v.code=s.original_code AND v.km>=s.km
JOIN vehicle_images i ON i.vehicle_id=v.id AND i.sort_order=1 AND BINARY i.image_url=BINARY s.photo;

SET @decision=IF(@matched=30,'COMMIT','ROLLBACK');
PREPARE rong_finish FROM @decision;
EXECUTE rong_finish;
DEALLOCATE PREPARE rong_finish;
SELECT @decision AS ket_qua, @matched AS so_xe_khop;
SELECT s.original_code AS ma_word,v.code AS ma_mysql,t.name,t.type,v.plate,v.km,t.daily_price,i.image_url
FROM rong_import_30 s LEFT JOIN vehicles v ON v.plate=s.plate
LEFT JOIN vehicle_types t ON t.id=v.type_id
LEFT JOIN vehicle_images i ON i.vehicle_id=v.id AND i.sort_order=1
ORDER BY s.original_code;
