# 관세청 수출 데이터 기반 주식 가격 예측 프로토타입

Vite + React + SCSS 기반의 주식 예측 대시보드 프로토타입입니다.

## 주요 기능

- 📊 **대시보드**: 추천 종목 및 매매 시그널 개요
- 📈 **수출 데이터 조회**: 관세청 수출 데이터 필터링 및 조회
- 🤖 **ML 서프라이즈**: 머신러닝 기반 예측 결과
- 🏭 **산업별 민감도**: 산업별 수출 데이터 민감도 분석
- 📉 **백테스트**: 전략 백테스트 결과
- ⭐ **추천 종목**: 수출 데이터 기반 추천 종목
- 🔔 **매매 시그널**: 실시간 매매 시그널
- 📱 **종목 상세**: 종목별 상세 정보 및 가격 예측

## 기술 스택

- **React 19.2.0**: UI 라이브러리
- **Vite 7.2.2**: 빌드 도구
- **React Router DOM**: 라우팅
- **SCSS**: 스타일링
- **JavaScript**: 프로그래밍 언어

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 필요한 환경 변수를 설정하세요:

```env
# 공공데이터포털 API 키 (KOSPI 데이터용)
# https://www.data.go.kr 에서 발급받은 서비스 키를 입력하세요
VITE_DATA_GO_KR_API_KEY=your_api_key_here

# 백엔드 API 베이스 URL (선택사항)
VITE_API_BASE_URL=http://localhost:8080
```

**KOSPI API 키 발급 방법:**
1. [공공데이터포털](https://www.data.go.kr) 접속
2. "주식시세정보" 검색
3. "GetMarketIndexInfoService" 서비스 선택
4. 활용신청 후 서비스 키 발급
5. 발급받은 키를 백엔드 환경 변수에 설정

**API 키 사용 가이드:**
- 공공데이터포털에서는 **인코딩 키**와 **디코딩 키** 두 가지를 제공합니다
- **백엔드에서는 디코딩 키를 사용**하세요 (일반 텍스트 형태)
- 디코딩 키를 URL 파라미터로 전달할 때는 URL 인코딩을 적용해야 합니다
- 예: `encodeURIComponent(디코딩_키)` 또는 인코딩 키를 그대로 사용

**참고:** 
- API 키는 백엔드 환경 변수에 설정해야 합니다 (프론트엔드 `.env`가 아님)
- API 키가 없어도 다른 기능은 정상 작동하며, KOSPI 트레일러만 표시되지 않습니다

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속하세요.

### 4. 프로덕션 빌드

```bash
npm run build
```

### 5. 빌드 미리보기

```bash
npm run preview
```

## API 엔드포인트

프로젝트는 다음 API 엔드포인트를 사용합니다:

### 백엔드 API
- `GET /` - Health check
- `GET /api/v1/export-data` - 수출 데이터 조회
- `GET /api/v1/ml-surprise` - ML 서프라이즈 데이터
- `GET /api/v1/industry-sensitivity` - 산업별 민감도
- `GET /api/v1/backtest` - 백테스트 결과
- `GET /api/v1/stocks/{symbol}` - 종목 상세 정보
- `GET /api/v1/stocks/{symbol}/prediction` - 종목별 예측
- `GET /api/v1/strategy/top-picks` - 추천 종목
- `GET /api/v1/strategy/signals` - 매매 시그널

### 공공데이터포털 API
- `GET https://apis.data.go.kr/1160100/service/GetMarketIndexInfoService/getStockMarketIndex` - KOSPI 지수 데이터

**참고:** 
- 백엔드 API가 연결되지 않은 경우 모킹 데이터가 자동으로 사용됩니다.
- KOSPI API는 환경 변수에 `VITE_DATA_GO_KR_API_KEY`가 설정되어 있어야 작동합니다.

## 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── Card/          # 카드 컴포넌트
│   └── Layout/        # 레이아웃 컴포넌트
├── pages/             # 페이지 컴포넌트
│   ├── Dashboard/     # 대시보드
│   ├── ExportData/    # 수출 데이터
│   ├── MLSurprise/    # ML 서프라이즈
│   ├── IndustrySensitivity/ # 산업별 민감도
│   ├── Backtest/      # 백테스트
│   ├── TopPicks/      # 추천 종목
│   ├── Signals/       # 매매 시그널
│   └── StockDetail/   # 종목 상세
├── services/          # API 서비스
│   └── api.js        # API 호출 함수
├── utils/            # 유틸리티
│   └── mockData.js   # 모킹 데이터
├── App.jsx           # 메인 앱 컴포넌트
├── App.scss          # 앱 스타일
├── main.jsx          # 진입점
└── index.scss        # 전역 스타일
```

## 개발 가이드

### 새로운 페이지 추가

1. `src/pages/` 디렉토리에 새 페이지 컴포넌트 생성
2. `src/App.jsx`에 라우트 추가
3. `src/components/Layout/Layout.jsx`에 네비게이션 항목 추가

### API 호출

`src/services/api.js`에 새로운 API 함수를 추가하고, 페이지에서 사용하세요:

```javascript
import { getYourData } from '../../services/api';

const YourPage = () => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await getYourData();
        setData(result);
      } catch (error) {
        console.error('데이터 로딩 실패:', error);
      }
    };
    loadData();
  }, []);
  
  // ...
};
```

## 라이선스

MIT
