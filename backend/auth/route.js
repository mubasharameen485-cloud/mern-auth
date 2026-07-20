

import express from 'express';
import { registerUser, loginUser, logoutUser,  } from './controller.js'; 
import { verifyToken } from '../midllware/authMidlle.js'; 


const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);


export default router;