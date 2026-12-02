// Serverless entry for Vercel.
// The full Nest application boots from src/ (npm run start / nest build).
// This handler serves the same health endpoint dependency-free so the
// deployed demo stays a truthful, working skeleton.
module.exports = async (req, res) => {
  if (req.url && req.url.split('?')[0].replace(/\/+$/, '') === '/health') {
    res.setHeader('content-type', 'application/json');
    res.statusCode = 200;
    res.end(JSON.stringify({ status: 'ok', service: 'nestjs-ecommerce-backend' }));
    return;
  }
  res.setHeader('content-type', 'application/json');
  res.statusCode = 404;
  res.end(JSON.stringify({ statusCode: 404, message: 'Cannot GET ' + (req.url || '/'), available: ['/health'] }));
};