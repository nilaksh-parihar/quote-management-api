export interface AnalysisResponse {
  risk: string;
  confidence: number;
  missing_items: string[];
}

export class FastApiService {
  async analyzeQuote(quoteId: string): Promise<AnalysisResponse> {
    console.log(`Analyzing quote ${quoteId}...`);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      risk: "Medium",
      confidence: 91,
      missing_items: [
        "Structural drawings",
        "Load requirements",
      ],
    };
  }
}