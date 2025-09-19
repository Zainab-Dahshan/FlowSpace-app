const express = require('express');
const { PrismaClient } = require('@prisma/client');
const protect = require('../middleware/protect');

const prisma = new PrismaClient();
const router = express.Router();

// Apply protect middleware to all routes
router.use(protect);

// Create a new project
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    const project = await prisma.project.create({
      data: {
        name,
        description,
        userId: req.user.id,
      },
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create project', error: error.message });
  }
});

// Get all projects for the authenticated user
router.get('/', async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: { userId: req.user.id },
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch projects', error: error.message });
  }
});

// Get a single project by id
router.get('/:id', async (req, res) => {
  try {
    const project = await prisma.project.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.user.id,
      },
    });
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch project', error: error.message });
  }
});

// Update a project by id
router.put('/:id', async (req, res) => {
  try {
    const { name, description } = req.body;
    const project = await prisma.project.updateMany({
      where: {
        id: parseInt(req.params.id),
        userId: req.user.id,
      },
      data: {
        name,
        description,
      },
    });
    if (project.count === 0) {
      return res.status(404).json({ message: 'Project not found or not authorized' });
    }
    res.json({ message: 'Project updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update project', error: error.message });
  }
});

// Delete a project by id
router.delete('/:id', async (req, res) => {
  try {
    const project = await prisma.project.deleteMany({
      where: {
        id: parseInt(req.params.id),
        userId: req.user.id,
      },
    });
    if (project.count === 0) {
      return res.status(404).json({ message: 'Project not found or not authorized' });
    }
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete project', error: error.message });
  }
});

module.exports = router;
