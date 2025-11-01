const mongoose = require('mongoose');
const StudentSchema = new mongoose.Schema({ fullName:String,dob:String,email:String,contact:String,grade:String,status:{type:String,enum:['Applied','Accepted','Rejected'],default:'Applied'} },{timestamps:true});
module.exports = mongoose.model('Student', StudentSchema);
