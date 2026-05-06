// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
}

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Active nav link based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinkItems = document.querySelectorAll('.nav-link[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your interest! I will get back to you soon.');
        contactForm.reset();
    });
}

// Scroll reveal animation with Intersection Observer
const revealElements = document.querySelectorAll('.timeline-item, .education-card, .skill-category, .publication-item, .project-card, .repo-card, .reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Animated Counter for Stats
function animateCounters() {
    const counters = document.querySelectorAll('.hero-stat-num[data-target]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        // Use IntersectionObserver to trigger animation when visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(updateCounter, 300);
                    observer.unobserve(entry);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// Initialize counters
animateCounters();


// Observe skill bars for scroll-triggered animation
let skillBarsInitialized = false;

function checkSkillBars() {
    const skillBars = document.querySelectorAll('.bar-fill');
    const skillsSection = document.getElementById('skills');
    
    if (!skillsSection) return;
    
    const rect = skillsSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
    
    if (isVisible && !skillBarsInitialized) {
        skillBarsInitialized = true;
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (width) {
                setTimeout(() => {
                    bar.style.width = width + '%';
                }, 100);
            }
        });
    }
}

// Check skill bars on scroll
window.addEventListener('scroll', checkSkillBars, { passive: true });
window.addEventListener('load', checkSkillBars);

// ==================== COUNTER ANIMATIONS ====================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * target);
        
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    requestAnimationFrame(update);
}

let countersAnimated = false;

function animateAllCounters() {
    if (countersAnimated) return;
    
    const counters = document.querySelectorAll('[data-target]');
    const statsSection = document.querySelector('section[id]');
    
    let triggerSection = null;
    document.querySelectorAll('section[id]').forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            triggerSection = section;
        }
    });
    
    if (triggerSection) {
        const countersInView = document.querySelectorAll('[data-target]');
        countersInView.forEach(counter => {
            if (counter.textContent === '0' || counter.textContent === '0') {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const delay = parseInt(counter.dataset.delay) || 0;
                
                setTimeout(() => {
                    animateCounter(counter, target, duration);
                }, delay);
            }
        });
        countersAnimated = true;
    }
}

// Enhanced counter observer
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateAllCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('section[id]').forEach(section => {
    counterObserver.observe(section);
});

// Also trigger on scroll for stats grids
window.addEventListener('scroll', () => {
    if (!countersAnimated) {
        animateAllCounters();
    }
}, { passive: true });

// Initialize counters on load
window.addEventListener('load', () => {
    setTimeout(animateAllCounters, 300);
});

// ==================== PROJECT/MOCKUP INTERACTIONS ====================
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const overlay = card.querySelector('.project-overlay');
        if (overlay) {
            overlay.style.opacity = '1';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const overlay = card.querySelector('.project-overlay');
        if (overlay) {
            overlay.style.opacity = '0';
        }
    });
});

// Typing Animation
const typingTexts = [
    'Health Policy Development & Evidence Generation',
    'HIV, Viral Hepatitis & STI Programme Management',
    'Multi-Disease Diagnostic Network Optimization',
    'Strategic & Operational Planning for UHC',
    'Stakeholder Engagement & Grants Management'
];
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typingText');

function typeText() {
    if (!typingElement) return;
    
    const currentText = typingTexts[typingIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 30 : 60;
    
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        typingIndex = (typingIndex + 1) % typingTexts.length;
        typeSpeed = 400;
    }
    
    setTimeout(typeText, typeSpeed);
}

typeText();

