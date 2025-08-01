import React, { useState } from 'react';
import { Calendar, FileText, AlertCircle } from 'lucide-react';

function FilingForm({ filing, onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState({
    type: filing?.type || '',
    due_date: filing?.due_date || '',
    status: filing?.status || 'pending',
    data: filing?.data || {}
  });

  const filingTypes = [
    'Annual Report',
    'Tax Return',
    'Employment Report',
    'Financial Statement',
    'Environmental Report',
    'Safety Compliance',
    'Data Protection Report'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {filing ? 'Edit Filing' : 'Create New Filing'}
        </h3>
        
        {loading && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-3"></div>
            <span className="text-sm text-blue-700">AI is generating filing data...</span>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="label">Filing Type</label>
          <div className="relative">
            <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select
              value={formData.type}
              onChange={(e) => handleInputChange('type', e.target.value)}
              className="input pl-10"
              required
            >
              <option value="">Select filing type</option>
              {filingTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="label">Due Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="date"
              value={formData.due_date}
              onChange={(e) => handleInputChange('due_date', e.target.value)}
              className="input pl-10"
              required
            />
          </div>
        </div>

        <div>
          <label className="label">Status</label>
          <select
            value={formData.status}
            onChange={(e) => handleInputChange('status', e.target.value)}
            className="input"
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {!filing && (
          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start">
            <AlertCircle className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
            <div>
              <p className="text-sm text-yellow-800">
                Our AI will automatically generate filing content based on your company data and the selected filing type.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary flex-1"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary flex-1"
          disabled={loading || !formData.type || !formData.due_date}
        >
          {loading ? 'Creating...' : filing ? 'Update Filing' : 'Create Filing'}
        </button>
      </div>
    </form>
  );
}

export default FilingForm;