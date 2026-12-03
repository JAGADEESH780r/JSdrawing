let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let startX, startY;
let drawing = false;

canvas.addEventListener("mousedown", function(e) {
    startX = e.offsetX;
    startY = e.offsetY;
    drawing = true;
});

canvas.addEventListener("mouseup", function(e) {
    if (!drawing) return;

    let endX = e.offsetX;
    let endY = e.offsetY;

    let shape = document.getElementById("shape").value;

    ctx.beginPath();

    if (shape == "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }

    else if (shape == "rectangle") {
        ctx.strokeRect(startX, startY,
                       endX - startX,
                       endY - startY);
    }

    else if (shape == "circle") {
        let radius = Math.hypot(endX - startX,
                                endY - startY);

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawing = false;
});

canvas.addEventListener("mouseleave", function() {
    drawing = false;
});

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}