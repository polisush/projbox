const dataElement = document.getElementById("datetime");

function updateTime() {
    const now = new Date();
    dataElement.innerHTML =
        now.toLocaleDateString("ru-RU") +
        " " +
        now.toLocaleTimeString("ru-RU");
    
}
 updateTime();
 setInterval(updateTime,1000);