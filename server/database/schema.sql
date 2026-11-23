PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS "users" (
    "uid"	INTEGER PRIMARY KEY AUTOINCREMENT,
    "username"	TEXT NOT NULL UNIQUE,
    "name"	TEXT NOT NULL,
    "password"	TEXT NOT NULL,
    "role"	INTEGER NOT NULL DEFAULT 0 CHECK ("role" IN (0, 1)),
    "image"	TEXT
);

CREATE TABLE IF NOT EXISTS "booking" (
    "bid"	INTEGER PRIMARY KEY AUTOINCREMENT,
    "uid"	INTEGER NOT NULL,
    "rid"	INTEGER,
    "date_start"	TEXT NOT NULL,
    "date_end"	TEXT NOT NULL,
    "time_start"	TEXT,
    "time_end"	TEXT,
    "status"	INTEGER NOT NULL CHECK ("status" IN (0, 1)), --confirmed, cancelled
    FOREIGN KEY("rid") REFERENCES "room"("rid") ON DELETE SET NULL,
    FOREIGN KEY("uid") REFERENCES "users"("uid") ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "category" (
    "cid"	INTEGER PRIMARY KEY AUTOINCREMENT,
    "lid"	INTEGER NOT NULL,
    "name"	TEXT NOT NULL,
    UNIQUE("lid","name"),
    FOREIGN KEY("lid") REFERENCES "location"("lid") ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "location" (
    "lid"	INTEGER NOT NULL DEFAULT 1,
    "uid"	INTEGER NOT NULL,
    "name"	TEXT NOT NULL,
    "weekly_start"	INTEGER NOT NULL,
    "weekly_end"	INTEGER NOT NULL,
    "time_start"	TEXT NOT NULL,
    "time_end"	TEXT NOT NULL,
    "period"	INTEGER,
    "image"	TEXT,
    PRIMARY KEY("lid" AUTOINCREMENT),
    UNIQUE("uid","name"),
    FOREIGN KEY("uid") REFERENCES "users"("uid") ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "room" (
    "rid"	INTEGER PRIMARY KEY AUTOINCREMENT,
    "cid"	INTEGER NOT NULL,
    "name"	TEXT NOT NULL,
    "capacity"	INTEGER,
    UNIQUE("cid","name"),
    FOREIGN KEY("cid") REFERENCES "category"("cid") ON DELETE CASCADE
);