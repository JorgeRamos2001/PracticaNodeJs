import express from 'express';
import usersRouter from './routes/users.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.use(express.json());

app.get('/', (req, res) => res.send('Hello World, First API!'));

app.use('/users', usersRouter);

app.listen(process.env.PORT || 3000, () => console.log('Server running on port 3000'));