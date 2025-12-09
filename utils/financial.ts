import { InvestmentRow, CalculationResult, InvestmentParams } from '../types';

export const calculateSIP = (params: InvestmentParams): CalculationResult => {
  const { targetAmount, rate, years } = params;
  const n = years * 12;

  // Handle edge case: 0 interest
  if (rate === 0) {
    const monthlyContribution = targetAmount / n;
    const schedule: InvestmentRow[] = [];
    let balance = 0;
    let totalPrincipal = 0;

    for (let i = 1; i <= n; i++) {
      balance += monthlyContribution;
      totalPrincipal += monthlyContribution;
      schedule.push({
        period: i,
        contribution: monthlyContribution,
        interestEarned: 0,
        totalPrincipal: totalPrincipal,
        totalInterest: 0,
        balance: balance,
      });
    }

    return {
      monthlyContribution,
      totalPrincipal: targetAmount,
      totalInterest: 0,
      totalAmount: targetAmount,
      schedule,
    };
  }

  const r = rate / 100 / 12; // Monthly interest rate

  // Formula for PMT given FV (Future Value of an Ordinary Annuity):
  // PMT = (FV * r) / ((1 + r)^n - 1)
  const monthlyContribution = (targetAmount * r) / (Math.pow(1 + r, n) - 1);

  const schedule: InvestmentRow[] = [];
  let balance = 0;
  let totalPrincipal = 0;
  let totalInterest = 0;

  for (let i = 1; i <= n; i++) {
    // Ordinary Annuity: Payment at end of period.
    // Interest is earned on the balance from the *previous* period.
    const interestEarned = balance * r;
    
    // Update totals
    balance = balance + interestEarned + monthlyContribution;
    totalPrincipal += monthlyContribution;
    totalInterest += interestEarned;

    schedule.push({
      period: i,
      contribution: monthlyContribution,
      interestEarned: interestEarned,
      totalPrincipal: totalPrincipal,
      totalInterest: totalInterest,
      balance: balance,
    });
  }

  return {
    monthlyContribution,
    totalPrincipal,
    totalInterest,
    totalAmount: balance, // Should be very close to targetAmount
    schedule,
  };
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};