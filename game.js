// 3d scene, camera and lighting setup---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x161625);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(1.5,11.5,11.5);
camera.lookAt(0, 0.5, -0.5); 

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

//custom 3D scgool items--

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

//Drawing the 3D scene on the browser//

function animate(){
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

});

animate();