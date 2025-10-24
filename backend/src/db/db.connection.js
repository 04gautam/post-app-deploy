const mongoose = require("mongoose")

const mongoConnection = ()=>{
  mongoose.connect(process.env.MONGO_URI)
  .then(()=>console.log("database is connected"))

} 

module.exports = mongoConnection;


