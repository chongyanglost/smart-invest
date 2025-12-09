import { GoogleGenAI } from "@google/genai";
import { InvestmentParams, CalculationResult } from "../types";
import { formatCurrency } from "../utils/financial";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (
  params: InvestmentParams,
  result: CalculationResult
): Promise<string> => {
  try {
    const prompt = `
      作为一个专业的理财规划师，请根据用户的定投目标提供分析和建议。使用中文回答。

      **理财目标:**
      - 30年后目标金额: ${formatCurrency(params.targetAmount)}
      - 预期年化收益率: ${params.rate}%
      - 定投期限: ${params.years} 年

      **计算结果:**
      - 每月需定投: ${formatCurrency(result.monthlyContribution)}
      - 累计投入本金: ${formatCurrency(result.totalPrincipal)}
      - 累计获得收益: ${formatCurrency(result.totalInterest)}
      - 收益/本金倍数: ${(result.totalInterest / result.totalPrincipal).toFixed(2)}倍

      请分析：
      1. **可行性评估**：${params.rate}% 的年化收益率在长期市场中是否现实？（参考股票、基金、债券等历史平均回报）。
      2. **复利效应**：点评一下复利在这个计划中的作用。
      3. **风险提示**：简要提及通货膨胀对 ${params.years} 年后 ${formatCurrency(params.targetAmount)} 购买力的影响，或市场波动风险。

      保持回答简洁、鼓励性强但客观，分段落回答，不要使用Markdown标题。
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "暂时无法获取建议，请稍后再试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 顾问暂时离线，请检查网络设置或 API Key。";
  }
};