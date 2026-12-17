import { useState, useEffect } from "react";

const CATEGORIES = [
  "Education & Literacy",
  "Healthcare & Nutrition",
  "Environment & Sustainability",
  "Women Empowerment",
  "Child Welfare",
  "Animal Welfare",
  "Disaster Relief",
  "Rural Development",
  "Other",
];

export default function AboutNgoForm({
  initialData,
  setFormData,
  handleChange,
  nextStep,
}) {
  const currentYear = new Date().getFullYear();

  const [logoPreview, setLogoPreview] = useState(() =>
    initialData?.logo instanceof File ? URL.createObjectURL(initialData.logo) : null
  );
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (logoPreview) URL.revokeObjectURL(logoPreview);
    };
  }, [logoPreview]);

  const updateLogo = (file) => {
    if (setFormData) {
      setFormData((prev) => ({ ...prev, logo: file }));
    } else if (handleChange) {
      handleChange({ target: { name: "logo", value: file, files: file ? [file] : [] } });
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file (PNG, JPG, or WEBP).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Logo image must be smaller than 2MB.");
      return;
    }

    setError("");
    updateLogo(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const handleRemoveLogo = () => {
    updateLogo(null);
    setLogoPreview(null);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    nextStep?.();
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900">About NGO</h2>
        <p className="text-sm text-slate-500 mt-1">
          Provide basic details and branding for your organization.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="space-y-5">
        {/* Logo Upload */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            NGO Logo
          </label>
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0">
              {logoPreview ? (
                <img
                  src={logoPreview}
                  alt="NGO Logo Preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-xs text-slate-400 text-center px-2">
                  No Logo
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <label className="cursor-pointer rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition">
                  {logoPreview ? "Change Logo" : "Upload Logo"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="hidden"
                  />
                </label>

                {logoPreview && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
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

        {/* NGO Name */}
        <div>
          <label
            htmlFor="ngoName"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            NGO Name
          </label>
          <input
            id="ngoName"
            name="ngoName"
            type="text"
            required
            placeholder="e.g., Green Earth Foundation"
            value={initialData?.ngoName || ""}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        {/* Category & Established Year */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Category
            </label>
            <select
              id="category"
              name="category"
              required
              value={initialData?.category || ""}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="" disabled>
                Select a category
              </option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="established"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Established Year
            </label>
            <input
              id="established"
              name="established"
              type="number"
              required
              min="1800"
              max={currentYear}
              placeholder={`e.g., ${currentYear - 5}`}
              value={initialData?.established || ""}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-slate-700"
            >
              Description
            </label>
            <span className="text-xs text-slate-400">
              {(initialData?.description || "").length}/500
            </span>
          </div>
          <textarea
            id="description"
            name="description"
            rows={4}
            maxLength={500}
            required
            placeholder="Briefly describe your NGO's mission, key initiatives, and impact..."
            value={initialData?.description || ""}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 transition cursor-pointer"
        >
          Next
        </button>
      </form>
    </div>
  );
}
