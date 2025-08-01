import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AIService } from '../services/aiService';
import { Shield, Calendar, Building, AlertCircle, RefreshCw, Search } from 'lucide-react';

function Regulations() {
  const { regulations } = useApp();
  const [analyzingRegulation, setAnalyzingRegulation] = useState(null);
  const [analysisResults, setAnalysisResults] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  const analyzeRegulation = async (regulation) => {
    setAnalyzingRegulation(regulation.id);
    try {
      const regulationText = `
        Regulation: ${regulation.name}
        Agency: ${regulation.agency}
        Requirements: ${regulation.requirements.join(', ')}
        Last Updated: ${regulation.last_updated}
      `;

      const result = await AIService.analyzeRegulation(regulationText);
      setAnalysisResults(prev => ({
        ...prev,
        [regulation.id]: result
      }));
    } catch (error) {
      console.error('Failed to analyze regulation:', error);
    } finally {
      setAnalyzingRegulation(null);
    }
  };

  const filteredRegulations = regulations.filter(regulation =>
    regulation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    regulation.agency.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Regulatory Monitoring</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search regulations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRegulations.map((regulation) => (
          <div key={regulation.id} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{regulation.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <Building className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{regulation.agency}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => analyzeRegulation(regulation)}
                disabled={analyzingRegulation === regulation.id}
                className="btn btn-secondary"
              >
                {analyzingRegulation === regulation.id ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Analyze
                  </>
                )}
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                Last Updated: {regulation.last_updated}
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-2">Key Requirements</h4>
                <ul className="space-y-1">
                  {regulation.requirements.map((requirement, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                      {requirement}
                    </li>
                  ))}
                </ul>
              </div>

              {analysisResults[regulation.id] && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="text-sm font-medium text-green-800 mb-2">AI Analysis</h4>
                  <p className="text-sm text-green-700 whitespace-pre-wrap">
                    {analysisResults[regulation.id].requirements}
                  </p>
                  <div className="mt-2 flex items-center">
                    <span className="text-xs text-green-600 font-medium">
                      Confidence: {(analysisResults[regulation.id].confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredRegulations.length === 0 && (
        <div className="text-center py-12">
          <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No regulations found</h3>
          <p className="text-gray-600">
            {searchTerm ? 'Try adjusting your search terms.' : 'Regulations will appear here once loaded.'}
          </p>
        </div>
      )}
    </div>
  );
}

export default Regulations;