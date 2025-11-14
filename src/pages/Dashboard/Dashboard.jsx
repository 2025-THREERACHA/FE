import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../../components/Card/Card";
import {
  getTopPicks,
  getBacktestSummary,
  getPortfolioSummary,
  healthCheckDetailed,
  getKospiData,
} from "../../services/api";
import {
  mockTopPicks,
  mockBacktestSummary,
  mockPortfolioSummary,
  mockKospiData,
} from "../../utils/mockData";
import { calculateChange, formatDate } from "../../utils/kospiUtils";
import "./Dashboard.scss";

const Dashboard = () => {
  const [topPicks, setTopPicks] = useState([]);
  const [backtestData, setBacktestData] = useState(null);
  const [portfolioData, setPortfolioData] = useState(null);
  const [healthData, setHealthData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [kospiData, setKospiData] = useState([]);

  useEffect(() => {
    loadData();
    loadKospiData();
  }, []);

  const loadKospiData = async () => {
    try {
      // 최근 50일 데이터 요청
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 60); // 여유있게 60일 전부터

      const endDateStr = endDate.toISOString().slice(0, 10).replace(/-/g, "");
      const startDateStr = startDate
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, "");

      const result = await getKospiData({
        beginBasDt: startDateStr,
        endBasDt: endDateStr,
        numOfRows: 100,
        pageNo: 1,
      });

      if (result.data && result.data.length > 0) {
        // 날짜순으로 정렬 (최신순)
        const sortedData = result.data
          .sort((a, b) => (b.dateStr || "").localeCompare(a.dateStr || ""))
          .slice(0, 50); // 최근 50개만 사용
        setKospiData(sortedData);
      }
    } catch (error) {
      console.warn("KOSPI 데이터 로딩 실패:", error);
      // API 실패 시 모킹 데이터 사용
      if (mockKospiData.data && mockKospiData.data.length > 0) {
        setKospiData(mockKospiData.data);
      } else {
        setKospiData([]);
      }
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);

      // 상세 헬스 체크
      try {
        const detailedHealth = await healthCheckDetailed();
        setHealthData(detailedHealth.data);
      } catch (err) {
        console.warn("상세 헬스 체크 실패:", err);
      }

      // 실제 API 호출 시도, 실패하면 모킹 데이터 사용
      try {
        const [picksData, backtestSummaryResult, portfolioResult] =
          await Promise.all([
            getTopPicks({ top_n: 5 }),
            getBacktestSummary(),
            getPortfolioSummary(),
          ]);
        setTopPicks(picksData.data || []);
        setBacktestData(backtestSummaryResult.data || null);
        setPortfolioData(portfolioResult.data || null);
      } catch (err) {
        // API 실패 시 모킹 데이터 사용
        console.warn("API 호출 실패:", err);
        setTopPicks(mockTopPicks.data || []);
        setBacktestData(mockBacktestSummary.data || null);
        setPortfolioData(mockPortfolioSummary.data || null);
      }
    } catch (err) {
      console.error("데이터 로딩 실패:", err);
      setTopPicks(mockTopPicks.data || []);
      setBacktestData(mockBacktestSummary.data || null);
      setPortfolioData(mockPortfolioSummary.data || null);
    } finally {
      setLoading(false);
    }
  };

  // 백테스트 요약 데이터 처리 (새 API 응답 형식)
  const backtestSummary = backtestData
    ? {
        avgReturn: (backtestData.avg_return || 0) * 100,
        winRate: (backtestData.win_rate || 0) * 100,
        maxDrawdown: (backtestData.max_drawdown || 0) * 100,
        totalTrades: backtestData.total_trades || 0,
      }
    : null;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>수출 데이터 기반 주식 트레이딩 시그널</h1>
          <p className="header-description">
            관세청 수출 데이터를 활용하여 매월 자동으로 투자 시그널을
            생성합니다.
          </p>
          {healthData?.last_update && (
            <div className="last-update">
              마지막 업데이트:{" "}
              {new Date(healthData.last_update).toLocaleDateString("ko-KR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          )}
        </div>
      </div>

      {/* KOSPI 트레일러 */}
      {kospiData.length > 0 && (
        <div className="kospi-ticker">
          <div className="ticker-label">KOSPI</div>
          <div className="ticker-content">
            <div className="ticker-track">
              {[...kospiData, ...kospiData].map((item, index) => {
                // 실제 이전 날짜의 데이터 찾기
                const actualIndex = index % kospiData.length;
                const prevIndex =
                  actualIndex > 0 ? actualIndex - 1 : kospiData.length - 1;
                const prevItem = kospiData[prevIndex];

                // API에서 제공하는 change 값이 있으면 사용, 없으면 계산
                let change, isPositive;
                if (
                  item.change !== undefined &&
                  item.changePercent !== undefined
                ) {
                  change = { value: item.change, percent: item.changePercent };
                  isPositive = item.change >= 0;
                } else {
                  change = calculateChange(item.close, prevItem.close);
                  isPositive = change.value >= 0;
                }

                const displayDate = item.date || formatDate(item.dateStr || "");

                return (
                  <div
                    key={`${item.dateStr || item.date}-${index}`}
                    className="ticker-item"
                  >
                    <span className="ticker-date">{displayDate}</span>
                    <span className="ticker-price">
                      {item.close.toFixed(2)}
                    </span>
                    <span
                      className={`ticker-change ${
                        isPositive ? "positive" : "negative"
                      }`}
                    >
                      {isPositive ? "▲" : "▼"}{" "}
                      {Math.abs(change.value).toFixed(2)} (
                      {isPositive ? "+" : ""}
                      {change.percent.toFixed(2)}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 포트폴리오 성과 섹션 */}
      {portfolioData && (
        <Card title="포트폴리오 성과" className="portfolio-section">
          <div className="portfolio-content">
            <div className="portfolio-main">
              <div className="portfolio-kpi-grid">
                <div className="kpi-card positive">
                  <div className="kpi-label">예상 연간 수익률</div>
                  <div className="kpi-value">
                    {(
                      portfolioData.portfolio_performance
                        ?.expected_annual_return * 100 || 0
                    ).toFixed(2)}
                    %
                  </div>
                </div>
                <div className="kpi-card positive">
                  <div className="kpi-label">예상 월별 수익률</div>
                  <div className="kpi-value">
                    {(
                      portfolioData.portfolio_performance
                        ?.expected_monthly_return * 100 || 0
                    ).toFixed(2)}
                    %
                  </div>
                </div>
                <div className="kpi-card neutral">
                  <div className="kpi-label">샤프 비율</div>
                  <div className="kpi-value">
                    {portfolioData.portfolio_performance?.sharpe_ratio?.toFixed(
                      2
                    ) || "N/A"}
                  </div>
                </div>
                <div className="kpi-card positive">
                  <div className="kpi-label">승률</div>
                  <div className="kpi-value">
                    {(
                      portfolioData.portfolio_performance?.win_rate * 100 || 0
                    ).toFixed(1)}
                    %
                  </div>
                </div>
                <div className="kpi-card negative">
                  <div className="kpi-label">최대 낙폭</div>
                  <div className="kpi-value">
                    {(
                      portfolioData.portfolio_performance?.max_drawdown * 100 ||
                      0
                    ).toFixed(2)}
                    %
                  </div>
                </div>
                <div className="kpi-card neutral">
                  <div className="kpi-label">총 거래 수</div>
                  <div className="kpi-value">
                    {portfolioData.portfolio_performance?.total_trades || 0}
                  </div>
                </div>
              </div>
            </div>

            {portfolioData.strategy && (
              <div className="strategy-info">
                <h3>전략 정보</h3>
                <div className="strategy-details">
                  <div className="strategy-item">
                    <span className="strategy-label">전략 타입:</span>
                    <span className="strategy-value">
                      {portfolioData.strategy.type}
                    </span>
                  </div>
                  <div className="strategy-item">
                    <span className="strategy-label">보유 종목 수:</span>
                    <span className="strategy-value">
                      {portfolioData.strategy.num_stocks}개
                    </span>
                  </div>
                  <div className="strategy-item">
                    <span className="strategy-label">보유 기간:</span>
                    <span className="strategy-value">
                      {portfolioData.strategy.holding_days}일
                    </span>
                  </div>
                  <div className="strategy-item">
                    <span className="strategy-label">리밸런싱:</span>
                    <span className="strategy-value">
                      {portfolioData.strategy.rebalancing}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {portfolioData.top_holdings &&
              portfolioData.top_holdings.length > 0 && (
                <div className="top-holdings">
                  <h3>
                    상위 보유 종목 (Top{" "}
                    {Math.min(portfolioData.top_holdings.length, 10)})
                  </h3>
                  <div className="holdings-grid">
                    {portfolioData.top_holdings.slice(0, 10).map((holding) => (
                      <Link
                        key={holding.symbol}
                        to={`/stocks/${holding.symbol}`}
                        className="holding-card"
                      >
                        <div className="holding-rank">{holding.rank}</div>
                        <div className="holding-symbol">{holding.symbol}</div>
                        <div className="holding-metrics">
                          <div className="holding-metric">
                            <span className="metric-label">ML Surprise</span>
                            <span
                              className={`metric-value ${
                                holding.ml_surprise >= 0
                                  ? "positive"
                                  : "negative"
                              }`}
                            >
                              {holding.ml_surprise.toFixed(3)}
                            </span>
                          </div>
                          <div className="holding-metric">
                            <span className="metric-label">비중</span>
                            <span className="metric-value">
                              {(holding.weight * 100).toFixed(2)}%
                            </span>
                          </div>
                          <div className="holding-metric">
                            <span className="metric-label">시그널</span>
                            <span
                              className={`signal-badge ${holding.signal.toLowerCase()}`}
                            >
                              {holding.signal}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </Card>
      )}

      {/* 백테스트 성과 섹션 */}
      {backtestSummary && (
        <Card title="백테스트 성과" className="backtest-section">
          <div className="kpi-grid">
            <div className="kpi-card positive">
              <div className="kpi-label">평균 수익률</div>
              <div className="kpi-value">
                {backtestSummary.avgReturn >= 0 ? "+" : ""}
                {backtestSummary.avgReturn.toFixed(2)}%
              </div>
            </div>
            <div className="kpi-card positive">
              <div className="kpi-label">승률</div>
              <div className="kpi-value">
                {backtestSummary.winRate.toFixed(1)}%
              </div>
            </div>
            <div className="kpi-card negative">
              <div className="kpi-label">최대 낙폭</div>
              <div className="kpi-value">
                {backtestSummary.maxDrawdown.toFixed(2)}%
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* 추천 종목 섹션
      <Card title="Top 5 추천 종목" className="top-picks-section">
        {loading ? (
          <div className="loading">로딩 중...</div>
        ) : topPicks.length === 0 ? (
          <div className="no-data">데이터가 없습니다.</div>
        ) : (
          <div className="stocks-grid">
            {topPicks.slice(0, 5).map((stock) => (
              <Link
                key={`${stock.symbol}-${stock.date}`}
                to={`/stocks/${stock.symbol}`}
                className="stock-card"
              >
                <div className="stock-rank-badge">{stock.rank}</div>
                <div className="stock-header">
                  <div className="stock-symbol">{stock.symbol}</div>
                  <div className="stock-sector">{stock.sector || "N/A"}</div>
                </div>
                <div className="stock-metrics">
                  <div className="metric-item">
                    <span className="metric-label">ML Surprise</span>
                    <span
                      className={`metric-value ${
                        stock.ml_surprise >= 0 ? "positive" : "negative"
                      }`}
                    >
                      {(stock.ml_surprise || 0).toFixed(3)}
                    </span>
                  </div>
                  <div className="metric-item">
                    <span className="metric-label">수출액</span>
                    <span className="metric-value">
                      {stock.export_value?.toLocaleString() || "N/A"}
                    </span>
                  </div>
                </div>
                <div className="stock-date">{stock.date || "N/A"}</div>
              </Link>
            ))}
          </div>
        )}
        <Link to="/top-picks" className="view-all-link">
          전체 보기 →
        </Link>
      </Card> */}
    </div>
  );
};

export default Dashboard;
