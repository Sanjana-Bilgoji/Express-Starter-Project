const mongoose = require('mongoose');
const serverConfig=require('./serverConfig');

async function connectDB() {
    try{ 
        await mongoose.connect(serverConfig.DB_URL);
        console.log('Database connected successfully');

   }catch(err) {
        console.log('Databse is failed to connect mongodb server');
        console.error(err);
        
    }
}
module.exports= connectDB;