# JSdrawing
## Ex.No:07 JAVASCRIPT-BASED DRAWING APPLICATION
## Date:19/11/2026
## Name:Jagadeesh c
## Reg no:26019137
## AIM
To develop a JavaScript-based drawing application using HTML5 Canvas to draw shapes such as Line, Rectangle, and Circle.

## ALGORITHM
Create an HTML page.
Add a <canvas> element to create the drawing area.
Add a drop-down list to select the shape (Line, Rectangle, or Circle).
Obtain the canvas context using getContext("2d").
Capture the starting coordinates when the mouse button is pressed (mousedown).
Capture the ending coordinates when the mouse button is released (mouseup).
Determine the selected shape from the drop-down list.
Draw the selected shape:
Use moveTo() and lineTo() for a line.
Use strokeRect() for a rectangle.
Use arc() for a circle.
Display the drawn shape on the canvas.
## PROGRAM

html code

<!DOCTYPE html>
<html>
<head>
    <title>Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h2>JavaScript Drawing Application</h2>

    <label>Select Shape:</label>

    <select id="shape">
        <option value="line">Line</option>
        <option value="rectangle">Rectangle</option>
        <option value="circle">Circle</option>
    </select>

    <button onclick="clearCanvas()">Clear</button>

    <br><br>

    <canvas id="canvas" width="600" height="400"></canvas>

    <script src="script.js"></script>

</body>
</html>

java scripts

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

css code

body {
    font-family: Arial, sans-serif;
    text-align: center;
    background-color: lightgray;
}

canvas {
    border: 2px solid black;
    background-color: white;
    cursor: crosshair;
}

select, button {
    padding: 10px;
    font-size: 16px;
}

h2 {
    color: darkblue;
}
## OUTPUT
<img width="1397" height="573" alt="Screenshot 2026-12-09 184619" src="https://github.com/user-attachments/assets/97814f56-780d-45af-9a9d-b9e3b5a1770f" />

## RESULT
A JavaScript-based drawing application was successfully developed using HTML5 Canvas. The application enables users to draw Lines, Rectangles, and Circles interactively using mouse events.
