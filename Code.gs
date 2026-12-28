function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Survivor Prototype')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// 서버 저장 기능은 후속 단계에서 추가합니다.
// 현재 프로토타입은 브라우저에서 게임을 실행하고 기록도 로컬에 임시 보관합니다.
