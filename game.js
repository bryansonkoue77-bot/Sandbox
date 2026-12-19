// 3d scene, camera and lighting setup---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x161625);

const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(-2.5, 3.0, 1.5);
camera.lookAt(0, 0.5, -0.5); 

let shakeTime = 0;


const renderer = new THREE.WebGLRenderer({ antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.72));
const dirLight = new THREE.DirectionalLight(0xffffff, 0.75);
dirLight.position.set(12, 22, 14);
scene.add(dirLight);

function makeBox(w,h,d,color, x,y,z, parent = scene) {

    const mesh =  new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshLambertMaterial({color})
    );

    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
}

function makeLabel(text, x, y, z){
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    ctx.fillRect(16, 10, 224, 44);
    ctx.font = "bold 24px Segoe UI, Arial";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(text, 128, 40);

    const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c)})
    );
    sprite.position.set(x, y, z);
    sprite.scale.set(2.4, 0.6, 1);
    scene.add(sprite);
    return sprite;
}

//--- building a detailed 3d room ---

const roomGroup = new THREE.Group();
scene.add(roomGroup);

//1. Floor, Baseboards and cozy rug //

makeBox(12, 0.3, 12,  0x8d6e63, 0, -0.15, 0, roomGroup);
makeBox(5.6, 0.04, 4.4, 0x2a9d8f, 0.6, 0.02, 0.8, roomGroup);
makeBox(5.2, 0.05, 4.0, 0x38b2a3, 0.6, 0.03, 0.8, roomGroup);

//back and left walls 
makeBox(12.4, 4.4, 0.3,  0xe9d8a6, 0, 2.1, -6.0, roomGroup); //back wall
makeBox(0.3, 4.4, 12.4,  0xd9c596, -6.0, 2.1, 0, roomGroup); //left wall
makeBox(0.3, 4.4, 12.4, 0xd9c596, 6.0, 2.1, 0, roomGroup);//right wall
makeBox(12.4, 4.4, 0.3, 0xe9d8a6, 0, 2.1, 6.0, roomGroup);//fromt wall
makeBox(12.4, 0.3, 12.4, 0xf8f9fa, 0, 4.35, 0, roomGroup);// Ceiling
//morning window on the back wall

makeBox(2.4, 1.8, 0.15,  0x6d4c41, 3.2, 2.5, -5.85, roomGroup);
makeBox(2.1, 1.5, 0.18,  0x90e0ef, 3.2, 2.5, -5.85, roomGroup);
makeBox(0.1, 1.5, 0.2,  0x6d4c41, 3.2, 2.5, -5.85, roomGroup);
makeBox(2.1, 0.1, 0.2,  0x6d4c41, 3.2, 2.5, -5.85, roomGroup);

// dorm bes (back left corner)

makeBox(0.25, 1.5, 2.2,  0x5d4037, -5.6, 0.75, -4.6, roomGroup);
makeBox(3.4, 0.55, 2.1,  0x6d4c41, -4.0, 0.28, -4.6, roomGroup);
makeBox(3.2, 0.35, 1.95, 0x457d9b, -3.95, 0.7, -4.6, roomGroup);
makeBox(0.75, 0.25, 1.4,  0xf1faee, -5.05, 0.95, -4.6, roomGroup);

//Night light stand and alarm clock next to bed

makeBox(1.0, 0.9, 1.0,  0x7f5539, -5.2, 0.45, -2.8, roomGroup);
makeBox(0.4, 0.3, 0.25,  0xef476f, -5.2, 1.05, -2.8, roomGroup);

//study desk, chair, laptop and books (along the left wall)

makeBox(1.6, 0.14, 3.0,  0xa47148, -4.95, 1.15, 0.6, roomGroup);
makeBox(0.15, 1.1, 0.15,  0x582f0e, -5.6, 0.55, -0.7, roomGroup);
makeBox(0.15, 1.1, 0.15,  0x582f0e, -4.3, 0.55, -0.7, roomGroup);
makeBox(0.15, 1.1, 0.15,  0x582f0e, -5.6, 0.55, 1.9, roomGroup);
makeBox(0.15, 1.1, 0.15,  0x582f0e, -4.3, 0.55, 1.9, roomGroup);

