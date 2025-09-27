# 🚀 AI 사주 상담 웹앱 설정 가이드

## 📋 필수 환경 변수 설정

### 1. `.env.local` 파일 생성

프로젝트 루트 디렉토리에 `.env.local` 파일을 생성하고 다음 내용을 입력하세요:

```bash
# Gemini AI API Key (필수)
NEXT_PUBLIC_GEMINI_API_KEY=여기에_실제_API_키를_입력하세요

# 개발 환경 설정
NODE_ENV=development
```

### 2. Gemini API 키 발급 방법

1. **Google AI Studio 접속**
   - [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey) 방문

2. **Google 계정 로그인**
   - Gmail 계정으로 로그인

3. **API 키 생성**
   - "Create API Key" 버튼 클릭
   - 새 프로젝트 생성 또는 기존 프로젝트 선택
   - API 키가 생성되면 복사

4. **API 키 설정**
   - 복사한 API 키를 `.env.local` 파일의 `NEXT_PUBLIC_GEMINI_API_KEY` 값으로 입력

### 3. 환경 변수 예시

```bash
# .env.local 파일 내용 예시
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSyD1234567890abcdefghijklmnopqrstuvwxyz
NODE_ENV=development
```

## 🔧 개발 서버 실행

환경 변수 설정 후 개발 서버를 실행하세요:

```bash
# 의존성 설치 (처음 한 번만)
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 앱을 확인하세요.

## ⚠️ 주의사항

### 보안
- `.env.local` 파일은 절대 Git에 커밋하지 마세요
- API 키는 외부에 노출되지 않도록 주의하세요
- 프로덕션 환경에서는 서버 환경 변수로 설정하세요

### API 사용량
- Gemini API는 무료 할당량이 있습니다
- 사용량이 많은 경우 요금이 발생할 수 있습니다
- [Google AI Studio](https://makersuite.google.com/)에서 사용량을 확인하세요

## 🛠️ 문제 해결

### API 키 오류
```
Error: Gemini API 키가 설정되지 않았습니다
```
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- API 키가 올바르게 입력되었는지 확인
- 개발 서버를 재시작 (`Ctrl+C` 후 `npm run dev`)

### 빌드 오류
```
Type error: Cannot find module...
```
- `npm install`로 의존성 재설치
- `npm run build`로 빌드 테스트

### 사주 계산 오류
- 입력한 생년월일시가 올바른지 확인
- 1900년 이후의 날짜만 지원됩니다

## 📦 프로덕션 배포

### Vercel 배포
1. Vercel에 프로젝트 연결
2. Environment Variables에 `NEXT_PUBLIC_GEMINI_API_KEY` 추가
3. 배포 완료

### 기타 플랫폼
- 각 플랫폼의 환경 변수 설정 방법에 따라 `NEXT_PUBLIC_GEMINI_API_KEY` 설정

## 🎯 기능 테스트

환경 설정 완료 후 다음 기능들을 테스트해보세요:

1. **생년월일시 입력** - 정확한 사주 계산 확인
2. **전문가 선택** - 5개 분야 중 선택
3. **고민 입력** - 구체적인 고민 작성
4. **질문 응답** - AI 생성 질문에 답변
5. **결과 확인** - 개인화된 사주 리포트 확인
6. **채팅 상담** - 추가 질문과 답변

모든 단계가 정상 작동하면 설정이 완료된 것입니다! 🎉

