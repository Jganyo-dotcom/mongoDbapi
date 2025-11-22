const mongoose = require("mongoose")

const database = async ()=>{

    try{
        await mongoose.connect(process.env.DB_URI);
        console.log("databe connected")

    }catch(error){
        console.log(error)
    }
    
}


module.exports = database