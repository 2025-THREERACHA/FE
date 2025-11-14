import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card/Card';
import { getSignals } from '../../services/api';
import { mockSignals } from '../../utils/mockData';
import './Signals.scss';

const Signals = () => {
  const [signals, setSignals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    date: '',
    min_strength: 0.5,
  });

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const params = {
        ...filters,
        min_strength: filters.min_strength ? parseFloat(filters.min_strength) : 0.5,
      };
      const result = await getSignals(params);
      setSignals(result.data || []);
    } catch (error) {
      console.error('데이터 로딩 실패:', error);
      setSignals(mockSignals.data || []);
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

  const getSignalColor = (signal) => {
    switch (signal) {
      case 'BUY':
        return '#10b981';
      case 'SELL':
        return '#ef4444';
      case 'HOLD':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="signals">
      <div className="page-header">
        <h2>매매 시그널</h2>
        <p className="page-description">실시간 수출 데이터 기반 매매 시그널</p>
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
            <label>최소 시그널 강도</label>
            <input
              type="number"
              name="min_strength"
              value={filters.min_strength}
              onChange={handleFilterChange}
              min="0"
              max="1"
              step="0.1"
            />
          </div>
          <button className="search-btn" onClick={handleSearch}>
            검색
          </button>
        </div>
      </Card>

      <Card title="실시간 매매 시그널" className="signals-section">
        {loading ? (
          <div className="loading">로딩 중...</div>
        ) : signals.length === 0 ? (
          <div className="no-data">데이터가 없습니다.</div>
        ) : (
          <div className="signals-grid">
            {signals.map((signal, index) => (
              <Link
                key={`${signal.symbol}-${signal.date}-${index}`}
                to={`/stocks/${signal.symbol}`}
                className="signal-card"
              >
                <div className="signal-header">
                  <div className="signal-symbol">{signal.symbol}</div>
                  <span
                    className="signal-badge"
                    style={{ backgroundColor: getSignalColor(signal.signal) }}
                  >
                    {signal.signal}
                  </span>
                </div>
                <div className="signal-metrics">
                  <div className="metric-item">
                    <span className="metric-label">강도</span>
                    <span className="metric-value">{(signal.strength * 100).toFixed(0)}%</span>
                  </div>
                  <div className="metric-item">
                    <span className="metric-label">ML Surprise</span>
                    <span className="metric-value">{signal.ml_surprise?.toFixed(3) || 'N/A'}</span>
                  </div>
                </div>
                <div className="signal-reason">{signal.reason || 'N/A'}</div>
                <div className="signal-date">{signal.date || 'N/A'}</div>
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Signals;
