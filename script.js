// ========== SIMULATION LOGIC ==========
class HelicalSimulation {
    constructor(params) {
        this.params = { ...params };
        this.reset();
    }

    reset() {
        this.t = 0;
        const angleRad = this.params.angle * (Math.PI / 180);
        this.vx = this.params.velocity * Math.cos(angleRad);
        this.vy = this.params.velocity * Math.sin(angleRad);
        this.vz = 0;
        this.x = 0;
        this.y = 0;
        this.z = 0;
        this.history = [];
        this.maxHistory = 10000;
    }

    update(dt) {
        const q = this.params.charge;
        const m = this.params.mass;
        const B = this.params.bField;

        const ax = 0;
        const ay = (q / m) * this.vz * B;
        const az = -(q / m) * this.vy * B;

        this.vx += ax * dt;
        this.vy += ay * dt;
        this.vz += az * dt;

        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.z += this.vz * dt;

        this.t += dt;

        if (this.history.length === 0 ||
            new THREE.Vector3(this.x, this.y, this.z).distanceTo(this.history[this.history.length - 1]) > 0.1) {
            this.history.push(new THREE.Vector3(this.x, this.y, this.z));
            if (this.history.length > this.maxHistory) {
                this.history.shift();
            }
        }
    }

    updateParams(newParams) {
        this.params = { ...this.params, ...newParams };
        this.reset();
    }

    getState() {
        const vSq = this.vx ** 2 + this.vy ** 2 + this.vz ** 2;
        const ke = 0.5 * this.params.mass * vSq;

        // Correct calculation using initial parameters to ensure stability
        const vPerp = this.params.velocity * Math.sin(this.params.angle * (Math.PI / 180));
        const radius = (Math.abs((this.params.mass * vPerp) / (this.params.charge * this.params.bField))) / 2;

        return {
            t: this.t,
            pos: { x: this.x, y: this.y, z: this.z },
            vel: { x: this.vx, y: this.vy, z: this.vz },
            ke: ke,
            radius: isFinite(radius) ? radius : 0
        };
    }
}

// ========== THREE.JS SETUP ==========
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0d1a);

const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
camera.position.set(10, 10, 20);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);
const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(20, 20, 20);
scene.add(pointLight);

// Grid and Axes
const gridHelper = new THREE.GridHelper(200, 200, 0x1e293b, 0x0f172a);
scene.add(gridHelper);
const axesHelper = new THREE.AxesHelper(5);
scene.add(axesHelper);

// Particle
const particleGeometry = new THREE.SphereGeometry(0.4, 32, 32);
const particleMaterial = new THREE.MeshStandardMaterial({
    color: 0x7c3aed,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.6,
    roughness: 0.2,
    metalness: 0.8
});
const particle = new THREE.Mesh(particleGeometry, particleMaterial);
scene.add(particle);

// Trail
const trailMaterial = new THREE.LineBasicMaterial({ color: 0x7c3aed, opacity: 0.6, transparent: true });
const trailGeometry = new THREE.BufferGeometry();
const trail = new THREE.Line(trailGeometry, trailMaterial);
scene.add(trail);

// ========== APP STATE ==========
const state = {
    isPlaying: false,
    speed: 1.0,
    cameraFollow: false,
    sim: new HelicalSimulation({
        charge: 1,
        mass: 1,
        bField: 1,
        velocity: 10,
        angle: 60,
        dt: 0.01,
        maxTime: 10
    })
};

// ========== DOM ELEMENTS ==========
const btnPlay = document.getElementById('btnPlay');
const btnReset = document.getElementById('btnReset');
const btnApply = document.getElementById('btnApply');
const statusBar = document.getElementById('statusBar');
const statusText = document.getElementById('statusText');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const playText = document.getElementById('playText');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const cameraFollow = document.getElementById('cameraFollow');

// ========== ANIMATION LOOP ==========
const clock = new THREE.Clock();
let accumulator = 0;

