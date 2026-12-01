/**
 * 연결할 구글 스프레드시트 설정
 */
const SPREADSHEET_ID = "18X4AVe7Minub4PkMC9G78gw9RWX1YMoKdOOC84O5fjY";
const SHEET_NAME = "시트1"; // 데이터를 저장할 시트 하단 탭 이름

/**
 * 1. 웹 앱 URL 접속 시 index.html 화면 렌더링
 */
function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('놀자')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * 2. 클라이언트(index.html)에서 전달받은 게임 신청 내역을 시트에 저장
 */
function submitGameInterest(gameName, position, heroName, message) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);

    // 지정한 이름의 시트 탭이 없으면 자동 생성
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // 시트가 비어있다면 요청하신 DB 헤더 자동 생성
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["게임 이름", "포지션", "영웅 이름", "하고 싶은 말"]);
    }

    // 입력값을 시트 맨 아래 행에 추가
    sheet.appendRow([gameName, position, heroName, message]);

    return { status: "success" };
  } catch (error) {
    return { status: "error", errorMsg: error.toString() };
  }
}