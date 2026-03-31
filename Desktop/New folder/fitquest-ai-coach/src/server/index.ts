import express from 'express';
import bodyParser from 'body-parser';
import apiRoutes from './routes/api';
import { config } from './config';

const app = express();
const PORT = config.port || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// API Routes
app.use('/api', apiRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});