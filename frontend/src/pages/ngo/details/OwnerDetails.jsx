import { useState, useEffect } from "react";

export default function OwnerDetails({ initialData, handleChange  }) {

  const [formData, setFormData] = useState(initialData);

  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Clean up object URL when profile image changes or component unmounts
  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);



  const handleSameAsEmailToggle = (e) => {
    const checked = e.target.checked;
    setSameAsEmail(checked);
    setSubmitted(false);

    if (checked) {
      setFormData((prev) => ({ ...prev, contactEmail: prev.email }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file (PNG, JPG, or WEBP).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Profile image must be smaller than 2MB.");
      return;
    }

    setError("");
    setSubmitted(false);
    setFormData((prev) => ({ ...prev, profileImage: file }));
    setImagePreview(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, profileImage: null }));
    setImagePreview(null);
  };

 

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            Owner Details
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Add primary administrator and public contact information.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {submitted && (
          <div className="mb-5 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
            Owner details saved successfully.
          </div>
        )}

        <form  className="space-y-5">
          {/* Profile Image Upload */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Profile Image
            </label>
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-full border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Owner Profile Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-xs text-slate-400 text-center px-2">
                    No Photo
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <label className="cursor-pointer rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition">
                    {imagePreview ? "Change Photo" : "Upload Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>

                  {imagePreview && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <p className="text-xs text-slate-400">
                  PNG, JPG, or WEBP up to 2MB.
                </p>
              </div>
            </div>
          </div>

          {/* Owner Name */}
          <div>
            <label
              htmlFor="ownerName"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Owner Name
            </label>
            <input
              id="ownerName"
              name="ownerName"
              type="text"
              required
              placeholder="e.g., Aarav Sharma"
              value={initialData.ownerName}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

         

          {/* Contact Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="contactEmail"
                  className="block text-sm font-medium text-slate-700"
                >
                  Contact Email
                </label>
              
              </div>
              <input
                id="ownerEmail"
                name="ownerEmail"
                type="email"
                required
                //disabled={sameAsEmail}
                placeholder="e.g., contact@example.org"
                value={initialData.ownerEmail}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="e.g., +91 98765 43210"
                value={initialData.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>
          </div>

         
        </form>
      </div>
    </div>
  );
}
