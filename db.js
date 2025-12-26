const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres", 
    host: "db",
    database: "db123",
    password: "123456",
    port: 5432,
});

module.exports = pool