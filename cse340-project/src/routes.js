
import express from "express";
import { validationResult } from "express-validator";

import {
    buildHome,
    buildDashboard
} from "./controllers/index.js";

import {
    buildRegister,
    registerAccount,
    buildLogin,
    loginAccount,
    logoutAccount
} from "./controllers/account.js";

import { buildUsers } from "./controllers/users.js";

import {
    requireLogin,
    requireRole
} from "./middleware/authenticate.js";

import {
    buildOrganizations,
    showOrganizationDetailsPage,
    buildNewOrganization,
    createNewOrganization,
    buildEditOrganization,
    updateOrganizationDetails
} from "./controllers/organizations.js";

import {
    buildProjects,
    showProjectDetailsPage,
    buildProjectCategories,
    updateProjectCategoriesController,
    buildNewProject,
    createNewProject,
    buildEditProject,
    updateProjectDetails,
    volunteerForProject,
    removeVolunteerFromProject
} from "./controllers/projects.js";

import {
    buildCategories,
    showCategoryDetailsPage,
    buildNewCategory,
    createNewCategory,
    buildEditCategory,
    updateCategoryDetails
} from "./controllers/categories.js";

import {
    organizationCreateRules,
    organizationUpdateRules,
    projectRules,
    categoryRules,
    projectCategoryRules
} from "./middleware/validators.js";

import {
    triggerError,
    pageNotFound,
    errorHandler
} from "./controllers/errors.js";

const router = express.Router();

// Validation error handler
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);

    if (errors.isEmpty()) {
        return next();
    }

    req.flash("error", errors.array().map(error => error.msg));
    req.flash("oldInput", req.body);

    return res.redirect(req.originalUrl);
};

// Home
router.get("/", buildHome);

// Account routes
router.get("/account/register", buildRegister);
router.post("/account/register", registerAccount);

router.get("/account/login", buildLogin);
router.post("/account/login", loginAccount);

router.get("/account/logout", requireLogin, logoutAccount);

// Dashboard
router.get("/dashboard", requireLogin, buildDashboard);

// Users - administrators only
router.get("/users", requireLogin, requireRole("admin"), buildUsers);

// Organizations
router.get("/organizations", buildOrganizations);
router.get("/organization/:id", showOrganizationDetailsPage);

// Create organization - admin only
router.get(
    "/new-organization",
    requireLogin,
    requireRole("admin"),
    buildNewOrganization
);

router.post(
    "/new-organization",
    requireLogin,
    requireRole("admin"),
    organizationCreateRules,
    handleValidationErrors,
    createNewOrganization
);

// Edit organization - admin only
router.get(
    "/edit-organization/:id",
    requireLogin,
    requireRole("admin"),
    buildEditOrganization
);

router.post(
    "/edit-organization/:id",
    requireLogin,
    requireRole("admin"),
    organizationUpdateRules,
    handleValidationErrors,
    updateOrganizationDetails
);

// Projects
router.get("/projects", buildProjects);

router.get(
    "/project/:id/categories",
    requireLogin,
    requireRole("admin"),
    buildProjectCategories
);

router.get("/project/:id", showProjectDetailsPage);

// Volunteer for a project - logged-in users only
router.post(
    "/project/:id/volunteer",
    requireLogin,
    volunteerForProject
);

// Remove volunteer registration - logged-in users only
router.post(
    "/project/:id/volunteer/remove",
    requireLogin,
    removeVolunteerFromProject
);

// Update project categories - admin only
router.post(
    "/project/:id/categories",
    requireLogin,
    requireRole("admin"),
    projectCategoryRules,
    handleValidationErrors,
    updateProjectCategoriesController
);

// Create project - admin only
router.get(
    "/new-project",
    requireLogin,
    requireRole("admin"),
    buildNewProject
);

router.post(
    "/new-project",
    requireLogin,
    requireRole("admin"),
    projectRules,
    handleValidationErrors,
    createNewProject
);

// Edit project - admin only
router.get(
    "/edit-project/:id",
    requireLogin,
    requireRole("admin"),
    buildEditProject
);

router.post(
    "/edit-project/:id",
    requireLogin,
    requireRole("admin"),
    projectRules,
    handleValidationErrors,
    updateProjectDetails
);

// Categories
router.get("/categories", buildCategories);

// Create category - admin only
router.get(
    "/new-category",
    requireLogin,
    requireRole("admin"),
    buildNewCategory
);

router.post(
    "/new-category",
    requireLogin,
    requireRole("admin"),
    categoryRules,
    handleValidationErrors,
    createNewCategory
);

// Edit category - admin only
router.get(
    "/edit-category/:id",
    requireLogin,
    requireRole("admin"),
    buildEditCategory
);

router.post(
    "/edit-category/:id",
    requireLogin,
    requireRole("admin"),
    categoryRules,
    handleValidationErrors,
    updateCategoryDetails
);

// Category details
router.get("/category/:id", showCategoryDetailsPage);

// Test error route
router.get("/test-error", triggerError);

// 404 handler
router.use(pageNotFound);

// Global error handler
router.use(errorHandler);

export default router;
