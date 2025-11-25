const Pool = require('pg').Pool
const pool = new Pool({
    user: 'fool',
    host: 'localhost',
    database: 'trainingweb',
    password: 'fool',
    port: 5432
})

const getUsers = async(username, password) => {
    const query = 'SELECT * FROM users WHERE username = $1 and password = $2'
    const value = [username, password]

    const results = await pool.query(query, value)
    return results.rows;
}

module.exports = {
    getUsers
}