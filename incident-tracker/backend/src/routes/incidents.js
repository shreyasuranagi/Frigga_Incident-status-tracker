import { Router } from 'express';
import { Incident, Service } from '../models/index.js';
import { HttpError } from '../middleware/errors.js';
import { objectId, incidentQuery, incidentBody, transitionBody } from '../validation.js';
import { transitionError } from '../transitions.js';

const router = Router();
const populate = (query) => query.populate('affectedServices', 'name status');

router.get('/', async (req, res) => {
  const filter = incidentQuery.parse(req.query);
  res.json(await populate(Incident.find(filter).sort({ createdAt: -1 }).limit(100)));
});

router.post('/', async (req, res) => {
  const { serviceStatus, ...data } = incidentBody.parse(req.body);
  const ids = [...new Set(data.affectedServices)];
  if ((await Service.countDocuments({ _id: { $in: ids } })) !== ids.length) {
    throw new HttpError(400, 'One or more affected services do not exist');
  }
  const incident = await Incident.create({
    ...data,
    affectedServices: ids,
    updates: [{ status: 'investigating', message: data.summary }],
  });
  if (serviceStatus) await Service.updateMany({ _id: { $in: ids } }, { status: serviceStatus });
  res.status(201).json(await populate(Incident.findById(incident._id)));
});

router.patch('/:id/status', async (req, res) => {
  const id = objectId.parse(req.params.id);
  const { status, message, reopen } = transitionBody.parse(req.body);
  const current = await Incident.findById(id);
  if (!current) throw new HttpError(404, 'Incident not found');
  const problem = transitionError(current.status, status, reopen);
  if (problem) throw new HttpError(409, problem);

  // Matching on the old status stops two simultaneous requests both succeeding.
  const updated = await Incident.findOneAndUpdate(
    { _id: id, status: current.status },
    { status, $push: { updates: { status, message } } },
    { new: true },
  );
  if (!updated) throw new HttpError(409, 'Incident changed, refresh and try again');

  if (status === 'resolved') {
    // Restore only services that no other open incident still affects.
    const busy = await Incident.distinct('affectedServices', { status: { $ne: 'resolved' } });
    await Service.updateMany(
      { _id: { $in: updated.affectedServices, $nin: busy } },
      { status: 'operational' },
    );
  }
  res.json(await populate(Incident.findById(id)));
});

router.delete('/:id', async (req, res) => {
  const deleted = await Incident.findByIdAndDelete(objectId.parse(req.params.id));
  if (!deleted) throw new HttpError(404, 'Incident not found');
  res.status(204).end();
});

export default router;
