//handle files and path
const fs = require("fs");
const path = require("path");
//import sqlite3
const sqlite3 = require("sqlite3").verbose();

//define database file paths
const dbFolderPath = path.join(__dirname, "..", "database");
const dbPath = path.join(dbFolderPath, "bookinghub.db");
const schemaPath = path.join(dbFolderPath, "schema.sql");
const seedPath = path.join(dbFolderPath, "seed.sql");

//connect with sqlite database
const db = new sqlite3.Database(dbPath, (err) => errorHandler(err));
//initialize database
db.serialize(() => {
    //find and execute SQL in schema.sql
    if (fs.existsSync(schemaPath)) {
        const schemaSQL = fs.readFileSync(schemaPath, "utf8");
        db.exec(schemaSQL, (err) => errorHandler(err));
    } else { console.warn("schema not found: " + schemaPath); }

    //find and execute SQL in seed.sql
    if (fs.existsSync(seedPath)) {
        const seedSQL = fs.readFileSync(seedPath, "utf8");
        db.exec(seedSQL, (err) => errorHandler(err));
    } else { console.warn("seed not found: " + seedPath); }
})

//handle expected error in console
function errorHandler(err) {
    if (err) { console.error("Error on database: ", err.message); }
}