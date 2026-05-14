const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

async function seedDatabase() {
  let connection;

  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'ampath_healthcare',
    });

    console.log('Connected to MySQL database');

    // Insert sample doctors
    await connection.execute(`
      INSERT INTO doctors (name, specialty, bio, image_url) VALUES
      ('Dr. Lydia Mwangi', 'Internal Medicine Specialist', 'Experienced physician with 15+ years in internal medicine.', 'https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=800&q=80'),
      ('Dr. Paul Ochieng', 'Obstetrics & Gynecology', 'Specialist in maternal and reproductive health.', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80'),
      ('Nurse Esther N.', 'Community Health Nursing', 'Dedicated to community health outreach and patient education.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80')
      ON DUPLICATE KEY UPDATE name=name
    `);

    // Insert sample blog posts
    await connection.execute(`
      INSERT INTO blog_posts (title, summary, content, category, author) VALUES
      ('Expanding health screening services in rural areas', 'AMPATH Health launched new mobile clinics to bring care closer to remote communities.', 'Our new mobile health units will provide comprehensive screening services including blood pressure monitoring, diabetes testing, and maternal health checkups.', 'Community', 'AMPATH Health'),
      ('Tips for staying healthy during seasonal changes', 'Practical advice for preventing infections and maintaining strong immune health.', 'As seasons change, it\'s important to adapt your health routine to prevent common illnesses and maintain optimal wellness.', 'Wellness', 'AMPATH Health'),
      ('How donations help strengthen patient care', 'Discover how donor contributions fund critical services and support families in need.', 'Your generous donations directly support our mission to provide quality healthcare to underserved communities.', 'Support', 'AMPATH Health')
      ON DUPLICATE KEY UPDATE title=title
    `);

    console.log('Database seeded successfully');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    if (connection) {
      await connection.end();
      console.log('Database connection closed');
    }
  }
}

seedDatabase();