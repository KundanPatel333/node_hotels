
const mongoose = require('mongoose');

// Define the MongoDB connection URL
const mongoURL = 'mongodb://localhost:27017/hotels';

// Set up MongoDB connection
mongoose.connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})

// Get the default connections

const db = mongoose.connection;
// define events for connection
db.on('connected', ()=>{
    console.log('connected to mongodb server');
});

db.on('error', (err)=>{
    console.error('mongodb connection error', err);
});

db.on('disconnected', ()=>{
    console.error('mongodb disconnected');
});

// export the database connection
module.exports = db;