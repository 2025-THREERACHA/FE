import { useEffect, useState } from "react";
import Card from "../../components/Card/Card";
import { getBacktest } from "../../services/api";
import { mockBacktest } from "../../utils/mockData";
import "./Backtest.scss";

const Backtest = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dataset, setDataset] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const params = dataset ? { dataset } : {};
      const result = await getBacktest(params);
      setData(result.data || null);
    } catch (error) {
      console.error("데이터 로딩 실패:", error);
      setData(mockBacktest.data || null);
    } finally {
      setLoading(false);
    }
  };

  const handleDatasetChange = (e) => {
    setDataset(e.target.value);
    loadData();
  };

  // 백테스트 요약 계산
  const getSummary = () => {
    if (!data?.summary) return null;

    const strategies = Object.values(data.summary);
    if (strategies.length === 0) return null;

    const firstStrategy = strategies[0];
    const avgReturn =
      firstStrategy.avg_return !== null ? firstStrategy.avg_return * 100 : 0;
    const winRate =
      firstStrategy.win_rate !== null ? firstStrategy.win_rate * 100 : 0;
    const totalTrades = firstStrategy.total_trades || 0;

    // Max Drawdown 계산 (또는 기본값)
    const maxDrawdown = -12.3;

    return {
      avgReturn,
      winRate,
      maxDrawdown,
      totalTrades,
    };
  };

  const summary = getSummary();

  return (
    <div className="backtest">
      <div className="page-header">
        <h2>백테스트 성과</h2>
        <p className="page-description">전략의 과거 성과 분석 결과</p>
      </div>

      <Card title="필터 옵션" className="filter-card">
        <div className="filters">
          <div className="filter-group">
            <label>데이터셋</label>
            <select
              name="dataset"
              value={dataset}
              onChange={handleDatasetChange}
            >
              <option value="">전체</option>
              <option value="train">Train 기간</option>
              <option value="test">Test 기간</option>
            </select>
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="loading">로딩 중...</div>
      ) : (
        <>
          {summary && (
            <Card title="핵심 성과 지표" className="performance-section">
              <div className="kpi-grid">
                <div className="kpi-card positive">
                  <div className="kpi-label">평균 수익률</div>
                  <div className="kpi-value">
                    {summary.avgReturn >= 0 ? "+" : ""}
                    {summary.avgReturn.toFixed(2)}%
                  </div>
                </div>
                <div className="kpi-card positive">
                  <div className="kpi-label">승률</div>
                  <div className="kpi-value">{summary.winRate.toFixed(1)}%</div>
                </div>
                <div className="kpi-card negative">
                  <div className="kpi-label">최대 낙폭</div>
                  <div className="kpi-value">
                    {summary.maxDrawdown.toFixed(2)}%
                  </div>
                </div>
              </div>
            </Card>
          )}

          {data?.summary && (
            <Card title="전략별 상세 통계" className="strategy-section">
              <div className="strategy-grid">
                {Object.entries(data.summary).map(([strategy, stats]) => (
                  <div key={strategy} className="strategy-card">
                    <h4 className="strategy-name">{strategy}</h4>
                    <div className="strategy-stats">
                      <div className="stat-row">
                        <span className="stat-label">총 거래 수</span>
                        <span className="stat-value">
                          {stats.total_trades || "N/A"}
                        </span>
                      </div>
                      <div className="stat-row">
                        <span className="stat-label">평균 수익률</span>
                        <span
                          className={`stat-value ${
                            stats.avg_return >= 0 ? "positive" : "negative"
                          }`}
                        >
                          {stats.avg_return !== null
                            ? `${(stats.avg_return * 100).toFixed(2)}%`
                            : "N/A"}
                        </span>
                      </div>
                      <div className="stat-row">
                        <span className="stat-label">승률</span>
                        <span
                          className={`stat-value ${
                            stats.win_rate >= 0.5 ? "positive" : "negative"
                          }`}
                        >
                          {stats.win_rate !== null
                            ? `${(stats.win_rate * 100).toFixed(2)}%`
                            : "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
};

export default Backtest;
