/* ═══════════════════════════════════════════════════════
   E-CANTEEN — Application Logic
   ═══════════════════════════════════════════════════════ */

// ── DATA STORE ──
const Store = {
    currentUser: null,
    currentRole: null, // 'user' or 'admin'
    cart: [],
    orders: [],
    orderCounter: 0,
    notifications: [
        { text: 'Welcome to E-Canteen! Browse our menu and place your first order.', time: 'Just now' },
        { text: 'New items added to the menu — check out our desserts!', time: '5 min ago' },
        { text: 'Happy hours: 20% off on beverages from 3-5 PM.', time: '1 hour ago' },
    ],
    menuItems: [
        { id: 1,  name: 'Veg Burger',       price: 89,  category: 'snacks',    emoji: '🍔', desc: 'Crispy veggie patty with fresh lettuce',    tag: 'Popular',  orders: 142 },
        { id: 2,  name: 'French Fries',      price: 59,  category: 'snacks',    emoji: '🍟', desc: 'Golden crispy fries with seasoning',        tag: '',         orders: 98 },
        { id: 3,  name: 'Samosa',            price: 25,  category: 'snacks',    emoji: '🥟', desc: 'Spicy potato filling in crispy shell',      tag: 'Best Seller', orders: 210 },
        { id: 4,  name: 'Paneer Tikka',      price: 129, category: 'snacks',    emoji: '🧀', desc: 'Smoky grilled cottage cheese cubes',        tag: '',         orders: 76 },
        { id: 5,  name: 'Thali Meal',        price: 149, category: 'meals',     emoji: '🍛', desc: 'Complete Indian meal with rice & roti',     tag: 'Popular',  orders: 185 },
        { id: 6,  name: 'Biryani',           price: 169, category: 'meals',     emoji: '🍚', desc: 'Aromatic rice with spices and vegetables',  tag: 'Chef Special', orders: 167 },
        { id: 7,  name: 'Pasta',             price: 119, category: 'meals',     emoji: '🍝', desc: 'Creamy white sauce penne pasta',            tag: '',         orders: 89 },
        { id: 8,  name: 'Fried Rice',        price: 99,  category: 'meals',     emoji: '🥘', desc: 'Wok-tossed rice with vegetables',           tag: '',         orders: 112 },
        { id: 9,  name: 'Masala Chai',       price: 20,  category: 'beverages', emoji: '☕', desc: 'Traditional Indian spiced tea',             tag: '',         orders: 320 },
        { id: 10, name: 'Cold Coffee',       price: 69,  category: 'beverages', emoji: '🧋', desc: 'Chilled coffee blended with ice cream',     tag: 'Popular',  orders: 145 },
        { id: 11, name: 'Fresh Juice',       price: 59,  category: 'beverages', emoji: '🥤', desc: 'Seasonal fruit juice, freshly pressed',     tag: '',         orders: 78 },
        { id: 12, name: 'Lassi',             price: 49,  category: 'beverages', emoji: '🥛', desc: 'Sweet yogurt drink with cardamom',          tag: '',         orders: 95 },
        { id: 13, name: 'Gulab Jamun',       price: 45,  category: 'desserts',  emoji: '🧁', desc: 'Soft milk dumplings in sugar syrup',        tag: 'Must Try', orders: 134 },
        { id: 14, name: 'Ice Cream',         price: 59,  category: 'desserts',  emoji: '🍨', desc: 'Rich and creamy, multiple flavors',         tag: '',         orders: 102 },
        { id: 15, name: 'Brownie',           price: 79,  category: 'desserts',  emoji: '🍫', desc: 'Warm chocolate brownie with nuts',          tag: '',         orders: 88 },
        { id: 16, name: 'Rasgulla',          price: 39,  category: 'desserts',  emoji: '⚪', desc: 'Soft spongy cheese balls in syrup',         tag: '',         orders: 67 },
    ],
    users: {
        user: { password: 'user123', name: 'Rahul Sharma', role: 'Customer' },
        admin: { password: 'admin123', name: 'Admin', role: 'Administrator' }
    }
};

