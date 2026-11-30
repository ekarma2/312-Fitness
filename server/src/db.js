const { Pool, types } = require('pg');
types.setTypeParser(1082, (value) => value);
module.exports = new Pool({ connectionString: process.env.DATABASE_URL });
