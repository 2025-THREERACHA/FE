import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Card from "../../components/Card/Card";
import { getStockDetail, getStockPrediction } from "../../services/api";
import { mockStockDetail, mockStockPrediction } from "../../utils/mockData";
import "./StockDetail.scss";

const StockDetail = () => {
  const { symbol } = useParams();
  const [stock, setStock] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (symbol) {
      loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbol]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [stockData, predictionData] = await Promise.all([
        getStockDetail(symbol),
        getStockPrediction(symbol),
      ]);
      setStock(stockData.data || null);
      setPrediction(predictionData.data || null);
    } catch (error) {
      console.error("데이터 로딩 실패:", error);
      setStock(mockStockDetail.data || null);
      setPrediction(mockStockPrediction.data || null);
    } finally {
      setLoading(false);
    }
  };

  const getRecommendationColor = (recommendation) => {
    switch (recommendation) {
      case "STRONG_BUY":
        return "#10b981";
      case "BUY":
        return "#3b82f6";
      case "HOLD":
        return "#f59e0b";
      case "SELL":
        return "#ef4444";
      case "STRONG_SELL":
        return "#dc2626";
      default:
        return "#6b7280";
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case "LOW":
        return "#10b981";
      case "MEDIUM":
        return "#f59e0b";
      case "HIGH":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  if (loading) {
    return <div className="loading">로딩 중...</div>;
  }

  if (!stock) {
    return (
      <div className="stock-detail">
        <div className="error-message">종목 정보를 찾을 수 없습니다.</div>
        <Link to="/top-picks" className="back-link">
          ← 목록으로
        </Link>
      </div>
    );
  }

  return (
    <div className="stock-detail">
      <div className="page-header">
        <div className="header-content">
          <h2>{stock.info?.symbol || symbol}</h2>
          <Link to="/top-picks" className="back-link">
            ← 목록으로
          </Link>
        </div>
        {stock.info?.sector && (
          <p className="page-description">섹터: {stock.info.sector}</p>
        )}
      </div>

      <div className="stock-grid">
        <Card title="종목 정보" className="info-card">
          <div className="info-list">
            <div className="info-item">
              <span className="info-label">심볼</span>
              <span className="info-value">{stock.info?.symbol || "N/A"}</span>
            </div>
            <div className="info-item">
              <span className="info-label">섹터</span>
              <span className="info-value">{stock.info?.sector || "N/A"}</span>
            </div>
            <div className="info-item">
              <span className="info-label">산업</span>
              <span className="info-value">
                {stock.info?.industry || "N/A"}
              </span>
            </div>
          </div>
        </Card>

        <Card title="통계 정보" className="stats-card">
          <div className="info-list">
            <div className="info-item">
              <span className="info-label">평균 ML Surprise</span>
              <span className="info-value">
                {stock.statistics?.avg_ml_surprise?.toFixed(3) || "N/A"}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">표준편차</span>
              <span className="info-value">
                {stock.statistics?.std_ml_surprise?.toFixed(3) || "N/A"}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">최신 ML Surprise</span>
              <span className="info-value">
                {stock.statistics?.latest_surprise?.toFixed(3) || "N/A"}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {prediction && (
        <Card title="예측 및 추천" className="prediction-card">
          <div className="prediction-content">
            <div className="prediction-main">
              <div className="prediction-item">
                <span className="prediction-label">추천</span>
                <span
                  className="prediction-badge"
                  style={{
                    backgroundColor: getRecommendationColor(
                      prediction.recommendation
                    ),
                    color: "white",
                  }}
                >
                  {prediction.recommendation}
                </span>
              </div>
              <div className="prediction-item">
                <span className="prediction-label">위험도</span>
                <span
                  className="prediction-badge"
                  style={{
                    backgroundColor: getRiskColor(prediction.risk_level),
                    color: "white",
                  }}
                >
                  {prediction.risk_level}
                </span>
              </div>
            </div>
            <div className="prediction-details">
              <div className="detail-row">
                <span className="detail-label">예측일</span>
                <span className="detail-value">
                  {prediction.prediction_date}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">ML Surprise</span>
                <span className="detail-value">
                  {prediction.ml_surprise?.toFixed(3) || "N/A"}
                </span>
              </div>
              {prediction.export_value && (
                <div className="detail-row">
                  <span className="detail-label">수출액</span>
                  <span className="detail-value">
                    {prediction.export_value.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      {stock.recent_data && stock.recent_data.length > 0 && (
        <Card title="최근 데이터" className="recent-data-card">
          <div className="recent-data-table">
            <table>
              <thead>
                <tr>
                  <th>날짜</th>
                  <th>수출액</th>
                  <th>ML Surprise</th>
                </tr>
              </thead>
              <tbody>
                {stock.recent_data.map((item, index) => (
                  <tr key={index}>
                    <td>{item.date}</td>
                    <td>{item.export_value?.toLocaleString() || "N/A"}</td>
                    <td>{item.ml_surprise?.toFixed(3) || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default StockDetail;
