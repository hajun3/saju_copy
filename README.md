# AI 멀티에이전트 사주 상담 웹앱

TRD 문서에 기반하여 개발된 AI 멀티에이전트 시스템을 활용한 사주 상담 웹앱입니다.

## 🌟 주요 기능

- **4개의 전문 AI 에이전트**가 협업하여 개인화된 사주 상담 제공
- **5개 전문 분야**: 재물운, 직업운, 연애운, 건강운, 학업운
- **lunar-typescript**를 활용한 정확한 사주팔자 계산
- **Google Gemini 1.5 Flash** 모델 기반 AI 분석
- **실시간 채팅 상담** 기능

## 🏗️ 시스템 아키텍처

### 멀티에이전트 구조
1. **Agent 1: 사주 데이터 분석가** - 생년월일시를 사주팔자로 변환 및 분석
2. **Agent 2: 고민 분석 및 질문 생성가** - 사용자 고민 분석 및 심층 질문 생성
3. **Agent 3: 전문 사주 해설가** - 전문 분야별 최종 사주 리포트 생성
4. **Agent 4: 채팅 상담가** - 실시간 추가 상담 진행

## 🚀 시작하기

### 1. 프로젝트 클론 및 의존성 설치

```bash
git clone <repository-url>
cd 0922_saju
npm install
```

### 2. 환경 변수 설정

**중요**: 환경 변수 설정이 필요합니다. 자세한 설정 방법은 [SETUP.md](./SETUP.md) 파일을 참고하세요.

간단 요약:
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

## 📁 프로젝트 구조

```
src/
├── agents/                 # AI 에이전트 구현
│   ├── agent1-saju-analyzer.ts
│   ├── agent2-concern-analyzer.ts
│   ├── agent3-saju-interpreter.ts
│   └── agent4-chat-counselor.ts
├── app/
│   ├── api/               # API 라우트
│   │   ├── analyze-saju/
│   │   ├── analyze-concern/
│   │   ├── generate-report/
│   │   └── chat-consultation/
│   └── page.tsx           # 메인 페이지
├── components/            # UI 컴포넌트
│   ├── BirthInputForm.tsx
│   ├── ExpertSelection.tsx
│   ├── ConcernInput.tsx
│   ├── QuestionFlow.tsx
│   ├── ResultDisplay.tsx
│   ├── ChatInterface.tsx
│   └── LoadingIndicator.tsx
├── types/                 # TypeScript 타입 정의
│   ├── saju.ts
│   └── agents.ts
└── utils/                 # 유틸리티
    ├── logger.ts
    └── gemini.ts
```

## 🔧 기술 스택

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **AI**: Google Gemini 1.5 Flash
- **사주 계산**: lunar-typescript
- **상태 관리**: React Hooks
- **스타일링**: Tailwind CSS

## 📊 데이터 흐름

1. **사용자 입력** → 생년월일시, 전문가 유형, 초기 고민
2. **Agent 1** → 사주팔자 계산 및 오행 분석
3. **Agent 2** → 고민 분석 및 추가 질문 생성 (최대 3개)
4. **Agent 3** → 전문 분야별 최종 사주 리포트 생성
5. **Agent 4** → 실시간 채팅 상담 진행

## 🎯 주요 특징

### 로깅 시스템
- 모든 에이전트의 입력/처리/출력 단계 JSON 로깅
- 트랜잭션 ID 기반 추적
- Gemini API 호출 내역 상세 기록

### 오류 처리
- Gemini API 호출 실패 시 최대 2회 재시도
- 지수 백오프 재시도 로직
- 사용자 친화적 오류 메시지

### UI/UX
- 각 단계별 로딩 인디케이터
- 진행 상황 시각화
- 반응형 디자인
- 접근성 고려

## 🔍 사용 방법

1. **생년월일시 입력**: 정확한 출생 정보 입력
2. **전문가 선택**: 5개 분야 중 상담받고 싶은 분야 선택
3. **고민 입력**: 구체적인 고민이나 궁금한 점 작성
4. **질문 응답**: AI가 생성한 추가 질문에 답변 (선택사항)
5. **결과 확인**: 개인화된 사주 리포트 확인
6. **추가 상담**: 실시간 채팅으로 추가 질문

## 🛠️ 개발 가이드

### 새로운 전문가 유형 추가

1. `src/types/saju.ts`에서 `ExpertType` 타입 확장
2. `src/agents/agent3-saju-interpreter.ts`에서 전문가 프롬프트 추가
3. `src/components/ExpertSelection.tsx`에서 UI 추가

### 로그 확인

개발 환경에서는 브라우저 콘솔에서 JSON 형식의 상세 로그를 확인할 수 있습니다.

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 지원

문제가 발생하거나 질문이 있으시면 이슈를 생성해 주세요.