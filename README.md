# 🔮 AI 멀티에이전트 사주 상담 웹앱

> **AI가 당신의 사주를 분석하고 맞춤형 조언을 제공하는 차세대 사주 상담 서비스**

TRD 문서에 기반하여 개발된 AI 멀티에이전트 시스템을 활용한 사주 상담 웹앱입니다. 4개의 전문 AI 에이전트가 협업하여 개인화된 사주 상담을 제공합니다.

[![Next.js](https://img.shields.io/badge/Next.js-15.5.3-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-2.0_Flash_Lite-4285F4)](https://ai.google.dev/)

## 🌟 주요 기능

### 🤖 AI 멀티에이전트 시스템
- **4개의 전문 AI 에이전트**가 단계별로 협업하여 정확하고 개인화된 사주 상담 제공
- **Google Gemini 2.0 Flash Lite** 모델 기반 고성능 AI 분석
- **실시간 채팅 상담** 기능으로 추가 질문 및 상담 가능

### 🎯 6개 전문 분야
- **재물운** 💰 - 투자, 사업, 재정 관리 조언
- **직업운** 💼 - 취업, 이직, 커리어 발전 가이드
- **연애운** 💕 - 연애, 결혼, 인간관계 상담
- **건강운** 🌿 - 건강 관리, 질병 예방 조언
- **학업운** 📚 - 학습, 시험, 진로 선택 가이드
- **풍수지리** 🏠 - 주거, 사무실 공간 배치 및 방위 조언

### 📱 사용자 경험
- **Apple UI 스타일** 디자인으로 깔끔하고 직관적인 인터페이스
- **모바일 최적화** 및 반응형 디자인
- **브라우저 네이티브 뒤로가기** 지원
- **로컬 스토리지 활용** 사주 정보 영구 저장
- **만세력 자동 계산** 및 한글 번역 제공

## 🏗️ 시스템 아키텍처

### 멀티에이전트 워크플로우

```mermaid
graph TD
    A[사용자 입력] --> B[Agent 1: 사주 데이터 분석가]
    B --> C[Agent 2: 고민 분석 & 질문 생성가]
    C --> D[Agent 3: 전문 사주 해설가]
    D --> E[Agent 4: 채팅 상담가]
    
    B --> F[사주팔자 계산<br/>오행 분석<br/>대운 계산]
    C --> G[고민 분석<br/>심층 질문 생성<br/>대화형 인터뷰]
    D --> H[전문 분야별<br/>맞춤 리포트<br/>사주 기반 조언]
    E --> I[실시간 채팅<br/>추가 상담<br/>400자 제한 응답]
```

### 에이전트 상세 기능

| 에이전트 | 주요 기능 | 사용 기술 |
|---------|----------|----------|
| **Agent 1** | 사주팔자 계산, 오행 분석, 대운 계산 | lunar-typescript |
| **Agent 2** | 고민 분석, 심층 질문 생성 (최대 3개) | Gemini AI |
| **Agent 3** | 전문 분야별 사주 해설 및 조언 | Gemini AI + 전문 프롬프트 |
| **Agent 4** | 실시간 채팅 상담, 추가 질문 응답 | Gemini AI |

## 🚀 시작하기

### 1. 프로젝트 클론 및 의존성 설치

```bash
git clone https://github.com/hajun3/saju.git
cd saju
npm install
```

### 2. 환경 변수 설정

**중요**: 환경 변수 설정이 필요합니다. 자세한 설정 방법은 [SETUP.md](./SETUP.md) 파일을 참고하세요.

#### 간단 설정:
1. 프로젝트 루트에 `.env.local` 파일 생성
2. [Google AI Studio](https://makersuite.google.com/app/apikey)에서 Gemini API 키 발급
3. `.env.local`에 API 키 설정:

```bash
NEXT_PUBLIC_GEMINI_API_KEY=실제_발급받은_API_키
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 앱을 확인하세요.

### 4. 프로덕션 빌드

```bash
npm run build
npm start
```

## 📁 프로젝트 구조

```
src/
├── agents/                    # AI 에이전트 구현
│   ├── agent1-saju-analyzer.ts      # 사주 데이터 분석가
│   ├── agent2-concern-analyzer.ts   # 고민 분석 & 질문 생성가
│   ├── agent3-saju-interpreter.ts   # 전문 사주 해설가
│   └── agent4-chat-counselor.ts     # 채팅 상담가
├── app/
│   ├── api/                   # API 라우트 (RESTful)
│   │   ├── analyze-saju/           # Agent 1 API
│   │   ├── analyze-concern/        # Agent 2 API
│   │   ├── generate-report/        # Agent 3 API
│   │   └── chat-consultation/      # Agent 4 API
│   ├── globals.css            # 전역 스타일
│   ├── layout.tsx             # 앱 레이아웃
│   └── page.tsx               # 메인 페이지 (상태 관리)
├── components/                # UI 컴포넌트
│   ├── BirthInputForm.tsx          # 생년월일시 입력
│   ├── ExpertSelection.tsx         # 전문가 선택
│   ├── ConcernInput.tsx            # 고민 입력
│   ├── QuestionFlow.tsx            # 질문-답변 플로우
│   ├── ResultDisplay.tsx           # 결과 표시
│   ├── ChatInterface.tsx           # 채팅 인터페이스
│   └── LoadingIndicator.tsx        # 로딩 인디케이터
├── types/                     # TypeScript 타입 정의
│   ├── saju.ts                     # 사주 관련 타입
│   └── agents.ts                   # 에이전트 관련 타입
└── utils/                     # 유틸리티 함수
    ├── gemini.ts                   # Gemini API 클라이언트
    ├── logger.ts                   # JSON 로깅 시스템
    ├── saju-translator.ts          # 한자-한글 번역
    └── storage.ts                  # 로컬 스토리지 관리
```

## 🔧 기술 스택

### Frontend
- **Next.js 15.5.3** - React 기반 풀스택 프레임워크
- **React 19.1.0** - 사용자 인터페이스 라이브러리
- **TypeScript 5.2.2** - 정적 타입 검사
- **Tailwind CSS 4.0** - 유틸리티 우선 CSS 프레임워크

### AI & Backend
- **Google Gemini 2.0 Flash Lite** - 대화형 AI 모델
- **lunar-typescript 1.8.1** - 음력/양력 변환 및 사주팔자 계산
- **Next.js API Routes** - 서버리스 API 엔드포인트

### 개발 도구
- **ESLint** - 코드 품질 검사
- **Turbopack** - 고성능 번들러
- **UUID** - 고유 식별자 생성

## 📊 데이터 흐름

### 1. 사용자 입력 단계
```
생년월일시 → 전문가 유형 선택 → 초기 고민 입력
```

### 2. AI 에이전트 처리 파이프라인
```
Agent 1: 사주팔자 계산
    ↓
Agent 2: 고민 분석 + 질문 생성
    ↓
사용자 질문 응답 (선택사항)
    ↓
Agent 3: 전문 리포트 생성
    ↓
Agent 4: 실시간 채팅 상담
```

### 3. 데이터 저장 및 관리
- **로컬 스토리지**: 사주 정보, 만세력 데이터
- **세션 상태**: 대화 히스토리, 분석 결과
- **브라우저 히스토리**: 네비게이션 상태

## 🎯 주요 특징

### 🔍 정확한 사주 계산
- **lunar-typescript** 라이브러리 활용
- **음력/양력 자동 변환**
- **사주팔자, 오행, 대운** 정확 계산
- **한자-한글 번역** 및 의미 설명

### 🤖 고도화된 AI 분석
- **컨텍스트 인식** 대화형 AI
- **전문 분야별 특화** 프롬프트
- **사주 기반 + 전문가 조언** 형태
- **400자 제한** 간결한 채팅 응답

### 🎨 사용자 경험
- **Apple UI 스타일** 깔끔한 디자인
- **모바일 퍼스트** 반응형 디자인
- **로딩 상태 시각화**
- **브라우저 뒤로가기** 지원
- **저장된 정보 재사용**

### 🛡️ 안정성 및 성능
- **에러 핸들링** 및 재시도 로직
- **지수 백오프** 알고리즘
- **JSON 구조화 로깅**
- **TypeScript 타입 안전성**

## 🔍 사용 방법

### 기본 사용 플로우

1. **📅 생년월일시 입력**
   - 정확한 출생 정보 입력 (양력 기준)
   - 자동으로 만세력 계산 및 표시

2. **👨‍⚕️ 전문가 선택**
   - 6개 분야 중 상담받고 싶은 분야 선택
   - 각 분야별 특화된 AI 전문가 배정

3. **💭 고민 입력**
   - 구체적인 고민이나 궁금한 점 작성 (10자 이상)
   - 예시 질문 참고 가능

4. **❓ 심층 질문 응답**
   - AI가 생성한 추가 질문에 답변 (선택사항)
   - 최대 3개 질문, 더 정확한 분석을 위함

5. **📋 결과 확인**
   - 개인화된 사주 리포트 확인
   - 사주 기반 + 전문가 조언 형태

6. **💬 추가 상담**
   - 실시간 채팅으로 추가 질문
   - 400자 이내 간결한 답변

### 고급 기능

- **🔄 뒤로가기**: 브라우저 뒤로가기로 이전 단계 이동
- **💾 정보 저장**: 생년월일 및 사주 정보 자동 저장
- **🔄 재사용**: 저장된 정보로 다른 전문가 상담 가능
- **📱 모바일**: 터치 친화적 모바일 인터페이스

## 🛠️ 개발 가이드

### 새로운 전문가 유형 추가

1. **타입 정의 확장**
```typescript
// src/types/saju.ts
export type ExpertType = '재물운' | '직업운' | '연애운' | '건강운' | '학업운' | '풍수지리' | '새로운분야';
```

2. **전문가 프롬프트 추가**
```typescript
// src/agents/agent3-saju-interpreter.ts
const expertPrompts = {
  // ... 기존 프롬프트들
  '새로운분야': `전문가 프롬프트 내용...`
};
```

3. **UI 컴포넌트 업데이트**
```typescript
// src/components/ExpertSelection.tsx, ConcernInput.tsx
// 새로운 전문가 카드 및 예시 질문 추가
```

### 로깅 시스템 활용

```typescript
import { logger } from '@/utils/logger';

// 입력 로깅
logger.logInput(transactionId, 'Agent Name', inputData);

// 실행 로깅
logger.logExecution(transactionId, 'Agent Name', 'Processing step', metadata);

// 출력 로깅
logger.logOutput(transactionId, 'Agent Name', outputData);

// 에러 로깅
logger.logError(transactionId, 'Agent Name', errorMessage, errorData);
```

### API 엔드포인트 구조

```typescript
// src/app/api/[endpoint]/route.ts
export async function POST(request: Request) {
  try {
    const body = await request.json();
    // 에이전트 처리 로직
    return Response.json({ success: true, data: result });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
```

## 🚀 배포

### Vercel 배포 (권장)

1. **GitHub 연결**
```bash
git push origin main
```

2. **Vercel 프로젝트 생성**
   - [Vercel Dashboard](https://vercel.com/dashboard)에서 프로젝트 import
   - GitHub 저장소 연결

3. **환경 변수 설정**
   - Vercel 대시보드에서 Environment Variables 설정
   - `NEXT_PUBLIC_GEMINI_API_KEY` 추가

4. **자동 배포**
   - main 브랜치 push 시 자동 배포
   - 빌드 및 배포 상태 실시간 확인

### 기타 배포 플랫폼

- **Netlify**: `npm run build` 후 `out` 폴더 배포
- **AWS Amplify**: GitHub 연결 후 자동 배포
- **Docker**: Dockerfile 작성 후 컨테이너 배포

## 🔍 모니터링 및 디버깅

### 로그 확인
- **개발 환경**: 브라우저 콘솔에서 JSON 형식 로그 확인
- **프로덕션**: Vercel Functions 로그 또는 외부 로깅 서비스 연동

### 성능 최적화
- **코드 스플리팅**: Next.js 자동 코드 분할
- **이미지 최적화**: Next.js Image 컴포넌트 활용
- **API 캐싱**: 적절한 캐시 헤더 설정

### 에러 추적
- **Sentry** 연동으로 실시간 에러 모니터링
- **Google Analytics** 연동으로 사용자 행동 분석

## 📈 향후 개발 계획

### 단기 계획
- [ ] **음성 입력** 기능 추가
- [ ] **PDF 리포트** 다운로드 기능
- [ ] **소셜 로그인** 연동
- [ ] **사용자 히스토리** 관리

### 중기 계획
- [ ] **실시간 알림** 시스템
- [ ] **커뮤니티** 기능
- [ ] **전문가 매칭** 서비스
- [ ] **모바일 앱** 개발

### 장기 계획
- [ ] **AI 모델 자체 훈련**
- [ ] **다국어 지원**
- [ ] **B2B 서비스** 확장
- [ ] **API 서비스** 제공

## 🤝 기여하기

### 기여 방법

1. **Fork** the Project
2. **Create** your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your Changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the Branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### 기여 가이드라인

- **코드 스타일**: ESLint 규칙 준수
- **타입 안전성**: TypeScript 타입 정의 필수
- **테스트**: 새로운 기능에 대한 테스트 코드 작성
- **문서화**: README 및 코드 주석 업데이트

## 📄 라이선스

이 프로젝트는 **MIT 라이선스** 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.

## 📞 지원 및 문의

### 문제 신고
- **GitHub Issues**: 버그 리포트 및 기능 요청
- **Discussion**: 일반적인 질문 및 토론

### 연락처
- **이메일**: [프로젝트 이메일]
- **GitHub**: [@hajun3](https://github.com/hajun3)

### 유용한 링크
- **Google AI Studio**: https://makersuite.google.com/
- **lunar-typescript 문서**: https://github.com/6tail/lunar-typescript
- **Next.js 문서**: https://nextjs.org/docs
- **Tailwind CSS 문서**: https://tailwindcss.com/docs

---

<div align="center">

**🔮 AI 멀티에이전트 사주 상담 웹앱**

*당신의 운명을 AI가 분석합니다*

Made with ❤️ by [hajun3](https://github.com/hajun3)

</div>