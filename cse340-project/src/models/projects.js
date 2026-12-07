
import db from "./db.js";

// Get all service projects
const getAllProjects = async () => {
    const sql = `
        SELECT
            service_project.project_id,
            service_project.title,
            service_project.description,
            service_project.date,
            service_project.location,
            service_project.organization_id,
            organization.name AS organization_name
        FROM service_project
        INNER JOIN organization
            ON service_project.organization_id = organization.organization_id
        ORDER BY service_project.date ASC;
    `;

    const result = await db.query(sql);
    return result.rows;
};

// Get projects belonging to one organization
const getProjectsByOrganizationId = async (organizationId) => {
    const sql = `
        SELECT
            service_project.project_id,
            service_project.title,
            service_project.description,
            service_project.date,
            service_project.location,
            service_project.organization_id,
            organization.name AS organization_name
        FROM service_project
        INNER JOIN organization
            ON service_project.organization_id = organization.organization_id
        WHERE service_project.organization_id = $1
        ORDER BY service_project.date ASC;
    `;

    const result = await db.query(sql, [organizationId]);
    return result.rows;
};

// Get upcoming service projects
const getUpcomingProjects = async (limit = 5) => {
    const sql = `
        SELECT
            service_project.project_id,
            service_project.title,
            service_project.description,
            service_project.date,
            service_project.location,
            service_project.organization_id,
            organization.name AS organization_name
        FROM service_project
        INNER JOIN organization
            ON service_project.organization_id = organization.organization_id
        WHERE service_project.date >= CURRENT_DATE
        ORDER BY service_project.date ASC
        LIMIT $1;
    `;

    const result = await db.query(sql, [limit]);
    return result.rows;
};

// Get details for one service project
const getProjectDetails = async (projectId) => {
    const sql = `
        SELECT
            service_project.project_id,
            service_project.title,
            service_project.description,
            service_project.date,
            service_project.location,
            service_project.organization_id,
            organization.name AS organization_name
        FROM service_project
        INNER JOIN organization
            ON service_project.organization_id = organization.organization_id
        WHERE service_project.project_id = $1;
    `;

    const result = await db.query(sql, [projectId]);
    return result.rows[0];
};

// Create a service project
const createProject = async (
    organizationId,
    title,
    description,
    location,
    date
) => {
    const sql = `
        INSERT INTO service_project
            (organization_id, title, description, location, date)
        VALUES ($1, $2, $3, $4, $5);
    `;

    return db.query(sql, [
        organizationId,
        title,
        description,
        location,
        date
    ]);
};

// Update a service project
const updateProject = async (
    projectId,
    organizationId,
    title,
    description,
    location,
    date
) => {
    const sql = `
        UPDATE service_project
        SET
            organization_id = $2,
            title = $3,
            description = $4,
            location = $5,
            date = $6
        WHERE project_id = $1;
    `;

    return db.query(sql, [
        projectId,
        organizationId,
        title,
        description,
        location,
        date
    ]);
};

// Add a user as a volunteer
const addVolunteer = async (userId, projectId) => {
    const sql = `
        INSERT INTO volunteers (user_id, project_id)
        VALUES ($1, $2)
        ON CONFLICT (user_id, project_id) DO NOTHING;
    `;

    return db.query(sql, [userId, projectId]);
};

// Remove a user's volunteer signup
const removeVolunteer = async (userId, projectId) => {
    const sql = `
        DELETE FROM volunteers
        WHERE user_id = $1 AND project_id = $2;
    `;

    return db.query(sql, [userId, projectId]);
};

// Check whether a user has volunteered for a project
const isUserVolunteer = async (userId, projectId) => {
    const sql = `
        SELECT 1
        FROM volunteers
        WHERE user_id = $1 AND project_id = $2;
    `;

    const result = await db.query(sql, [userId, projectId]);
    return result.rowCount > 0;
};

// Get all projects a user has volunteered for
const getVolunteerProjects = async (userId) => {
    const sql = `
        SELECT
            service_project.project_id,
            service_project.title,
            service_project.description,
            service_project.date,
            service_project.location,
            service_project.organization_id,
            organization.name AS organization_name
        FROM volunteers
        INNER JOIN service_project
            ON volunteers.project_id = service_project.project_id
        INNER JOIN organization
            ON service_project.organization_id = organization.organization_id
        WHERE volunteers.user_id = $1
        ORDER BY service_project.date ASC;
    `;

    const result = await db.query(sql, [userId]);
    return result.rows;
};

export {
    getAllProjects,
    getProjectsByOrganizationId,
    getUpcomingProjects,
    getProjectDetails,
    createProject,
    updateProject,
    addVolunteer,
    removeVolunteer,
    isUserVolunteer,
    getVolunteerProjects
};
