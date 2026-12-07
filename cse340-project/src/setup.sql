
-- Create organization table
CREATE TABLE organization (
    organization_id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    logo_filename VARCHAR(255) NOT NULL
);

-- Insert sample organizations
INSERT INTO organization
    (name, description, contact_email, logo_filename)
VALUES
('BrightFuture Builders',
 'A nonprofit focused on improving community infrastructure through sustainable construction projects.',
 'info@brightfuturebuilders.org',
 'brightfuture-logo.png'),

('GreenHarvest Growers',
 'An urban farming collective promoting food sustainability and education in local neighborhoods.',
 'contact@greenharvest.org',
 'greenharvest-logo.png'),

('UnityServe Volunteers',
 'A volunteer coordination group supporting local charities and service initiatives.',
 'hello@unityserve.org',
 'unityserve-logo.png');


-- Create service project table
CREATE TABLE service_project (
    project_id SERIAL PRIMARY KEY,
    organization_id INTEGER NOT NULL REFERENCES organization(organization_id),
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(200) NOT NULL,
    date DATE NOT NULL
);

-- Insert sample service projects
INSERT INTO service_project
(organization_id, title, description, location, date)
VALUES
(1, 'Community Park Renovation', 'Renovating a local park and improving public spaces.', 'Paramaribo', '2026-11-15'),
(1, 'School Repairs', 'Repairing classrooms and improving school facilities.', 'Lelydorp', '2026-11-20'),
(1, 'Community Center Cleanup', 'Cleaning and improving a neighborhood community center.', 'Paramaribo', '2026-11-25'),
(1, 'Safe Playground Project', 'Building a safer playground for local children.', 'Wanica', '2026-12-01'),
(1, 'Neighborhood Road Improvement', 'Improving roads and pathways in the community.', 'Commewijne', '2026-12-05'),
(2, 'Community Garden Day', 'Creating a shared garden for local residents.', 'Paramaribo', '2026-11-16'),
(2, 'Tree Planting Initiative', 'Planting trees to support a greener environment.', 'Lelydorp', '2026-11-21'),
(2, 'Urban Farming Workshop', 'Teaching residents how to grow their own food.', 'Wanica', '2026-11-26'),
(2, 'School Vegetable Garden', 'Establishing a vegetable garden at a local school.', 'Paramaribo', '2026-12-02'),
(2, 'Food Sustainability Fair', 'Promoting sustainable food production and healthy eating.', 'Commewijne', '2026-12-06'),
(3, 'Food Donation Drive', 'Collecting and distributing food to families in need.', 'Paramaribo', '2026-11-17'),
(3, 'Senior Citizen Support', 'Providing assistance and companionship to elderly residents.', 'Lelydorp', '2026-11-22'),
(3, 'Neighborhood Cleanup', 'Organizing volunteers to clean public areas.', 'Wanica', '2026-11-27'),
(3, 'Clothing Donation Campaign', 'Collecting clothes for families in need.', 'Paramaribo', '2026-12-03'),
(3, 'Community Volunteer Day', 'Bringing volunteers together for local service activities.', 'Commewijne', '2026-12-07');


-- Create category table
CREATE TABLE category (
    category_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- Insert service project categories
INSERT INTO category (name)
VALUES
('Environment'),
('Education'),
('Community Development'),
('Social Support');


-- Create junction table for projects and categories
CREATE TABLE project_category (
    project_id INTEGER NOT NULL REFERENCES service_project(project_id) ON DELETE CASCADE,
    category_id INTEGER NOT NULL REFERENCES category(category_id) ON DELETE CASCADE,
    PRIMARY KEY (project_id, category_id)
);


-- Associate service projects with categories
INSERT INTO project_category (project_id, category_id)
VALUES
(1, 3),
(2, 2),
(3, 3),
(4, 3),
(5, 3),
(6, 1),
(6, 3),
(7, 1),
(8, 1),
(8, 2),
(9, 1),
(9, 2),
(10, 1),
(10, 2),
(11, 4),
(12, 4),
(13, 1),
(13, 3),
(14, 4),
(15, 3),
(15, 4);
-- Create users table
CREATE TABLE IF NOT EXISTS users (
    user_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'user',
    CONSTRAINT valid_user_role CHECK (role IN ('admin', 'user'))
);


-- Create volunteers junction table
CREATE TABLE volunteers (
    user_id INTEGER NOT NULL,
    project_id INTEGER NOT NULL,

    PRIMARY KEY (user_id, project_id),

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    FOREIGN KEY (project_id)
        REFERENCES service_project(project_id)
        ON DELETE CASCADE
);
