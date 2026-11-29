
import { query } from "./db.js";

// Find a user by email
const getUserByEmail = async (email) => {
    const sql = `
        SELECT user_id, first_name, last_name, email, password_hash, role
        FROM users
        WHERE email = $1
    `;

    const result = await query(sql, [email]);
    return result.rows[0];
};

// Find a user by ID
const getUserById = async (userId) => {
    const sql = `
        SELECT user_id, first_name, last_name, email, role
        FROM users
        WHERE user_id = $1
    `;

    const result = await query(sql, [userId]);
    return result.rows[0];
};

// Get all registered users
const getAllUsers = async () => {
    const sql = `
        SELECT user_id, first_name, last_name, email, role
        FROM users
        ORDER BY last_name, first_name
    `;

    const result = await query(sql);
    return result.rows;
};

// Register a new user
const registerUser = async (firstName, lastName, email, passwordHash) => {
    const sql = `
        INSERT INTO users (first_name, last_name, email, password_hash)
        VALUES ($1, $2, $3, $4)
        RETURNING user_id, first_name, last_name, email, role
    `;

    const result = await query(sql, [
        firstName,
        lastName,
        email,
        passwordHash
    ]);

    return result.rows[0];
};

export {
    getUserByEmail,
    getUserById,
    getAllUsers,
    registerUser
};
