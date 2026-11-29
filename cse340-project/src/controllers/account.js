
import bcrypt from "bcryptjs";

import {
    getUserByEmail,
    registerUser
} from "../models/users.js";

// Display registration page
const buildRegister = (req, res) => {
    res.render("account/register", {
        title: "Create Account"
    });
};

// Process registration
const registerAccount = async (req, res, next) => {
    try {
        const firstName = req.body.first_name?.trim();
        const lastName = req.body.last_name?.trim();
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;
        const confirmPassword = req.body.confirm_password;

        if (!firstName || !lastName || !email || !password) {
            req.flash("error", "Please complete all required fields.");
            return res.redirect("/account/register");
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            req.flash("error", "Please enter a valid email address.");
            return res.redirect("/account/register");
        }

        if (password.length < 8) {
            req.flash("error", "Password must contain at least 8 characters.");
            return res.redirect("/account/register");
        }

        if (password !== confirmPassword) {
            req.flash("error", "Passwords do not match.");
            return res.redirect("/account/register");
        }

        const existingUser = await getUserByEmail(email);

        if (existingUser) {
            req.flash("error", "An account with this email already exists.");
            return res.redirect("/account/register");
        }

        const passwordHash = await bcrypt.hash(password, 12);

        await registerUser(
            firstName,
            lastName,
            email,
            passwordHash
        );

        req.flash("success", "Account created successfully. Please log in.");
        return res.redirect("/account/login");

    } catch (error) {
        if (error.code === "23505") {
            req.flash("error", "That email address is already registered.");
            return res.redirect("/account/register");
        }

        next(error);
    }
};

// Display login page
const buildLogin = (req, res) => {
    res.render("account/login", {
        title: "Login"
    });
};

// Process login
const loginAccount = async (req, res, next) => {
    try {
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;

        if (!email || !password) {
            req.flash("error", "Please enter your email and password.");
            return res.redirect("/account/login");
        }

        const user = await getUserByEmail(email);

        if (!user) {
            req.flash("error", "Invalid email or password.");
            return res.redirect("/account/login");
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            req.flash("error", "Invalid email or password.");
            return res.redirect("/account/login");
        }

        // Regenerate session to prevent session fixation
        req.session.regenerate((error) => {
            if (error) {
                return next(error);
            }

            req.session.user = {
                user_id: user.user_id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                role: user.role
            };

            req.session.save((saveError) => {
                if (saveError) {
                    return next(saveError);
                }

                req.flash(
                    "success",
                    `Welcome back, ${user.first_name}!`
                );

                return res.redirect("/dashboard");
            });
        });

    } catch (error) {
        next(error);
    }
};

// Log out
const logoutAccount = (req, res, next) => {
    req.session.destroy((error) => {
        if (error) {
            return next(error);
        }

        res.clearCookie("connect.sid");
        return res.redirect("/");
    });
};

export {
    buildRegister,
    registerAccount,
    buildLogin,
    loginAccount,
    logoutAccount
};
