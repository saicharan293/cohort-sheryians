require('dotenv').config();

const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(['1.1.1.1','8.8.8.8'])

async function connectToDb(){
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to db");
    } catch (error) {
        console.error("Failed to connect to db: ", error);
    }
}

module.exports = connectToDb;