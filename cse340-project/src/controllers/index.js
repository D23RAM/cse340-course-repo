
const buildHome = (req, res) => {
    res.render("index", {
        title: "Home"
    });
};

// Display dashboard for logged-in users
const buildDashboard = (req, res) =>
    res.render("account/dashboard", { title: "Dashboard" });

export {
    buildHome,
    buildDashboard
};
