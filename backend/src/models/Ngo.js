const mongoose = require("mongoose");

const ngoSchema = new mongoose.Schema({

    ngoName: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    logo:String,

    established: {
        type: Number,
        required: true
    },

    ownerName:String,

    ownerProfile:String,

    ownerPhone:String,
    
    ownerEmail:String,

    campaignCount: {
        type: Number,
        default: 0
    },



    // connects to the registered user
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    }
});

const review=new mongoose.Schema(

    {
        ngoId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"NGO",
            required:true
        },

        userProfile: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "UserProfile",
            required: true
        },
        content:{
            type:String
        }

    },

    {
        timestamps:true
    }

);



const ngoReview=mongoose.model("Review",review)

const NGO = mongoose.model("NGO", ngoSchema);

module.exports = NGO;