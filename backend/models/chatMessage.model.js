import mongoose, { Schema } from "mongoose";

const chatMessageSchema = new mongoose.Schema({
    userId : {
        type : Schema.Types.ObjectId,
        ref : 'User'
    },
    role : {
        type : String,
        enum : ["user" , "assistant"]
    },
    content : {
        type :String,
        required : true
    },
    relatedTopic : {
        type : String,
    }
} , {timestamps : true})

const ChatMessage = mongoose.model('ChatMessage' , chatMessageSchema);

export default ChatMessage;