-- AMPATH Healthcare Database Schema
-- Run this script to create the database and tables

CREATE DATABASE IF NOT EXISTS ampath_healthcare;
USE ampath_healthcare;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('patient', 'doctor', 'admin') DEFAULT 'patient',
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_name VARCHAR(255) NOT NULL,
  patient_email VARCHAR(255) NOT NULL,
  service VARCHAR(255) NOT NULL,
  date_time DATETIME NOT NULL,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messages table
CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'read') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  specialty VARCHAR(255) NOT NULL,
  bio TEXT,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  summary TEXT NOT NULL,
  content TEXT,
  category VARCHAR(100) NOT NULL,
  author VARCHAR(255) DEFAULT 'AMPATH Health',
  published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO doctors (name, specialty, bio, image_url) VALUES
('Dr. Lydia Mwangi', 'Internal Medicine Specialist', 'Experienced physician with 15+ years in internal medicine.', 'https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=800&q=80'),
('Dr. Paul Ochieng', 'Obstetrics & Gynecology', 'Specialist in maternal and reproductive health.', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80'),
('Nurse Esther N.', 'Community Health Nursing', 'Dedicated to community health outreach and patient education.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80');

INSERT INTO blog_posts (title, summary, content, category, author) VALUES
('Expanding health screening services in rural areas', 'AMPATH Health launched new mobile clinics to bring care closer to remote communities.', 'Our new mobile health units will provide comprehensive screening services including blood pressure monitoring, diabetes testing, and maternal health checkups.', 'Community', 'AMPATH Health'),
('Tips for staying healthy during seasonal changes', 'Practical advice for preventing infections and maintaining strong immune health.', 'As seasons change, it\'s important to adapt your health routine to prevent common illnesses and maintain optimal wellness.', 'Wellness', 'AMPATH Health'),
('How donations help strengthen patient care', 'Discover how donor contributions fund critical services and support families in need.', 'Your generous donations directly support our mission to provide quality healthcare to underserved communities.', 'Support', 'AMPATH Health');