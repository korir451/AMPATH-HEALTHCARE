const { getConnection } = require('../config/db');

class Doctor {
  static async findAll() {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const [rows] = await connection.execute(
      'SELECT * FROM doctors ORDER BY name ASC'
    );
    return rows;
  }

  static async create(doctorData) {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const { name, specialty, bio, imageUrl } = doctorData;
    const [result] = await connection.execute(
      'INSERT INTO doctors (name, specialty, bio, image_url) VALUES (?, ?, ?, ?)',
      [name, specialty, bio, imageUrl]
    );
    return { id: result.insertId, name, specialty, bio, imageUrl };
  }
}

module.exports = Doctor;