function animate() {
    requestAnimationFrame(animate);

    const realDt = clock.getDelta();

    if (state.isPlaying) {
        const dt = state.sim.params.dt;
        const safeRealDt = Math.min(realDt, 0.1);
        accumulator += safeRealDt * state.speed;

        while (accumulator >= dt) {
            if (state.sim.t >= state.sim.params.maxTime) {
                state.isPlaying = false;
                playIcon.style.display = 'block';
                pauseIcon.style.display = 'none';
                playText.textContent = 'Start';
                statusBar.classList.remove('active');
                statusBar.classList.add('finished');
                statusText.textContent = 'Simulation complete';
                break;
            }

            state.sim.update(dt);
            accumulator -= dt;
        }

        updateVisuals();
        updateUI();
    }

    const gridSize = 1;
    const targetX = controls.target.x;
    const snapX = Math.floor(targetX / gridSize) * gridSize;
    gridHelper.position.x = snapX;
    pointLight.position.x = targetX + 20;

    if (state.cameraFollow) {
        controls.target.copy(particle.position);
    }

    controls.update();
    renderer.render(scene, camera);
}

function updateVisuals() {
    const { pos } = state.sim.getState();
    particle.position.set(pos.x, pos.y, pos.z);
    const points = state.sim.history;
    trailGeometry.setFromPoints(points);
}

function updateUI() {
    const s = state.sim.getState();
    document.getElementById('valTime').textContent = s.t.toFixed(2) + ' s';
    document.getElementById('valKE').textContent = s.ke.toFixed(2) + ' J';
    document.getElementById('valRadius').textContent = s.radius.toFixed(2) + ' m';
    document.getElementById('valPos').textContent = `${s.pos.x.toFixed(1)}, ${s.pos.y.toFixed(1)}, ${s.pos.z.toFixed(1)}`;
    document.getElementById('valVel').textContent = `${s.vel.x.toFixed(1)}, ${s.vel.y.toFixed(1)}, ${s.vel.z.toFixed(1)}`;
}

// ========== EVENT LISTENERS ==========
btnPlay.addEventListener('click', () => {
    state.isPlaying = !state.isPlaying;
    if (state.isPlaying) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
        playText.textContent = 'Pause';
        statusBar.classList.add('active');
        statusBar.classList.remove('finished');
        statusText.textContent = 'Simulation running';
    } else {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
        playText.textContent = 'Resume';
        statusBar.classList.remove('active');
        statusText.textContent = 'Paused';
    }
});

btnReset.addEventListener('click', () => {
    state.isPlaying = false;
    state.sim.reset();
    controls.target.set(0, 0, 0);
    camera.position.set(10, 10, 20);
    updateVisuals();
    updateUI();
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
    playText.textContent = 'Start';
    statusBar.classList.remove('active', 'finished');
    statusText.textContent = 'Ready to simulate';
    trailGeometry.setFromPoints([]);
});

speedSlider.addEventListener('input', (e) => {
    state.speed = parseFloat(e.target.value);
    speedValue.textContent = state.speed.toFixed(1) + '×';
});

cameraFollow.addEventListener('change', (e) => {
    state.cameraFollow = e.target.checked;
});

btnApply.addEventListener('click', () => {
    const newParams = {
        charge: parseFloat(document.getElementById('inputCharge').value),
        mass: parseFloat(document.getElementById('inputMass').value),
        bField: parseFloat(document.getElementById('inputBfield').value),
        velocity: parseFloat(document.getElementById('inputVelocity').value),
        angle: parseFloat(document.getElementById('inputAngle').value),
        dt: parseFloat(document.getElementById('inputDt').value),
        maxTime: parseFloat(document.getElementById('inputMaxTime').value)
    };
    state.sim.updateParams(newParams);
    trailGeometry.setFromPoints([]);
    updateVisuals();
    updateUI();
});

window.addEventListener('resize', () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
});

animate();