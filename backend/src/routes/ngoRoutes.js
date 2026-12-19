
const express=require("express")

const authMiddleware=require("../middleware/authMiddleware")

const {
    createNgo , 
    getAllNgos,
    getNgoById,
    createReview,
    getReviews
    
}=require("../controllers/ngoControllers")

const {createCampaign , getAllCampaign , getNgoJoinRequests, getAcceptedJoinRequests,
    getSingleCampaign , acceptJoinRequest , createCampaignForm}=require("../controllers/campaignController")

const {createJointRequest}=require("../controllers/campaignController")

const upload=require("../middleware/upload")

const router=express.Router()


router.post(
    "/create-ngo",
    upload.fields([
        { name: "logo", maxCount: 1 },
        { name: "ownerProfile", maxCount: 1 }
    ]),
    authMiddleware,
    createNgo
);
router.get("/getAllNgo",getAllNgos)

router.post("/create-campaign",  upload.single("banner"), authMiddleware,createCampaign)

router.get('/getAllCampaigns' ,  getAllCampaign)
router.get('/getSingleCampaign/:id' , getSingleCampaign)

router.post(
    "/accept-join/:requestId",
    acceptJoinRequest
);

router.post("/create-campaign-form" , authMiddleware , createCampaignForm)

router.post("/accepted-req/:ngoId" ,getAcceptedJoinRequests)

router.post('/create-join/:campaignId',authMiddleware,createJointRequest)

router.post('/create-reviews' , authMiddleware , createReview )
router.post('/get-reviews/:ngoId' , authMiddleware , getReviews )


router.get("/ngo-join/:ngoId", getNgoJoinRequests);
router.get("/:id",getNgoById)

/*
console.log(typeof authMiddleware);
console.log(typeof getAllCampaign);
console.log(typeof getSingleCampaign);
*/



// http://localhost:5000/api/campaigns/64f123abc456/join-request
router.post(
    "/:campaignId/join-request",
    authMiddleware,
    createJointRequest
);

module.exports=router



