// 개발용 모킹 데이터 - API 응답 형식에 맞춤
// { status: "success", data: T, message: string }

export const mockExportData = {
  status: "success",
  data: [
    {
      date: "2024-01-31",
      symbol: "ZEKNHN",
      export_value: 125000,
      yoy: 0.15,
      qoq: 0.08,
      mom: 0.05,
      ml_surprise: 0.12,
    },
    {
      date: "2024-02-29",
      symbol: "ZEKNHN",
      export_value: 132000,
      yoy: 0.18,
      qoq: 0.06,
      mom: 0.03,
      ml_surprise: 0.15,
    },
    {
      date: "2024-03-31",
      symbol: "ZEKNHN",
      export_value: 128000,
      yoy: 0.12,
      qoq: -0.03,
      mom: -0.02,
      ml_surprise: 0.08,
    },
    {
      date: "2024-04-30",
      symbol: "ZEKNHN",
      export_value: 145000,
      yoy: 0.22,
      qoq: 0.13,
      mom: 0.10,
      ml_surprise: 0.18,
    },
    {
      date: "2024-05-31",
      symbol: "ZEKNHN",
      export_value: 150000,
      yoy: 0.25,
      qoq: 0.03,
      mom: 0.02,
      ml_surprise: 0.20,
    },
  ],
  message: "요청이 성공적으로 처리되었습니다.",
};

export const mockMLSurprise = {
  status: "success",
  data: [
    {
      date: "2024-05-31",
      symbol: "ZEKNHN",
      export_value: 150000,
      ml_surprise: 0.20,
      sector: "반도체",
    },
    {
      date: "2024-05-31",
      symbol: "AAPL",
      export_value: 125000,
      ml_surprise: 0.15,
      sector: "전자제품",
    },
    {
      date: "2024-05-31",
      symbol: "TSLA",
      export_value: 98000,
      ml_surprise: 0.22,
      sector: "자동차",
    },
    {
      date: "2024-05-31",
      symbol: "NVDA",
      export_value: 145000,
      ml_surprise: 0.18,
      sector: "반도체",
    },
  ],
  message: "요청이 성공적으로 처리되었습니다.",
};

export const mockIndustrySensitivity = {
  status: "success",
  data: [
    {
      sector: "반도체",
      r2: 0.85,
      p_value: 0.001,
      slope: 0.92,
      sample_count: 156,
      dataset: null,
    },
    {
      sector: "전자제품",
      r2: 0.72,
      p_value: 0.005,
      slope: 0.88,
      sample_count: 142,
      dataset: null,
    },
    {
      sector: "자동차",
      r2: 0.65,
      p_value: 0.01,
      slope: 0.75,
      sample_count: 98,
      dataset: null,
    },
    {
      sector: "화학",
      r2: 0.58,
      p_value: 0.02,
      slope: 0.68,
      sample_count: 87,
      dataset: null,
    },
  ],
  message: "요청이 성공적으로 처리되었습니다.",
};

export const mockBacktest = {
  status: "success",
  data: {
    summary: {
      strategy_1: {
        total_trades: 156,
        avg_return: 0.0245,
        win_rate: 0.68,
      },
      strategy_2: {
        total_trades: 142,
        avg_return: 0.0185,
        win_rate: 0.65,
      },
    },
    trades: [
      { strategy: "strategy_1", return: 0.025, date: "2024-01-15" },
      { strategy: "strategy_1", return: -0.012, date: "2024-01-22" },
      { strategy: "strategy_2", return: 0.018, date: "2024-01-15" },
    ],
  },
  message: "요청이 성공적으로 처리되었습니다.",
};

export const mockBacktestSummary = {
  status: "success",
  data: {
    avg_return: 0.114, // 11.4%
    win_rate: 0.784, // 78.4%
    sharpe_ratio: 1.80,
    max_drawdown: -0.085, // -8.5%
    total_trades: 156,
    profitable_trades: 122,
  },
  message: "요청이 성공적으로 처리되었습니다.",
};

