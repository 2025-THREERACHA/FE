// KOSPI 데이터 유틸리티 함수

/**
 * 전일 대비 변화율 계산
 * @param {number} current - 현재 가격
 * @param {number} previous - 이전 가격
 * @returns {{value: number, percent: number}} 변화량과 변화율
 */
export const calculateChange = (current, previous) => {
  if (!previous || previous === 0) return { value: 0, percent: 0 };
  const change = current - previous;
  const percent = (change / previous) * 100;
  return { value: change, percent };
};

/**
 * 날짜 포맷 변환 (YYYYMMDD -> YYYY-MM-DD)
 * @param {string} dateStr - YYYYMMDD 형식의 날짜
 * @returns {string} YYYY-MM-DD 형식의 날짜
 */
export const formatDate = (dateStr) => {
  if (!dateStr || dateStr.length !== 8) return dateStr;
  return `${dateStr.substring(0, 4)}-${dateStr.substring(4, 6)}-${dateStr.substring(6, 8)}`;
};