// Generate some initial orders
function generateInitialOrders() {
    const statuses = ['pending', 'preparing', 'ready', 'delivered'];
    const names = ['Rahul', 'Priya', 'Amit', 'Sneha', 'Karan', 'Anjali'];
    for (let i = 0; i < 8; i++) {
        const numItems = Math.floor(Math.random() * 3) + 1;
        const items = [];
        for (let j = 0; j < numItems; j++) {
            const item = Store.menuItems[Math.floor(Math.random() * Store.menuItems.length)];
            items.push({ ...item, qty: Math.floor(Math.random() * 2) + 1 });
        }
        const total = items.reduce((sum, itm) => sum + itm.price * itm.qty, 0);
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const now = new Date();
        const minutes = Math.floor(Math.random() * 120);
        const orderTime = new Date(now.getTime() - minutes * 60000);

        Store.orderCounter++;
        Store.orders.push({
            id: `ORD-${String(Store.orderCounter).padStart(3, '0')}`,
            items,
            customer: names[Math.floor(Math.random() * names.length)],
            total,
            status,
            time: orderTime,
            paid: status === 'delivered' || Math.random() > 0.5
        });
    }
}
generateInitialOrders();

// ── UTILITY FUNCTIONS ──
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function showToast(msg, type = 'info') {
    const container = $('#toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle', warning: 'fa-exclamation-triangle' };
    toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function formatTime(date) {
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(date) {
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ' ' + formatTime(date);
}

// ── LOGIN LOGIC ──
function initLogin() {
    const tabs = $$('.login-tab');
    const form = $('#login-form');
    const usernameInput = $('#login-username');
    const passwordInput = $('#login-password');
    const togglePw = $('#toggle-password');

    let selectedRole = 'user';

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            selectedRole = tab.dataset.role;
        });
    });

    togglePw.addEventListener('click', () => {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        togglePw.querySelector('i').className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        const user = Store.users[username];
        if (user && user.password === password) {
            // Check role match
            if (selectedRole === 'admin' && username !== 'admin') {
                showToast('You do not have admin access.', 'error');
                return;
            }

            Store.currentUser = { username, ...user };
            Store.currentRole = selectedRole === 'admin' ? 'admin' : 'user';

            if (Store.currentRole === 'admin') {
                document.body.classList.add('is-admin');
            }

            // Transition to app
            $('#login-screen').classList.remove('active-screen');
            $('#app-shell').classList.add('active-screen');

            // Update sidebar info
            $('#sidebar-username').textContent = user.name;
            $('#sidebar-role').textContent = user.role;

            initApp();
            showToast(`Welcome back, ${user.name}!`, 'success');
        } else {
            showToast('Invalid username or password.', 'error');
            form.classList.add('shake');
            setTimeout(() => form.classList.remove('shake'), 500);
        }
    });
}

// ── APP INITIALIZATION ──
function initApp() {
    renderDashboard();
    renderMenu();
    renderOrderBook();
    renderNotifications();
    if (Store.currentRole === 'admin') {
        renderAdminPanel();
    }
    initNavigation();
    initCart();
    initOrderTracking();
    initPayment();
    initSidebar();
}

// ── NAVIGATION ──
function initNavigation() {
    const navItems = $$('.nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;

            // Check admin access
            if (page === 'admin-panel' && Store.currentRole !== 'admin') {
                showToast('Admin access required.', 'error');
                return;
            }

            // Update active nav
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            // Show page
            $$('.page').forEach(p => p.classList.remove('active-page'));
            const targetPage = $(`#page-${page}`);
            if (targetPage) {
                targetPage.classList.add('active-page');
            }

            // Update title
            const titles = {
                'dashboard': 'Dashboard',
                'menu': 'Menu & Order',
                'order-book': 'Order Book',
                'order-tracking': 'Order Tracking',
                'payment': 'Payment',
                'admin-panel': 'Admin Panel'
            };
            $('#page-title').textContent = titles[page] || 'Dashboard';

            // Close mobile sidebar
            $('#sidebar').classList.remove('mobile-open');
        });
    });
}

