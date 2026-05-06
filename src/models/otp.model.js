import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    hashOtp:{
        type:String,
        required:true,
    }
},{
    timestamps:true,
})

const otpModel = mongoose.model("otp",otpSchema);

export default otpModel;