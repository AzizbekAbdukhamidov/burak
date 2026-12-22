// Architectural pattern: MVC, DI, MVP

// Design pattern: Middleware, Decotar

import dotenv from 'dotenv';
dotenv.config();

// cluster => database => collection => document

import mongoose from 'mongoose';

mongoose
    .connect(process.env.MONGO_URL as string, {})
    .then((data) => {
        console.group('MongoDB connection succeed');
        const PORT = process.env.PORT ?? 3003;
    })
    .catch(err => console.log('ERROR on connection MongoDB', err));