const menuData = {
    entradas: [
        { name: "Torresmo de Rolo", price: "R$ 49,90", desc: "Panceta enrolada, assada e pururucada.", image: "assets/torresmo_rolo.png" },
        { name: "Torresmo Pururuca (cubinhos)", price: "R$ 49,90", desc: "Cubos perfeitos de barriga de porco crocante.", image: "assets/torresmo_pururuca.png" },
        { name: "Brusqueta da Nonna", price: "R$ 39,90", desc: "Pão com nosso queijo e linguiça na brasa.", image: "assets/brusqueta.png" },
        { name: "Polenta Ouro da Casa", price: "R$ 49,90", desc: "Polenta frita crocante.", image: "assets/polenta.png" },
        { name: "Fritas", price: "R$ 39,50", desc: "A Clássica Perfeita!", image: "assets/fritas.png" }
    ],
    especialidades: [
        { name: "Picanha Premium", variants: [{ name: "Individual", price: "R$ 129,90" }, { name: "Dupla", price: "R$ 239,90" }], desc: "Corte nobre de Picanha.", image: "assets/picanha.png" },
        { name: "Bife Ancho", variants: [{ name: "Individual", price: "R$ 109,90" }, { name: "Dupla", price: "R$ 219,90" }], desc: "Corte argentino super suculento.", image: "assets/ancho.png" },
        { name: "Bife de Chorizo", variants: [{ name: "Individual", price: "R$ 109,90" }, { name: "Dupla", price: "R$ 219,90" }], desc: "Corte clássico, maciez e sabor.", image: "assets/chorizo.png" },
        { name: "Chuleta (T-Bone)", variants: [{ name: "Individual", price: "R$ 119,90" }, { name: "Dupla", price: "R$ 229,90" }], desc: "Contrafilé e filé mignon com osso.", image: "assets/chuleta.png" },
        { name: "Maminha", variants: [{ name: "Individual", price: "R$ 104,90" }, { name: "Dupla", price: "R$ 209,90" }], desc: "Corte extremamente macio.", image: "assets/maminha.png" },
        { name: "Fraldinha", variants: [{ name: "Individual", price: "R$ 104,90" }, { name: "Dupla", price: "R$ 209,90" }], desc: "Corte suculento.", image: "assets/fraldinha.png" },
        { name: "Carré de Cordeiro", price: "R$ 249,90", desc: "Para duas pessoas.", image: "assets/cordeiro.png" },
        { name: "Salmão", variants: [{ name: "Individual", price: "R$ 104,90" }, { name: "Dupla", price: "R$ 209,90" }], image: "assets/salmao.png" },
        { name: "Frango Grelhado", variants: [{ name: "Individual", price: "R$ 84,90" }, { name: "Dupla", price: "R$ 169,80" }], image: "assets/frango.png" }
    ],
    linguicas: [
        { name: "Calabresa Tradicional", price: "R$ 99,90", desc: "Inclui acesso ao buffet para 1 pessoa.", image: "assets/linguica.png" },
        { name: "Calabresa Apimentada (Baianinha)", price: "R$ 99,90", desc: "Inclui acesso ao buffet para 1 pessoa.", image: "assets/linguica.png" },
        { name: "Calabresa com Provolone", price: "R$ 99,90", desc: "Inclui acesso ao buffet para 1 pessoa.", image: "assets/linguica.png" },
        { name: "Calabresa com Queijo Coalho", price: "R$ 99,90", desc: "Inclui acesso ao buffet para 1 pessoa.", image: "assets/linguica.png" }
    ],
    executivo: [
        { name: "Promoção Executiva", price: "R$ 64,90", desc: "Inclui buffet para uma pessoa, Terça à Sexta, exceto feriados", image: "assets/executivo.png" }
    ],
    sobremesas: [
        { name: "Pudim de Leite Condensado", price: "R$ 29,90", desc: "Clássico pudim.", image: "assets/pudim.png" },
        { name: "Petit Gateau", price: "R$ 34,90", desc: "Bolo quente com sorvete.", image: "assets/petit_gateau.png" },
        { name: "Fatia de Abacaxi", price: "R$ 19,90", desc: "Com raspas de limão", image: "assets/abacaxi.png" }
    ],
    bebidas_nao_alcoolicas: [
        { name: "Refrigerantes (Lata 350ml)", price: "R$ 14,00", image: "assets/refrigerante.png" },
        { name: "Águas e Tônicas", price: "R$ 14,00", image: "assets/agua.png" },
        { name: "Sucos Naturais", price: "R$ 14,00", desc: "Laranja, Limão, Morango e mais.", image: "assets/suco.png" },
        { name: "Suco Misto", price: "R$ 17,00", image: "assets/suco.png" },
        { name: "Jarra de Suco", price: "R$ 34,90", image: "assets/jarra_suco.png" },
        { name: "Jarra Mista", price: "R$ 37,90", image: "assets/jarra_suco.png" }
    ],
    bebidas_alcoolicas: [
        { name: "Cervejas Clássicas (600ml)", price: "R$ 22,90", desc: "Original, Stella Artois, etc.", image: "assets/cerveja.png" },
        { name: "Long Neck Clássicas", price: "R$ 12,50", desc: "Heineken, Stella, etc.", image: "assets/long_neck.png" },
        { name: "Long Neck Premium", price: "R$ 14,90", desc: "Corona, Cerpa, etc.", image: "assets/long_neck.png" },
        { name: "Caipirinhas Especiais", price: "R$ 37,90", image: "assets/caipirinha.png" },
        { name: "Cachaças Especiais (Dose)", price: "De R$ 12,50 a R$ 22,00", image: "assets/cachaca.png" }
    ],
    outros: [
        { name: "Acesso avulso ao buffet", price: "R$ 64,90", desc: "Por pessoa.", image: "assets/buffet.png" }
    ]
};

