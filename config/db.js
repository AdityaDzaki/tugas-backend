const mysql = require("mysql2");

const dbConnection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

dbConnection.connect((error) => {
    if (error) {
        console.log("Koneksi database gagal");
        console.log(error);
        return;
    }

    console.log("Database Connected");
});

module.exports = dbConnection;