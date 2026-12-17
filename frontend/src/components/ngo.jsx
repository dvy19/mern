import './ngo.css';
import { useNavigate } from 'react-router-dom';
import React from "react";


const NgoCard = ({ name, logo, established, ownerName }) => {

  
  return (
    <div className="max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition hover:shadow-lg">

      <div className="flex items-center gap-4">
        <img
          src={logo}
          alt={`${name} logo`}
          className="h-16 w-16 shrink-0 rounded-full border border-gray-200 object-cover"
        />
        <div>
          <h3 className="text-lg font-bold text-gray-800">{name}</h3>
          <p className="text-xs font-medium text-blue-600">
            Est. {established}
          </p>
        </div>
      </div>

      <div className="my-4 border-t border-gray-100" />

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex justify-between">
          <span className="font-medium text-gray-500">Owner:</span>
          <span className="font-semibold text-gray-800">{ownerName}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium text-gray-500">Established:</span>
          <span className="font-semibold text-gray-800">{established}</span>
        </div>
      </div>
    </div>
  );
};

export default NgoCard;

