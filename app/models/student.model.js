const mongoose=require('mongoose');
const Schema=mongoose.Schema;


const AjaxStudentSchema=new Schema({
    name:{
        type:String,
    },
    email:{
        type:String,
    },
    mobile:{
        type:String,
    },
    profileImage: {
        type: String,
        default: ""
    }
},{timestamps:true})


const ajaxStudentModel=mongoose.model('ajaxstudent',AjaxStudentSchema);
module.exports=ajaxStudentModel;