/**
 * 바이브코딩 교육 참가 신청 - Google Apps Script
 *
 * [설정 방법]
 * 1. https://script.google.com 접속 → 새 프로젝트 생성
 * 2. 이 코드를 붙여넣기
 * 3. SPREADSHEET_ID 를 본인의 구글 스프레드시트 ID로 교체
 * 4. 상단 메뉴 → 배포 → 새 배포 → 웹앱
 *    - 설명: 바이브코딩 신청 폼
 *    - 실행 계정: 나 (본인 계정)
 *    - 액세스 권한: 모든 사람
 * 5. 배포 → 웹앱 URL 복사
 * 6. index.html 의 SCRIPT_URL 변수에 붙여넣기
 */

// ★ 구글 스프레드시트 URL의 /d/ 뒤 ~ /edit 앞의 ID를 넣으세요
const SPREADSHEET_ID = "1UJM24e2AvhAmhW-92kS_JLTVYTGsNitdKlbrOXuPGK0";
const SHEET_NAME     = "신청자";   // 시트 이름 (없으면 자동 생성)

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const ss    = SpreadsheetApp.openById(SPREADSHEET_ID);
    let   sheet = ss.getSheetByName(SHEET_NAME);

    // 시트가 없으면 새로 만들고 헤더 추가
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "접수시간", "이름", "연락처", "이메일",
        "소속/직업", "직무/역할", "코딩 경험",
        "관심 주제", "참가 동기"
      ]);
      // 헤더 스타일
      const header = sheet.getRange(1, 1, 1, 9);
      header.setFontWeight("bold");
      header.setBackground("#4f46e5");
      header.setFontColor("#ffffff");
    }

    // 데이터 행 추가
    sheet.appendRow([
      data.timestamp    || new Date().toLocaleString("ko-KR"),
      data.name         || "",
      data.phone        || "",
      data.email        || "",
      data.organization || "",
      data.role         || "",
      data.coding_level || "",
      data.interest     || "",
      data.motivation   || "",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// GET 요청으로 연결 테스트 가능 (브라우저에서 URL 접속)
function doGet() {
  return ContentService
    .createTextOutput("✅ 바이브코딩 신청 폼 API 정상 동작 중")
    .setMimeType(ContentService.MimeType.TEXT);
}
