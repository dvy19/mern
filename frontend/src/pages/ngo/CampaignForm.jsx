import React, { useState } from 'react';
import { ngoService } from '../../service/ngoService';

import { useParams } from 'react-router-dom';
const CampaignForm = () => {

  const {campaignId} = useParams()

    const [title, setTitle] = useState('');
  const [questionInput, setQuestionInput] = useState('');
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState('');

  const handleAddQuestion = () => {
    const trimmed = questionInput.trim();
    if (!trimmed) return;

    setQuestions((prev) => [...prev, { question: trimmed }]);
    setQuestionInput('');
    setError('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddQuestion();
    }
  };

  const handleRemoveQuestion = (indexToRemove) => {
    setQuestions((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (!campaignId) {
      setError('Campaign ID is missing.');
      return;
    }

    if (!title.trim() || questions.length === 0) {
      setError('Please enter a form title and add at least one question.');
      return;
    }

    const payload = {
      campaignId,
      title: title.trim(),
      questions
    };

    console.log(payload)

    try{

      const data=await ngoService.createCampaignForm(payload)

      console.log(data)
    }
    catch(err){
      console.log
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-5"
      >
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-xl font-semibold text-slate-800">Create Campaign Form</h2>
          <p className="text-sm text-slate-500 mt-1">
            Add a title and the questions participants should answer for this campaign.
          </p>
        </div>

        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        {/* Form Title */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Form Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError('');
            }}
            placeholder="e.g., Volunteer Registration Form"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        {/* Add Question Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Add Questions
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={questionInput}
              onChange={(e) => setQuestionInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a question and click Add..."
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
            <button
              type="button"
              onClick={handleAddQuestion}
              className="bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors shrink-0"
            >
              Add
            </button>
          </div>
        </div>

        {/* Questions List */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">
              Questions ({questions.length})
            </span>
          </div>

          {questions.length === 0 ? (
            <p className="text-sm text-slate-400 border border-dashed border-slate-300 rounded-lg p-4 text-center">
              No questions added yet.
            </p>
          ) : (
            <ul className="space-y-2">
              {questions.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2"
                >
                  <span className="text-sm text-slate-800">
                    <span className="font-medium text-slate-500 mr-2">Q{index + 1}.</span>
                    {item.question}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveQuestion(index)}
                    className="text-xs font-medium text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50 transition-colors shrink-0"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm py-2.5 px-4 rounded-lg transition-colors"
          >
            Save Campaign Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default CampaignForm;
