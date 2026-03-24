const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
  console.log("----------------------------------");
  console.log(" 바이브코딩 신청 사이트 실행 중!");
  console.log(" http://localhost:" + PORT);
  console.log(" 종료: Ctrl + C");
  console.log("----------------------------------");
});