function navigateToPage(pageName) {
    $$('.nav-item').forEach(n => n.classList.remove('active'));
    const targetNav = $(`.nav-item[data-page="${pageName}"]`);
    if (targetNav) targetNav.classList.add('active');

    $$('.page').forEach(p => p.classList.remove('active-page'));
    const targetPage = $(`#page-${pageName}`);
    if (targetPage) targetPage.classList.add('active-page');

    const titles = {
        'dashboard': 'Dashboard',
        'menu': 'Menu & Order',
        'order-book': 'Order Book',
        'order-tracking': 'Order Tracking',
        'payment': 'Payment',
        'admin-panel': 'Admin Panel'
    };
    $('#page-title').textContent = titles[pageName] || 'Dashboard';
}

// ── SIDEBAR ──
function initSidebar() {
    const sidebar = $('#sidebar');
    const toggle = $('#sidebar-toggle');
    const mobileBtn = $('#mobile-menu-btn');
    const logoutBtn = $('#logout-btn');

    toggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    mobileBtn.addEventListener('click', () => {
        sidebar.classList.toggle('mobile-open');
    });

    logoutBtn.addEventListener('click', () => {
        Store.currentUser = null;
        Store.currentRole = null;
        Store.cart = [];
        document.body.classList.remove('is-admin');

        $('#app-shell').classList.remove('active-screen');
        $('#login-screen').classList.add('active-screen');

        // Reset form
        $('#login-form').reset();

        showToast('Logged out successfully.', 'info');
    });
}

// ── DASHBOARD ──
function renderDashboard() {
    // Stats
    const totalOrders = Store.orders.length;
    const revenue = Store.orders.reduce((sum, o) => sum + o.total, 0);
    const pending = Store.orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;
    const completed = Store.orders.filter(o => o.status === 'delivered').length;

    $('#stat-total-orders').textContent = totalOrders;
    $('#stat-revenue').textContent = `₹${revenue.toLocaleString()}`;
    $('#stat-pending').textContent = pending;
    $('#stat-completed').textContent = completed;

    // Popular Items
    const popularContainer = $('#popular-items');
    const sorted = [...Store.menuItems].sort((a, b) => b.orders - a.orders).slice(0, 5);
    popularContainer.innerHTML = sorted.map(item => `
        <div class="popular-item">
            <div class="item-emoji">${item.emoji}</div>
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-orders">${item.orders} orders</div>
            </div>
            <div class="item-price">₹${item.price}</div>
        </div>
    `).join('');

    // Recent Orders
    const recentContainer = $('#recent-orders');
    const recent = [...Store.orders].sort((a, b) => b.time - a.time).slice(0, 5);
    recentContainer.innerHTML = recent.map(order => `
        <div class="recent-order">
            <span class="order-id">${order.id}</span>
            <span class="order-items-text">${order.items.map(i => i.name).join(', ')}</span>
            <span class="order-status-badge status-${order.status}">${order.status}</span>
        </div>
    `).join('');
}

