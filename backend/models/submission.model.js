import mongoose, { Schema } from "mongoose";

const submissionSchema = new mongoose.Schema({
    userId : {
        type : Schema.Types.ObjectId,
        ref : "User"
    },
    problemId : {
        type : Schema.Types.ObjectId,
        ref : "Problem"
    },
    code : {
        type : String,
        required : true
    },
    language : {
        type : String,
        default : "python"
    },
    status : {
        type : String,
        enum : ["pending" , "passed" , "failed"]
    },
    feedback : {
        type : String,
    },
    submittedAt : {
        type : Date
    }
} , {timestamps : true})

const Submission = mongoose.model('Submission' , submissionSchema);

export default Submission;