import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,"Username id required"],
        unique:[true,"Username must be unique"],
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"Email must be unique"],
    },
    password:{
        type:String,
        required:[true,"Password is required"],
    },
    verifyed:{
        type:Boolean,
        default:false,
    }
})

const User = mongoose.model("User",userSchema);

export default User;