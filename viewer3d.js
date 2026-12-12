/* viewer3d.js */
let scene, camera, renderer, phoneMesh, isDragging=false, lastX=0, lastY=0, rotX=-0.3, rotY=0.5;

function init3D(containerId) {
    const container = document.getElementById(containerId);
    if(!container) return;

    scene = new THREE.Scene();
    // Прозрачный фон для интеграции с CSS
    scene.background = null; 

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Освещение
    const ambLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(2, 3, 4);
    scene.add(dirLight);
    const backLight = new THREE.DirectionalLight(0x6366f1, 0.5);
    backLight.position.set(-2, 1, -3);
    scene.add(backLight);

    createPhoneModel('basic');
    animate();

    // Управление вращением
    container.addEventListener('mousedown', e => { isDragging=true; lastX=e.clientX; lastY=e.clientY; });
    window.addEventListener('mousemove', e => {
        if(!isDragging) return;
        rotY += (e.clientX - lastX) * 0.01;
        rotX += (e.clientY - lastY) * 0.01;
        rotX = Math.max(-1, Math.min(1, rotX));
        lastX = e.clientX; lastY = e.clientY;
    });
    window.addEventListener('mouseup', () => isDragging=false);
    
    // Тач события
    container.addEventListener('touchstart', e => { isDragging=true; lastX=e.touches[0].clientX; lastY=e.touches[0].clientY; }, {passive:false});
    window.addEventListener('touchmove', e => {
        if(!isDragging) return;
        rotY += (e.touches[0].clientX - lastX) * 0.01;
        rotX += (e.touches[0].clientY - lastY) * 0.01;
        rotX = Math.max(-1, Math.min(1, rotX));
        lastX = e.touches[0].clientX; lastY = e.touches[0].clientY;
    }, {passive:false});
    window.addEventListener('touchend', () => isDragging=false);

    window.addEventListener('resize', () => {
        if(!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

function createPhoneModel(type) {
    if(phoneMesh) scene.remove(phoneMesh);

    let width, height, depth, radius, camSize;
    // Геометрия под разные типы устройств
    if(type === 'fold') { width=1.6; height=1.8; depth=0.12; radius=0.15; camSize=0.25; }
    else if(type === 'pro') { width=1.5; height=2.1; depth=0.14; radius=0.18; camSize=0.35; }
    else { width=1.4; height=2.0; depth=0.1; radius=0.15; camSize=0.2; }

    const geometry = new THREE.BoxGeometry(width, height, depth, 32, 32, 4);
    // Скругляем углы через модификацию вершин (упрощенная имитация)
    const pos = geometry.attributes.position;
    for(let i=0; i<pos.count; i++){
        let x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
        // Простая логика скругления для демо
        if(Math.abs(x)>width/2-0.1 && Math.abs(y)>height/2-0.1) {
            const angle = Math.atan2(y,x);
            const dist = Math.sqrt(x*x+y*y);
            const targetDist = Math.min(width,height)/2 - 0.05;
            const scale = targetDist/dist;
            pos.setX(i, x*scale); pos.setY(i, y*scale);
        }
    }
    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({ 
        color: 0x1a1a2e, roughness: 0.2, metalness: 0.8 
    });
    phoneMesh = new THREE.Mesh(geometry, material);
    
    // Экран
    const screenGeo = new THREE.PlaneGeometry(width-0.1, height-0.15);
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.z = depth/2 + 0.001;
    phoneMesh.add(screen);

    // Камера
    const camGeo = new THREE.CylinderGeometry(camSize/2, camSize/2, 0.05, 32);
    const camMat = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.9 });
    const cam = new THREE.Mesh(camGeo, camMat);
    cam.rotation.x = Math.PI/2;
    cam.position.set(width/2-0.2, height/2-0.3, depth/2+0.02);
    phoneMesh.add(cam);

    scene.add(phoneMesh);
}

function update3DColor(colorHex) {
    if(phoneMesh) phoneMesh.material.color.setHex(colorHex);
}

function animate() {
    requestAnimationFrame(animate);
    if(phoneMesh) {
        phoneMesh.rotation.x = rotX;
        phoneMesh.rotation.y = rotY;
        // Легкое покачивание когда не трогают
        if(!isDragging) phoneMesh.rotation.y += 0.002;
    }
    renderer.render(scene, camera);
}
