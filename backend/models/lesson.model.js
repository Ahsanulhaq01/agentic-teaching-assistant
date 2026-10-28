import mongoose, { Schema } from "mongoose";

const lessonSchema = new mongoose.Schema({
    title : {
        type : String ,
        required : true
    },
    content : {
        type : String,
        required : true
    },
    topicId : {
        type : Schema.Types.ObjectId,
        ref : "Topic"
    },
    order : {
        type : Number
    },
    difficulty : {
        type : String ,
        enum : ["Easy" , "Medium" , "Hard"]
    }
} , {timestamps : true})


const Lesson = mongoose.model('Lesson' , lessonSchema);

export default Lesson;