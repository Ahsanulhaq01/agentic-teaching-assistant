import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import topicRoutes from './routes/topicRoutes.js';
import lessonRoutes from './routes/lessonRoutes.js';
import problemRoutes from './routes/problemRoutes.js';
import submissionRoutes from './routes/submissionRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import authRoutes from './routes/authRoutes.js';
import agentRoutes from './routes/agentRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cookieParser());
app.use(
  cors({
    origin: `http://localhost:5173/`,
    withCredential: true,
  }),
);
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/topics', topicRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/problems', problemRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/agent', agentRoutes);

app.use(errorHandler);
export { app };
