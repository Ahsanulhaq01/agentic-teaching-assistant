import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name : {
        type : String ,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,
    },
    role : {
        type : String,
        enum: ['student' , 'admin'] , default : 'student'
    }


} , {timestamps : true})  // the timestamps will automatically create the createdAt and updatedAt field

const User = mongoose.model('User' , UserSchema);
export default User;