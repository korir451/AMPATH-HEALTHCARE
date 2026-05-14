const { getConnection } = require('../config/db');

class Appointment {
  static async create(appointmentData) {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const { patientName, patientEmail, service, dateTime } = appointmentData;
    
    // Convert ISO datetime to MySQL DATETIME format (YYYY-MM-DD HH:MM:SS)
    const date = new Date(dateTime);
    const mysqlDateTime = date.toISOString().slice(0, 19).replace('T', ' ');
    
    const [result] = await connection.execute(
      'INSERT INTO appointments (patient_name, patient_email, service, date_time) VALUES (?, ?, ?, ?)',
      [patientName, patientEmail, service, mysqlDateTime]
    );
    return { id: result.insertId, patientName, patientEmail, service, dateTime };
  }

  static async findAll() {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const [rows] = await connection.execute(
      'SELECT * FROM appointments ORDER BY created_at DESC'
    );
    return rows;
  }
}

module.exports = Appointment;
