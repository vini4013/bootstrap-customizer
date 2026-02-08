import express from 'express';
import { generateCustomBootstrap, downloadCustomBootstrap } from '../controllers/customizeController.js';

const router = express.Router();

// Generate customized Bootstrap with provided config
router.post('/generate', generateCustomBootstrap);

// Download the generated Bootstrap package
router.get('/download/:id', downloadCustomBootstrap);

export default router;
