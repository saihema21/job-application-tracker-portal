const applications = require("../data/applications");

// GET all applications
exports.getApplications = (req, res) => {
  res.json(applications);
};

// ADD application
exports.addApplication = (req, res) => {
  const newApp = {
    id: Date.now(),
    company: req.body.company,
    role: req.body.role,
    status: req.body.status || "Applied"
  };

  applications.push(newApp);
  res.json(newApp);
};

// UPDATE status
exports.updateApplication = (req, res) => {
  const app = applications.find(a => a.id == req.params.id);

  if (!app) return res.status(404).json({ message: "Not found" });

  app.status = req.body.status;
  res.json(app);
};

// DELETE application
exports.deleteApplication = (req, res) => {
  const index = applications.findIndex(a => a.id == req.params.id);

  if (index === -1) return res.status(404).json({ message: "Not found" });

  const deleted = applications.splice(index, 1);
  res.json(deleted);
};