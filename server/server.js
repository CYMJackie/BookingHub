// import from node.js
const express = require("express");
const path = require("node:path");
// import from server
const { getUser, insertUser, updateUser, createRecord, updateRecord, getConflictRecord, getRecords, getAllRecords, deleteRecords, getOrganization } = require("./database");
const { notFound } = require("./function/HTTPerrors");

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, "..", "client");
const app = express();

// parse JSON body
app.use(express.json());

// print all request record
app.use((req,res,next) => {
    console.log(req.method,req.path);
    next();
});

// load static file (html, assets)
app.use(express.static(ROOT));

// register request to server
app.post("/api/register", async (req, res) => {
    try {
        // user input from HTTP request
        const {name, username, password, role} = req.body || {};

        // found user from database
        const exist = await getUser(username);
        // error handling: existing username
        if (exist) return res.status(401).json({ok: false, message: "Username already exists."});

        // new user created to database
        const user = await insertUser({name, username, password, role});
        // sending response with data and message
        return res.status(201).json({
            ok: true,
            message: "Register successfully!",
            user: {
                uid: user.uid,
                username: user.username,
                name: user.name,
                role: user.role,
                image: null
            }
        });
    } catch (err) {
        console.error("Register Error: ", err);
        return res.status(500).json({ok: false, message: "Server Error during registration."});
    }
});

// login request to server
app.post("/api/login", async (req, res) => {
    try {
        // user input from HTTP request
        const {username, password} = req.body || {};
        // found user from database
        const user = await getUser(username);

        // error handling: invalid username or password
        if (!user || user.password !== password) {
            return res.status(401).json({ok: false, message: "Invalid username or password."});
        }

        // sending response with data and message
        return res.status(200).json({
            ok: true,
            message: "Login successfully!",
            user: {
                uid: user.uid,
                username: user.username,
                name: user.name,
                role: user.role,
                image: user.image
            }
        });
    } catch (err) {
        console.error("Login Error: ", err);
        return res.status(500).json({ ok: false, message: "Server Error during login." });
    }
});

// ══════════════════════════════ Booking ══════════════════════════════
// loading request from booking
app.get("/api/booking-data", async (req, res) => {
    try {
        const { locations, categories, rooms } = await getOrganization();
        const records = await getAllRecords();
        return res.status(200).json({ ok: true, locations, categories, rooms, records });
    } catch (err) {
        console.error("Loading booking error: ", err);
        return res.status(500).json({ ok: false, message: "Server Error to load booking option." });
    }
});

// creating request from booking
app.post("/api/booking", async (req, res) => {
    try {
        const items = req.body.items || [];
        const records = [];

        for (const item of items) {
            const exist = await getConflictRecord(item.rid, item.date, item.time_start, item.time_end);
            if (exist) return res.status(400).json({ ok: false, message: "Booking already exists. Please refresh the page." });
        }

        for (const item of items) {
            const booking = await createRecord(item.uid, item.rid, item.date, item.time_start, item.time_end);
            records.push(booking);
        }

        return res.status(201).json({ok: true, records});
    } catch (err) {
        console.error("Create booking Error: ", err);
        return res.status(500).json({ok: false, message: "Server Error to create booking!"});
    }
});

// ══════════════════════════════ Profile ══════════════════════════════
// loading request from profile
app.get("/api/profile-booking", async (req, res) => {
    try {
        // uid from login data
        const uid = Number(req.query.uid);
        // error handling: invalid account
        if (!uid) return res.status(400).json({ ok: false, message: "Invalid account." });

        const bookings = await getRecords(uid);
        return res.status(200).json({ ok: true, bookings });
    } catch (err) {
        console.error("Loading profile Error: ", err);
        return res.status(500).json({ ok: false, message: "Database error during loading records." });
    }
});

// updating request from profile
app.post("/api/profile-edit", async (req, res) => {
    try {
        // user data and input from HTTP request
        const { uid, name, password } = req.body || {};

        // error handling: invalid account
        if (!uid) return res.status(400).json({ ok: false, message: "Invalid account." });

        const user = await updateUser({uid, name, password});

        // error handling: invalid updating
        if (!user) return res.status(400).json({ ok: false, message: "Invalid update." });

        return res.status(200).json({
            ok: true,
            user: {
                uid: user.uid,
                username: user.username,
                name: user.name,
                role: user.role,
                image: user.image
            }
        });
    } catch (err) {
        console.error("Profile Edit Error: ", err);
        return res.status(500).json({ ok: false, message: "Server error during editing profile." });
    }
});

// updating request for booking record
app.post("/api/record-update", async (req, res) => {
    try {
        const { bid, rid, date, time_start, time_end } = req.body || {};

        if (!bid || !rid || !date) return res.status(400).json({ok: false, message: "Invalid record."});

        const exist = await getConflictRecord(rid, date, time_start, time_end);
        if (exist) return res.status(400).json({ok: false, message: "Booking already exists."});

        const record = await updateRecord(bid, rid, date, time_start, time_end);

        // error handling: invalid updating
        if (!record) return res.status(400).json({ok: false, message: "Invalid updating."});

        return res.status(200).json({
            ok: true,
            record: {
                bid: record.bid,
                uid: record.uid,
                rid: record.rid,
                date: record.date,
                time_start: record.time_start,
                time_end: record.time_end
            }
        });
    } catch (err) {
        console.error("Record update Error: ", err);
        return res.status(500).json({ ok: false, message: "Server error during update record." });
    }
});

// deleting request for booking record
app.delete("/api/record-delete", async (req, res) => {
    try {
        const { bid, uid } = req.body || {};

        if (!bid && !uid) return res.status(400).json({ ok: false, message: "Invalid deleting." });

        const deleted = await deleteRecords({bid, uid});
        if (deleted.changes === 0) return res.status(404).json({ ok: false, message: bid ? "Booking not found." : "No bookings to delete." });

        return res.status(200).json({ ok: true, deleteCount: deleted.changes });
    } catch (err) {
        console.error("Profile Deleting Error: ", err);
        return res.status(500).json({ ok: false, message: "Server error during deleting booking." });
    }
});


// 404 fallback: does not catch any http request
app.use((req,res) => {
    res.status(404).type("html").send(notFound(req.path));
});

// express listener
app.listen(PORT, () => { console.log(`Listening on http://localhost:${PORT}`); });