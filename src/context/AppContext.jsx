import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  companies: [],
  filings: [],
  regulations: [],
  insights: [],
  loading: false,
  error: null
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_COMPANIES':
      return { ...state, companies: action.payload, loading: false };
    case 'SET_FILINGS':
      return { ...state, filings: action.payload, loading: false };
    case 'SET_REGULATIONS':
      return { ...state, regulations: action.payload, loading: false };
    case 'SET_INSIGHTS':
      return { ...state, insights: action.payload, loading: false };
    case 'ADD_FILING':
      return { ...state, filings: [...state.filings, action.payload] };
    case 'UPDATE_FILING':
      return {
        ...state,
        filings: state.filings.map(filing =>
          filing.id === action.payload.id ? action.payload : filing
        )
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = () => {
    // Simulate loading data
    dispatch({ type: 'SET_LOADING', payload: true });
    
    setTimeout(() => {
      dispatch({
        type: 'SET_FILINGS',
        payload: [
          {
            id: '1',
            type: 'Annual Report',
            due_date: '2024-03-15',
            status: 'pending',
            data: { revenue: 500000, employees: 25 }
          },
          {
            id: '2',
            type: 'Tax Return',
            due_date: '2024-04-15',
            status: 'in_progress',
            data: { revenue: 500000, deductions: 50000 }
          },
          {
            id: '3',
            type: 'Employment Report',
            due_date: '2024-02-28',
            status: 'completed',
            data: { employees: 25, new_hires: 3 }
          }
        ]
      });

      dispatch({
        type: 'SET_REGULATIONS',
        payload: [
          {
            id: '1',
            name: 'SOX Compliance',
            agency: 'SEC',
            last_updated: '2024-01-15',
            requirements: ['Financial reporting', 'Internal controls', 'Audit requirements']
          },
          {
            id: '2',
            name: 'OSHA Safety Standards',
            agency: 'OSHA',
            last_updated: '2024-01-20',
            requirements: ['Workplace safety', 'Training records', 'Incident reporting']
          },
          {
            id: '3',
            name: 'GDPR Data Protection',
            agency: 'EU Commission',
            last_updated: '2024-01-10',
            requirements: ['Data privacy', 'Consent management', 'Breach notification']
          }
        ]
      });

      dispatch({
        type: 'SET_INSIGHTS',
        payload: [
          {
            id: '1',
            type: 'risk',
            title: 'Missing Documentation',
            description: 'Employee training records are incomplete for OSHA compliance',
            severity: 'high',
            recommendation: 'Update training records for all employees by March 1st'
          },
          {
            id: '2',
            type: 'opportunity',
            title: 'Tax Credit Available',
            description: 'Your company may qualify for R&D tax credits',
            severity: 'medium',
            recommendation: 'Consult with tax advisor to claim available credits'
          }
        ]
      });
    }, 1000);
  };

  const value = {
    ...state,
    dispatch
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}