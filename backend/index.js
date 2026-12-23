import 'dotenv/config';
import { connectDB } from './db/index.js';
import { app } from './app.js';

connectDB()
  .then(() => {
    app.on('error', () => {
      console.log('get error while connecting to DB');
    });

    app.listen(process.env.PORT, () => {
      console.log(`Server is listening  on port : ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log(`DB connection failed ${error}`);
  });
