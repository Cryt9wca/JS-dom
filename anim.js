var currentPage = 'home';
var pages = ['home', 'menu', 'about'];
var selectedCard = 0;

var canvas = document.getElementById('myCanvas');
var ctx = canvas.getContext('2d');
var particles = [];

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

function goToPage(name) {
    var allPages = document.querySelectorAll('.page');
    allPages.forEach(function(p) {
        p.classList.remove('active');
    });

    var allLinks = document.querySelectorAll('nav a');
    allLinks.forEach(function(a) {
        a.classList.remove('active');
    });

    document.getElementById('page-' + name).classList.add('active');
    document.querySelector('[data-page="' + name + '"]').classList.add('active');

    if (name === 'home') document.title = 'Manhattan Cafe - Главная';
    if (name === 'menu') document.title = 'Manhattan Cafe - Меню';
    if (name === 'about') document.title = 'Manhattan Cafe - О нас';

    currentPage = name;

    if (name === 'about') {
        runCounters();
        document.getElementById('typeDisplay').style.display = 'block';
        typedText = '';
    } else {
        document.getElementById('typeDisplay').style.display = 'none';
    }

    if (name === 'menu') {
        selectedCard = 0;
        updateCards();
    }
}

document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        goToPage(this.getAttribute('data-page'));
    });
});

document.getElementById('btnMenu').addEventListener('click', function() {
    goToPage('menu');
});

var cursor = document.getElementById('cursor');
var cursorRing = document.getElementById('cursorRing');

document.addEventListener('mousemove', function(e) {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top = e.clientY + 'px';

    if (currentPage === 'home') {
        if (Math.random() > 0.5) {
            createParticle(e.clientX, e.clientY);
        }
    }

    if (currentPage === 'about') {
        var mx = (e.clientX / window.innerWidth - 0.5) * 30;
        var my = (e.clientY / window.innerHeight - 0.5) * 20;
        document.querySelector('#page-about h2').style.transform = 'translate(' + mx + 'px, ' + my + 'px)';
        document.querySelector('#page-about > p').style.transform = 'translate(' + (-mx * 0.6) + 'px, ' + (-my * 0.6) + 'px)';
        document.getElementById('statsBlock').style.transform = 'translate(' + (mx * 0.3) + 'px, ' + (my * 0.3) + 'px)';
    }
});

document.addEventListener('mousedown', function() {
    cursor.style.transform = 'translate(-50%, -50%) scale(0.5)';
    cursorRing.style.transform = 'translate(-50%, -50%) scale(1.8)';
});

document.addEventListener('mouseup', function() {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
});

function createParticle(x, y) {
    particles.push({
        x: x,
        y: y,
        size: Math.random() * 5 + 2,
        speedX: (Math.random() - 0.5) * 2.5,
        speedY: -(Math.random() * 2 + 0.5),
        alpha: 1,
        color: Math.random() > 0.5 ? '#c8864a' : '#f5e6d3'
    });
}

function createBurst(x, y) {
    for (var i = 0; i < 40; i++) {
        var angle = (i / 40) * Math.PI * 2;
        var speed = Math.random() * 5 + 2;
        particles.push({
            x: x,
            y: y,
            size: Math.random() * 7 + 3,
            speedX: Math.cos(angle) * speed,
            speedY: Math.sin(angle) * speed,
            alpha: 1,
            color: i % 2 === 0 ? '#c8864a' : '#f5e6d3'
        });
    }
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;
        p.alpha -= 0.02;
        p.size -= 0.05;

        if (p.alpha <= 0 || p.size <= 0) {
            particles.splice(i, 1);
        }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(drawParticles);
}
drawParticles();

var cards = document.querySelectorAll('.card');

cards.forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        card.style.transform = 'perspective(500px) rotateX(' + (-y / 10) + 'deg) rotateY(' + (x / 10) + 'deg) scale(1.05)';
        card.style.transition = 'none';
    });

    card.addEventListener('mouseleave', function() {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s ease';
    });

    card.addEventListener('click', function() {
        var idx = parseInt(this.getAttribute('data-idx'));
        selectedCard = idx;
        updateCards();
        orderDrink(idx);
    });
});

function updateCards() {
    cards.forEach(function(c, i) {
        if (i === selectedCard) {
            c.classList.add('active');
        } else {
            c.classList.remove('active');
        }
    });
}

function orderDrink(idx) {
    var name = cards[idx].querySelector('h3').textContent;
    var price = cards[idx].querySelector('span').textContent;
    document.getElementById('menuStatus').textContent = 'Заказано: ' + name + ' - ' + price;
}

function runCounters() {
    var nums = document.querySelectorAll('.statNum');
    nums.forEach(function(el) {
        var target = parseInt(el.getAttribute('data-to'));
        var current = 0;
        var step = target / 60;
        var timer = setInterval(function() {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = Math.floor(current);
        }, 20);
    });
}

var typedText = '';
var typedTimer;
var typeDisplay = document.getElementById('typeDisplay');

document.addEventListener('keydown', function(e) {

    if (e.key === 'ArrowRight') {
        var idx = pages.indexOf(currentPage);
        if (idx < pages.length - 1) {
            goToPage(pages[idx + 1]);
        }
    }

    if (e.key === 'ArrowLeft') {
        var idx = pages.indexOf(currentPage);
        if (idx > 0) {
            goToPage(pages[idx - 1]);
        }
    }

    if (e.key === ' ' && currentPage === 'home') {
        e.preventDefault();
        createBurst(window.innerWidth / 2, window.innerHeight / 2);
    }

    if (currentPage === 'menu') {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (selectedCard > 0) selectedCard--;
            updateCards();
        }
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (selectedCard < cards.length - 1) selectedCard++;
            updateCards();
        }
        if (e.key === 'Enter') {
            orderDrink(selectedCard);
        }
    }

    if (currentPage === 'about') {
        if (e.key.length === 1) {
            typedText += e.key.toUpperCase();
            if (typedText.length > 8) {
                typedText = typedText.slice(-8);
            }
            typeDisplay.textContent = typedText;
            typeDisplay.style.opacity = '1';

            clearTimeout(typedTimer);
            typedTimer = setTimeout(function() {
                typeDisplay.style.opacity = '0';
                typedText = '';
            }, 2000);
        }
        if (e.key === 'Backspace') {
            typedText = typedText.slice(0, -1);
            typeDisplay.textContent = typedText;
        }
    }
});

window.addEventListener('load', function() {
    goToPage('home');
});