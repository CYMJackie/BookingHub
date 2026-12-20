PRAGMA foreign_keys = ON;

-- 1. Users (role: 0 = User, 1 = Admin)
INSERT OR IGNORE INTO "users" ("uid", "username", "name", "password", "role", "image") VALUES
    (1, 'admin_alex', 'Alex Chan', '12345678', 1, null),
    (2, 'user_bella', 'Bella Wong', '12345678', 0, null),
    (3, 'user_chris', 'Chris Lee', 'qwertyui', 0, null),
    (4, 'admin_mary', 'Mary Chow', 'qwertyui', 1, null),
    (5, 'user_david', 'David Hui', 'asdfghjk', 0, null);

-- 2. Venues
INSERT OR IGNORE INTO "location" ("lid", "uid", "name", "weekly_start", "weekly_end", "time_start", "time_end", "period") VALUES
    (1, 1, 'The Hong Kong Polytechnic University', 1, 5, '09:00', '21:00', '60'),
    (2, 4, 'Kowloon Sport Centre', 1, 6, '07:00', '22:00', '120'),
    (3, 1, 'Poly Rich Hotel', 1, 0, '00:00', '23:59', null);

-- 3. Category
INSERT OR IGNORE INTO "category" ("cid", "lid", "name") VALUES
    (1, 1, 'Wing PQ'),
    (2, 1, 'Main Square'),
    (3, 2, 'Badminton'),
    (4, 2, 'Basketball'),
    (5, 3, '7/F'),
    (6, 3, '8/F');


-- 4. Room
INSERT OR IGNORE INTO "room" ("rid", "cid", "name", "capacity") VALUES
    (1, 1, 'PQ601', 32),
    (2, 1, 'PQ602', 30),
    (3, 1, 'PQ603', 28),
    (4, 1, 'PQ604', 40),
    (5, 2, 'Main Square', 150),
    (6, 3, 'Badminton 1', null),
    (7, 3, 'Badminton 2', null),
    (8, 4, 'Basketball', null),
    (9, 5, '741', 1),
    (10, 5, '722', 1),
    (11, 5, '763', 2),
    (12, 6, '851', 2),
    (13, 6, '812', 2),
    (14, 6, '833', 3);

-- 5. Booking
INSERT OR IGNORE INTO "booking" ("bid", "uid", "rid", "date", "time_start", "time_end") VALUES
    -- PolyU PQ Wing (Mon-Fri)
    (1, 3, 1, '2026-11-23', '09:00', '10:00'),
    (2, 4, 1, '2026-11-23', '10:00', '11:00'),
    (3, 5, 1, '2026-11-23', '11:00', '12:00'),
    (4, 3, 2, '2026-11-24', '09:00', '11:00'),
    (5, 4, 2, '2026-11-25', '14:00', '16:00'),
    (6, 5, 3, '2026-11-26', '10:00', '12:00'),
    (7, 3, 3, '2026-11-27', '15:00', '16:00'),
    (8, 4, 4, '2026-11-24', '18:00', '19:00'),
    (9, 5, 4, '2026-11-25', '19:00', '20:00'),

    -- Main Square
    (10, 3, 5, '2026-11-24', '12:00', '14:00'),
    (11, 4, 5, '2026-11-26', '16:00', '18:00'),

    -- Badminton Courts (Mon-Sat)
    (12, 3, 6, '2027-03-06', '07:00', '09:00'),
    (13, 4, 6, '2027-03-06', '09:00', '11:00'),
    (14, 5, 6, '2027-03-06', '11:00', '13:00'),
    (15, 3, 6, '2027-03-06', '13:00', '15:00'),
    (16, 4, 6, '2027-03-06', '15:00', '17:00'),
    (17, 5, 7, '2027-03-08', '09:00', '11:00'),
    (18, 3, 7, '2027-03-09', '17:00', '19:00'),

    -- Basketball
    (19, 4, 8, '2027-03-13', '08:00', '10:00'),
    (20, 5, 8, '2027-03-13', '10:00', '12:00'),
    (21, 3, 8, '2027-03-13', '12:00', '14:00'),
    (22, 4, 8, '2027-03-13', '14:00', '16:00'),

    -- Hotel Rooms (24-hour)
    (23, 3, 9, '2027-04-01', NULL, NULL),
    (24, 3, 9, '2027-04-02', NULL, NULL),
    (25, 3, 9, '2027-04-03',  NULL, NULL),
    (26, 4, 10, '2027-04-10', NULL, NULL),
    (27, 4, 10, '2027-04-11', NULL, NULL),
    (28, 5, 11, '2027-04-15', NULL,  NULL),
    (29, 3, 12, '2027-04-20', NULL, NULL),
    (30, 4, 13, '2027-04-25', NULL, NULL);