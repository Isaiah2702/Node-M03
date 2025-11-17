import express from 'express';
import { createUser, getUsers } from '../controllers/index.js';

const router = express.Router();

// Route to create a new user
router.post('/users', createUser);

// Route to get all users
router.get('/users', getUsers);

export default router;