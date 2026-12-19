import { DatabasePlus } from 'lucide-react'
import api from '../api/axios'
import endpoints from '../api/endpoints'

export const ngoService={

    getAllNGo:async(req,res)=>{

        const data=await api.get(endpoints.GET_ALL_NGO)

        return data.data
    },

    createNgo:async(formData)=>{

        const data=new FormData();

        data.append("ngoName" , formData.ngoName)
        data.append("description" , formData.description)
        data.append("established" , formData.established)
        data.append("category" , formData.category)
        data.append("city" , formData.city)

        if(formData.logo){
            data.append("logo" , formData.logo)
        }

        data.append("ownerName" , formData.ownerName)
        data.append("ownerEmail" , formData.ownerEmail)
        data.append("ownerContact" , formData.ownerContact)

        if(formData.ownerProfile){
            data.append("ownerProfile" , ownerProfile)
        }
        



        const response=await api.post(endpoints.CREATE_NGO,data , {

                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        )
        
        return response.data
    },

    


   createCampaign: async (formData) => {
        const data = new FormData();

        data.append("title", formData.title);
        data.append("description", formData.description);
        data.append("category", formData.category);
        data.append("location", formData.location);
        data.append("city", formData.city);
        data.append("status", formData.status);
        data.append("active", String(Boolean(formData.active)));
        data.append("startData", formData.startData);
        data.append("endData", formData.endData);

        if (formData.banner) {
            data.append("banner", formData.banner);
        }

        const res = await api.post(endpoints.CREATE_CAMPAIGN, data, {
            headers: {
            "Content-Type": "multipart/form-data",
            },
        });

        return res.data;
    },


    createCampaignForm:async(req)=>{

        const data=await api.post(endpoints.CREATE_CAMPAIGN_FORM , req)

        return data.data

    },
    
    getSingleNgo:async(id)=>{

        const data=await api.get(`${endpoints.SINGLE_NGO(id)}`)
        return data.data

    },

    getAllCampaigns:async(active , ngoId , page=1, limit=5)=>{

        const res=await api.get(endpoints.GET_ALL_CAMPAIGNS,{
            params: {
                active: active,
                ngoId ,
                page,limit
            }
        })

        return res.data
    },

    acceptJoin:async(requestId )=>{

        const data=await api.post(`${endpoints.ACCEPT_JOIN(requestId)}`)

        return data.data

    },

    getAcceptedReq:async(ngoId)=>{
        const data=await api.post(`${endpoints.GET_ACCEPTED_REQ(ngoId)}`)

        return data.data
    },

    getSingleCamp:async(id)=>{

        const data=await api.get(`${endpoints.GET_SINGLE_CAMP(id)}`)

        return data.data

    },

    createJoin:async(id)=>{
        const data=await api.post(`${endpoints.CREATE_JOIN(id)}`)
        return data.data
    }

    
}

