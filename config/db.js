const mongoose = require('mongoose');

async function configureDB() {
   try {
      await mongoose.connect("mongodb://127.0.0.1:27017/shorten-url")
      console.log("connected to DB");
   }catch(err) {
      console.log("error occured in DB");
   }
}

module.exports = configureDB; 