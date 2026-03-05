import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    mediaType:{
        type:String,
        enum:["image", "video"],
        required:true,
    },
    media:{
        type:String,
        required:true
    },
    caption:{
        type:string,
    },
    likes:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
        }
    ],
    comments:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
        }
    ],
},{timestamp:true})

const Post = mongoose.model("post", postSchema)
export default Post