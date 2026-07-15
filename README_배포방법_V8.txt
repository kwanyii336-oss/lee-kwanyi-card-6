이관이 부사장 전자명함 V8 - PDF 최상위 경로 방식

문제 해결 방식
- PDF를 assets 폴더가 아닌 사이트 최상위 폴더에 배치
- PDF 주소: /myungilms_company_profile.pdf
- Netlify _headers 및 _redirects 파일 제거
- Netlify가 PDF 확장자를 기본 MIME(application/pdf)으로 직접 처리
- 바로 보기와 다운로드 버튼 모두 같은 원본 PDF를 사용

GitHub 업로드 시 저장소 최상단에 반드시 다음 파일이 보여야 합니다.
index.html
styles.css
script.js
myungilms_company_profile.pdf
pdf_check.html
netlify.toml
assets/

중요
- 이전 _headers 파일과 _redirects 파일이 GitHub에 남아 있으면 반드시 삭제하세요.
- assets 안의 이전 PDF는 삭제해도 됩니다.
- Netlify에서 Clear cache and deploy site를 실행하세요.

정상 확인 주소
/myungilms_company_profile.pdf
/pdf_check.html