//desk chair

makeBox(0.85, 0.12, 0.85,  0xe76f51, -3.85, 0.6, 0.6, roomGroup);
makeBox(0.15, 0.6, 0.15,  0x2b2d42, -3.85, 0.3, 0.6, roomGroup);
makeBox(0.14, 0.75, 0.85,  0xe76f51, -3.48, 0.95, 0.6, roomGroup);

//laptop and stacked books on the desk

makeBox(0.6, 0.15, 0.8,  0xabd5bd, -4.9, 1.25, 0.6, roomGroup); //laptop base
const laptopScreen = makeBox(0.06, 0.5, 0.8,  0x4cc9f0, -5.18, 1.48, 0.6, roomGroup);
laptopScreen.rotation.z = 0.2;
makeBox(0.55, 0.18, 0.75,  0xe63946, -5.0, 1.31, -0.35, roomGroup);
makeBox(0.5, 0.16, 0.7,  0xffbe0b, -5.0, 1.48, -0.35, roomGroup);

//wardrobe body and frame wall
makeBox(2.0, 3.4, 1.2,  0x7f5539, 0.2, 1.7, -5.2, roomGroup);
makeBox(0.06, 3.0, 0.04,  0x3d2516, 0.2, 1.7, -4.58, roomGroup);
makeBox(1.5, 1.0, 0.08,  0x3d2516, -1.7, 2.5, -5.82, roomGroup);
makeBox(1.3, 0.8, 0.1,  0xff9f1c, -1.7, 2.5, -5.8, roomGroup);

//glowing green exit door (right wall)

const exitDoor = makeBox(0.35, 2.8, 1.6,  0x06d6a0, 5.8, 1.4, -1.2, roomGroup);
makeBox(0.15, 0.15, 0.3,  0xffd166, 5.8, 1.35, -0.6, roomGroup);
const doorLabel = makeLabel("EXIT DOOR", 5.2, 3.2, -1.2);

//custom 3D school items--

function createBackpackMesh(){
    const g = new THREE.Group();
    makeBox(0.65, 0.8, 0.4,  0xfb5607, 0, 0, 0, g);
    makeBox(0.5, 0.4, 0.18,  0xffbe0b, 0, -0.12, 0.25, g);
    makeBox(0.25, 0.15, 0.15,  0x3d2516, 0, 0.45, 0, g);
    scene.add(g)
    return g;
}

function createPenMesh(){
    const g = new THREE.Group();
    makeBox(0.16, 0.85, 0.16,  0xffbe0b, 0, 0, 0, g);
    makeBox(0.17, 0.15, 0.17,  0xff006e, 0, 0.48, 0, g);
    makeBox(0.12, 0.18, 0.12,  0x2b2d42, 0, -0.48, 0, g);
    g.rotation.z = 0.45;
    scene.add(g);
    return g;
}


function createIDMesh(){
    const g = new THREE.Group();
    makeBox(0.85, 0.55, 0.08,  0xf1faee, 0, 0, 0, g);
    makeBox(0.26, 0.32, 0.1,  0x3a86ff, -0.2, 0.02, 0, g);
    makeBox(0.32, 0.08, 0.1,  0xadb5bd, 0.16, 0.1, 0, g);
    makeBox(0.32, 0.08, 0.1,  0xabd5bd, 0.16, -0.08, 0, g);
    scene.add(g);
    return g;
}

function createShoeMesh(){
const g = new THREE.Group();
makeBox(0.42, 0.14, 0.85,  0xf1faee, 0, -0.15, 0, g);
makeBox(0.38, 0.28, 0.78,  0xe63946, 0, 0.04, 0, g);
makeBox(0.34, 0.15, 0.35,  0xf1faee, 0, 0.22, -0.15, g);
scene.add(g);
return g;
}

const collectibles = [
    { id: "ID", name:"Student ID", mesh: createIDMesh(), label: null, grabbed: false},
    { id: "Pen", name:"Exam Pen", mesh: createPenMesh(), label: null, grabbed: false},
    { id: "Bag", name:"Backpack", mesh: createBackpackMesh(), label: null, grabbed: false},
    { id: "Shoe", name:"Left Shoe", mesh: createShoeMesh(), label: null, grabbed: false},

];

