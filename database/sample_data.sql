-- ============================================================
-- PR Cabs - Sample Data
-- Run after schema.sql
-- ============================================================

USE pr_cabs;

-- ── Vehicles ─────────────────────────────────────────────────
INSERT INTO vehicles (type, label, base_fare, description) VALUES
('scooter', 'Scooter',  80.00,  'Quick city zips for solo riders'),
('mini',    'Mini Cab', 150.00, 'Affordable everyday commutes'),
('sedan',   'Sedan',    250.00, 'Comfortable rides for up to 4'),
('suv',     'SUV',      400.00, 'Premium spacious rides for groups');

-- ── Drivers ─────────────────────────────────────────────────
INSERT INTO drivers (name, phone, vehicle_type, license_no, rating, total_trips) VALUES
('Ramesh Kumar',   '9811100001', 'sedan',   'DL01-2019-0001', 4.8, 412),
('Suresh Yadav',   '9811100002', 'suv',     'DL01-2018-0002', 4.9, 289),
('Amit Sharma',    '9811100003', 'mini',    'DL01-2020-0003', 4.6, 178),
('Deepak Verma',   '9811100004', 'scooter', 'DL01-2021-0004', 4.7, 534),
('Pradeep Singh',  '9811100005', 'sedan',   'DL01-2017-0005', 4.5, 621),
('Mohit Gupta',    '9811100006', 'suv',     'DL01-2019-0006', 4.8, 345);

-- ── Admin User (password: prcabs2024) ────────────────────────
INSERT INTO users (username, email, password, role) VALUES
('admin', 'admin@prcabs.com', '$2b$10$XFsKnFVMHtYOjVUvwBc8NeXoXK8uT.3ZovJz3NI0OUEjB2P09hSAq', 'admin');

-- ── Bookings ─────────────────────────────────────────────────
INSERT INTO bookings (user_name, phone, email, pickup_location, destination, ride_date, ride_time, vehicle_type, fare, status) VALUES
('Ravi Kumar',      '9876543210', 'ravi@email.com',    'Connaught Place, New Delhi',     'Indira Gandhi International Airport',  'today',    '09:00', 'sedan',   250.00, 'completed'),
('Priya Sharma',    '9811234567', 'priya@email.com',   'Lajpat Nagar, New Delhi',        'Hauz Khas Village',                    'today',    '10:30', 'mini',    150.00, 'completed'),
('Arjun Singh',     '9898765432', 'arjun@email.com',   'Dwarka Sector 12',               'Cyber City, Gurugram',                 'today',    '08:15', 'suv',     400.00, 'completed'),
('Meera Patel',     '9751234560', 'meera@email.com',   'Karol Bagh, New Delhi',          'Nehru Place',                          'tomorrow', '11:00', 'scooter',  80.00, 'pending'),
('Vikram Rao',      '9900112233', 'vikram@email.com',  'Vasant Kunj',                    'South Extension Part 2',               'tomorrow', '14:30', 'sedan',   250.00, 'pending'),
('Sunita Devi',     '9765432100', 'sunita@email.com',  'Saket District Centre',          'Dwarka Mor Metro',                     'today',    '07:45', 'mini',    150.00, 'cancelled'),
('Rajesh Gupta',    '9934567890', 'rajesh@email.com',  'Rohini Sector 3',                'Chandni Chowk',                        'tomorrow', '16:00', 'suv',     400.00, 'pending'),
('Anita Bose',      '9821098765', 'anita@email.com',   'Patel Nagar',                    'Khan Market',                          'today',    '12:00', 'mini',    150.00, 'completed'),
('Deepak Sharma',   '9812345678', 'deepak@email.com',  'Greater Kailash 1',              'Noida Sector 18',                      'today',    '09:30', 'sedan',   250.00, 'pending'),
('Kavita Singh',    '9876123456', 'kavita@email.com',  'Vasant Vihar',                   'Indira Gandhi Airport T3',             'tomorrow', '06:00', 'suv',     400.00, 'confirmed'),
('Rohit Malhotra',  '9999888777', 'rohit@email.com',   'Janakpuri District Centre',      'Gurgaon DLF Phase 2',                  'today',    '11:30', 'sedan',   250.00, 'completed'),
('Neha Kapoor',     '9888777666', 'neha@email.com',    'Pitampura, New Delhi',           'Indira Gandhi Airport T2',             'tomorrow', '05:30', 'suv',     400.00, 'pending'),
('Arun Tiwari',     '9777666555', 'arun@email.com',    'Laxmi Nagar Metro',              'Connaught Place',                      'today',    '08:00', 'scooter',  80.00, 'completed'),
('Sonal Joshi',     '9666555444', 'sonal@email.com',   'Sarojini Nagar Market',          'Rajiv Chowk Metro',                    'today',    '13:00', 'mini',    150.00, 'in_progress'),
('Manoj Verma',     '9555444333', 'manoj@email.com',   'South Delhi, Malviya Nagar',     'Gurugram Sector 44',                   'tomorrow', '09:00', 'sedan',   250.00, 'pending');

-- ── Reviews ──────────────────────────────────────────────────
INSERT INTO reviews (booking_id, rating, comment) VALUES
(1, 5, 'Excellent ride! Driver was very professional and on time.'),
(2, 4, 'Good experience, car was clean and comfortable.'),
(3, 5, 'Amazing service! Will book again.'),
(6, 2, 'Cancelled due to driver delay, refund was quick though.'),
(8, 5, 'Perfect experience from start to finish!'),
(11, 4, 'Good ride, AC was working well.'),
(13, 5, 'Very fast pickup, great for morning commute.');
