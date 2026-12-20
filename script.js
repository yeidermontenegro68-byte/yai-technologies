
 // ========================================
 // YAI TECHNOLOGIES
 // SISTEMA PRINCIPAL
 // ========================================


// ========================================
// MENÚ RESPONSIVE
// ========================================

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

        const abierto = nav.classList.contains("active");

        menuBtn.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );

        menuBtn.textContent = abierto ? "✕" : "☰";

    });

    nav.querySelectorAll("a").forEach(enlace => {

        enlace.addEventListener("click", () => {

            nav.classList.remove("active");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Abrir menú");

        });

    });

}


// ========================================
// FORMULARIO DE CONTACTO
// ENVÍO MEDIANTE APLICACIÓN DE CORREO
// ========================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nombre = document.getElementById("nombre");
        const email = document.getElementById("email");
        const mensaje = document.getElementById("mensaje");

        if (!nombre || !email || !mensaje) return;

        if (
            !nombre.value.trim() ||
            !email.value.trim() ||
            !mensaje.value.trim()
        ) {

            formMessage.textContent =
                "Completa todos los campos obligatorios.";

            return;

        }

        const emailValido =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

        if (!emailValido) {

            formMessage.textContent =
                "Escribe un correo electrónico válido.";

            return;

        }

        const destinatario = "yeidermontenegro68@gmail.com";

        const asunto = encodeURIComponent(
            "Nueva solicitud de contacto - YAI TECHNOLOGIES"
        );

        const contenido = encodeURIComponent(
            "NUEVA SOLICITUD DE CONTACTO\n\n" +
            "YAI TECHNOLOGIES\n" +
            "La tecnología que impulsa tus ideas.\n\n" +
            "Nombre del cliente: " + nombre.value.trim() + "\n" +
            "Correo del cliente: " + email.value.trim() + "\n\n" +
            "Mensaje:\n" + mensaje.value.trim() + "\n\n" +
            "Este mensaje fue generado desde el formulario de contacto de YAI TECHNOLOGIES."
        );

        const enlaceCorreo =
            "mailto:" + destinatario +
            "?subject=" + asunto +
            "&body=" + contenido;

        formMessage.textContent =
            "Abriendo tu aplicación de correo. Revisa el mensaje y pulsa ENVIAR.";

        window.location.href = enlaceCorreo;

    });

}


// ========================================
// AÑO AUTOMÁTICO
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ========================================
// YAI TECHNOLOGIES
// CÁMARA 3D CON ACELERÓMETRO
// ========================================