// ── MENU ──
function renderMenu(filter = 'all', search = '') {
    const grid = $('#menu-grid');
    let items = Store.menuItems;

    if (filter !== 'all') {
        items = items.filter(i => i.category === filter);
    }

    if (search) {
        const q = search.toLowerCase();
        items = items.filter(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q));
    }

    grid.innerHTML = items.map((item, idx) => `
        <div class="menu-card" style="animation-delay: ${idx * 0.05}s">
            <div class="menu-card-top">
                ${item.emoji}
                ${item.tag ? `<span class="menu-tag">${item.tag}</span>` : ''}
            </div>
            <div class="menu-card-body">
                <h4>${item.name}</h4>
                <p class="menu-desc">${item.desc}</p>
                <div class="menu-card-footer">
                    <span class="menu-price">₹${item.price}</span>
                    <button class="btn-add-cart" data-id="${item.id}" title="Add to cart">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Add to cart event
    grid.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });

    // Category filters
    $$('.cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            $$('.cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.cat, $('#menu-search-input').value);
        });
    });

    // Search
    $('#menu-search-input').addEventListener('input', (e) => {
        const activeCat = $('.cat-btn.active')?.dataset.cat || 'all';
        renderMenu(activeCat, e.target.value);
    });
}

// ── CART ──
function initCart() {
    const cartBtn = $('#cart-btn');
    const cartDrawer = $('#cart-drawer');
    const cartOverlay = $('#cart-overlay');
    const closeCart = $('#close-cart');
    const checkoutBtn = $('#checkout-btn');

    cartBtn.addEventListener('click', () => {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('active');
    });

    const closeCartFn = () => {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('active');
    };

    closeCart.addEventListener('click', closeCartFn);
    cartOverlay.addEventListener('click', closeCartFn);

    checkoutBtn.addEventListener('click', () => {
        closeCartFn();
        navigateToPage('payment');
        renderPayment();
    });

    // Notification drawer
    const notifBtn = $('#notif-btn');
    const notifDrawer = $('#notif-drawer');
    const notifOverlay = $('#notif-overlay');
    const closeNotif = $('#close-notif');

    notifBtn.addEventListener('click', () => {
        notifDrawer.classList.add('open');
        notifOverlay.classList.add('active');
    });

    const closeNotifFn = () => {
        notifDrawer.classList.remove('open');
        notifOverlay.classList.remove('active');
    };

    closeNotif.addEventListener('click', closeNotifFn);
    notifOverlay.addEventListener('click', closeNotifFn);
}

function addToCart(itemId) {
    const item = Store.menuItems.find(i => i.id === itemId);
    if (!item) return;

    const existing = Store.cart.find(c => c.id === itemId);
    if (existing) {
        existing.qty++;
    } else {
        Store.cart.push({ ...item, qty: 1 });
    }

    updateCartUI();
    showToast(`${item.name} added to cart!`, 'success');
}

function removeFromCart(itemId) {
    Store.cart = Store.cart.filter(c => c.id !== itemId);
    updateCartUI();
}

function updateCartQty(itemId, delta) {
    const item = Store.cart.find(c => c.id === itemId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(itemId);
        return;
    }
    updateCartUI();
}

function updateCartUI() {
    const cartItems = $('#cart-items');
    const cartFooter = $('#cart-footer');
    const badge = $('#cart-badge');
    const totalEl = $('#cart-total');

    const totalItems = Store.cart.reduce((sum, c) => sum + c.qty, 0);
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';

    if (Store.cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';

    const total = Store.cart.reduce((sum, c) => sum + c.price * c.qty, 0);
    totalEl.textContent = `₹${total}`;

    cartItems.innerHTML = Store.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-emoji">${item.emoji}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price * item.qty}</div>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">−</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
}

// ── ORDER BOOK ──
function renderOrderBook(statusFilter = 'all') {
    const tbody = $('#order-table-body');
    const emptyState = $('#order-book-empty');

    let filtered = Store.orders;
    if (statusFilter !== 'all') {
        filtered = filtered.filter(o => o.status === statusFilter);
    }

    // Sort by time descending
    filtered = [...filtered].sort((a, b) => b.time - a.time);

    if (filtered.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    emptyState.style.display = 'none';

    tbody.innerHTML = filtered.map(order => `
        <tr>
            <td class="order-id-cell">${order.id}</td>
            <td>${order.items.map(i => `${i.name} x${i.qty}`).join(', ')}</td>
            <td>${order.customer}</td>
            <td>₹${order.total}</td>
            <td><span class="order-status-badge status-${order.status}">${order.status}</span></td>
            <td>${formatDate(order.time)}</td>
            <td class="admin-only">
                <div class="order-actions">
                    ${order.status === 'pending' ? `<button class="order-action-btn btn-prepare" onclick="updateOrderStatus('${order.id}', 'preparing')">Prepare</button>` : ''}
                    ${order.status === 'preparing' ? `<button class="order-action-btn btn-ready" onclick="updateOrderStatus('${order.id}', 'ready')">Ready</button>` : ''}
                    ${order.status === 'ready' ? `<button class="order-action-btn btn-deliver" onclick="updateOrderStatus('${order.id}', 'delivered')">Deliver</button>` : ''}
                    ${order.status === 'delivered' ? '<span style="color: var(--success); font-size:12px;"><i class="fas fa-check"></i> Done</span>' : ''}
                </div>
            </td>
        </tr>
    `).join('');

    // Filters
    $$('.ob-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            $$('.ob-filter').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderOrderBook(btn.dataset.status);
        });
    });
}

function updateOrderStatus(orderId, newStatus) {
    const order = Store.orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        renderOrderBook($('.ob-filter.active')?.dataset.status || 'all');
        renderDashboard();
        if (Store.currentRole === 'admin') renderAdminPanel();
        showToast(`Order ${orderId} updated to "${newStatus}".`, 'success');

        // Add notification
        Store.notifications.unshift({
            text: `Order ${orderId} is now ${newStatus}.`,
            time: 'Just now'
        });
        renderNotifications();
    }
}

// ── ORDER TRACKING ──
function initOrderTracking() {
    const trackBtn = $('#track-btn');
    const trackInput = $('#track-order-id');

    trackBtn.addEventListener('click', () => {
        const orderId = trackInput.value.trim().toUpperCase();
        trackOrder(orderId);
    });

    trackInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            const orderId = trackInput.value.trim().toUpperCase();
            trackOrder(orderId);
        }
    });
}

function trackOrder(orderId) {
    const result = $('#tracking-result');
    const notFound = $('#tracking-not-found');

    const order = Store.orders.find(o => o.id === orderId);

    if (!order) {
        result.style.display = 'none';
        notFound.style.display = 'block';
        return;
    }

    notFound.style.display = 'none';
    result.style.display = 'block';

    // Fill info
    $('#track-display-id').textContent = order.id;
    $('#track-display-items').textContent = order.items.map(i => `${i.name} x${i.qty}`).join(', ');
    $('#track-display-amount').textContent = `₹${order.total}`;

    // Timeline
    const statusMap = ['confirmed', 'preparing', 'ready', 'delivered'];
    const orderStatusMap = {
        'pending': 0,
        'preparing': 1,
        'ready': 2,
        'delivered': 3
    };

    const currentIndex = orderStatusMap[order.status] ?? 0;
    const steps = $$('.timeline-step');
    const timeBase = order.time;

    steps.forEach((step, idx) => {
        step.classList.remove('completed', 'active-step');
        const timeEl = step.querySelector('.step-time');

        if (idx < currentIndex) {
            step.classList.add('completed');
            const t = new Date(timeBase.getTime() + idx * 5 * 60000);
            timeEl.textContent = formatTime(t);
        } else if (idx === currentIndex) {
            step.classList.add('completed', 'active-step');
            const t = new Date(timeBase.getTime() + idx * 5 * 60000);
            timeEl.textContent = formatTime(t);
        } else {
            timeEl.textContent = 'Pending';
        }
    });
}

// ── PAYMENT ──
function initPayment() {
    const simulateBtn = $('#simulate-payment-btn');
    const goToTrackingBtn = $('#go-to-tracking-btn');

    simulateBtn.addEventListener('click', () => {
        if (Store.cart.length === 0) {
            showToast('Your cart is empty. Add items first!', 'warning');
            return;
        }
        processPayment();
    });

    goToTrackingBtn.addEventListener('click', () => {
        navigateToPage('order-tracking');
        const lastOrder = Store.orders[Store.orders.length - 1];
        if (lastOrder) {
            $('#track-order-id').value = lastOrder.id;
            trackOrder(lastOrder.id);
        }
    });
}

function renderPayment() {
    const paymentItems = $('#payment-items');
    const paymentTotal = $('#payment-total-amount');
    const successDiv = $('#payment-success');

    successDiv.style.display = 'none';

    if (Store.cart.length === 0) {
        paymentItems.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 20px;">No items in cart</p>';
        paymentTotal.textContent = '₹0';
    } else {
        const total = Store.cart.reduce((sum, c) => sum + c.price * c.qty, 0);
        paymentItems.innerHTML = Store.cart.map(item => `
            <div class="payment-item">
                <span class="payment-item-name">${item.emoji} ${item.name} <span class="payment-item-qty">x${item.qty}</span></span>
                <span class="payment-item-price">₹${item.price * item.qty}</span>
            </div>
        `).join('');
        paymentTotal.textContent = `₹${total}`;

        // Generate QR code
        generateQR(total);
    }
}

function generateQR(amount) {
    const canvas = $('#qr-canvas');
    const upiLink = `upi://pay?pa=ecanteen@upi&pn=E-Canteen&am=${amount}&cu=INR&tn=Order%20Payment`;

    if (typeof QRCode !== 'undefined') {
        QRCode.toCanvas(canvas, upiLink, {
            width: 176,
            margin: 0,
            color: {
                dark: '#1A1A2E',
                light: '#FFFFFF'
            }
        }, (error) => {
            if (error) {
                console.log('QR generation error:', error);
                // Fallback: draw placeholder
                drawPlaceholderQR(canvas);
            }
        });
    } else {
        drawPlaceholderQR(canvas);
    }
}

