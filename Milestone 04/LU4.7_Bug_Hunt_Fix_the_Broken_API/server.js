// Friday Deploy Disaster — production-safe Express entry point.

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const userRouter = require('./src/user.controller');
const errorHandler = require('./src/middleware/errorHandler');

// Prisma reads DATABASE_URL from the environment through schema.prisma.
const prisma = new PrismaClient();

const app = express();
const frontendOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: frontendOrigin }));
app.use(express.json());

app.use('/users', userRouter);
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 3000;

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
module.exports.prisma = prisma;
