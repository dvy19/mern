const {Campaign}=require("../models/Campaign")

const Ngo=require("../models/Ngo")

const {UserProfile}=require('../models/User')

const {getIO }=require("../socket")

const {JoinRequest , CampaignForm}=require("../models/Campaign")

const mongoose=require("mongoose")

const NGO=require("../models/Ngo")

const createCampaign = async (req, res) => {

    const session = await mongoose.startSession();

    try {

        session.startTransaction();

        const {
            title,
            description,
            location,
            active,
            category,
            status,
            city,
            startDate,
            endDate
        } = req.body;

        const user = req.user.userId;

        const banner = req.file ? req.file.path : null;

        const ngo = await Ngo.findOne({ user }).session(session);

        if (!ngo) {
            throw new Error("NGO profile not found");
        }

        await Ngo.findByIdAndUpdate(
            ngo._id,
            {
                $inc: { campaignCount: 1 }
            },
            { session }
        );

        // Create campaign
        const [campaign] = await Campaign.create(
            [{
                title,
                description,
                ngo: ngo._id,
                category,
                location,
                active,
                banner,
                status,
                city,
                startDate,
                endDate
            }],
            { session }
        );

        await session.commitTransaction();

        return res.status(201).json({
            message: "Campaign created successfully",
            campaign
        });

    } 
    catch (err) {

        await session.abortTransaction();

        console.log(err);

        return res.status(500).json({
            message: err.message || "Campaign creation failed"
        });

    } 
    finally {

        await session.endSession();

    }
};

const createCampaignForm=async(req,res)=>{

    try{

        const{title , questions, campaignId}=req.body;

        if (!campaignId || !title || !questions || questions.length === 0) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const campaign = await Campaign.findById(campaignId);

        if (!campaign) {
            return res.status(404).json({
                success: false,
                message: "Campaign not found"
            });
        }

        // Check whether the logged-in NGO owns this campaign
        const ngo = await NGO.findOne({ user: req.userId });

        const existingForm = await CampaignForm.findOne({
            campaign: campaignId
        });

        if (existingForm) {
            return res.status(409).json({
                success: false,
                message: "Form already exists for this campaign"
            });
        }

        // Create campaign form
        const newForm = await CampaignForm.create({
            campaign: campaignId,
            title,
            questions
        });

        return res.status(201).json({
            success: true,
            message: "Campaign volunteer form created successfully",
            form: newForm
        });

    } 
    catch (error) {

        console.error("Create Campaign Form Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const getAllCampaign=async(req,res)=>{
    
    try{
        const {active , page = 1, limit = 5 }=req.query;


        let filter={};

        // using strict equality, because query parameters are string
        // converts string "true" to boolean true
        if (active !== undefined) {
            filter.active = active === "true";
        }

        

        //console.log("NGO ID:", ngoId);
        //console.log("Filter:", filter);

        const skip = (page - 1) * limit;

        const campaign = await Campaign.find(filter)
            .populate("ngo")
            .skip(skip)
            .limit(Number(limit));

        const totalCampaigns = await Campaign.countDocuments(filter);

        res.status(200).json({
            count: campaign.length,
            totalCampaigns,
            currentPage: Number(page),
            totalPages: Math.ceil(totalCampaigns / limit),
            campaign
        });
    }
    
    catch (error) {
        res.status(500).json({
            message: "Failed to fetch Campaigns",
            error: error.message
        });
    }
}

const getSingleCampaign=async(req,res)=>{

    try{

        const campaignId=req.params.id;

        console.log(campaignId)

        const camp=await Campaign.findById(campaignId).populate("ngo")

        res.status(201).json({
            camp
        })
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to fetch Campaign",
            error: error.message
        });
    }
}

