import { Router } from 'express';
import Project from '../models/Project.js';

const router = Router();

/**
 * POST /api/projects
 * Create a new ML project
 */
router.post('/', async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Project name is required' });
    }

    const project = await Project.create({
      user: req.user.id,
      name,
      description: description || '',
    });

    res.status(201).json({ project });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/projects
 * List user's projects with pagination
 */
router.get('/', async (req, res, next) => {
  try {
    const { status, sort = '-updatedAt', page = 1, limit = 10 } = req.query;
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));

    const filter = { user: req.user.id };
    if (status) filter.status = status;

    const [projects, total] = await Promise.all([
      Project.find(filter)
        .sort(sort)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .select('-session_state'), // Exclude heavy field for list view
      Project.countDocuments(filter),
    ]);

    res.json({
      projects,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/projects/:id
 * Get single project with full session_state
 */
router.get('/:id', async (req, res, next) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ project });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/projects/:id
 * Update project metadata or session_state
 */
router.put('/:id', async (req, res, next) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const allowedUpdates = ['name', 'description', 'status', 'session_state'];
    const updates = {};
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    Object.assign(project, updates);
    await project.save();

    res.json({ project });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/projects/:id
 * Delete project and associated data
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // TODO: Clean up associated files (datasets, models, charts)

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    next(error);
  }
});

export default router;
