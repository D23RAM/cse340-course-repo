
import {
    getVolunteerProjects
} from "../models/projects.js";

const buildHome = (req, res) => {
    res.render("index", {
        title: "Home"
    });
};

// Display dashboard for logged-in users
const buildDashboard = async (req, res, next) => {
    try {
        const userId = req.session.user.user_id;

        const volunteerProjects = await getVolunteerProjects(userId);

        res.render("account/dashboard", {
            title: "Dashboard",
            volunteerProjects
        });
    } catch (error) {
        next(error);
    }
};

export {
    buildHome,
    buildDashboard
};
