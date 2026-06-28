const mongoose = require('mongoose');
const config = require('./config.js');

const connectDB = async ()=>{
    try{
        await mongoose.connect(config.MONGO_URI)
        console.log('MongoDB connected successfully');
    }catch(err){
        console.error('Error connecting to MongoDB:', err.message)
        process.exit(1)
    }
}

module.exports = connectDB;