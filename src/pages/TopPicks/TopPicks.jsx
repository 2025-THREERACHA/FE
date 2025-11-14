import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../../components/Card/Card";
import { getTopPicks } from "../../services/api";
import { mockTopPicks } from "../../utils/mockData";
import "./TopPicks.scss";

const TopPicks = () => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    date: "",
    top_n: 10,
    sector_filter: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const params = {
        ...filters,
        top_n: filters.top_n ? parseInt(filters.top_n) : 10,
      };
      const result = await getTopPicks(params);
      setStocks(result.data || []);
    } catch (error) {
      console.error("데이터 로딩 실패:", error);
      setStocks(mockTopPicks.data || []);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const handleSearch = () => {
    loadData();
  };

  return (
    <div className="top-picks">
      <div className="page-header">
        <h2>추천 종목</h2>
        <p className="page-description">관세청 수출 데이터 기반 AI 분석 결과</p>
      </div>

      <Card title="필터 옵션" className="filter-card">
        <div className="filters">
          <div className="filter-group">
            <label>기준일</label>
            <input
              type="text"
              name="date"
              value={filters.date}
              onChange={handleFilterChange}
              placeholder="YYYY-MM-DD 또는 YYYY-MM"
            />
          </div>
          <div className="filter-group">
            <label>추천 개수</label>
            <input
              type="number"
              name="top_n"
              value={filters.top_n}
              onChange={handleFilterChange}
              min="1"
              max="50"
            />
          </div>
          {/* <div className="filter-group">
            <label>섹터 필터</label>
            <input
              type="text"
              name="sector_filter"
              value={filters.sector_filter}
              onChange={handleFilterChange}
              placeholder="쉼표로 구분 (예: 반도체,자동차)"
            />
          </div> */}
          <button className="search-btn" onClick={handleSearch}>
            검색
          </button>
        </div>
      </Card>

      <Card title="추천 종목" className="stocks-section">
        {loading ? (
          <div className="loading">로딩 중...</div>
        ) : stocks.length === 0 ? (
          <div className="no-data">데이터가 없습니다.</div>
        ) : (
          <div className="stocks-grid">
            {stocks.map((stock) => (
              <Link
                key={`${stock.symbol}-${stock.date}`}
                to={`/stocks/${stock.symbol}`}
                className="stock-card"
              >
                <div className="stock-rank-badge">{stock.rank}</div>
                <div className="stock-header">
                  <div className="stock-symbol">{stock.symbol}</div>
                  {/* <div className="stock-sector">{stock.sector || "N/A"}</div> */}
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
      </Card>
    </div>
  );
};

export default TopPicks;
