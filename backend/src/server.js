import express from 'express';
import { ENV } from './lib/env.js';
import { connectDB } from './lib/db.js';
import cors from 'cors';
import { serve } from 'inngest/express';

const app = express();
// const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({
  origin: ENV.CLIENT_URL,
  credentials: true,}));

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
})


app.use('/api/inngest', serve({client: inngest, functions}))


const startServer = async() =>{
  try {
    await connectDB();
    app.listen(ENV.PORT, () => {
      console.log(`Server is running on port ${ENV.PORT} ` );
    });
  
} catch (error) {
  console.error('Error in starting server:', error);
}
}
startServer();