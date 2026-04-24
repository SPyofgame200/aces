class CursorifyTrail {
    constructor(selector) {
        this.container = document.querySelector(selector);
        this.cursorify = document.createElement('div');
        this.cursorify.className = 'cursorify-trail-container';
        this.container.appendChild(this.cursorify);
        this.params = {
            trailCount: 27,
            delayFactor: 0.27,
            frictionFactor: 0.27,
            trailSize: 7.2
        };
        this.pointer = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
        };
        this.trail = new Array(this.params.trailCount);
        this.ctrlKeyPressed = false;
        this.isIdle = true;
        this.initTrailContainer();
        this.setupEventListeners();
        this.setupContainer();
        this.update(0);
    }

    initTrailContainer() {
        this.trail.fill().forEach((_, i) => {
            this.initTrail(i);
        });
    }

    initTrail(index) {
        const point = document.createElement('div');
        point.className = 'cursorify-trail';
        point.style.left = `${this.pointer.x}px`;
        point.style.top = `${this.pointer.y}px`;
        point.style.height = `${this.params.trailSize}px`;
        point.style.width = `${this.params.trailSize}px`;
        this.cursorify.appendChild(point);
        this.trail[index] = {
            element: point,
            x: this.pointer.x,
            y: this.pointer.y,
            dx: 0,
            dy: 0,
        };
    }

    show() {
        this.ctrlKeyPressed = true;
        this.isIdle = false;
    }

    hide() {
        this.ctrlKeyPressed = false;
        this.isIdle = false;
    }

    setupEventListeners() {
        document.addEventListener("mousemove", e => {
            this.updateMousePosition(e.pageX, e.pageY);
        });
        document.addEventListener("touchmove", e => {
            if (e.targetTouches.length > 0) {
                this.updateMousePosition(
                    e.targetTouches[0].pageX,
                    e.targetTouches[0].pageY
                );
            }
        });
        document.addEventListener("resize", e => {
            this.updateContainerPosition();
            this.updateMousePosition(e.pageX, e.pageY);
            this.isIdle = false;
        });
        document.addEventListener("keydown", e => {
            if (e.key === "Control" || e.key === "Meta") {
                this.show();
            }
        });
        document.addEventListener("keyup", e => {
            if (e.key === "Control" || e.key === "Meta") {
                this.hide();
            }
        });
        document.addEventListener("pagehide", () => {
            this.hide();
        });
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                this.hide();
            }
            else {
                window.addEventListener("keyup", e => {
                    if (e.key === "Control" || e.key === "Meta") {
                        this.ctrlKeyPressed = false;
                        this.isIdle = false;
                    }
                });
            }
        });
        this.cursorify.querySelectorAll('.cursorify-trail').forEach(trailElement => {
            trailElement.addEventListener('click', this.preventClick.bind(this), true);
        });
    }

    preventClick(event) {
        event.preventDefault();
        event.stopPropagation();
    }

    setupContainer() {
        this.header = document.querySelector('.md-header__inner.md-grid');
        const observer = new MutationObserver(mutations => {
            mutations.forEach(mutation => {
                if (mutation.type === 'attributes') {
                    if (mutation.attributeName === 'style') {
                        this.updateContainerPosition();
                    }
                }
            });
        });
        observer.observe(this.header, { attributes: true });
        this.updateContainerPosition();
    }

    updateContainerPosition() {
        const headerHeight = parseFloat(getComputedStyle(this.header).height);
        this.container.style.top = `${headerHeight}px`;
        this.container.style.width = `${window.innerWidth}px`;
    }

    updateMousePosition(eX, eY) {
        this.pointer.x = eX;
        this.pointer.y = eY;
        this.lastMovementTime = Date.now();
        this.isIdle = false;
    }

    updateTrailPoint(point, prev) {
        const delay = this.params.delayFactor;
        const friction = this.params.frictionFactor;
        const delta_x = (point.dx + (prev.x - point.x) * delay) * friction;
        const delta_y = (point.dy + (prev.y - point.y) * delay) * friction;
        point.dx = Number((delta_x).toFixed(2));
        point.dy = Number((delta_y).toFixed(2));
        point.x += point.dx;
        point.y += point.dy;
        const posX = point.x - this.params.trailSize / 2;
        const posY = point.y - this.params.trailSize / 2;
        point.element.style.left = `${posX}px`;
        point.element.style.top = `${posY}px`;
    }

    update(t) {
        if (this.ctrlKeyPressed && !this.isIdle) {
            this.updateTrailPoint(this.trail[0], this.pointer);
            for (let i = 1; i < this.trail.length; i++) {
                this.updateTrailPoint(this.trail[i], this.trail[i - 1]);
            }
            this.cursorify.style.left = `${this.pointer.x}px`;
            this.cursorify.style.top = `${this.pointer.y}px`;
            this.cursorify.style.opacity = 1;
        }
        else {
            this.cursorify.style.opacity = 0;
        }
        window.requestAnimationFrame(this.update.bind(this));
    }
}

