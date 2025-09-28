const express = require('express');
require('dotenv').config(); 
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectDB = require('./database/db');


const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(
    cors({
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH'],
        allowedHeaders: [
            "Content-Type",
            "Authorization",
            "Cache-Control",
            "Expires",
            "Pragma"
        ],
        credentials: true
    })
)


app.use(cookieParser());
app.use(express.json());

app.listen(PORT,()=> console.log(`Server is running on ${PORT}`))