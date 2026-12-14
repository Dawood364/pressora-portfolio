import Inquiry from '../models/Inquiry.js';
import { isDBConnected } from '../config/db.js';

export async function createInquiry(req, res, next) {
  if (!isDBConnected()) {
    return res.status(503).json({
      ok: false,
      code: 'DB_UNAVAILABLE',
      message: 'The inquiry form is temporarily unavailable.',
    });
  }
  try {
    await Inquiry.create({
      ...req.inquiry,
      meta: { ip: req.ip, userAgent: req.get('user-agent')?.slice(0, 300) },
    });
    res.status(201).json({ ok: true, message: 'Inquiry received. Thank you!' });
  } catch (err) {
    next(err);
  }
}
