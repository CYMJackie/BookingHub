// import node.js
const fs = require("node:fs");
const path = require("node:path");
// import sqlite3
const sqlite3 = require("sqlite3").verbose();
// import message function
const { logSuccess, logDBError, logFileNotFound } = require("./logger/log-db");

// define database file paths
const dbROOT = path.join(__dirname, "..", "database");
const dbPath = path.join(dbROOT, "bookinghub.db");
const schemaPath = path.join(dbROOT, "schema.sql");
const seedPath = path.join(dbROOT, "seed.sql");

// connect with sqlite database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        logDBError(err);
        return;
    }
    logSuccess("main database", dbPath);
});

// initialize database
db.serialize(() => {
    db.run("PRAGMA foreign_keys = ON");
    //find and execute SQL in schema.sql
    exeSQLFile("schema", schemaPath);
    //find and execute SQL in seed.sql
    exeSQLFile("seed", seedPath);
})

// execute SQL file
function exeSQLFile(label, filepath) {
    if (!fs.existsSync(filepath)) {
        logFileNotFound(label, filepath);
        return;
    }
    const sql = fs.readFileSync(filepath, "utf8");

    db.exec(sql, (err) => {
        if (err) {
            logDBError(err);
            return;
        }
        logSuccess(label, filepath);
    })
}

// return user information with username
function getUser(username) {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM users WHERE username = ? LIMIT 1";
        db.get(sql, [username], (err, data) => {
            if (err) return reject(err);
            resolve(data || null);
        });
    });
}

// insert new user into db
function insertUser({ name, username, password, role }) {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO users (username, name, password, role) VALUES (?, ?, ?, ?)";
        db.run(sql, [username, name, password, role], function (err) {
            if (err) return reject(err);
            resolve({uid: this.lastID, username, name, password, role});
        });
    });
}

// update existing user information with uid
function updateUser({ uid, name, password }) {
    return new Promise((resolve, reject) => {
        const hasPassword = typeof password === "string";
        const sql = hasPassword
            ? `UPDATE users SET name = ?, password = ? WHERE uid = ?`
            : `UPDATE users SET name = ? WHERE uid = ?`;
        const params = hasPassword ? [name, password, Number(uid)] : [name, Number(uid)];
        db.run(sql, params, function (err) {
            if (err) return reject(err);
            if (this.changes === 0) return resolve(null);

            db.get(`SELECT * FROM users WHERE uid = ?`, [Number(uid)], (err, data) => {
                if (err) return reject(err);
                resolve(data || null);
            });
        });
    });
}

// create new record
function createRecord(uid, rid, date, time_start, time_end) {
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO booking (uid, rid, date, time_start, time_end) VALUES (?, ?, ?, ?, ?)`;
        db.run(sql, [Number(uid), Number(rid), date, time_start, time_end], function (err) {
            if (err) return reject(err);
            resolve({ bid: this.lastID, uid, rid, date, time_start, time_end });
        });
    });
}

// update exist record
function updateRecord(bid, rid, date, time_start, time_end) {
    const hasPeriod = time_start && time_end;
    return new Promise((resolve, reject) => {
        const sql = hasPeriod
            ? `UPDATE booking SET rid = ?, date = ?, time_start = ?, time_end = ? WHERE bid = ?`
            : `UPDATE booking SET rid = ?, date = ?, time_start = null, time_end = null WHERE bid = ?`;
        const params = hasPeriod ? [rid, date, time_start, time_end, bid] : [rid, date, bid];
        db.run(sql, params, function (err) {
            if (err) return reject(err);
            if (this.changes === 0) return resolve(null);

            db.get(`SELECT * FROM booking WHERE bid = ?`, [Number(bid)], (err, data) => {
                if (err) return reject(err);
                resolve(data || null);
            });
        });
    });
}

// return the record with exist record
function getConflictRecord(bid, rid, date, time_start, time_end) {
    const hasPeriod = time_start && time_end;
    return new Promise((resolve, reject) => {
        const sql = hasPeriod
            ? `SELECT * FROM booking WHERE bid != ? AND rid = ? AND date = ? AND time_start = ? AND time_end = ?`
            : `SELECT * FROM booking WHERE bid != ? AND rid = ? AND date = ?`;
        const params = hasPeriod ? [bid, rid, date, time_start, time_end] : [bid, rid, date];
        db.all(sql, params, (err, data) => {
            if (err) return reject(err);
            resolve((data && data[0]) || null);
        });
    });
}

// return all related information for user with uid
function getRecords(uid) {
    return new Promise((resolve, reject) => {
        const sql = `SELECT b.*, r.name AS r_name, c.name AS c_name, l.name AS l_name
                            FROM booking b
                            LEFT JOIN room r ON b.rid = r.rid
                            LEFT JOIN category c ON r.cid = c.cid
                            LEFT JOIN location l ON c.lid = l.lid
                            WHERE b.uid = ?
                            ORDER BY b.date, b.time_start`;
        db.all(sql, [uid], (err, data) => {
            if (err) return reject(err);
            resolve(data || []);
        })
    });
}

// return all information for user
function getAllRecords() {
    return new Promise((resolve, reject) => {
        const sql = `SELECT * FROM booking`;
        db.all(sql, [], (err, data) => {
            if (err) return reject(err);
            resolve(data || []);
        })
    });
}

// delete existing booking with bid
function deleteRecords({bid, uid}) {
    const formatted = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Hong_Kong", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    return new Promise((resolve, reject) => {
        const sql = bid
            ? `DELETE FROM booking WHERE bid = ?`
            : `DELETE FROM booking WHERE uid = ? and date < ?`;
        const param = uid ? [Number(uid), formatted] : [Number(bid)];
        db.run(sql, param, function (err) {
            if (err) return reject(err);
            resolve(this.changes);
            console.log(this.changes);
        });
    });
}

// return all related information for user
function getOrganization() {
    return new Promise((resolve, reject) => {
        const locationSQL = `SELECT * FROM location ORDER BY name`;
        const categorySQL = `SELECT * FROM category ORDER BY name`;
        const roomSQL = `SELECT * FROM room ORDER BY name`;

        db.all(locationSQL, [], (err, locations) => {
            if (err) return reject(err);
            db.all(categorySQL, [], (err, categories) => {
                if (err) return reject(err);
                db.all(roomSQL, [], (err, rooms) => {
                    if (err) return reject(err);
                    resolve({ locations: locations || [], categories: categories || [], rooms: rooms || [] });
                });
            });
        });
    });
}

module.exports = { getUser, insertUser, updateUser, createRecord, updateRecord, getConflictRecord, getRecords, getAllRecords, deleteRecords, getOrganization};