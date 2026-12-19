import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ngoService } from '../../service/ngoService';


const CreateCampaign = () => {
  const [campData, setCampData] = useState({
    title: '',
    description: '',
    active: '',
    category: '',
    location: '',
    active:true,
    banner:"",
    startData:"",
    endData:"",
    city:"",
    status:""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCampData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const navigate=useNavigate();

  const handleSubmit = async(e) => {
      e.preventDefault();

      try{

          const res=await ngoService.createCampaign(campData)
          console.log(res)

          console.log(res.campaign._id)

          navigate(`/campaign-form/${res.campaign._id}`)
      }
      catch(err){
          console.log(err)
      }
   
  };
const handleBannerChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCampData((prev) => ({
        ...prev,
        banner: file
      }));
    }
  };

  
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-5"
      >
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-xl font-semibold text-slate-800">Create Campaign</h2>
          <p className="text-sm text-slate-500 mt-1">Fill in the details below to launch a new campaign.</p>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={campData.title}
            onChange={handleChange}
            placeholder="Enter campaign title"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <textarea
            name="description"
            rows="3"
            value={campData.description}
            onChange={handleChange}
            placeholder="Describe your campaign..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        {/* Category & Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
            <select
              name="category"
              value={campData.category}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="">Select category</option>
              <option value="environment">Environment</option>
              <option value="education">Education</option>
              <option value="health">Health</option>
              <option value="community">Community</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select
              name="status"
              value={campData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="">Select status</option>
              <option value="upcoming">Upcoming</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Location & City */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={campData.location}
              onChange={handleChange}
              placeholder="Venue or street address"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
            <input
              type="text"
              name="city"
              value={campData.city}
              onChange={handleChange}
              placeholder="Enter city"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Start Date & End Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
            <input
              type="date"
              name="startData"
              value={campData.startData}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
            <input
              type="date"
              name="endData"
              value={campData.endData}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Banner Upload */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Banner Image</label>
          <input
            type="file"
            name="banner"
            accept="image/*"
            onChange={handleBannerChange}
            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 border border-slate-300 rounded-lg cursor-pointer"
          />
          {campData.banner && (
            <p className="text-xs text-slate-500 mt-1">
              Selected: {campData.banner.name}
            </p>
          )}
        </div>

        {/* Active Checkbox */}
        <div className="flex items-center gap-2 pt-1">
          <input
            id="active"
            type="checkbox"
            name="active"
            checked={campData.active}
            onChange={handleChange}
            className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          <label htmlFor="active" className="text-sm font-medium text-slate-700">
            Active Campaign
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm py-2.5 px-4 rounded-lg transition-colors"
          >
            Create Campaign
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCampaign;