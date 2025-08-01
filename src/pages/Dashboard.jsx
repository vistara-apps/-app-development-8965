import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AIService } from '../services/aiService';
import { AlertTriangle, CheckCircle, Clock, TrendingUp, FileText, Shield } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

function Dashboard() {
  const { filings, regulations, insights, loading } = useApp();
  const [aiInsights, setAiInsights] = useState(null);
  const [generatingInsights, setGeneratingInsights] = useState(false);

  useEffect(() => {
    generateAIInsights();
  }, [filings, regulations]);

  const generateAIInsights = async () => {
    if (filings.length > 0 && regulations.length > 0) {
      setGeneratingInsights(true);
      try {
        const result = await AIService.generateComplianceInsights(filings, regulations);
        setAiInsights(result);
      } catch (error) {
        console.error('Failed to generate AI insights:', error);
      } finally {
        setGeneratingInsights(false);
      }
    }
  };

  const stats = [
    {
      name: 'Total Filings',
      value: filings.length,
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      name: 'Active Regulations',
      value: regulations.length,
      icon: Shield,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      name: 'Pending Items',
      value: filings.filter(f => f.status === 'pending').length,
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100'
    },
    {
      name: 'Compliance Score',
      value: '94%',
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ];

  const filingStatusData = [
    { name: 'Completed', value: filings.filter(f => f.status === 'completed').length, color: '#22c55e' },
    { name: 'In Progress', value: filings.filter(f => f.status === 'in_progress').length, color: '#f59e0b' },
    { name: 'Pending', value: filings.filter(f => f.status === 'pending').length, color: '#ef4444' }
  ];

  const upcomingDeadlines = filings
    .filter(f => f.status !== 'completed')
    .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
    .slice(0, 5);

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Compliance Dashboard</h1>
        <button
          onClick={generateAIInsights}
          disabled={generatingInsights}
          className="btn btn-primary"
        >
          {generatingInsights ? 'Generating...' : 'Refresh AI Insights'}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Filing Status Chart */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filing Status Overview</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={filingStatusData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {filingStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming Deadlines */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deadlines</h3>
          <div className="space-y-3">
            {upcomingDeadlines.map((filing) => (
              <div key={filing.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-1 rounded-full ${
                    filing.status === 'pending' ? 'bg-red-100' : 'bg-yellow-100'
                  }`}>
                    <Clock className={`h-4 w-4 ${
                      filing.status === 'pending' ? 'text-red-600' : 'text-yellow-600'
                    }`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{filing.type}</p>
                    <p className="text-xs text-gray-500">Due: {filing.due_date}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  filing.status === 'pending' 
                    ? 'bg-red-100 text-red-800'
                    : filing.status === 'in_progress'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {filing.status.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance Insights</h3>
          <div className="space-y-4">
            {insights.map((insight) => (
              <div key={insight.id} className={`p-4 rounded-lg border-l-4 ${
                insight.type === 'risk' 
                  ? 'bg-red-50 border-red-400'
                  : 'bg-blue-50 border-blue-400'
              }`}>
                <div className="flex items-start">
                  {insight.type === 'risk' ? (
                    <AlertTriangle className="h-5 w-5 text-red-600 mr-3 mt-0.5" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                  )}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{insight.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      <strong>Recommendation:</strong> {insight.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Generated Insights */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Analysis</h3>
          {generatingInsights ? (
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
              <span className="text-sm text-gray-600">Analyzing compliance data...</span>
            </div>
          ) : aiInsights ? (
            <div className="prose prose-sm max-w-none">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{aiInsights.insights}</p>
                <p className="text-xs text-gray-500 mt-2">
                  Generated on {new Date(aiInsights.generated_at).toLocaleString()}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500">Click "Refresh AI Insights" to generate analysis</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;