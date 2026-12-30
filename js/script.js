// Basic JavaScript interaction
const helloButton = document.getElementById("helloButton");
const message = document.getElementById("message");

helloButton.addEventListener("click", function () {
    message.textContent = "เริ่มต้นใช้งาน JavaScript สำเร็จแล้ว!";
});
