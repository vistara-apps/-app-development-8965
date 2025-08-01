import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export class AIService {
  static async analyzeRegulation(regulationText) {
    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a regulatory compliance expert. Analyze the given regulation and extract key requirements, deadlines, and compliance steps.'
          },
          {
            role: 'user',
            content: `Analyze this regulation and provide key compliance requirements:\n\n${regulationText}`
          }
        ],
        max_tokens: 500,
        temperature: 0.3
      });

      return {
        requirements: response.choices[0].message.content,
        confidence: 0.85
      };
    } catch (error) {
      console.error('AI analysis failed:', error);
      throw new Error('Failed to analyze regulation');
    }
  }

  static async generateFilingData(companyData, filingType) {
    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a compliance assistant. Generate accurate filing data based on company information and filing type.'
          },
          {
            role: 'user',
            content: `Generate ${filingType} filing data for company: ${JSON.stringify(companyData)}`
          }
        ],
        max_tokens: 300,
        temperature: 0.2
      });

      return {
        data: response.choices[0].message.content,
        generated_at: new Date().toISOString()
      };
    } catch (error) {
      console.error('Filing generation failed:', error);
      throw new Error('Failed to generate filing data');
    }
  }

  static async generateComplianceInsights(filings, regulations) {
    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a compliance advisor. Analyze filings and regulations to provide actionable insights and recommendations.'
          },
          {
            role: 'user',
            content: `Analyze this compliance data and provide insights:\nFilings: ${JSON.stringify(filings)}\nRegulations: ${JSON.stringify(regulations)}`
          }
        ],
        max_tokens: 400,
        temperature: 0.4
      });

      return {
        insights: response.choices[0].message.content,
        generated_at: new Date().toISOString()
      };
    } catch (error) {
      console.error('Insights generation failed:', error);
      throw new Error('Failed to generate compliance insights');
    }
  }
}