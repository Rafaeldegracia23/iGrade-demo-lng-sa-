import express from 'express';
import cors from 'cors';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? true }));
app.use(express.json({ limit: '1mb' }));

// API starter endpoints. The current defense portal still uses browser
// localStorage for demo data; these endpoints are a separate integration
// foundation and do not yet replace the portal's local data layer.
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'iGrade API', mode: 'starter' });
});

app.get('/api', (_req, res) => {
  res.json({
    name: 'iGrade API',
    description: 'Express API foundation for future iGrade integration',
    endpoints: ['/api/health']
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`iGrade API listening on port ${PORT}`);
});
