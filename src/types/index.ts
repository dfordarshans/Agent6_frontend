export interface StartupInput {
  startup_name: string;
  industry?: string;
  target_market?: string;
  validated_idea: string;
  market_research?: string;
  business_strategy?: string;
  technical_architecture?: string;
  mvp_roadmap?: string;
}

export interface ValuationData {
  pre_money: string;
  post_money: string;
  equity: string;
  pre_money_val: number;
  post_money_val: number;
  investment_required: number;
  equity_percent: number;
  expected_roi_multiple: number;
  valuation_methodology: string;
  comparable_benchmarks: Array<{ company: string; stage: string; valuation: string; arr_multiple: string }>;
}

export interface FinancialProjectionData {
  currency: string;
  mrr: number;
  arr: number;
  burn_rate_monthly: number;
  runway_months: number;
  breakeven_month: number;
  expected_roi_percent: number;
  ltv: number;
  cac: number;
  ltv_cac_ratio: number;
  projections_3yr: Array<{ year: number; revenue: number; expenses: number; net_profit: number; cash_balance: number }>;
  expense_breakdown: Record<string, number>;
}

export interface PitchSlide {
  slide_number: number;
  title: string;
  subtitle?: string;
  bullet_points: string[];
  key_takeaway: string;
  visual_cue?: string;
}

export interface PitchDeckData {
  tagline: string;
  total_slides: number;
  theme: string;
  slides: PitchSlide[];
}

export interface InvestorMatch {
  investor_name: string;
  investor_type: string;
  investment_stage: string;
  typical_check_size: string;
  match_score: number;
  reasoning: string;
  portfolio_fit: string[];
}

export interface DemoCoachData {
  total_presentation_time: string;
  presentation_script: string;
  sections: Array<{ slide_title: string; duration_seconds: number; script: string; speaker_notes: string[] }>;
  qa_handling_guide: Array<{ question: string; ideal_answer: string; interviewer_persona: string }>;
  judge_strategy: string[];
}

export interface FullPackageResponse {
  submission_id: string;
  startup_name: string;
  investment_score: number;
  valuation: ValuationData;
  financial_projection: FinancialProjectionData;
  pitch_deck: PitchDeckData;
  recommended_funding: any;
  recommended_investors: InvestorMatch[];
  demo_script: DemoCoachData;
  executive_summary: string;
}
