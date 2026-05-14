const { getConnection } = require('../config/db');

class User {
  static async create(userData) {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const { name, email, password, phone } = userData;
    const [result] = await connection.execute(
      'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)',
      [name, email, password, phone]
    );
    return { id: result.insertId, name, email, password, phone };
  }

  static async findByEmail(email) {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  static async findById(id) {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const [rows] = await connection.execute(
      'SELECT id, name, email, role, phone, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }
}

module.exports = User;
