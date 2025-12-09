export interface InvestmentParams {
  targetAmount: number; // Future Value Goal
  rate: number;         // Expected Annual Return (%)
  years: number;        // Investment Duration
}

export interface InvestmentRow {
  period: number;         // Month number
  contribution: number;   // Money added this month
  interestEarned: number; // Interest earned this month
  totalPrincipal: number; // Total money put in so far
  totalInterest: number;  // Total interest accumulated
  balance: number;        // Total Account Value
}

export interface CalculationResult {
  monthlyContribution: number; // The PMT value
  totalPrincipal: number;
  totalInterest: number;
  totalAmount: number; // Should match targetAmount
  schedule: InvestmentRow[];
}