export const mockStockDetail = {
  status: "success",
  data: {
    info: {
      symbol: "ZEKNHN",
      sector: "반도체",
      industry_group: "반도체 장비",
      industry: "반도체 제조",
      sub_industry: "메모리 반도체",
    },
    recent_data: [
      {
        date: "2024-05-31",
        symbol: "ZEKNHN",
        export_value: 150000,
        ml_surprise: 0.20,
        sector: "반도체",
      },
      {
        date: "2024-04-30",
        symbol: "ZEKNHN",
        export_value: 145000,
        ml_surprise: 0.18,
        sector: "반도체",
      },
    ],
    statistics: {
      avg_ml_surprise: 0.15,
      std_ml_surprise: 0.05,
      latest_surprise: 0.20,
    },
  },
  message: "요청이 성공적으로 처리되었습니다.",
};

export const mockStockPrediction = {
  status: "success",
  data: {
    symbol: "ZEKNHN",
    prediction_date: "2024-06-15",
    ml_surprise: 0.20,
    recommendation: "STRONG_BUY",
    risk_level: "LOW",
    export_value: 150000,
  },
  message: "요청이 성공적으로 처리되었습니다.",
};

export const mockTopPicks = {
  status: "success",
  data: [
    {
      rank: 1,
      symbol: "ZEKNHN",
      ml_surprise: 0.20,
      export_value: 150000,
      sector: "반도체",
      date: "2024-05-31",
    },
    {
      rank: 2,
      symbol: "AAPL",
      ml_surprise: 0.15,
      export_value: 125000,
      sector: "전자제품",
      date: "2024-05-31",
    },
    {
      rank: 3,
      symbol: "TSLA",
      ml_surprise: 0.22,
      export_value: 98000,
      sector: "자동차",
      date: "2024-05-31",
    },
    {
      rank: 4,
      symbol: "NVDA",
      ml_surprise: 0.18,
      export_value: 145000,
      sector: "반도체",
      date: "2024-05-31",
    },
  ],
  message: "요청이 성공적으로 처리되었습니다.",
};

export const mockSignals = {
  status: "success",
  data: [
    {
      date: "2024-05-31",
      symbol: "ZEKNHN",
      signal: "BUY",
      strength: 0.85,
      ml_surprise: 0.20,
      reason: "ML Surprise 값이 0.20으로 강한 매수 시그널을 보이고 있습니다.",
    },
    {
      date: "2024-05-31",
      symbol: "TSLA",
      signal: "BUY",
      strength: 0.78,
      ml_surprise: 0.22,
      reason: "ML Surprise 값이 0.22로 매우 강한 매수 시그널입니다.",
    },
    {
      date: "2024-05-31",
      symbol: "AAPL",
      signal: "BUY",
      strength: 0.65,
      ml_surprise: 0.15,
      reason: "ML Surprise 값이 0.15로 매수 시그널을 보이고 있습니다.",
    },
    {
      date: "2024-05-31",
      symbol: "NVDA",
      signal: "BUY",
      strength: 0.72,
      ml_surprise: 0.18,
      reason: "ML Surprise 값이 0.18로 매수 시그널입니다.",
    },
  ],
  message: "요청이 성공적으로 처리되었습니다.",
};

export const mockHealthCheck = {
  status: "success",
  data: {
    status: "healthy",
    version: "1.0.0",
    data_loaded: true,
    total_records: 1000,
    last_update: "2024-06-15T10:30:00Z",
  },
  message: "서버가 정상적으로 작동 중입니다.",
};

