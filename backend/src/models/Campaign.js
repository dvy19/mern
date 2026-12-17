const mong=require("mongoose")

const createCampaign= new mong.Schema({

        title:String,

        description:String,

        category:String,

        active:Boolean,

        location:String,

        banner:String,

        startDate:String,
        endDate:String,
        city:String,

        status: {
            type: String,
            enum: ["upcoming", "active", "completed"],
            default: "upcoming"
        },

        ngo:{
            type: mong.Schema.Types.ObjectId,
            ref: "NGO",
            required: true, 
        }

})

const campaignForm=new mong.Schema({

    campaign:{
        type:mong.Schema.Types.ObjectId,
        ref:"Campaign"
    },

    questions:[
        {
            questions:{
                type:String
            }
        }
    ],

    title:String,
})

const joinRequest=new mong.Schema({
    user: {
        type: mong.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    userProfile:{
        type:mong.Schema.Types.ObjectId,
        ref:"UserProfile",
        required:true
    },


    campaign: {
        type: mong.Schema.Types.ObjectId,
        ref: "campaigns",
        required: true
    },

    status:{
        type:String,
        enum:["pending", "accepted","rejected"],
        default:"pending"
    }
},
    {
        timestamps:true
    }

)



const Campaign=mong.model("campaigns" , createCampaign)

const JoinRequest = mong.model("JoinRequest", joinRequest);

module.exports = {
    Campaign,
    JoinRequest
};