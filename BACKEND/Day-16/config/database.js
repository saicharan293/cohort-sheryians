require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const connectToDb = async() =>{
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("connected to db");
        
    } catch (error) {
        console.error("Error connecting to db ", error);
    }
}

module.exports = connectToDb;