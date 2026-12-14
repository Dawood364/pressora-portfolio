export function notFound(req, res) {
  res.status(404).json({ ok: false, message: 'Not found' });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, message: 'Invalid JSON body.' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, message: 'Request body too large.' });
  }
  console.error('[error]', err);
  res.status(err.status || 500).json({ ok: false, message: 'Something went wrong. Please try WhatsApp instead.' });
}
