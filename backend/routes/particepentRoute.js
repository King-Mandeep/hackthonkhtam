import express from 'express';
import {showEvents} from "../controllers/allController.js";
import { authenticateUser } from '../middleware/authmiddleware.js';
import { authorizeRoles } from '../middleware/atuhorizeRoles.js';
import { eventRegister } from '../controllers/particepantController.js';

const router = express.Router();

router.post('/registerEvent', authenticateUser,eventRegister);




export default router;
