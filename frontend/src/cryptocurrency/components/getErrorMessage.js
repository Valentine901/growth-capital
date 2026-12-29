export const getErrorMessage = (err, fallback = 'Something went wrong') => {
  const detail = err.response?.data?.detail;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) return detail.map((d) => d.msg).join(', '); // FastAPI validation errors
  if (err.request && !err.response) return 'Could not reach the server';
  return fallback;
};