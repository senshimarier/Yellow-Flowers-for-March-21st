const canvas = document.getElementById('jardinCanvas');
const ctx = canvas.getContext('2d');
const instrucciones = document.getElementById('instrucciones');
const modal = document.getElementById('modalMensaje');
const closeModalBtn = document.getElementById('closeModal');

let flowers = [];

let flowersPlanted = 0;

//canvas ocupa toda la pantalla
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Flower {
    constructor(x, y) {
        // Ajuste de posición: La flor nace un poco por encima del clic, en la colina.
        this.x = x;
        this.y = y;
        this.size = 0; 
        this.maxSize = 25 + Math.random() * 20; 
        this.petals = Math.floor(Math.random() * 4) + 6; 
        this.growthRate = 1.5 + Math.random(); 
        
        // Tonos amarillos y dorados generativos
        const shadesOfYellow = ['#f1c40f', '#f39c12', '#ffd700', '#fffacd'];
        this.color = shadesOfYellow[Math.floor(Math.random() * shadesOfYellow.length)];
        this.centerColor = '#a0522d'; 
    }

    update() {
        if (this.size < this.maxSize) {
            this.size += this.growthRate;
        }
    }

    draw() {
        // Tallo
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        // Tallo ligeramente curvado hacia abajo, naciendo de la base de la colina.
        ctx.quadraticCurveTo(this.x + 5, this.y + 100, this.x, canvas.height); 
        ctx.strokeStyle = '#2e8b57'; // Verde más oscuro para contrastar con la colina
        ctx.lineWidth = Math.max(1, this.size / 10); 
        ctx.stroke();

        // Pétalos
        const petalRadius = this.size;
        const centerRadius = this.size / 2.5;

        for (let i = 0; i < this.petals; i++) {
            const angle = (i * Math.PI * 2) / this.petals;
            ctx.save(); 
            ctx.translate(this.x, this.y);
            ctx.rotate(angle);

            // Dibujar forma de pétalo orgánico (curva de Bezier)
            ctx.beginPath();
            ctx.moveTo(0, 0); 
            ctx.bezierCurveTo(petalRadius / 1.5, -centerRadius, petalRadius, 0, 0, 0); 
            ctx.fillStyle = this.color;
            ctx.fill();
            
            ctx.shadowColor = 'rgba(241, 196, 15, 0.5)';
            ctx.shadowBlur = this.size / 2;
            ctx.fillStyle = this.color;
            ctx.fill();
            
            ctx.restore(); 
        }

        // Centro
        ctx.beginPath();
        ctx.arc(this.x, this.y, centerRadius, 0, Math.PI * 2);
        ctx.fillStyle = this.centerColor;
        ctx.fill();
        // Textura central (puntos)
        ctx.fillStyle = '#111';
        ctx.beginPath(); ctx.arc(this.x, this.y, centerRadius/2, 0, Math.PI * 2); ctx.fill();
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    
    flowers.forEach(flower => {
        flower.update();
        flower.draw();
    });

    requestAnimationFrame(animate);
}

// --- Lógica de Interacción ---
canvas.addEventListener('click', (e) => {
    // Plantar nueva flor
    const newFlower = new Flower(e.clientX, e.clientY);
    flowers.push(newFlower);
    flowersPlanted++;

    // Ocultar instrucciones tras el primer clic
    if (instrucciones.style.opacity !== '0') {
        instrucciones.style.opacity = '0';
    }

    // Lógica del mensaje: Mostrar exactamente en la flor 7.
    if (flowersPlanted === FLORES_PARA_EL_MENSAJE) {
        showModal();
    }
});

function showModal() {
    modal.classList.remove('no-visible');
}

closeModalBtn.addEventListener('click', () => {
    modal.classList.add('no-visible');
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('no-visible');
    }
});

// El canvas tenga el tamaño correcto al iniciar
resizeCanvas();
// Iniciar la animación
animate();