export const mockPortfolioSummary = {
  status: "success",
  data: {
    portfolio_performance: {
      expected_monthly_return: 0.00439,
      expected_annual_return: 0.0539,
      sharpe_ratio: 1.25,
      max_drawdown: -0.085,
      win_rate: 0.75,
      total_trades: 131,
      profitable_trades: 98,
    },
    strategy: {
      type: "Short Only",
      num_stocks: 30,
      holding_days: 30,
      rebalancing: "Monthly",
      description: "ML Surprise 기반 공매도 전략",
    },
    top_holdings: [
      {
        rank: 1,
        symbol: "ZEKNHN",
        ml_surprise: 1.25,
        weight: 0.0333,
        signal: "BUY",
        yoy: 0.15,
        mom: 0.05,
      },
      {
        rank: 2,
        symbol: "KCLSFZ",
        ml_surprise: 1.10,
        weight: 0.0333,
        signal: "BUY",
        yoy: 0.12,
        mom: 0.03,
      },
      {
        rank: 3,
        symbol: "MGEMBU",
        ml_surprise: 0.95,
        weight: 0.0333,
        signal: "BUY",
        yoy: 0.10,
        mom: 0.02,
      },
      {
        rank: 4,
        symbol: "TMSLKN",
        ml_surprise: 0.88,
        weight: 0.0333,
        signal: "BUY",
        yoy: 0.08,
        mom: 0.01,
      },
      {
        rank: 5,
        symbol: "CFFEFN",
        ml_surprise: 0.82,
        weight: 0.0333,
        signal: "BUY",
        yoy: 0.09,
        mom: 0.02,
      },
    ],
    risk_metrics: {
      var_95: -0.015,
      worst_month: -0.019,
      best_month: 0.019,
      avg_positive_month: 0.008,
      avg_negative_month: -0.005,
      volatility: 0.0065,
    },
  },
  message: "포트폴리오 성과 요약입니다.",
};

export const mockKospiData = {
  status: "success",
  data: [
    {
      date: "2024-11-14",
      dateStr: "20241114",
      close: 2650.45,
      high: 2665.20,
      open: 2640.10,
      low: 2635.80,
      change: 15.35,
      changePercent: 0.58,
    },
    {
      date: "2024-11-13",
      dateStr: "20241113",
      close: 2635.10,
      high: 2645.30,
      open: 2630.50,
      low: 2625.20,
      change: 4.60,
      changePercent: 0.17,
    },
    {
      date: "2024-11-12",
      dateStr: "20241112",
      close: 2630.50,
      high: 2640.80,
      open: 2625.90,
      low: 2620.40,
      change: -8.20,
      changePercent: -0.31,
    },
    {
      date: "2024-11-11",
      dateStr: "20241111",
      close: 2638.70,
      high: 2650.10,
      open: 2635.20,
      low: 2630.50,
      change: 3.50,
      changePercent: 0.13,
    },
    {
      date: "2024-11-08",
      dateStr: "20241108",
      close: 2635.20,
      high: 2645.60,
      open: 2632.40,
      low: 2628.10,
      change: 2.80,
      changePercent: 0.11,
    },
    {
      date: "2024-11-07",
      dateStr: "20241107",
      close: 2632.40,
      high: 2640.30,
      open: 2628.50,
      low: 2625.20,
      change: -5.10,
      changePercent: -0.19,
    },
    {
      date: "2024-11-06",
      dateStr: "20241106",
      close: 2637.50,
      high: 2645.80,
      open: 2635.20,
      low: 2630.40,
      change: 2.30,
      changePercent: 0.09,
    },
    {
      date: "2024-11-05",
      dateStr: "20241105",
      close: 2635.20,
      high: 2642.10,
      open: 2630.80,
      low: 2628.50,
      change: 4.40,
      changePercent: 0.17,
    },
    {
      date: "2024-11-04",
      dateStr: "20241104",
      close: 2630.80,
      high: 2638.20,
      open: 2625.40,
      low: 2622.10,
      change: 5.40,
      changePercent: 0.21,
    },
    {
      date: "2024-11-01",
      dateStr: "20241101",
      close: 2625.40,
      high: 2632.60,
      open: 2620.20,
      low: 2618.50,
      change: 5.20,
      changePercent: 0.20,
    },
  ],
  message: "성공",
};
