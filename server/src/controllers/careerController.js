import CareerPath from '../models/CareerPath.js';

// GET /api/careers — supports optional ?domain= filter
export async function getCareerPaths(req, res, next) {
  try {
    const { domain } = req.query;
    const filter = {};
    if (domain && domain !== 'All') filter.domain = domain;

    const paths = await CareerPath.find(filter).sort({ name: 1 });
    res.json({ count: paths.length, paths });
  } catch (err) {
    next(err);
  }
}

// GET /api/careers/:id
export async function getCareerPathById(req, res, next) {
  try {
    const path = await CareerPath.findById(req.params.id);
    if (!path) {
      return res.status(404).json({ message: 'Career path not found' });
    }
    res.json({ path });
  } catch (err) {
    next(err);
  }
}

// POST /api/careers — used by our seed script for now, no auth gate yet
export async function createCareerPath(req, res, next) {
  try {
    const path = await CareerPath.create(req.body);
    res.status(201).json({ message: 'Career path created', path });
  } catch (err) {
    next(err);
  }
}