(() => {

    const scene = document.getElementById("yaiLogoScene");
    const canvas = document.getElementById("yai-motion-bg");

    if (!scene || !canvas) {

        console.warn("YAI: No se encontraron los elementos 3D.");
        return;

    }

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const MAX_ROTATION_X = 45;
    const MAX_ROTATION_Y = 50;

    const SMOOTHING = 0.12;

    let targetX = 0;
    let targetY = 0;

    let currentX = 0;
    let currentY = 0;

    let width = window.innerWidth;
    let height = window.innerHeight;

    let animationFrame = null;

    let sensorActivo = false;

    let baselineX = null;
    let baselineY = null;

    const particles = [];

    function clamp(value, min, max) {

        return Math.max(
            min,
            Math.min(max, value)
        );

    }

    // CONFIGURAR CANVAS

    function resizeCanvas() {

        width = window.innerWidth;
        height = window.innerHeight;

        const ratio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        ctx.setTransform(
            ratio,
            0,
            0,
            ratio,
            0,
            0
        );

        particles.length = 0;

        const total = width < 600 ? 35 : 55;

        for (let i = 0; i < total; i++) {

            particles.push({

                x: Math.random() * width,
                y: Math.random() * height,

                size: Math.random() * 1.8 + 0.5,

                speed: Math.random() * 0.30 + 0.08,

                opacity: Math.random() * 0.40 + 0.15,

                color: Math.random() > 0.5
                    ? "57,198,255"
                    : "139,92,246"

            });

        }

    }

    // ACELERÓMETRO

    function handleMotion(event) {

        const gravity = event.accelerationIncludingGravity;

        if (!gravity) return;

        const x = gravity.x;
        const y = gravity.y;
        const z = gravity.z;

        if (
            typeof x !== "number" ||
            typeof y !== "number" ||
            typeof z !== "number"
        ) return;

        const magnitude = Math.sqrt(
            x * x + y * y + z * z
        );

        if (magnitude < 3) return;

        sensorActivo = true;

        const angleX = Math.atan2(
            x,
            Math.sqrt(y * y + z * z)
        ) * (180 / Math.PI);

        const angleY = Math.atan2(
            y,
            Math.sqrt(x * x + z * z)
        ) * (180 / Math.PI);

        if (baselineX === null) {

            baselineX = angleX;
            baselineY = angleY;

        }

        const differenceX = angleX - baselineX;
        const differenceY = angleY - baselineY;

        targetY = clamp(
            differenceX / 35,
            -1,
            1
        );

        targetX = clamp(
            -differenceY / 35,
            -1,
            1
        );

    }

    // ORIENTACIÓN COMO RESPALDO

    function handleOrientation(event) {

        if (sensorActivo) return;

        if (
            typeof event.beta !== "number" ||
            typeof event.gamma !== "number"
        ) return;

        targetX = clamp(
            -(event.beta - 45) / 35,
            -1,
            1
        );

        targetY = clamp(
            event.gamma / 35,
            -1,
            1
        );

    }

    // MOVIMIENTO CON RATÓN

    function handlePointer(event) {

        targetY = clamp(
            (event.clientX / width - 0.5) * 2,
            -1,
            1
        );

        targetX = clamp(
            (event.clientY / height - 0.5) * 2,
            -1,
            1
        );

    }

    // CÁMARA 3D

    function updateCamera() {

        currentX += (
            targetX - currentX
        ) * SMOOTHING;

        currentY += (
            targetY - currentY
        ) * SMOOTHING;

        const rotateX = currentX * MAX_ROTATION_X;
        const rotateY = currentY * MAX_ROTATION_Y;

        const moveX = currentY * -12;
        const moveY = currentX * 12;

        scene.style.transform = `
            translate3d(
                calc(-50% + ${moveX}px),
                calc(-50% + ${moveY}px),
                0
            )
            perspective(750px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.08)
        `;

    }

    // PARTÍCULAS

    function drawParticles() {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {

            const x = particle.x + currentY * 25;
            const y = particle.y + currentX * 25;

            ctx.beginPath();

            ctx.arc(
                x,
                y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(${particle.color},${particle.opacity})`;

            ctx.fill();

            particle.y -= particle.speed;

            if (particle.y < -5) {

                particle.y = height + 5;
                particle.x = Math.random() * width;

            }

        });

    }

    // ANIMACIÓN

    function animate() {

        updateCamera();
        drawParticles();

        animationFrame = requestAnimationFrame(animate);

    }

    // INICIAR SENSORES

    function startSensors() {

        window.addEventListener(
            "devicemotion",
            handleMotion,
            { passive: true }
        );

        window.addEventListener(
            "deviceorientation",
            handleOrientation,
            { passive: true }
        );

        console.log("YAI: Acelerómetro activo.");

    }

    // INICIO

    resizeCanvas();

    startSensors();

    window.addEventListener(
        "resize",
        resizeCanvas
    );

    if (window.matchMedia("(pointer: fine)").matches) {

        window.addEventListener(
            "pointermove",
            handlePointer,
            { passive: true }
        );

    }

    animate();

    // VISIBILIDAD

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                if (animationFrame !== null) {

                    cancelAnimationFrame(animationFrame);

                    animationFrame = null;

                }

            } else if (animationFrame === null) {

                animate();

            }

        }
    );

    console.log(
        "YAI TECHNOLOGIES | Cámara 3D activa."
    );

})();


// ========================================
// SISTEMA INICIADO
// ========================================

console.log(
    "YAI TECHNOLOGIES | Sistema iniciado correctamente."
);
