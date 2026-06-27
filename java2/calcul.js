const button = document.getElementById("calculateBtn");
const result = document.getElementById("result");
const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

button.addEventListener("click", calculateProductivity);

function calculateProductivity() {

    const work = Number(document.getElementById("work").value);
    const study = Number(document.getElementById("study").value);
    const rest = Number(document.getElementById("rest").value);
    const fun = Number(document.getElementById("fun").value);

    const productive = work + study;
    const unproductive = rest + fun;
    const total = productive + unproductive;

    if (total === 0) {
        result.innerHTML = "Введите количество часов!";
        return;
    }

    const productivePercent = Math.round((productive / total) * 100);
    const unproductivePercent = Math.round((unproductive / total) * 100);

    result.innerHTML = `
        <p><strong>Продуктивное время:</strong> ${productivePercent}%</p>
        <p><strong>Непродуктивное время:</strong> ${unproductivePercent}%</p>
    `;

    drawChart(productivePercent, unproductivePercent);
}

function drawChart(productivePercent, unproductivePercent) {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = 150;
    const centerY = 150;
    const radius = 100;

    const productiveAngle = (productivePercent / 100) * 2 * Math.PI;

    
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.fillStyle = "green";
    ctx.arc(
        centerX,
        centerY,
        radius,
        0,
        productiveAngle
    );
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.fillStyle = "red";
    ctx.arc(
        centerX,
        centerY,
        radius,
        productiveAngle,
        2 * Math.PI
    );
    ctx.fill();

    ctx.fillStyle = "black";
    ctx.font = "16px Arial";
    ctx.fillText(
        `Полезно: ${productivePercent}%`,
        70,
        20
    );

    ctx.fillText(
        `Отдых: ${unproductivePercent}%`,
        70,
        40
    );
}