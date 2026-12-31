import { Router } from 'express';
import { Service } from '../models/index.js';
import { HttpError } from '../middleware/errors.js';
import { objectId, serviceBody, serviceStatusBody } from '../validation.js';

const router = Router();

async function updateService(id, changes) {
  const service = await Service.findByIdAndUpdate(objectId.parse(id), changes, { new: true, runValidators: true });
  if (!service) throw new HttpError(404, 'Service not found');
  return service;
}

router.get('/', async (req, res) => res.json(await Service.find().sort({ category: 1, name: 1 })));

router.post('/', async (req, res) => {
  const data = serviceBody.parse(req.body);
  const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) throw new HttpError(400, 'Name must contain letters or numbers');
  res.status(201).json(await Service.create({ ...data, slug }));
});

router.patch('/:id/status', async (req, res) => {
  const { status } = serviceStatusBody.parse(req.body);
  res.json(await updateService(req.params.id, { status }));
});

// Simulated check: no network calls. 80% healthy, otherwise degraded.
router.post('/:id/check', async (req, res) => {
  const status = Math.random() < 0.8 ? 'operational' : 'degraded';
  res.json(await updateService(req.params.id, { status, lastCheckedAt: new Date() }));
});

export default router;
