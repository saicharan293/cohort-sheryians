require('dotenv').config();
const mongoose = require('mongoose');

const connectToDb = async() =>{
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("connected to db");
        
    } catch (error) {
        console.error("Error connecting to db ", error.message);
    }
}

module.exports = connectToDb;