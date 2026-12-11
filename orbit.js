let canvas = document.getElementById("orbitCanvas");
let ctx = canvas.getContext("2d");

let G = 1;
let M = 3000;

let planet = {
    x: canvas.width / 2 + 100,
    y: canvas.height / 2,
    vx: 0,
    vy: -3,
    trail: []
};

function updatePhysics() {
    let dx = canvas.width / 2 - planet.x;
    let dy = canvas.height / 2 - planet.y;
    let r = Math.sqrt(dx * dx + dy * dy);
    let force = G * M / (r * r);

    let ax = force * (dx / r);
    let ay = force * (dy / r);

    planet.vx += ax;
    planet.vy += ay;

    planet.x += planet.vx;
    planet.y += planet.vy;

    planet.trail.push({
        x: planet.x,
        y: planet.y
    });

    if (planet.trail.length > 1000) {
        planet.trail.shift();
    }
}

function drawOrbit() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    for (let i = 0; i < planet.trail.length; i++) {
        ctx.lineTo(
            planet.trail[i].x,
            planet.trail[i].y
        );
    }
    ctx.strokeStyle = "gray";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.closePath();

    ctx.beginPath();
    ctx.arc(
        canvas.width / 2,
        canvas.height / 2,
        10,
        0,
        Math.PI * 2
    );
    ctx.fillStyle = "black";
    ctx.fill();
    ctx.closePath();

    ctx.beginPath();
    ctx.arc(
        planet.x,
        planet.y,
        5,
        0,
        Math.PI * 2
    );
    ctx.fillStyle = "black";
    ctx.fill();
    ctx.closePath();

    updatePhysics();
    requestAnimationFrame(drawOrbit);
}

canvas.addEventListener("click", function () {
    planet.x = canvas.width / 2 + 100;
    planet.y = canvas.height / 2;
    planet.vx = 0;
    planet.vy = -3;
    planet.trail = [];
});

drawOrbit();