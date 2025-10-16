import express from 'express';
import {showEvents} from "../controllers/allController.js";
import { authenticateUser } from '../middleware/authmiddleware.js';
import { authorizeRoles } from '../middleware/atuhorizeRoles.js';
import {detailOfEvent} from "../controllers/allController.js";
const router = express.Router();

router.get('/getEvent', showEvents);
router.get("/detail/:id",detailOfEvent);




export default router;
