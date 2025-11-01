const mongoose = require('mongoose');
const TeacherSchema = new mongoose.Schema({ fullName:String,subjects:String,bio:String,imageUrl:String },{timestamps:true});
module.exports = mongoose.model('Teacher', TeacherSchema);