// ==================== SKILLS NETWORK GRAPH ====================
function initSkillsGraph() {
    const canvas = document.getElementById('skillsGraph');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';

    const categories = {
        policy: { color: '#0093d5', light: '#e8f4fd', gradient: ['#0093d5', '#00b4d8'], label: 'Policy & Strategy', icon: 'fa-landmark' },
        laboratory: { color: '#00a9ce', light: '#e6f7fa', gradient: ['#00a9ce', '#48cae4'], label: 'Laboratory & Diagnostics', icon: 'fa-flask-vial' },
        programme: { color: '#2e7d32', light: '#e8f5e9', gradient: ['#2e7d32', '#66bb6a'], label: 'Programme Management', icon: 'fa-diagram-project' },
        research: { color: '#c9a227', light: '#fdf6e3', gradient: ['#c9a227', '#e6c35c'], label: 'Research & Evidence', icon: 'fa-microscope' },
        technical: { color: '#e53935', light: '#ffebee', gradient: ['#e53935', '#ef5350'], label: 'Technical Skills', icon: 'fa-code' }
    };

    const pillH = 32, pillR = 16, pillPadX = 16, pillPadY = 8, fontSize = 11.5;
    const cx = rect.width / 2, cy = rect.height / 2;

    const nodes = [
        { id: 'policy_dev', label: 'Health Policy Development', category: 'policy', x: cx - 280, y: cy - 120 },
        { id: 'strategic', label: 'Strategic Planning', category: 'policy', x: cx - 260, y: cy + 20 },
        { id: 'evidence', label: 'Evidence Generation', category: 'policy', x: cx - 310, y: cy + 130 },
        { id: 'operational', label: 'Operational Planning', category: 'policy', x: cx - 210, y: cy + 180 },
        { id: 'rhivda', label: 'rHIVda', category: 'laboratory', x: cx + 100, y: cy - 200 },
        { id: 'mdno', label: 'MDNO', category: 'laboratory', x: cx + 240, y: cy - 140 },
        { id: 'hiv_dr', label: 'HIV Drug Resistance', category: 'laboratory', x: cx + 120, y: cy - 290 },
        { id: 'quality_lab', label: 'Quality Lab Services', category: 'laboratory', x: cx + 260, y: cy - 240 },
        { id: 'grants', label: 'Grants Management', category: 'programme', x: cx - 120, y: cy + 250 },
        { id: 'stakeholder', label: 'Stakeholder Engagement', category: 'programme', x: cx + 100, y: cy + 270 },
        { id: 'me', label: 'M&E Frameworks', category: 'programme', x: cx - 240, y: cy + 240 },
        { id: 'r_prog', label: 'R Programming', category: 'technical', x: cx + 320, y: cy + 50 },
        { id: 'data_analysis', label: 'Data Analysis', category: 'technical', x: cx + 240, y: cy + 150 },
        { id: 'modelling', label: 'Epidemiological Modelling', category: 'technical', x: cx + 380, y: cy - 10 },
        { id: 'procurement', label: 'Procurement & Supply Chain', category: 'programme', x: cx + 380, y: cy + 120 },
        { id: 'uhc', label: 'Universal Health Coverage', category: 'research', x: cx - 60, y: cy - 250 },
        { id: 'dsd', label: 'Differentiated Service Delivery', category: 'research', x: cx + 180, y: cy - 330 },
        { id: 'capacity', label: 'Capacity Building', category: 'research', x: cx - 160, y: cy - 280 },
        { id: 'global_fund', label: 'Global Fund Coordination', category: 'research', x: cx - 40, y: cy - 360 }
    ];

    ctx.font = '600 ' + fontSize + 'px Inter, sans-serif';
    nodes.forEach(function(n) { n.pw = ctx.measureText(n.label).width + pillPadX * 2; });

    var connections = [
        { from: 'policy_dev', to: 'strategic', strength: 0.9 }, { from: 'policy_dev', to: 'evidence', strength: 0.8 },
        { from: 'policy_dev', to: 'operational', strength: 0.85 }, { from: 'strategic', to: 'operational', strength: 0.7 },
        { from: 'rhivda', to: 'mdno', strength: 0.9 }, { from: 'rhivda', to: 'hiv_dr', strength: 0.8 },
        { from: 'mdno', to: 'quality_lab', strength: 0.7 }, { from: 'hiv_dr', to: 'quality_lab', strength: 0.75 },
        { from: 'grants', to: 'me', strength: 0.85 }, { from: 'grants', to: 'stakeholder', strength: 0.7 },
        { from: 'r_prog', to: 'data_analysis', strength: 0.9 }, { from: 'r_prog', to: 'modelling', strength: 0.8 },
        { from: 'data_analysis', to: 'modelling', strength: 0.85 }, { from: 'r_prog', to: 'procurement', strength: 0.3 },
        { from: 'uhc', to: 'capacity', strength: 0.85 }, { from: 'uhc', to: 'dsd', strength: 0.8 },
        { from: 'capacity', to: 'global_fund', strength: 0.9 }, { from: 'dsd', to: 'capacity', strength: 0.7 },
        { from: 'policy_dev', to: 'grants', strength: 0.6 }, { from: 'strategic', to: 'data_analysis', strength: 0.5 },
        { from: 'evidence', to: 'quality_lab', strength: 0.7 }, { from: 'rhivda', to: 'evidence', strength: 0.6 },
        { from: 'data_analysis', to: 'capacity', strength: 0.8 }, { from: 'modelling', to: 'capacity', strength: 0.85 },
        { from: 'r_prog', to: 'uhc', strength: 0.5 }, { from: 'stakeholder', to: 'quality_lab', strength: 0.4 },
        { from: 'grants', to: 'policy_dev', strength: 0.6 }, { from: 'global_fund', to: 'data_analysis', strength: 0.7 }
    ];

    var draggedNode = null, mouseX = 0, mouseY = 0, hoveredNode = null, animId = null;
    var time = 0;
    nodes.forEach(function(n) { n.vx = 0; n.vy = 0; n.scale = 1; n.targetScale = 1; });

    // Particles flowing along connections
    var particles = [];
    connections.forEach(function(conn) {
        for (var p = 0; p < 2; p++) {
            particles.push({ conn: conn, t: Math.random(), speed: 0.002 + Math.random() * 0.003, size: 1.5 + Math.random() });
        }
    });

    function applyForces() {
        var rep = 8000, att = 0.004, damp = 0.88, cg = 0.0008;
        // Category attraction - pull same-category nodes closer
        var catCenter = {};
        Object.keys(categories).forEach(function(cat) { catCenter[cat] = { x: 0, y: 0, count: 0 }; });
        nodes.forEach(function(n) { catCenter[n.category].x += n.x; catCenter[n.category].y += n.y; catCenter[n.category].count++; });
        Object.keys(catCenter).forEach(function(cat) {
            if (catCenter[cat].count > 0) {
                catCenter[cat].x /= catCenter[cat].count;
                catCenter[cat].y /= catCenter[cat].count;
            }
        });

        for (var i = 0; i < nodes.length; i++) {
            for (var j = i + 1; j < nodes.length; j++) {
                var dx = nodes[j].x - nodes[i].x, dy = nodes[j].y - nodes[i].y;
                var dist = Math.sqrt(dx * dx + dy * dy) || 1;
                var force = rep / (dist * dist);
                var fx = (dx / dist) * force, fy = (dy / dist) * force;
                if (nodes[i] !== draggedNode) { nodes[i].vx -= fx; nodes[i].vy -= fy; }
                if (nodes[j] !== draggedNode) { nodes[j].vx += fx; nodes[j].vy += fy; }
            }
        }
        connections.forEach(function(conn) {
            var f = nodes.find(function(n) { return n.id === conn.from; });
            var t = nodes.find(function(n) { return n.id === conn.to; });
            if (!f || !t) return;
            var dx = t.x - f.x, dy = t.y - f.y;
            var dist = Math.sqrt(dx * dx + dy * dy) || 1;
            var force = dist * att * conn.strength;
            var fx = (dx / dist) * force, fy = (dy / dist) * force;
            if (f !== draggedNode) { f.vx += fx; f.vy += fy; }
            if (t !== draggedNode) { t.vx -= fx; t.vy -= fy; }
        });
        nodes.forEach(function(n) {
            if (n === draggedNode) return;
            // Center gravity
            n.vx += (cx - n.x) * cg;
            n.vy += (cy - n.y) * cg;
            // Category cluster gravity
            var cc = catCenter[n.category];
            n.vx += (cc.x - n.x) * 0.003;
            n.vy += (cc.y - n.y) * 0.003;
            n.vx *= damp; n.vy *= damp;
            n.x += n.vx; n.y += n.vy;
            var m = 60;
            n.x = Math.max(m + n.pw/2, Math.min(rect.width - m - n.pw/2, n.x));
            n.y = Math.max(m + pillH/2, Math.min(rect.height - m - pillH/2, n.y));
        });
    }

    function drawBackground() {
        // Subtle dot grid
        ctx.save();
        ctx.fillStyle = 'rgba(0,147,213,0.03)';
        var spacing = 30;
        for (var x = 0; x < rect.width; x += spacing) {
            for (var y = 0; y < rect.height; y += spacing) {
                ctx.beginPath();
                ctx.arc(x, y, 0.8, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.restore();

        // Category cluster glow zones
        var catCenter = {};
        Object.keys(categories).forEach(function(cat) { catCenter[cat] = { x: 0, y: 0, count: 0 }; });
        nodes.forEach(function(n) { catCenter[n.category].x += n.x; catCenter[n.category].y += n.y; catCenter[n.category].count++; });
        Object.keys(catCenter).forEach(function(cat) {
            if (catCenter[cat].count > 0) {
                catCenter[cat].x /= catCenter[cat].count;
                catCenter[cat].y /= catCenter[cat].count;
            }
            var c = categories[cat];
            var grad = ctx.createRadialGradient(catCenter[cat].x, catCenter[cat].y, 0, catCenter[cat].x, catCenter[cat].y, 180);
            grad.addColorStop(0, c.color + '08');
            grad.addColorStop(1, 'transparent');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, rect.width, rect.height);
        });
    }

    function drawConnection(f, t, conn, isHighlighted) {
        var mx = (f.x + t.x) / 2;
        var my = (f.y + t.y) / 2;
        var dx = t.x - f.x, dy = t.y - f.y;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        // Perpendicular offset for curve
        var offset = Math.min(dist * 0.15, 30);
        var cpx = mx + (-dy / dist) * offset;
        var cpy = my + (dx / dist) * offset;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(f.x, f.y);
        ctx.quadraticCurveTo(cpx, cpy, t.x, t.y);

        if (isHighlighted) {
            var cat1 = categories[f.category], cat2 = categories[t.category];
            var grad = ctx.createLinearGradient(f.x, f.y, t.x, t.y);
            grad.addColorStop(0, cat1.color + '80');
            grad.addColorStop(1, cat2.color + '80');
            ctx.strokeStyle = grad;
            ctx.lineWidth = Math.max(1.5, conn.strength * 2.5);
            ctx.shadowColor = cat1.color + '40';
            ctx.shadowBlur = 8;
        } else {
            ctx.strokeStyle = 'rgba(148,163,184,0.12)';
            ctx.lineWidth = Math.max(0.8, conn.strength * 1.5);
        }
        ctx.stroke();
        ctx.restore();
    }

    function drawParticles() {
        particles.forEach(function(p) {
            p.t += p.speed;
            if (p.t > 1) p.t -= 1;
            var f = nodes.find(function(n) { return n.id === p.conn.from; });
            var t = nodes.find(function(n) { return n.id === p.conn.to; });
            if (!f || !t) return;
            var mx = (f.x + t.x) / 2, my = (f.y + t.y) / 2;
            var dx = t.x - f.x, dy = t.y - f.y;
            var dist = Math.sqrt(dx * dx + dy * dy) || 1;
            var offset = Math.min(dist * 0.15, 30);
            var cpx = mx + (-dy / dist) * offset;
            var cpy = my + (dx / dist) * offset;
            // Quadratic bezier point
            var tt = p.t, u = 1 - tt;
            var px = u * u * f.x + 2 * u * tt * cpx + tt * tt * t.x;
            var py = u * u * f.y + 2 * u * tt * cpy + tt * tt * t.y;

            var cat = categories[f.category];
            ctx.save();
            ctx.beginPath();
            ctx.arc(px, py, p.size, 0, Math.PI * 2);
            ctx.fillStyle = cat.color + '60';
            ctx.shadowColor = cat.color + '40';
            ctx.shadowBlur = 6;
            ctx.fill();
            ctx.restore();
        });
    }

    function drawPill(n, hovered) {
        var cat = categories[n.category];
        var s = n.scale;
        var w = n.pw * s, h = pillH * s, r = pillR * s;
        var x = n.x - w/2, y = n.y - h/2;

        ctx.save();
        ctx.translate(n.x, n.y);
        ctx.scale(s, s);
        ctx.translate(-n.x, -n.y);

        // Shadow
        ctx.shadowColor = hovered ? cat.color + '50' : 'rgba(0,0,0,0.08)';
        ctx.shadowBlur = hovered ? 16 : 6;
        ctx.shadowOffsetY = hovered ? 3 : 1;

        // Pill shape
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();

        // Fill with gradient
        if (hovered) {
            var grad = ctx.createLinearGradient(x, y, x + w, y + h);
            grad.addColorStop(0, cat.gradient[0]);
            grad.addColorStop(1, cat.gradient[1]);
            ctx.fillStyle = grad;
        } else {
            var grad = ctx.createLinearGradient(x, y, x + w, y + h);
            grad.addColorStop(0, cat.light);
            grad.addColorStop(1, '#ffffff');
            ctx.fillStyle = grad;
        }
        ctx.fill();

        // Border
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = hovered ? cat.gradient[1] : cat.color + '25';
        ctx.lineWidth = hovered ? 2 : 1;
        ctx.stroke();

        // Text
        ctx.fillStyle = hovered ? '#ffffff' : cat.color;
        ctx.font = '600 ' + fontSize + 'px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.label, n.x, n.y);

        ctx.restore();
    }

    function isOverNode(n, mx, my) {
        return Math.abs(mx - n.x) < n.pw/2 + 8 && Math.abs(my - n.y) < pillH/2 + 8;
    }

    function draw() {
        time++;
        ctx.clearRect(0, 0, rect.width, rect.height);

        drawBackground();

        // Find highlighted connections
        var highlightedIds = new Set();
        if (hoveredNode) {
            highlightedIds.add(hoveredNode.id);
            connections.forEach(function(conn) {
                if (conn.from === hoveredNode.id) highlightedIds.add(conn.to);
                if (conn.to === hoveredNode.id) highlightedIds.add(conn.from);
            });
        }

        // Draw connections
        connections.forEach(function(conn) {
            var f = nodes.find(function(n) { return n.id === conn.from; });
            var t = nodes.find(function(n) { return n.id === conn.to; });
            if (!f || !t) return;
            var isHL = hoveredNode && (conn.from === hoveredNode.id || conn.to === hoveredNode.id);
            drawConnection(f, t, conn, isHL);
        });

        drawParticles();

        // Draw nodes (non-hovered first, hovered on top)
        nodes.forEach(function(n) {
            n.targetScale = (n === hoveredNode) ? 1.08 : 1;
            n.scale += (n.targetScale - n.scale) * 0.15;
        });
        nodes.filter(function(n) { return n !== hoveredNode; }).forEach(function(n) { drawPill(n, false); });
        if (hoveredNode) drawPill(hoveredNode, true);

        // Dim non-connected nodes when hovering
        if (hoveredNode) {
            nodes.forEach(function(n) {
                if (n !== hoveredNode && !highlightedIds.has(n.id)) {
                    // Already drawn above, skip
                }
            });
        }
    }

    function animate() {
        applyForces();
        draw();
        animId = requestAnimationFrame(animate);
    }

    var tooltip = document.createElement('div');
    tooltip.className = 'skill-tooltip';
    canvas.parentElement.appendChild(tooltip);

    canvas.addEventListener('mousemove', function(e) {
        var r = canvas.getBoundingClientRect();
        mouseX = e.clientX - r.left;
        mouseY = e.clientY - r.top;
        if (draggedNode) {
            draggedNode.x = mouseX;
            draggedNode.y = mouseY;
            draggedNode.vx = 0;
            draggedNode.vy = 0;
        }
        var found = null;
        for (var i = nodes.length - 1; i >= 0; i--) {
            if (isOverNode(nodes[i], mouseX, mouseY)) { found = nodes[i]; break; }
        }
        hoveredNode = found;
        if (hoveredNode) {
            var cat = categories[hoveredNode.category];
            tooltip.innerHTML = '<div class="tooltip-category" style="color:' + cat.color + '">' + cat.label + '</div><h4>' + hoveredNode.label + '</h4>';
            tooltip.style.left = (mouseX + 20) + 'px';
            tooltip.style.top = (mouseY - 15) + 'px';
            tooltip.classList.add('visible');
            canvas.style.cursor = 'pointer';
        } else {
            tooltip.classList.remove('visible');
            canvas.style.cursor = 'grab';
        }
    });

    canvas.addEventListener('mousedown', function(e) {
        var r = canvas.getBoundingClientRect();
        mouseX = e.clientX - r.left;
        mouseY = e.clientY - r.top;
        draggedNode = null;
        for (var i = nodes.length - 1; i >= 0; i--) {
            if (isOverNode(nodes[i], mouseX, mouseY)) { draggedNode = nodes[i]; break; }
        }
        if (draggedNode) canvas.style.cursor = 'grabbing';
    });

    canvas.addEventListener('mouseup', function() { draggedNode = null; canvas.style.cursor = 'grab'; });
    canvas.addEventListener('mouseleave', function() { draggedNode = null; hoveredNode = null; tooltip.classList.remove('visible'); });

    canvas.addEventListener('touchstart', function(e) {
        e.preventDefault();
        var r = canvas.getBoundingClientRect(), t = e.touches[0];
        mouseX = t.clientX - r.left;
        mouseY = t.clientY - r.top;
        draggedNode = null;
        for (var i = nodes.length - 1; i >= 0; i--) {
            if (isOverNode(nodes[i], mouseX, mouseY)) { draggedNode = nodes[i]; break; }
        }
    });
    canvas.addEventListener('touchmove', function(e) {
        e.preventDefault();
        if (!draggedNode) return;
        var r = canvas.getBoundingClientRect(), t = e.touches[0];
        mouseX = t.clientX - r.left;
        mouseY = t.clientY - r.top;
        draggedNode.x = mouseX;
        draggedNode.y = mouseY;
        draggedNode.vx = 0;
        draggedNode.vy = 0;
    });
    canvas.addEventListener('touchend', function() { draggedNode = null; });

    animate();

    window.addEventListener('resize', function() {
        var newRect = canvas.getBoundingClientRect();
        canvas.width = newRect.width * dpr;
        canvas.height = newRect.height * dpr;
        ctx.scale(dpr, dpr);
        canvas.style.width = newRect.width + 'px';
        canvas.style.height = newRect.height + 'px';
    });
}

// Initialize skills graph when DOM is ready
document.addEventListener('DOMContentLoaded', initSkillsGraph);

