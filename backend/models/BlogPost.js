const { getConnection } = require('../config/db');

class BlogPost {
  static async findAll() {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const [rows] = await connection.execute(
      'SELECT * FROM blog_posts ORDER BY published_at DESC'
    );
    return rows;
  }

  static async create(postData) {
    const connection = getConnection();
    if (!connection) throw new Error('Database not connected');

    const { title, summary, content, category, author } = postData;
    const [result] = await connection.execute(
      'INSERT INTO blog_posts (title, summary, content, category, author) VALUES (?, ?, ?, ?, ?)',
      [title, summary, content, category, author]
    );
    return { id: result.insertId, title, summary, content, category, author };
  }
}

module.exports = BlogPost;