const createJointRequest = async (req, res) => {
    try {
        const user = req.user.userId;
        const campaign = req.params.campaignId;

        // Find user's profile
        const userProfile = await UserProfile.findOne({
            user: user
        });

        

        if (!userProfile) {
            return res.status(404).json({
                message: "User profile not found"
            });
        }

        // Check campaign
        const existingCampaign = await Campaign.findById(campaign);

        if (!existingCampaign) {
            return res.status(404).json({
                message: "Campaign not found"
            });
        }

        // Create request
        const request = await JoinRequest.create({
            user: user,
            userProfile: userProfile._id,
            campaign: campaign,
            status: "pending"
        });

        const populatedRequest = await JoinRequest.findById(request._id)
                .populate("campaign", "title")
                .populate("user", "email")
                .populate("userProfile", "name gender age");

        // Socket.IO
        const io = getIO();

       io.to(existingCampaign.ngo.toString()).emit(
    "newJoinRequest",
    {
        message: "New join request received",

        requestId: populatedRequest._id,

        campaignId: populatedRequest.campaign?._id,
        campaignTitle: populatedRequest.campaign?.title,

        userId: populatedRequest.user?._id,
        userEmail: populatedRequest.user?.email,

        userProfileId: populatedRequest.userProfile?._id,
        userName: populatedRequest.userProfile?.name,
        userGender: populatedRequest.userProfile?.gender,
        userAge: populatedRequest.userProfile?.age,

        status: populatedRequest.status
    }
);

        return res.status(201).json({
            message: "join request sent",
            request
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            message: "Server error"
        });
    }
};

const acceptJoinRequest = async (req, res) => {
    try {
        const { requestId } = req.params;

        const request = await JoinRequest.findById(requestId);

        if (!request) {
            return res.status(404).json({
                message: "Join request not found"
            });
        }

        request.status = "accepted";

        await request.save();

        res.status(200).json({
            message: "Join request accepted",
            request
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Server error"
        });
    }
};

const getNgoJoinRequests = async (req, res) => {

    try {
        const { ngoId } = req.params;

        //console.log("🏢 NGO ID:", ngoId);

        const campaigns = await Campaign.find({
            ngo: ngoId
        }).select("_id");

        //console.log("📋 NGO campaigns:", campaigns);

        const campaignIds = campaigns.map(campaign => campaign._id);

        //console.log("🆔 Campaign IDs:", campaignIds);

        const requests = await JoinRequest.find({
            campaign: { $in: campaignIds },
            status: ["pending"]
        })
        .populate("campaign", "title")
        .populate("user", "email")
        .populate("userProfile", "name gender");
        
        

        console.log(
            "POPULATED REQUESTS:",
            JSON.stringify(requests, null, 2)
        );
        

        //console.log("📥 EXISTING REQUESTS:", requests);
        //console.log("📊 COUNT:", requests.length);

        const allRequests = await JoinRequest.find({
                status: "pending"
        }).select("_id campaign user status");

        //console.log("🔎 ALL PENDING REQUESTS:", allRequests);

        
        const formattedRequests = requests.map((request) => ({
            message: "New join request received",

            requestId: request._id,

            campaignId: request.campaign?._id,
            campaignTitle: request.campaign?.title,

            userId: request.user?._id,
            userEmail: request.user?.email,

            userProfileId: request.userProfile?._id,
            userName: request.userProfile?.name,
            userGender: request.userProfile?.gender,

            status: request.status
        }));

        console.log("📦 FORMATTED REQUESTS:",
            JSON.stringify(formattedRequests, null, 2)
        );
        res.status(200).json(formattedRequests);
    } 
        catch (error) {
            console.log("❌ ERROR:", error);
            res.status(500).json({
                message: "Failed to fetch join requests"
            });
        }
};

const getAcceptedJoinRequests = async (req, res) => {
    try {
        const { ngoId } = req.params;

        const campaigns = await Campaign.find({
            ngo: ngoId
        }).select("_id");

        const campaignIds = campaigns.map(campaign => campaign._id);

        const requests = await JoinRequest.find({
            campaign: { $in: campaignIds },
            status: "accepted"
        })
        .populate("campaign", "title")
        .populate("user", "email")
        .populate("userProfile", "name gender");

        res.status(200).json(requests);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Failed to fetch accepted requests"
        });
    }
};

module.exports={createCampaign , 
    createCampaignForm,
    createJointRequest , getAllCampaign , getSingleCampaign , getNgoJoinRequests , acceptJoinRequest , getAcceptedJoinRequests}