const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

/**
 * API 응답 형식
 * @typedef {Object} APIResponse
 * @property {string} status - "success" | "error"
 * @property {any} data - 응답 데이터
 * @property {string} message - 응답 메시지
 */

/**
 * API 요청 헬퍼 함수
 * @param {string} endpoint - API 엔드포인트
 * @param {Object} options - fetch 옵션
 * @returns {Promise<APIResponse>}
 */
async function fetchAPI(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!response.ok) {
      // 404, 503 등의 에러 처리
      if (response.status === 404) {
        throw new Error("데이터를 찾을 수 없습니다.");
      } else if (response.status === 503) {
        throw new Error("서비스가 일시적으로 사용할 수 없습니다.");
      } else {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
    }

    const result = await response.json();

    // API 응답 형식 확인
    if (result.status === "error") {
      throw new Error(result.message || "API 오류가 발생했습니다.");
    }

    return result;
  } catch (error) {
    console.error("API 요청 실패:", error);
    throw error;
  }
}

/**
 * 쿼리 파라미터 생성 헬퍼
 * @param {Object} params - 파라미터 객체
 * @returns {string} 쿼리 스트링
 */
function buildQueryString(params = {}) {
  const filteredParams = Object.entries(params).filter(
    ([, value]) => value !== null && value !== undefined && value !== ""
  );
  if (filteredParams.length === 0) return "";
  return "?" + new URLSearchParams(filteredParams).toString();
}

/**
 * Health check
 * @returns {Promise<APIResponse>}
 */
export const healthCheck = () => fetchAPI("/");

/**
 * 상세 Health check
 * @returns {Promise<APIResponse>}
 */
export const healthCheckDetailed = () => fetchAPI("/health");

/**
 * 수출 데이터 조회
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.symbol] - 종목 코드
 * @param {string} [params.start_date] - 시작일 (YYYY-MM-DD)
 * @param {string} [params.end_date] - 종료일 (YYYY-MM-DD)
 * @param {number} [params.limit] - 조회 개수 (기본값: 100, 최대: 1000)
 * @returns {Promise<APIResponse>}
 */
export const getExportData = (params = {}) => {
  return fetchAPI(`/api/v1/export-data${buildQueryString(params)}`);
};

/**
 * ML 서프라이즈 데이터 조회
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.symbol] - 종목 코드
 * @param {string} [params.start_date] - 시작일 (YYYY-MM-DD)
 * @param {string} [params.end_date] - 종료일 (YYYY-MM-DD)
 * @param {number} [params.min_surprise] - 최소 서프라이즈 값
 * @param {number} [params.max_surprise] - 최대 서프라이즈 값
 * @param {number} [params.limit] - 조회 개수 (기본값: 100, 최대: 1000)
 * @returns {Promise<APIResponse>}
 */
export const getMLSurprise = (params = {}) => {
  return fetchAPI(`/api/v1/ml-surprise${buildQueryString(params)}`);
};

/**
 * 산업별 민감도 조회
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.dataset] - 데이터셋 타입 ("train" | "test" | null)
 * @returns {Promise<APIResponse>}
 */
export const getIndustrySensitivity = (params = {}) => {
  return fetchAPI(`/api/v1/industry-sensitivity${buildQueryString(params)}`);
};

/**
 * 백테스트 결과 조회
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.dataset] - 데이터셋 타입 ("train" | "test" | null)
 * @returns {Promise<APIResponse>}
 */
export const getBacktest = (params = {}) => {
  return fetchAPI(`/api/v1/backtest${buildQueryString(params)}`);
};

/**
 * 백테스트 성과 요약
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.dataset] - 데이터셋 타입 ("train" | "test" | "all" | null)
 * @returns {Promise<APIResponse>}
 */
export const getBacktestSummary = (params = {}) => {
  return fetchAPI(`/api/v1/backtest/summary${buildQueryString(params)}`);
};

/**
 * 종목 상세 정보
 * @param {string} symbol - 종목 코드
 * @returns {Promise<APIResponse>}
 */
export const getStockDetail = (symbol) => {
  return fetchAPI(`/api/v1/stocks/${symbol}`);
};

/**
 * 종목별 예측
 * @param {string} symbol - 종목 코드
 * @returns {Promise<APIResponse>}
 */
export const getStockPrediction = (symbol) => {
  return fetchAPI(`/api/v1/stocks/${symbol}/prediction`);
};

/**
 * 추천 종목 (Top Picks)
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.date] - 기준일 (YYYY-MM-DD 또는 YYYY-MM)
 * @param {number} [params.top_n] - 추천 종목 개수 (기본값: 10, 최대: 50)
 * @param {string} [params.sector_filter] - 섹터 필터 (쉼표로 구분)
 * @returns {Promise<APIResponse>}
 */
export const getTopPicks = (params = {}) => {
  return fetchAPI(`/api/v1/strategy/top-picks${buildQueryString(params)}`);
};

/**
 * 추천 종목 상세 정보 (예상 수익률, 시그널 포함)
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.date] - 기준일 (YYYY-MM-DD 또는 YYYY-MM)
 * @param {number} [params.top_n] - 추천 종목 개수 (기본값: 10, 최소: 1, 최대: 50)
 * @returns {Promise<APIResponse>}
 */
export const getRecommendations = (params = {}) => {
  return fetchAPI(
    `/api/v1/strategy/recommendations${buildQueryString(params)}`
  );
};

/**
 * 포트폴리오 성과 요약
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.date] - 기준일 (YYYY-MM-DD 또는 YYYY-MM)
 * @returns {Promise<APIResponse>}
 */
export const getPortfolioSummary = (params = {}) => {
  return fetchAPI(
    `/api/v1/strategy/portfolio-summary${buildQueryString(params)}`
  );
};

/**
 * 매매 시그널 조회
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.date] - 기준일 (YYYY-MM-DD 또는 YYYY-MM)
 * @param {number} [params.min_strength] - 최소 시그널 강도 (0.0 ~ 1.0, 기본값: 0.5)
 * @returns {Promise<APIResponse>}
 */
export const getSignals = (params = {}) => {
  return fetchAPI(`/api/v1/strategy/signals${buildQueryString(params)}`);
};

/**
 * 디버그용 데이터 정보
 * @returns {Promise<APIResponse>}
 */
export const getDebugDataInfo = () => {
  return fetchAPI("/api/v1/debug/data-info");
};

/**
 * 공공데이터포털 KOSPI 지수 조회 (백엔드 프록시를 통해)
 * @param {Object} params - 쿼리 파라미터
 * @param {string} [params.beginBasDt] - 시작일 (YYYYMMDD)
 * @param {string} [params.endBasDt] - 종료일 (YYYYMMDD)
 * @param {number} [params.numOfRows] - 조회 개수 (기본값: 100)
 * @param {number} [params.pageNo] - 페이지 번호 (기본값: 1)
 * @returns {Promise<APIResponse>}
 */
export const getKospiData = async (params = {}) => {
  // 백엔드 API 서버를 통해 프록시 호출 (CORS 문제 해결)
  return fetchAPI(`/api/v1/kospi${buildQueryString(params)}`);
};
