-- Database: career_guidance_db

CREATE DATABASE IF NOT EXISTS career_guidance_db;
USE career_guidance_db;

CREATE TABLE IF NOT EXISTS careers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    stream VARCHAR(50) NOT NULL,
    career_name VARCHAR(100) NOT NULL,
    required_subject VARCHAR(100) DEFAULT NULL,
    min_score INT DEFAULT 0,
    description TEXT
);

-- Initial Data Seeding

-- 1. MATHS Stream
INSERT INTO careers (stream, career_name, min_score, description) VALUES
('maths', 'Engineering (Civil/Mech/Elec)', 10, 'Strong analysis skills suitable for Engineering.'),
('maths', 'Physical Science', 6, 'Good foundation for science and management degrees.'),
('maths', 'Teaching (Maths/Science)', 6, 'Educational career path.'),
('maths', 'NVQ Level 5/6 (Tech)', 0, 'Consider technical pathways.'),
('maths', 'Construction Supervisor', 0, 'Hands-on technical role.');

-- Maths Subject Specific
INSERT INTO careers (stream, career_name, required_subject, description) VALUES
('maths', 'Software Engineering', 'ICT', 'High demand tech career.'),
('maths', 'Computer Science', 'ICT', 'Theoretical and practical computing.'),
('maths', 'Cyber Security', 'ICT', 'Growing field in security.'),
('maths', 'Chemical Engineering', 'Chemistry', 'Process engineering.'),
('maths', 'Material Science', 'Chemistry', 'Research and industrial applications.');

-- 2. BIO Stream
INSERT INTO careers (stream, career_name, min_score, description) VALUES
('bio', 'Medicine (MBBS)', 10, 'Medical faculty potential.'),
('bio', 'Dental Surgery', 10, 'Dental faculty potential.'),
('bio', 'Nursing', 6, 'Allied health sciences.'),
('bio', 'Medical Lab Tech', 6, 'Laboratory diagnostic services.'),
('bio', 'Sports Science', 0, 'Physical education and sports management.');

-- Bio Subject Specific
INSERT INTO careers (stream, career_name, required_subject, description) VALUES
('bio', 'Agricultural Science', 'Agriculture', 'Focus on food production and farming tech.'),
('bio', 'Food Technology', 'Agriculture', 'Food processing and safety industry.'),
('bio', 'Biophysics', 'Physics', 'Bridge between biology and physics.');

-- 3. COMMERCE Stream
INSERT INTO careers (stream, career_name, min_score, description) VALUES
('commerce', 'Management Degree', 10, 'Leadership roles in business.'),
('commerce', 'Chartered Accounting', 10, 'Professional accounting qualification.'),
('commerce', 'Marketing Management', 6, 'Brand and sales management.'),
('commerce', 'Human Resource Mgt', 6, 'Personnel and talent management.'),
('commerce', 'Sales Executive', 0, 'Entry level business roles.');

-- Commerce Subject Specific
INSERT INTO careers (stream, career_name, required_subject, description) VALUES
('commerce', 'Business Info Systems', 'ICT', 'Technological business solutions.'),
('commerce', 'E-Commerce Specialist', 'ICT', 'Online business management.'),
('commerce', 'Economic Policy Analyst', 'Economics', 'Government and think-tank roles.');

-- 4. ARTS Stream
INSERT INTO careers (stream, career_name, min_score, description) VALUES
('arts', 'Law (LLB)', 10, 'Legal profession.'),
('arts', 'International Relations', 10, 'Diplomacy and global affairs.'),
('arts', 'Social Work', 6, 'Community service management.'),
('arts', 'Teaching', 6, 'Education sector.'),
('arts', 'Tourism Guide', 0, 'Hospitality and travel industry.');

-- Arts Subject Specific
INSERT INTO careers (stream, career_name, required_subject, description) VALUES
('arts', 'Journalism', 'Media', 'News and reporting.'),
('arts', 'Digital Media Specialist', 'Media', 'Content creation and management.'),
('arts', 'Town Planning', 'Geography', 'Urban development.'),
('arts', 'Public Administration', 'Political Science', 'Civil service roles.');

-- 5. TECH Stream
INSERT INTO careers (stream, career_name, min_score, description) VALUES
('tech', 'Industrial Technology', 0, 'Manufacturing and industry roles.');

-- Tech Subject Specific
INSERT INTO careers (stream, career_name, required_subject, description) VALUES
('tech', 'Mechatronics', 'Engineering Tech (ET)', 'Robotics and automation.'),
('tech', 'Automobile Tech', 'Engineering Tech (ET)', 'Vehicle engineering.'),
('tech', 'Food Technology', 'Bio Systems Tech (BST)', 'Food industry.'),
('tech', 'Network Administrator', 'ICT', 'IT infrastructure.');
