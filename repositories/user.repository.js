const Pool = require('pg').Pool
const pool = new Pool({
    user: process.env.DB_USER || 'fool',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'trainingweb',
    password: process.env.DB_PASSWORD || 'fool',
    port: process.env.DB_PORT || 5432
})

const getUser = async(user) => {
    const query = {
        text: `SELECT * FROM users WHERE ${user.parameter} = $1 LIMIT 1`,
        values: [user.value]
    }
    const result = await pool.query(query)

    return result.rows[0] || null
}

const createUser = async({ email, password_hash = null, google_id = null, username, avatar_url = null, login_type = 'local' }) => {
    const query = {
        text: "INSERT INTO users(email, password_hash, google_id, username, avatar_url, login_type) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
        values: [email, password_hash, google_id, username, avatar_url, login_type]
    }

    const results = await pool.query(query)

    return results.rows[0]
}

module.exports = {
    getUser,
    createUser
}