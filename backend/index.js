        import express, { request } from 'express';
        import cors from 'cors';
        import { PORT, mongoDBURL } from './config.js';
        import mongoose from 'mongoose';
        import { Book } from './models/bookModels.js';  
        import bookRoute from './routes/booksRoute.js';    

        const app = express();

        // middleware for parsing request body
        app.use(express.json());                 
        
        //middleware for handling CORS policy
        //option 1: allow all origins with default of cors(*)
        app.use(cors());
        //option 2: allow custom origins
        // app.use(cors({
        //     origin: 'http://localhost:3000',
        //     methods: ['GET', 'POST', 'PUT', 'DELETE'],
        //     allowedHeaders : ['Content-Type'],
        // }));

        app.get('/',(request,response) => {
            console.log(request)
               return response.status(234).send('Welcome to MERN Stack Tutorial')
        });

        app.use('/books', bookRoute);

        mongoose.connect(mongoDBURL)
        .then(() => {
            console.log('Connected to MongoDB');
            app.listen(PORT, () =>{
            console.log(`App is listening to port:${PORT}`)
        });
        })
        .catch((error) => {
            console.log(error);
        });