function drawPlaceholderQR(canvas) {
    canvas.width = 176;
    canvas.height = 176;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 176, 176);
    ctx.fillStyle = '#1A1A2E';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('QR Code', 88, 82);
    ctx.fillText('Scan to Pay', 88, 100);
}

function processPayment() {
    const total = Store.cart.reduce((sum, c) => sum + c.price * c.qty, 0);

    // Create order
    Store.orderCounter++;
    const newOrder = {
        id: `ORD-${String(Store.orderCounter).padStart(3, '0')}`,
        items: [...Store.cart],
        customer: Store.currentUser?.name || 'Guest',
        total,
        status: 'pending',
        time: new Date(),
        paid: true
    };

    Store.orders.push(newOrder);

    // Clear cart
    Store.cart = [];
    updateCartUI();

    // Show success
    const paymentSummary = $('.payment-summary');
    const paymentMethods = $('.payment-methods');
    const successDiv = $('#payment-success');

    paymentSummary.style.display = 'none';
    paymentMethods.style.display = 'none';
    successDiv.style.display = 'block';
    $('#payment-success-msg').textContent = `Order ${newOrder.id} has been placed successfully! Amount: ₹${total}`;

    // Update other views
    renderDashboard();
    renderOrderBook($('.ob-filter.active')?.dataset.status || 'all');
    if (Store.currentRole === 'admin') renderAdminPanel();

    // Add notification
    Store.notifications.unshift({
        text: `New order ${newOrder.id} placed — ₹${total}`,
        time: 'Just now'
    });
    renderNotifications();
    updateNotifBadge();

    showToast('Payment successful! Your order has been placed.', 'success');
}

