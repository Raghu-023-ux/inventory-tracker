const mongoose = require('mongoose')

const dbConnect = async ()=>{
  try{
    await mongoose.connect("mongodb://localhost:27017/inventory_tracker");
    console.log('mongoDB connected Sucssesfully')

  }
  catch(error){
    console.log('mongoose not connected',error)
  }
}

module.exports =  dbConnect;