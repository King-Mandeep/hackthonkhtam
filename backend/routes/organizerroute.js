import express from 'express';
import {checkInUser, setAEvent} from "../controllers/organizerControllers.js";
import { authenticateUser } from '../middleware/authmiddleware.js';
import { authorizeRoles } from '../middleware/atuhorizeRoles.js';

const router = express.Router();

router.post('/setEvent',authenticateUser,authorizeRoles('organizer'), setAEvent);

router.post('/checkIn',authenticateUser,authorizeRoles('organizer'),checkInUser);


export default router;