// ── NOTIFICATIONS ──
function renderNotifications() {
    const list = $('#notif-list');
    list.innerHTML = Store.notifications.map(n => `
        <div class="notif-item">
            <div class="notif-text">${n.text}</div>
            <div class="notif-time">${n.time}</div>
        </div>
    `).join('');
}

function updateNotifBadge() {
    const badge = $('#notif-badge');
    badge.textContent = Math.min(Store.notifications.length, 9);
}

// ── ADMIN PANEL ──
function renderAdminPanel() {
    // Add item form
    const form = $('#add-item-form');
    form.onsubmit = (e) => {
        e.preventDefault();
        const name = $('#item-name').value.trim();
        const price = parseInt($('#item-price').value);
        const category = $('#item-category').value;
        const emoji = $('#item-emoji').value.trim();
        const desc = $('#item-desc').value.trim();

        if (!name || !price || !category || !emoji || !desc) {
            showToast('Please fill all fields.', 'warning');
            return;
        }

        const newItem = {
            id: Store.menuItems.length + 1 + Math.floor(Math.random() * 1000),
            name, price, category, emoji, desc,
            tag: 'New', orders: 0
        };

        Store.menuItems.push(newItem);
        renderMenu();
        form.reset();
        showToast(`"${name}" added to menu!`, 'success');
    };

    // Analytics chart
    renderAnalyticsChart();

    // Manage orders
    renderManageOrders();
}