class CursorifyFocus {
    constructor(element) {
        this.element = element;
        this.root = document.documentElement;
        this.svg;
        this.setupFocus();
        this.svg.style.opacity = 0;
        this.root.addEventListener("click", (e) => this.handleClick(e));
    }

    get isActive() {
        return this.element.getAttribute("active-on");
    }

    handleClick(e) {
        if (this.isActive && !e.target.matches(this.isActive)) {
            return;
        }
        this.svg.style.opacity = 1;
        this.setupPosition(e);
        this.handleFocus();
    }

    handleFocus() {
        const focuses = [...this.svg.children];
        const size = parseInt(focuses[0].getAttribute("y1"));
        const rotation = (index) => {
            return (360 / focuses.length) * index;
        };
        const keyframes = (index) => [
            /* showing */ {
                transform: `
                    rotate(${rotation(index)}deg) 
                    translateY(${size / 2}px)
                    scale(1.2)
                `,
                strokeDashoffset: size * 3
            },
            /* hiding */ {
                transform: `
                    rotate(${rotation(index)}deg) 
                    translateY(0)
                    scale(1)
                `,
                strokeDashoffset: size
            }
        ];
        const options = {
            duration: 720,
            easing: "ease-in-out",
            fill: "forwards"
        };
        focuses.forEach((focus, index) => focus.animate(keyframes(index), options));
    }

    setupPosition(e) {
        const rect = this.root.getBoundingClientRect();
        const posX = e.clientX - rect.left - this.svg.clientWidth / 2;
        const posY = e.clientY - rect.top - this.svg.clientHeight / 2;
        this.svg.style.left = `${posX}px`;
        this.svg.style.top = `${posY}px`;
    }

    setupFocus() {
        const svgAttributes = `
            class="cursorify-focus"
            width="27" 
            height="27" 
            viewBox="0 0 100 100" 
            fill="none" 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="4"
        `;
        const lineAttributes = `
            class="cursorify-focus-line"
            x1="47" 
            y1="27" 
            x2="47" 
            y2="4"
        `
        this.element.innerHTML = `
            <svg ${svgAttributes}>
                ${Array.from({ length: 12 }, (_, i) =>
            `<line ${lineAttributes} data-index="${i}"/>`
        ).join("")}
            </svg>
        `;
        this.svg = this.element.querySelector(".cursorify-focus");
    }
}

class CursorifyArrow {
    constructor() {
        this.root = document.body;
        this.cursor = document.querySelector(".cursorify-arrow");
        this.x = 0;
        this.y = 0;
        this.prevX = 0;
        this.prevY = 0;
        this.angle = 0;
        this.prevAngle = 0;
        this.rotationDeg = 0;
        this.cursorSize = 16;
        this.minMove = 1;
        this.cursorStyle = {
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: '272',
            width: `${this.cursorSize}px`,
            height: `${this.cursorSize}px`,
            transition: 'transform 100ms ease',
        };
        this.init(this.cursor, this.cursorStyle);
        this.setupCursorListeners();
    }

    init(e, style) {
        Object.assign(e.style, style);
    }

    checkVisibility() {
        const rect = this.cursor.getBoundingClientRect();
        const isInViewport = rect.right > 0 && rect.bottom > 0 && rect.left < window.innerWidth && rect.top < window.innerHeight;
        if (!isInViewport) {
            this.hide();
        }
        else {
            if (this.cursor.style.opacity == 0) {
                document.documentElement.style.cursor = 'default';
            }
        }
    }

    show() {
        this.cursor.style.opacity = 1;
        this.cursor.removeAttribute("hidden");
        document.documentElement.style.cursor = 'none';
    }

    hide() {
        this.cursor.style.opacity = 0;
        this.cursor.setAttribute("hidden", "hidden");
        document.documentElement.style.cursor = 'default';
    }