//position he 4 custom items round the room
collectibles[0].mesh.position.set(3.5, 0.85, -3.8);
collectibles[1].mesh.position.set(-3.0, 0.85, 3.6);
collectibles[2].mesh.position.set(0.6, 0.85, 1.0);
collectibles[3].mesh.position.set(3.2, 0.85, 3.5);

collectibles.forEach((item) => {
    item.label = makeLabel(item.name, item.mesh.position.x, 1.85, item.mesh.position.z);
});

//----Load selected player from the welcome page----

const savedCharIndex = parseInt(localStorage.getItem("busDash_char") || "0", 10);
const characters = [
    { name: "Freshman", shirt: 0x3a86ff, pants: 0xfef12f, speedBonus: 1.0},
    { name: "Engineer", shirt: 0xe63946, pants: 0x2b2d42, speedBonus: 1.5},
    { name: "Pajama Pro", shirt: 0x9b5de5, pants: 0x9b5de5, speedBonus: 1.05}

];

const sel = characters[savedCharIndex] || characters[0];


//----3D shape helpers for rounded character

function M(color, roughness = 0.7){
return new THREE.MeshStandardMaterial ({ color, roughness});
}

function mesh(geo, mat, x, y, z, parent = scene){
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
}

function box(w, h, d, mat, x, y, z, parent = scene){
    return mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
}

function cyl(rt, rb, h, mat, x, y, z, parent = scene, seg = 16){
    return mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, parent);
}

function sph(r, mat, x, y, z, parent = scene, seg = 16){
    return mesh(new THREE.SphereGeometry(r, 16, 12), mat, x, y, z, parent)
}

//---------Player 3D model building-------

const player = new THREE.Group(),
skin = M(0xe0ac86, 0.6),
shirtM = M(sel.shirt, 0.85),
pantsM = M(sel.pants, 0.9),
shoeM = M(0xf5f5f5, 0.5);

const torso = cyl(0.36, 0.32, 0.85, shirtM, 0, 1.15, 0, player, 24);
torso.scale.z = 0.65;
cyl(0.1, 0.1, 0.15, skin, 0, 1.65, 0, player);

const head = sph( 0.29, skin, 0, 1.9, 0, player);
const hair = mesh(
    new THREE.SphereGeometry(0.31, 20, 12, 0, Math.PI*2, 0, Math.PI*0.55),
    M(0x2b1b12, 0.29),
    0, 
    1.93,
    -0.02,
    player,
);

sph(0.035, M(0x111111), -0.1, 1.93, 0.26, player);
sph(0.035, M(0x111111), 0.1, 1.93, 0.26, player);

function limb(x, y, r, len, mat, shoe){
const g = new THREE.Group();
g.position.set(x, y, 0);
cyl(r, r*0.9, len, mat, 0, -len / 2, 0, g, 14);
if (shoe){
    box(0.3, 0.14, 0.44, shoeM, 0, -len, 0.07, g)
} else sph(r*1.05, skin, 0, -len, 0, g);
player.add(g);
return g;
}

const lLeg = limb( -0.18, 0.75, 0.14, 0.7, pantsM, true),
 rLeg = limb(0.18, 0.75,  0.14, 0.7, pantsM, true);
const lArm = limb(-0.5, 1.5, 0.1, 0.7, shirtM),
 rArm = limb(0.5, 1.5, 0.1, 0.7, shirtM);


//wearable backpack
const packOn = new THREE.Group();
box(0.7, 0.85, 0.3, M(0xfb5607), 0, 1.2, -0.38, packOn);
box(0.5, 0.4, 0.12, M(0xd94800), 0, 1.0, -0.356, packOn);
packOn.visible = false;
player.add(packOn);


//player's initial position and add to scene

player.position.set(-2.5, 0, -2.5);
scene.add(player);

