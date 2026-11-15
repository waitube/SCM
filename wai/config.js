/* ============================================================
   config.js — 대표님이 원격으로 조정하는 설정 (이 파일만 고치면 모든 컨설턴트에게 바로 반영)
   - enabled: false 로 바꾸면 모든 사용자 화면에 '사용 중지' 안내가 뜨고 프로그램이 멈춥니다.
   - accessCodeHash: 접속 코드의 SHA-256 값. 코드를 바꾸려면 새 코드의 해시로 교체합니다.
     (빈 문자열 "" 이면 코드 없이 누구나 사용)
   - codeVersion: 숫자를 올리면 이미 코드를 넣었던 사람도 새 코드를 다시 넣어야 합니다.
   - allowSaju: false 면 사주 버전을 숨기고 뇌과학 버전만 쓰게 합니다.
   - allowYongsinOverride: false 면 '용신 직접 지정'과 '용신 산출 기준' 칸을 숨깁니다.
   - notice: 화면 위에 띄울 공지 (빈 문자열이면 표시 안 함)
   ============================================================ */
window.WAI=window.WAI||{};
window.WAI.CONFIG={
  enabled:true,
  stopMessage:"현재 프로그램 사용이 중지되었습니다. 와이튜브 본사에 문의해 주세요.",
  accessCodeHash:"60a02e2795e3b95c3202400f2e581fc50c95b577f31cbd83fce962e32c88e7ee",
  codeVersion:1,
  allowSaju:true,
  allowYongsinOverride:false,
  defaultConsultant:"",
  notice:""
};
