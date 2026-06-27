const Project = require('../models/Project');

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user.id });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createProject = async (req, res) => {
  try {
    const project = new Project({
      members: [req.user.id],
      progress: 0,
      tasks: { todo: [], inProgress: [], done: [] },
      ...req.body
    });
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateTasks = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });

    project.tasks = req.body.tasks;
    const total = Object.values(project.tasks).flat().length;
    const done = project.tasks.done.length;
    project.progress = total ? Math.round((done / total) * 100) : 0;

    await project.save();
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};