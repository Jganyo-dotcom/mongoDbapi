const { required, date } = require("joi")
const mongoose = require("mongoose")

const Todoscheme = new mongoose.Schema({
    task:{type:String,required :true, minlength:4},
    completed:{type:Boolean, default:false, required:true},
    
},
{timestamps :true}
)


module.exports = mongoose.model("Todo",Todoscheme)