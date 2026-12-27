import { Router } from 'express';
import {
  listEvents,
  getEvent,
  createEventHandler,
  updateEventHandler,
  deleteEventHandler,
} from '../controllers/eventController.js';
import { validateId } from '../middleware/validateId.js';
import { validateEvent } from '../middleware/validateEvent.js';

const router = Router();

router.get('/', listEvents);
router.get('/:id', validateId, getEvent);
router.post('/', validateEvent, createEventHandler);
router.put('/:id', validateId, validateEvent, updateEventHandler);
router.delete('/:id', validateId, deleteEventHandler);

export default router;
