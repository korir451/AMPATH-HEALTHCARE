const { getConnection } = require('../config/db');

class Message {
  static async create(messageData) {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const { name, email, message } = messageData;
    const [result] = await connection.execute(
      'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)',
      [name, email, message]
    );
    return { id: result.insertId, name, email, message };
  }

  static async findAll() {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const [rows] = await connection.execute(
      'SELECT * FROM messages ORDER BY created_at DESC'
    );
    return rows;
  }
}

module.exports = Message;
