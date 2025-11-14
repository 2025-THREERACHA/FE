import { useEffect, useState } from 'react';
import Card from '../../components/Card/Card';
import { getMLSurprise } from '../../services/api';
import { mockMLSurprise } from '../../utils/mockData';
import './MLSurprise.scss';

const MLSurprise = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    symbol: '',
    start_date: '',
    end_date: '',
    min_surprise: '',
    max_surprise: '',
    limit: 100,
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
        min_surprise: filters.min_surprise ? parseFloat(filters.min_surprise) : undefined,
        max_surprise: filters.max_surprise ? parseFloat(filters.max_surprise) : undefined,
        limit: filters.limit ? parseInt(filters.limit) : 100,
      };
      const result = await getMLSurprise(params);
      setData(result.data || []);
    } catch (error) {
      console.error('데이터 로딩 실패:', error);
      setData(mockMLSurprise.data || []);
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

  const getSurpriseInterpretation = (surprise) => {
    if (surprise > 1.0) return '매우 강한 매수 시그널';
    if (surprise > 0.1) return '매수 시그널';
    if (surprise > -0.1) return '중립';
    if (surprise > -1.0) return '매도 시그널';
    return '매우 강한 매도 시그널';
  };

  return (
    <div className="ml-surprise">
      <div className="page-header">
        <h2>ML 서프라이즈 데이터</h2>
        <p className="page-description">머신러닝 기반 수출 데이터 예측 결과</p>
      </div>

      <Card title="필터 옵션" className="filter-card">
        <div className="filters">
          <div className="filter-group">
            <label>종목 코드</label>
            <input
              type="text"
              name="symbol"
              value={filters.symbol}
              onChange={handleFilterChange}
              placeholder="예: ZEKNHN"
            />
          </div>
          <div className="filter-group">
            <label>시작일</label>
            <input
              type="date"
              name="start_date"
              value={filters.start_date}
              onChange={handleFilterChange}
            />
          </div>
          <div className="filter-group">
            <label>종료일</label>
            <input
              type="date"
              name="end_date"
              value={filters.end_date}
              onChange={handleFilterChange}
            />
          </div>
          <div className="filter-group">
            <label>최소 서프라이즈</label>
            <input
              type="number"
              name="min_surprise"
              value={filters.min_surprise}
              onChange={handleFilterChange}
              step="0.1"
              placeholder="양수면 매수 시그널"
            />
          </div>
          <div className="filter-group">
            <label>최대 서프라이즈</label>
            <input
              type="number"
              name="max_surprise"
              value={filters.max_surprise}
              onChange={handleFilterChange}
              step="0.1"
              placeholder="음수면 매도 시그널"
            />
          </div>
          <div className="filter-group">
            <label>조회 개수</label>
            <input
              type="number"
              name="limit"
              value={filters.limit}
              onChange={handleFilterChange}
              min="1"
              max="1000"
            />
          </div>
          <button className="search-btn" onClick={handleSearch}>
            검색
          </button>
        </div>
      </Card>

      <Card title="ML 서프라이즈 데이터" className="data-section">
        {loading ? (
          <div className="loading">로딩 중...</div>
        ) : data.length === 0 ? (
          <div className="no-data">데이터가 없습니다.</div>
        ) : (
          <div className="predictions-grid">
            {data.map((item, index) => (
              <div key={index} className="prediction-card">
                <div className="prediction-header">
                  <div className="prediction-symbol">{item.symbol}</div>
                  <div className="prediction-surprise">
                    ML Surprise: {item.ml_surprise?.toFixed(3) || 'N/A'}
                  </div>
                </div>
                <div className="prediction-details">
                  <div className="detail-item">
                    <span className="detail-label">날짜</span>
                    <span className="detail-value">{item.date}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">수출액</span>
                    <span className="detail-value">{item.export_value?.toLocaleString() || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">섹터</span>
                    <span className="detail-value">{item.sector || 'N/A'}</span>
                  </div>
                  <div className="detail-item interpretation">
                    <span className="detail-label">해석</span>
                    <span className="detail-value">
                      {getSurpriseInterpretation(item.ml_surprise || 0)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default MLSurprise;
