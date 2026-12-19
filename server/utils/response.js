export const ok = (res, data = null, status = 200) =>
  res.status(status).json({ success: true, data });

export const fail = (res, message = 'Something went wrong', status = 400) =>
  res.status(status).json({ success: false, message });
