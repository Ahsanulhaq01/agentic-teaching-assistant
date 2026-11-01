import { app } from './app.js';
import dotenv from 'dotenv';
dotenv.config();

app.get('/', (req, res) => {
  res.send('API running');
});

app.listen(process.env.PORT, () => {
  console.log(`Server on ${process.env.PORT}`);
});
