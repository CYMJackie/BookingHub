//message of successfully running SQL
function logSuccess(label, filePath) {
    console.log(`[DB Success] ${label} operated: ${filePath}`);
}

//message of wrong SQL
function logDBError(err) {
    if (!err) return;
    console.error(`[DB ERROR]: ${err.message}`);
}

//message of missing database files
function logFileNotFound(label, filePath) {
    console.warn(`[DB WARN] ${label} not found: ${filePath}`);
}

module.exports = {
    logSuccess,
    logDBError,
    logFileNotFound
};

