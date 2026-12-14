const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v) => (typeof v === 'string' ? v.trim() : '');

/** Validate and sanitise the inquiry payload; rejects bots via honeypot. */
export default function validateInquiry(req, res, next) {
  const body = req.body ?? {};

  // Honeypot: real users never fill this hidden field. Pretend success.
  if (str(body.website)) return res.status(200).json({ ok: true, message: 'Thanks!' });

  const data = {
    name: str(body.name),
    email: str(body.email).toLowerCase(),
    service: str(body.service),
    message: str(body.message),
  };

  const errors = {};
  if (data.name.length < 2 || data.name.length > 80) errors.name = 'Name must be 2–80 characters.';
  if (!EMAIL_RE.test(data.email) || data.email.length > 160) errors.email = 'A valid email is required.';
  if (!data.service || data.service.length > 80) errors.service = 'Please choose a service.';
  if (data.message.length < 20 || data.message.length > 2000) errors.message = 'Description must be 20–2000 characters.';

  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, message: 'Please check the form fields.', errors });
  }
  req.inquiry = data;
  next();
}
