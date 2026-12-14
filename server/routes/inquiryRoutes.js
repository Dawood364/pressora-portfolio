import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import validateInquiry from '../middleware/validateInquiry.js';
import { createInquiry } from '../controllers/inquiryController.js';

const router = Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, message: 'Too many submissions. Please try again later or use WhatsApp.' },
});

router.post('/', inquiryLimiter, validateInquiry, createInquiry);

export default router;
