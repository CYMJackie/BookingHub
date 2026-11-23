PRAGMA foreign_keys = ON;

-- 1. Users (role: 0 = User, 1 = Admin)
INSERT OR IGNORE INTO "users" ("uid", "username", "name", "password", "role", "image") VALUES
    (1, 'admin_alex', 'Alex Chan', '123', 1, null),
    (2, 'user_bella', 'Bella Wong', 'asd', 0, null),
    (3, 'user_chris', 'Chris Lee', 'asd', 0, null);

-- 2. Venues
INSERT OR IGNORE INTO "location" ("lid", "uid", "name", "weekly_start", "weekly_end", "time_start", "time_end", "period", "image") VALUES
    (1, 1, 'The Hong Kong Polytechnic University', 1, 5, '09:00', '21:00', '60', null),
    (2, 1, 'Kowloon Sport Centre', 1, 6, '07:00', '22:00', '120', null),
    (3, 1, 'Poly Rich Hotel', 1, 7, '00:00', '23:59', null, null);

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

-- 5. Booking (status: 0 = canceled, 1 = confirmed)
INSERT OR IGNORE INTO "booking" ("bid", "uid", "rid", "date_start", "date_end", "time_start", "time_end", "status") VALUES
    (1, 2, 1, '2026-11-25', '2026-11-25', '10:00', '11:00', 1),
    (2, 2, 3, '2026-11-26', '2026-11-26', '14:00', '16:00', 0),
    (3, 3, 2, '2026-11-28', '2026-11-28', '09:00', '11:00', 1),
    (4, 3, 6, '2026-11-20', '2026-11-20', '15:00', '17:00', 1),
    (5, 2, 8, '2026-12-02', '2026-12-02', '13:00', '17:00', 1),
    (6, 3, 10, '2026-11-18', '2026-11-20', null, null, 1),
    (7, 3, 12, '2026-11-21', '2026-11-24', null, null, 0);