const menuItemsContainer = document.getElementById('menu-items');
const categoryButtons = document.querySelectorAll('.category-btn');

function renderMenuItems(category) {
    menuItemsContainer.innerHTML = '';
    const items = menuData[category];

    if (!items) return;

    items.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.style.animationDelay = `${index * 0.1}s`;

        let contentHTML = '';

        // Add image if exists, otherwise a gradient placeholder
        if (item.image) {
            contentHTML += `<img src="${item.image}" alt="${item.name}" class="item-img">`;
        } else {
            contentHTML += `<div class="item-img" style="background: linear-gradient(135deg, var(--surface-color), #2a2a2a); display: flex; align-items: center; justify-content: center;"><i class="fas fa-utensils" style="color: var(--primary-gold); opacity: 0.5;"></i></div>`;
        }

        contentHTML += `<div class="item-info">`;

        // Header (name and single price if applicable)
        contentHTML += `
            <div class="item-header">
                <h3 class="item-name">${item.name}</h3>
                ${item.price ? `<span class="item-price">${item.price}</span>` : ''}
            </div>
        `;

        // Description
        if (item.desc) {
            contentHTML += `<p class="item-desc">${item.desc}</p>`;
        }

        // Variants (for items with individual/dupla prices)
        if (item.variants) {
            contentHTML += `<div class="price-variants">`;
            item.variants.forEach(variant => {
                contentHTML += `
                    <div class="price-variant">
                        <span class="variant-name">${variant.name}</span>
                        <span class="variant-price">${variant.price}</span>
                    </div>
                `;
            });
            contentHTML += `</div>`;
        }

        contentHTML += `</div>`;
        div.innerHTML = contentHTML;
        menuItemsContainer.appendChild(div);
    });
}

categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-category');
        renderMenuItems(category);
    });
});

// Initialize with first category
renderMenuItems('entradas');

// Splash Screen Logic
const splashScreen = document.getElementById('splash-screen');
let startY = 0;
let currentY = 0;
let isDragging = false;

function startDrag(y) {
    startY = y;
    isDragging = true;
    splashScreen.style.transition = 'none'; // Remove transition for smooth dragging
}

function drag(y) {
    if (!isDragging) return;
    currentY = y;
    const diffY = currentY - startY;

    // Only allow dragging up
    if (diffY < 0) {
        splashScreen.style.transform = `translateY(${diffY}px)`;
    }
}

function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    const diffY = currentY - startY;

    splashScreen.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)'; // Restore transition

    if (diffY < -100) {
        dismissSplash();
    } else {
        // Snap back
        splashScreen.style.transform = `translateY(0)`;
    }
}

// Touch Events
splashScreen.addEventListener('touchstart', (e) => startDrag(e.touches[0].clientY));
splashScreen.addEventListener('touchmove', (e) => drag(e.touches[0].clientY));
splashScreen.addEventListener('touchend', endDrag);

// Mouse Events (for desktop testing)
splashScreen.addEventListener('mousedown', (e) => startDrag(e.clientY));
splashScreen.addEventListener('mousemove', (e) => drag(e.clientY));
window.addEventListener('mouseup', endDrag);

function dismissSplash() {
    splashScreen.style.transform = `translateY(-100vh)`;
    setTimeout(() => {
        splashScreen.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 600);
}

// Disable body scrolling initially
document.body.style.overflow = 'hidden';

// Buffet Info Toggle Logic
const buffetInfoToggle = document.getElementById('buffet-info-toggle');
const buffetInfoContent = document.getElementById('buffet-info-content');
const infoToggleIcon = document.getElementById('info-toggle-icon');

if (buffetInfoToggle && buffetInfoContent && infoToggleIcon) {
    buffetInfoToggle.addEventListener('click', () => {
        buffetInfoContent.classList.toggle('expanded');
        infoToggleIcon.classList.toggle('rotated');
    });
}

// WiFi Modal Logic
const wifiModal = document.getElementById('wifi-modal');
const openWifiBtn = document.getElementById('open-wifi');
const closeWifiBtn = document.getElementById('close-wifi');
const copyWifiBtn = document.getElementById('copy-wifi-btn');
const copyMsg = document.getElementById('copy-msg');

if (openWifiBtn) {
    openWifiBtn.addEventListener('click', (e) => {
        e.preventDefault();
        wifiModal.classList.add('active');
    });
}

if (closeWifiBtn) {
    closeWifiBtn.addEventListener('click', () => {
        wifiModal.classList.remove('active');
    });
}

if (wifiModal) {
    wifiModal.addEventListener('click', (e) => {
        if (e.target === wifiModal) {
            wifiModal.classList.remove('active');
        }
    });
}

if (copyWifiBtn) {
    copyWifiBtn.addEventListener('click', () => {
        navigator.clipboard.writeText('Vacaria@254').then(() => {
            copyMsg.style.opacity = '1';
            setTimeout(() => {
                copyMsg.style.opacity = '0';
            }, 2000);
        });
    });
}