function renderAnalyticsChart() {
    const chartBars = $('#chart-bars');
    const chartLabels = $('#chart-labels');

    const categories = ['snacks', 'meals', 'beverages', 'desserts'];
    const colors = ['#6C3CE1', '#10B981', '#F59E0B', '#EF4444'];
    const catNames = ['Snacks', 'Meals', 'Beverages', 'Desserts'];

    const data = categories.map(cat => {
        return Store.orders.reduce((sum, o) => {
            return sum + o.items.filter(i => i.category === cat).reduce((s, i) => s + i.qty, 0);
        }, 0);
    });

    const max = Math.max(...data, 1);

    chartBars.innerHTML = data.map((val, idx) => {
        const height = (val / max) * 100;
        return `
            <div class="chart-bar" style="height: ${Math.max(height, 5)}%; background: ${colors[idx]};">
                <span class="bar-val">${val}</span>
            </div>
        `;
    }).join('');

    chartLabels.innerHTML = catNames.map(name => `
        <div class="chart-label">${name}</div>
    `).join('');
}

function renderManageOrders() {
    const container = $('#manage-orders');
    const pendingOrders = Store.orders.filter(o => o.status !== 'delivered')
        .sort((a, b) => b.time - a.time);

    if (pendingOrders.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-check-circle"></i><p>All orders completed!</p></div>';
        return;
    }

    container.innerHTML = pendingOrders.map(order => `
        <div class="manage-order-item">
            <span class="mo-id">${order.id}</span>
            <span class="mo-items">${order.items.map(i => `${i.name} x${i.qty}`).join(', ')}</span>
            <span class="mo-status order-status-badge status-${order.status}">${order.status}</span>
            <div class="mo-actions">
                ${order.status === 'pending' ? `<button class="order-action-btn btn-prepare" onclick="updateOrderStatus('${order.id}', 'preparing')">Prepare</button>` : ''}
                ${order.status === 'preparing' ? `<button class="order-action-btn btn-ready" onclick="updateOrderStatus('${order.id}', 'ready')">Ready</button>` : ''}
                ${order.status === 'ready' ? `<button class="order-action-btn btn-deliver" onclick="updateOrderStatus('${order.id}', 'delivered')">Deliver</button>` : ''}
            </div>
        </div>
    `).join('');
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
    initLogin();
    updateNotifBadge();

    // Reset payment view when navigating to payment
    const paymentNav = document.querySelector('.nav-item[data-page="payment"]');
    if (paymentNav) {
        paymentNav.addEventListener('click', () => {
            const paymentSummary = document.querySelector('.payment-summary');
            const paymentMethods = document.querySelector('.payment-methods');
            const successDiv = document.getElementById('payment-success');
            if (paymentSummary) paymentSummary.style.display = '';
            if (paymentMethods) paymentMethods.style.display = '';
            if (successDiv) successDiv.style.display = 'none';
            renderPayment();
        });
    }
});