    setupCursorListeners() {
        document.addEventListener("mousemove", event => {
            this.move(event);
            this.checkVisibility();
        });
        document.addEventListener("touchmove", event => {
            if (event.targetTouches.length > 0) {
                this.move(event.touches[0]);
                this.checkVisibility();
            }
        });
        document.addEventListener("resize", event => {
            this.move([event.pageX, event.pageY]);
            this.checkVisibility();
        });
        document.addEventListener('keypress', (event) => {
            if (event.key === 'Alt') {
                this.show();
                this.checkVisibility();
            }
            else {
                this.hide();
            }
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Alt') {
                this.show();
                this.checkVisibility();
            }
        });
        document.addEventListener('keyup', (event) => {
            if (event.key === 'Alt') {
                this.hide();
            }
        });
        document.addEventListener('focus', (event) => {
            if (event.key === 'Alt') {
                this.show();
            }
            this.checkVisibility();
        });
        document.addEventListener('focusin', (event) => {
            if (event.key === 'Alt') {
                this.show();
            }
            this.checkVisibility();
        });
        document.addEventListener('mouseleave', (event) => {
            if (event.key === 'Alt') {
                this.show();
            }
            this.checkVisibility();
        });
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                this.hide();
            }
        });
        function isMouseInsideWebsite() {
            const rect = document.documentElement.getBoundingClientRect();
            return (
                rect.top <= window.scrollY &&
                rect.bottom >= window.scrollY &&
                rect.left <= window.scrollX &&
                rect.right >= window.scrollX
            );
        }
        setInterval(() => {
            if (!document.hasFocus() && isMouseInsideWebsite()) {
                this.hide();
            }
        }, 100);
    }

    move(event) {
        this.prevX = this.x;
        this.prevY = this.y;
        this.x = event.pageX + this.root.getBoundingClientRect().x;
        this.y = event.pageY + this.root.getBoundingClientRect().y;
        this.cursor.style.transform = `translate(${this.x}px, ${this.y}px)`;

        this.rotate();
        const cursorRadius = this.cursorSize / 2;
        const cursorCenterX = cursorRadius;
        const cursorCenterY = cursorRadius;
        const cursorRotationDeg = this.rotationDeg - 90;
        const cursorRotationRad = cursorRotationDeg * (Math.PI / 180);
        const deltaX = cursorRadius * Math.cos(cursorRotationRad);
        const deltaY = cursorRadius * Math.sin(cursorRotationRad);
        const style = this.cursor.style;
        const cursorLeft = -(deltaX + cursorCenterX);
        const cursorTop = -(deltaY + cursorCenterY);
        style.left = `${cursorLeft}px`;
        style.top = `${cursorTop}px`;
    }

    rotate() {
        const dx = this.prevX - this.x;
        const dy = this.prevY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > this.minMove) {
            const quadrantRad = Math.atan(Math.abs(dy) / Math.abs(dx));
            const quadrantDeg = quadrantRad * 180.0 / Math.PI;
            this.prevAngle = this.angle;
            if (dy == 0) {
                this.angle = (dx >= 0) ? (270) : (90);
            } else if (dy > 0) {
                this.angle = (dx >= 0) ? (270 + quadrantDeg) : (90 - quadrantDeg);
            } else if (dy < 0) {
                this.angle = (dx >= 0) ? (270 - quadrantDeg) : (90 + quadrantDeg);
            }
            /*
            function sign(value) {
                return (value > 0) ? +1 : ((value < 0) ? -1 : 0);
            }
            const quadrantBasis = (dx >= 0) ? 270 : 90;
            const quadrantValue = sign(dx) * sign(dy) * quadrantDeg;
            this.angle = quadrantBasis + quadrantValue;
            */
            if (isNaN(this.angle) || isNaN(this.prevAngle)) {
                this.angle = this.prevAngle = 0;
            }
            this.rotationDeg += (this.angle - this.prevAngle);
            this.rotationDeg = (this.rotationDeg + 360) % 360;
        }
        const attribute = ` rotate(${this.rotationDeg}deg)`;
        this.cursor.style.transform += attribute;
    }
}

let cursor = new CursorifyArrow();
new CursorifyFocus(document.querySelector('.md-parallax4'));
const cursorTrail = new CursorifyTrail('.md-parallax5');