//----KEyboard movement and item collection---//
const keys = {};
document.addEventListener("keydown", (e) => { 
    keys[e.key] = true;

// stage 2 lane and jump controls//
if (stage === 2 && !paused && !gameOver) {
    if ((e.key === "ArrowLeft" || e.key === "a" || e.key === "A") && lane > -1) lane--;
    if ((e.key === "ArrowRight" || e.key === "d" || e.key === "D") && lane < 1) lane++;
    if ((e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") && onGround){
        jumpVel = 0.25;
        onGround = false;
    }
}
});



document.addEventListener("keyup", (e) => 
    { keys[e.key] = false;});
 
let collectedCount = 0;
let walkCycle = 0;

//Declaring stage 2 variables----//

let stage = 1;
const diff = localStorage.getItem("busDash_diff") || "normal";

const diffSettings = {
    chill: { time: 360, startBusSpeed: 0.31, busAccel: 0.0005, clockRate: 0.25},
    normal: { time: 300, startBusSpeed: 0.35, busAccel: 0.0005, clockRate: 0.25},
    panic: { time: 210, startBusSpeed: 0.39, busAccel: 0.0004, clockRate: 0.16}
};
const currentDiff = diffSettings[diff] || diffSettings.normal;

let muted = localStorage.getItem("busDash_Sound") === "false";
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let timeLeft = currentDiff.time;
let gameOver = false;
let paused = false;

const streetGroup = new THREE.Group();
const busGroup = new THREE.Group();
let busZ = -35;
let busLeaving = false;
let busSpeed = 0;
let streak = 0;

let lane = 0;
const laneWidth = 2.4;
let jumpVel = 0;
let onGround = true;
let roadDist = 0;
const busDist = 170;
let boost = 1;
let grandmaDone = false;
const hazards = [];

//sound and vibration effects
function playTone(freq, duration, type ="sine"){
    if (muted) return;
    if(audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

//screen flash 


function flashScreen(color){
    const overlay = document.getElementById("flashOverlay");
    overlay.style.backgroundColor = color;
    overlay.style.opacity = "0.45";
    setTimeout(() => { overlay.style.opacity = "0";}, 120);
}


//heart setup 
let hearts = diff === "chill" ? 4 : diff ==="panic" ? 2 : 3;

function updateHearts(){
    document.getElementById("heartsDisplay").innerText = "❤️".repeat(Math.max(0, hearts));
}
updateHearts();




function startStage2() {

    stage = 2;
    document.getElementById("stageText").innerText = "Stage 2: Stage Sprint";
    document.getElementById("hint").innerText = "Stage 2: Use Left/Right arrows to switch lanes and space button to jump";
    document.getElementById("banner").innerText = "Out the door! Dodge puddles and catch the bus!";



//hide dorm room adn the collected items
scene.remove(roomGroup);
scene.remove(doorLabel);
collectibles.forEach((c) => {
    scene.remove(c.mesh);
    scene.remove(c.label);
});

//moving to morning sky and street

scene.background = new THREE.Color(0x8ecae6);
scene.add(streetGroup);

player.position.set(0, 0, 0);
player.rotation.y = Math.PI;

// building the road and sidewalks
makeBox(9, 0.4, 660, 0x2b2d42, 0, -0.2, -300, streetGroup);
makeBox(4, 0.6, 660, 0xabd5bd, -6.5, -0.1, -300, streetGroup);
makeBox(4, 0.6, 660, 0xabd5bd, 6.5, -0.1, -300, streetGroup);

// road stripes

for (let z = 0; z> -600; z -= 6){
    makeBox(0.18, 0.05, 2.5, 0xffffff, -1.2, 0.02, z, streetGroup);
    makeBox(0.18, 0.05, 2.5, 0xffffff, 1.2, 0.02, z, streetGroup);
}


//designing buildings along the road

const bcolors = [0xe67d7d, 0xf4a261, 0x457aee, 0xe9cfd2, 0x2aedff];
for(let z = -10; z> -580; z -=18){
    const h1 = 5 + Math.random()*5;
    makeBox(5, h1, 8, bcolors[Math.floor(Math.random() * bcolors.length)], -11.5, h1/2, z, streetGroup);
    const h2 = 5 + Math.random()*5;
    makeBox(5, h2, 8, bcolors[Math.floor(Math.random() * bcolors.length)], 11.5, h2/2, z, streetGroup);
}

//moving school bus at the finish line
busZ = -35;
busGroup.position.set(0, 0, busZ);
makeBox(3.4, 2.3, 6.5, 0xffd166, 0, 1.35, 0, busGroup);
makeBox(3.5, 0.8, 5.8, 0x1d3557, 0, 1.8, 0, busGroup);
makeBox(3.6, 0.7, 0.7, 0x111111, 0, 0.35, 2, busGroup);
makeBox(3.6, 0.7, 0.7, 0x111111, 0, 0.35, -2, busGroup);
streetGroup.add(busGroup);

// puddles and sleeping cats as obstacles//
for(let z=-18; z> -550; z -=11){
    const l = Math.floor(Math.random()*3) -1;
    const cat = Math.random() > 0.5;
    const obs = makeBox(1.4, cat ? 0.85: 0.12, 1.2, cat ? 0xff758f : 0x00bbf9, l * laneWidth, cat? 0.42 : 0.06, z, streetGroup);
    obs.userData = { name: cat? "sleeping cat" : "Muddy puddle", hit: false };
    hazards.push(obs);
} 

}
function handleGrandma(helped) {

    document.getElementById("grandmaPopup").style.display = "none";
    document.getElementById("banner").style.display = "block";
    paused = false;

    if (helped) {
       boost = 1.6;
        document.getElementById("banner").innerText = "Grandma blessed your exam! Speed boost!";
        setTimeout(() =>{ boost = 1;}, 4000);
    } else{
        timeLeft -= 30;
        document.getElementById("banner").innerText = "Tripped on Grandma's bag! (-30s)";
    }
}

const maxHearts = hearts;

const failExcuses = [
    "Grandma (the mafia one) held my exam pen hostage.",
  "A sleeping street cat blocked the entire sidewalk.",
  "My left shoe decided to stay in the dorm room.",
  "I stopped to help an old lady cross the road and lost track of time."
];

const winNotes = [
    "Made it to the exam bus with time to spare",
    "Out-sprinted the entire neighborhood and caught the bus",
    "Even Grandma is proud of that spirit"
];

function launchConfetti(){
    const box = document.getElementById("confettiBox");
    box.innerHTML ="";
    const colors = ["#ffd166", "#06d6a0", "#ef476f", "#4cc9f0", "#9b5de5"];


    for (let i = 0; i< 80; i++){
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        piece.style.left= (Math.random() * 100) + "vw";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (2.2 + Math.random() * 2.5) + "s";
        piece.style.animationDelay = (Math.random() * 0.8) + "s";
        box.appendChild(piece);
    }
}

function showEndScreen(win, reasonText){
    if (gameOver) return;
    gameOver = true;

    document.getElementById("banner").style.display = "none";
    document.getElementById("hint").style.display = "none";

    let wins = parseInt(sessionStorage.getItem("busDash_wins") || "0", 10);
    let fails = parseInt(sessionStorage.getItem("busDash_fails") || "0", 10);
    let attempts = parseInt(sessionStorage.getItem("busDash_attempts") || "1", 10);

    if (win) wins++;
    else fails++;

    sessionStorage.setItem("busDash_wins", wins);
    sessionStorage.setItem("busDash_fails", fails);
    sessionStorage.setItem("busDash_attempts", attempts + 1);

    const total = wins + fails;
    const failRate = Math.round((fails / total)*100);


    //setting title, color and confetti

    const titleEl = document.getElementById("endBigTitle");
    if (win) {
        titleEl.innerHTML = "YOU<br>MADE IT";
        titleEl.classList.add("win");
        playTone(760, 0.35, "triangle");
        launchConfetti();
    } else {
        titleEl.innerHTML = "GAME<br>OVER";
        titleEl.classList.remove("win");
        playTone(130, 0.4, "sawtooth");
    }

    document.getElementById("endReason").innerText = reasonText;

    //fill al four stat cards

    const modeLabel = diff === "chill" ? "Easy" : diff === "panic" ? "Hard" : "Medium";

    document.getElementById("statDist").innerText = Math.round(roadDist) + " m";
    document.getElementById("statItems").innerText = `${collectedCount} / 4`;
    document.getElementById("statLives").innerText = `${Math.max(0, hearts)} / ${maxHearts}`;
    document.getElementById("statMode").innerText = modeLabel;
    
    //random excuse 
    if(win) {
        const note = winNotes[Math.floor(Math.random() * winNotes.length)];
        document.getElementById("teacherNote").innerText = `Exam status: "${note}"`;

    }else{
        const excuse = failExcuses[Math.floor(Math.random() * failExcuses.length)];
        document.getElementById("teacherNote").innerText = `Exam status: "${excuse}"`;

    }

    //update seession and retry button
    document.getElementById("sessionStats").innerText = `session: ${wins} wins · ${fails} fails (${failRate}% fail rate)`;
    document.getElementById("retryBtn").innerText = `Try Again (Attempts #${attempts + 1})`;

    //endscreen
    document.getElementById("endScreen").style.display = "flex";
}   
 

//Drawing the 3D scene on the browser//

function animate(){
    requestAnimationFrame(animate);
if (gameOver || paused) {renderer.render(scene, camera);
    return;

}
    if(!gameOver && !paused){
        timeLeft -= currentDiff.clockRate;
        if (timeLeft <=0){
            timeLeft = 0;
            document.getElementById("clock").innerText = "Clock: 09:00:00";
           showEndScreen(false, "⏰ TIME'S UP! It hit 09:00 AM and the bus drove away.");
        }
    }

    if (stage === 1){

    

    const moveSpeed = 0.12*sel.speedBonus;
    let dx = 0;
    let dz = 0;

    if(keys["ArrowLeft"] || keys["a"] || keys["A"]) dx -= moveSpeed;
    if(keys["ArrowRight"] || keys["d"] || keys["D"]) dx += moveSpeed;
    if(keys["ArrowUp"] || keys["w"] || keys["W"]) dz -= moveSpeed;
    if(keys["ArrowDown"] || keys["s"] || keys["S"]) dz += moveSpeed;

    player.position.x += dx;
    player.position.z += dz;

    const isMoving = dx !==0 || dz !==0;

    if(isMoving){
        player.rotation.y = Math.atan2(dx, dz);
        walkCycle +=0.25;
        lLeg.rotation.x = Math.sin(walkCycle) * 0.7;
        rLeg.rotation.x = -Math.sin(walkCycle) * 0.7;
        lArm.rotation.x = -Math.sin(walkCycle) * 0.6;
        rArm.rotation.x = Math.sin(walkCycle) * 0.6;
    }else {
        lLeg.rotation.x = 0;
        rLeg.rotation.x = 0;
        lArm.rotation.x = 0;
        rArm.rotation.x = 0;

    }

    //keep player inside the dorm walls//

    player.position.x = Math.max(-3.6, Math.min(5.1, player.position.x));
    player.position.z = Math.max(-4.3, Math.min(5.1, player.position.z));
    
    const camX = Math.max(-5.2, Math.min(5.2, player.position.x));
    const camZ = Math.max(-5.2, Math.min(5.6, player.position.z + 5.2));

    camera.position.lerp(new THREE.Vector3(camX, 3.7, camZ), 0.1);
    camera.lookAt(player.position.x, 1.1, player.position.z -1.0);

    // Spin items and collect them when player walks near//

    collectibles.forEach((item) => {
        if (!item.grabbed){
            item.mesh.rotation.y += 0.04;
            if (player.position.distanceTo(item.mesh.position) < 1.35){
                item.grabbed = true;
                scene.remove(item.mesh);
                scene.remove(item.label);
                collectedCount++;

                if (item.id === "Bag"){
                    packOn.visible = true;
                }
                document.getElementById("banner").innerText = `Grabbed ${item.name}! (${collectedCount} / 4)`;

            
            const iconEl = document.getElementById("icon-" + item.id);
if(iconEl) iconEl.classList.add ("lit");

playTone(680, 0.12);
flashScreen("#06d6a0");
            }
        }

    });


    // check if player reaches the green door//

    if (player.position.distanceTo(exitDoor.position) < 1.7){
        if (collectedCount === 0){
            document.getElementById("banner").innerText = "Grab your school items before leaving your dorm!";
            player.position.x -= 0.8;
        
        }else {
        startStage2();
        document.getElementById("chaseHud").style.display = "flex";
        }
    }
    
    } else if(stage === 2){
        // start of the street sprint and sprints faster 
       streak += 0.0015;
       const momentumBonus = Math.min(0.18, streak);
       const runSpeed = (0.22 + momentumBonus)* sel.speedBonus*boost;

       player.position.z -= runSpeed;
       roadDist += runSpeed;

       const pct = Math.min(100, Math.round((momentumBonus / 0.23)*100));
       document.getElementById("momentumFill").style.width = pct + "%";
    
       const metersAhead = Math.max(0, Math.round(player.position.z - busZ));
       document.getElementById("busDistText").innerText = `${metersAhead} m ahead`;

       //animate arms and legs faster as momentum builds
       
        walkCycle += 0.25 + momentumBonus;
        lLeg.rotation.x = Math.sin(walkCycle)*0.7;
        rLeg.rotation.x = -Math.sin(walkCycle)*0.7;
        lArm.rotation.x = -Math.sin(walkCycle)*0.6;
        rArm.rotation.x = Math.sin(walkCycle)*0.6;

        //switching lanes smoothly
        player.position.x +=((lane*laneWidth) - player.position.x)* 0.2;
    


    //jumpinf over obstacles
    player.position.y += jumpVel;
    if (player.position.y >0) jumpVel -=0.015;
    else {player.position.y = 0; jumpVel = 0; onGround = true;}

    //camera following the player
    camera.position.set(player.position.x * 0.5, 4.3, player.position.z + 7.5);
    camera.lookAt(player.position.x * 0.5, 1.5, player.position.z -8);

    if (shakeTime > 0){
    shakeTime--;
    camera.position.x += (Math.random() -0.5) * 0.4;
    camera.position.y += (Math.random() -0.5) * 0.4;
}

    // Bus starts drinving away as the player approches
    if (!busLeaving && player.position.z - busZ < 30){
        busLeaving = true;
        busSpeed = currentDiff.startBusSpeed;
        document.getElementById("banner").innerText = "The bus is driving away! Sprint to catch it!";
    }
    if (busLeaving){
        busSpeed = Math.min(currentDiff.startBusSpeed + 0.10, busSpeed + currentDiff.busAccel);
        busZ -= busSpeed;
        busGroup.position.z = busZ;
    }

    //grandma popping halfway//
    if(!grandmaDone && roadDist > 85){
        grandmaDone = true;
        paused = true;
        document.getElementById("grandmaPopup").style.display = "block";
        document.getElementById("banner").style.display = "none";
    }

    //hiting the obstcales accross the lane and reseting sprint momentum

     hazards.forEach((obs) => {
        if(!obs.userData.hit && Math.abs(player.position.x - obs.position.x) < 0.9 && Math.abs(player.position.z - obs.position.z) < 0.8 && player.position.y < 0.7){
           obs.userData.hit = true;
           streak = 0;
           timeLeft -= 15;
           document.getElementById("banner").innerText = `Hit a ${obs.userData.name}! Momentum lost!(-15s)`;
        
        obs.userData.hit = true;
        streak = 0;
        hearts--;
        timeLeft -= 10;
        updateHearts();
        flashScreen("#ef476f");
        shakeTime = 15;
        playTone (150, 0.25, "sawtooth");

        if(hearts <= 0){
           showEndScreen(false, "WIPED OUT! Every heart gone on the street.");
        }else {
            document.getElementById("banner").innerText = ` Tripped 0n ${obs.userData.name}! -1 Heart`;

        }
    }
    });


    //win if you reach the bus else lose

    const gapToBus = player.position.z - busZ;
    if (gapToBus <= 4.5){
        showEndScreen(true, "CAUGHT THE BUS! You leaped on board just in time!");
    }else if (gapToBus > 165 || player.position.z < -570) {
    showEndScreen(false, "LEFT BEHIND! The exam bus sped out of reach.");
     }
}
    ///updating the counter

const mins = Math.max(55, 60 - Math.ceil(timeLeft/60));
const secs = (60 - (Math.floor(timeLeft) %60)) %60;
const clockStr = timeLeft <= 0? "09:00:00" : `08:${String(mins).padStart(2, "0")} : ${String(secs).padStart(2, "0")}`;
document.getElementById("clock").innerText = `clock: ${clockStr}`;

renderer.render(scene, camera);
}


window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

});

animate();