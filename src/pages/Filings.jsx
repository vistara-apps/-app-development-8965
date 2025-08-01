import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AIService } from '../services/aiService';
import { Calendar, Clock, CheckCircle, AlertTriangle, Plus, Download, Edit } from 'lucide-react';
import FilingForm from '../components/filings/FilingForm';

function Filings() {
  const { filings, dispatch } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [selectedFiling, setSelectedFiling] = useState(null);
  const [generatingFiling, setGeneratingFiling] = useState(false);

  const handleCreateFiling = async (filingData) => {
    setGeneratingFiling(true);
    try {
      // Simulate company data
      const companyData = {
        name: 'Acme Corp',
        industry: 'Technology',
        size: 'Small',
        revenue: 500000,
        employees: 25
      };

      const aiResult = await AIService.generateFilingData(companyData, filingData.type);
      
      const newFiling = {
        id: Date.now().toString(),
        ...filingData,
        ai_generated_data: aiResult.data,
        created_at: new Date().toISOString()
      };

      dispatch({ type: 'ADD_FILING', payload: newFiling });
      setShowForm(false);
    } catch (error) {
      console.error('Failed to create filing:', error);
    } finally {
      setGeneratingFiling(false);
    }
  };

  const handleUpdateStatus = (filingId, newStatus) => {
    const filing = filings.find(f => f.id === filingId);
    if (filing) {
      dispatch({
        type: 'UPDATE_FILING',
        payload: { ...filing, status: newStatus }
      });
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'in_progress':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'pending':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Regulatory Filings</h1>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Filing
        </button>
      </div>

      {/* Filings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filings.map((filing) => (
          <div key={filing.id} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {getStatusIcon(filing.status)}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{filing.type}</h3>
                  <p className="text-sm text-gray-600">Due: {filing.due_date}</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(filing.status)}`}>
                {filing.status.replace('_', ' ')}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                Created: {new Date(filing.created_at || Date.now()).toLocaleDateString()}
              </div>

              {filing.ai_generated_data && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs font-medium text-blue-800 mb-1">AI Generated Content</p>
                  <p className="text-sm text-blue-700 truncate">{filing.ai_generated_data}</p>
                </div>
              )}

              <div className="flex space-x-2 pt-3">
                <button
                  onClick={() => setSelectedFiling(filing)}
                  className="btn btn-secondary text-xs"
                >
                  <Edit className="h-3 w-3 mr-1" />
                  Edit
                </button>
                <button className="btn btn-secondary text-xs">
                  <Download className="h-3 w-3 mr-1" />
                  Export
                </button>
              </div>

              {filing.status !== 'completed' && (
                <div className="flex space-x-2 pt-2">
                  <button
                    onClick={() => handleUpdateStatus(filing.id, 'in_progress')}
                    className="btn btn-warning text-xs flex-1"
                  >
                    Mark In Progress
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(filing.id, 'completed')}
                    className="btn btn-success text-xs flex-1"
                  >
                    Mark Complete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Filing Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowForm(false)} />
            
            <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-lg">
              <FilingForm
                onSubmit={handleCreateFiling}
                onCancel={() => setShowForm(false)}
                loading={generatingFiling}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Filing Modal */}
      {selectedFiling && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setSelectedFiling(null)} />
            
            <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-lg">
              <FilingForm
                filing={selectedFiling}
                onSubmit={handleCreateFiling}
                onCancel={() => setSelectedFiling(null)}
                loading={generatingFiling}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Filings;