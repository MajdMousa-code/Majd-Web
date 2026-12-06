// الإعدادات الافتراضية للمتجر
const defaultSettings = {
    siteTitle: "نـيـون ديجـيـتـال",
    heroTitle: "بوابتك السريعة لأفضل المنتجات والخدمات الرقمية",
    heroSubtitle: "اشتراكات، بطاقات شحن، وأدوات برمجية بتسليم فوري وأمان تام",
    noticeText: "",
    logoUrl: "",
    supportUrl: "",
    primaryColor: "#3b82f6",
    bgColor: "#0f172a",
    cardColor: "#1e293b"
};

// المنتجات الافتراضية
const defaultProducts = [
    { id: 1, name: "بطاقة شحن 10$ أمريكي", price: 10.50, desc: "كود رقمي أصلي يصل فوراً بعد قبول الطلب", icon: "💳" },
    { id: 2, name: "اشتراك تطبيقات بلس - سنة", price: 15.00, desc: "تفعيل فوري وآمن بدون جيلبريك مع ضمان", icon: "📱" },
    { id: 3, name: "حزمة تصاميم سوشيال ميديا", price: 8.00, desc: "أكثر من 100 قالب PSD جاهز للتعديل", icon: "🎨" },
    { id: 4, name: "مفتاح تفعيل ويندوز 11 برو", price: 12.00, desc: "مفتاح أصلي مدى الحياة يربط باللوحة الأم", icon: "🔑" }
];

function getSettings() {
    const stored = localStorage.getItem('store_settings');
    return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
}

function getProducts() {
    const stored = localStorage.getItem('store_products');
    if (!stored) {
        localStorage.setItem('store_products', JSON.stringify(defaultProducts));
        return defaultProducts;
    }
    return JSON.parse(stored);
}

function getOrders() {
    return JSON.parse(localStorage.getItem('store_orders')) || [];
}

// تطبيق الإعدادات (الألوان، اللوغو، النصوص، الملاحظات) على الصفحة
function applySiteSettings() {
    const settings = getSettings();

    // تطبيق الألوان على متغيرات CSS
    document.documentElement.style.setProperty('--primary', settings.primaryColor);
    document.documentElement.style.setProperty('--bg-dark', settings.bgColor);
    document.documentElement.style.setProperty('--bg-input', settings.bgColor);
    document.documentElement.style.setProperty('--bg-card', settings.cardColor);

    // تحديث النصوص في الصفحة الرئيسية
    const titleEl = document.getElementById('site-title-text');
    const heroTitleEl = document.getElementById('hero-title-text');
    const heroSubEl = document.getElementById('hero-subtitle-text');
    const noticeEl = document.getElementById('site-notice-bar');
    const logoContainer = document.getElementById('site-logo-container');

    if (titleEl) {
        titleEl.innerText = settings.siteTitle;
        document.title = settings.siteTitle;
    }
    if (heroTitleEl) heroTitleEl.innerText = settings.heroTitle;
    if (heroSubEl) heroSubEl.innerText = settings.heroSubtitle;

    // شريط الملاحظات
    if (noticeEl) {
        if (settings.noticeText && settings.noticeText.trim() !== "") {
            noticeEl.innerText = settings.noticeText;
            noticeEl.style.display = 'block';
        } else {
            noticeEl.style.display = 'none';
        }
    }

   // تحديث زر الدعم
    const supportBtn = document.getElementById('support-btn');
    if (supportBtn) {
        if (settings.supportUrl && settings.supportUrl.trim() !== "") {
            supportBtn.href = settings.supportUrl.trim();
            supportBtn.style.display = 'inline-block';
        } else {
            supportBtn.href = "#";
            supportBtn.style.display = 'none';
        }
    }

    // تحديث اللوغو
    if (logoContainer) {
        if (settings.logoUrl && settings.logoUrl.trim() !== "") {
            logoContainer.style.background = "transparent";
            logoContainer.style.padding = "0";
            logoContainer.innerHTML = `<img src="${settings.logoUrl}" alt="Logo">`;
        } else {
            logoContainer.style.background = "";
            logoContainer.style.padding = "";
            logoContainer.innerHTML = `
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                    <polyline points="2 17 12 22 22 17"></polyline>
                    <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
            `;
        }
    }
}

// ================= وظائف الصفحة الرئيسية =================

function renderStoreProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const products = getProducts();
    grid.innerHTML = products.map(prod => `
        <div class="product-card">
            <div>
                <div class="prod-icon">${prod.icon}</div>
                <h4 class="prod-title">${prod.name}</h4>
                <p class="prod-desc">${prod.desc}</p>
            </div>
            <div class="prod-footer">
                <span class="prod-price">$${parseFloat(prod.price).toFixed(2)}</span>
                <button class="btn btn-primary" onclick="openOrderModal(${prod.id})">اطلب الآن</button>
            </div>
        </div>
    `).join('');
}

function openOrderModal(productId) {
    const product = getProducts().find(p => p.id === productId);
    if (!product) return;

    document.getElementById('order-product-id').value = product.id;
    document.getElementById('selected-product-info').innerText = `${product.name} - السعر: $${parseFloat(product.price).toFixed(2)}`;
    document.getElementById('order-modal').style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

const orderForm = document.getElementById('order-form');
if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const productId = parseInt(document.getElementById('order-product-id').value);
        const product = getProducts().find(p => p.id === productId);
        
        const newOrder = {
            orderId: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
            productName: product.name,
            price: product.price,
            customerName: document.getElementById('customer-name').value,
            contact: document.getElementById('customer-contact').value,
            notes: document.getElementById('customer-notes').value || 'لا يوجد',
            status: 'pending',
            date: new Date().toLocaleString('ar-EG')
        };

        const orders = getOrders();
        orders.unshift(newOrder);
        localStorage.setItem('store_orders', JSON.stringify(orders));

        orderForm.reset();
        closeModal('order-modal');
        alert(`تم إرسال طلبك بنجاح! رقم الطلب: ${newOrder.orderId}\nطلبك الآن قيد الانتظار ومراجعة الإدارة.`);
    });
}

function openTrackModal() {
    const orders = getOrders();
    const list = document.getElementById('customer-orders-list');
    
    if (orders.length === 0) {
        list.innerHTML = '<p style="color: var(--text-muted); text-align:center;">لا توجد طلبات مسجلة حالياً.</p>';
    } else {
        list.innerHTML = orders.map(o => {
            let statusBadge = '';
            if (o.status === 'pending') statusBadge = '<span class="badge badge-pending">قيد الانتظار ⏳</span>';
            if (o.status === 'accepted') statusBadge = '<span class="badge badge-accepted">تم القبول ✅</span>';
            if (o.status === 'rejected') statusBadge = '<span class="badge badge-rejected">مرفوض ❌</span>';

            return `
                <div class="track-item">
                    <div>
                        <strong>${o.productName}</strong> <small>(${o.orderId})</small>
                        <div style="font-size:0.8rem; color:var(--text-muted);">${o.date}</div>
                    </div>
                    <div>${statusBadge}</div>
                </div>
            `;
        }).join('');
    }
    document.getElementById('track-modal').style.display = 'flex';
}

// ================= وظائف لوحة الأدمن =================

function loginAdmin() {
    const pass = document.getElementById('admin-password').value;
    if (pass === 'admin123') {
        sessionStorage.setItem('isAdmin', 'true');
        checkAdminAuth();
    } else {
        alert('كلمة المرور غير صحيحة!');
    }
}

function logoutAdmin() {
    sessionStorage.removeItem('isAdmin');
    location.reload();
}

function checkAdminAuth() {
    const loginScreen = document.getElementById('login-screen');
    const dashboard = document.getElementById('admin-dashboard');
    if (!loginScreen || !dashboard) return;

    if (sessionStorage.getItem('isAdmin') === 'true') {
        loginScreen.style.display = 'none';
        dashboard.style.display = 'block';
        renderAdminOrders();
        renderAdminProducts();
        loadSettingsIntoForm();
    }
}

function loadSettingsIntoForm() {
    const settings = getSettings();
    document.getElementById('set-support-url').value = settings.supportUrl || "";
    document.getElementById('set-site-title').value = settings.siteTitle;
    document.getElementById('set-hero-title').value = settings.heroTitle;
    document.getElementById('set-hero-subtitle').value = settings.heroSubtitle;
    document.getElementById('set-notice').value = settings.noticeText;
    document.getElementById('set-logo-url').value = settings.logoUrl.startsWith('data:image') ? '' : settings.logoUrl;
    document.getElementById('set-primary-color').value = settings.primaryColor;
    document.getElementById('set-bg-color').value = settings.bgColor;
    document.getElementById('set-card-color').value = settings.cardColor;
}

// حفظ إعدادات المتجر (مع دعم رفع صورة اللوغو كملف)
const settingsForm = document.getElementById('site-settings-form');
if (settingsForm) {
    settingsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const currentSettings = getSettings();
        const fileInput = document.getElementById('set-logo-file');
        const urlInput = document.getElementById('set-logo-url').value.trim();

        const saveSettingsData = (finalLogoUrl) => {
            const updatedSettings = {
                siteTitle: document.getElementById('set-site-title').value,
                heroTitle: document.getElementById('set-hero-title').value,
                heroSubtitle: document.getElementById('set-hero-subtitle').value,
                supportUrl: document.getElementById('set-support-url').value.trim(),
                noticeText: document.getElementById('set-notice').value,
                logoUrl: finalLogoUrl,
                primaryColor: document.getElementById('set-primary-color').value,
                bgColor: document.getElementById('set-bg-color').value,
                cardColor: document.getElementById('set-card-color').value
            };

            localStorage.setItem('store_settings', JSON.stringify(updatedSettings));
            applySiteSettings();
            alert('تم حفظ وتطبيق إعدادات المتجر بنجاح!');
        };

        // إذا تم رفع ملف صورة جديد من الجهاز
        if (fileInput.files && fileInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function(event) {
                saveSettingsData(event.target.result);
            };
            reader.readAsDataURL(fileInput.files[0]);
        } else if (urlInput !== "") {
            saveSettingsData(urlInput);
        } else {
            // الإبقاء على اللوغو المرفوع سابقاً إذا لم يُكتب رابط جديد، أو مسحه إذا أراد المستخدم
            saveSettingsData(currentSettings.logoUrl.startsWith('data:image') && urlInput === "" ? currentSettings.logoUrl : "");
        }
    });
}

function resetSiteSettings() {
    if (!confirm('هل تريد استعادة الألوان والنصوص واللوغو الافتراضي؟')) return;
    localStorage.removeItem('store_settings');
    applySiteSettings();
    loadSettingsIntoForm();
    alert('تمت استعادة الإعدادات الافتراضية.');
}

function renderAdminOrders() {
    const tbody = document.getElementById('admin-orders-body');
    const pendingCounter = document.getElementById('pending-count');
    if (!tbody) return;

    const orders = getOrders();
    const pendingCount = orders.filter(o => o.status === 'pending').length;
    pendingCounter.innerText = pendingCount;

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">لا توجد طلبات حتى الآن</td></tr>';
        return;
    }

    tbody.innerHTML = orders.map((order, index) => {
        let statusHtml = '';
        let actionsHtml = '';

        if (order.status === 'pending') {
            statusHtml = '<span class="badge badge-pending">قيد الانتظار</span>';
            actionsHtml = `
                <button class="btn btn-success" onclick="updateOrderStatus(${index}, 'accepted')">قبول</button>
                <button class="btn btn-danger" onclick="updateOrderStatus(${index}, 'rejected')">رفض</button>
            `;
        } else if (order.status === 'accepted') {
            statusHtml = '<span class="badge badge-accepted">مقبول</span>';
            actionsHtml = '<span style="color:var(--text-muted); font-size:0.85rem;">تمت المعالجة</span>';
        } else {
            statusHtml = '<span class="badge badge-rejected">مرفوض</span>';
            actionsHtml = '<span style="color:var(--text-muted); font-size:0.85rem;">تمت المعالجة</span>';
        }

        return `
            <tr>
                <td><strong>${order.orderId}</strong></td>
                <td>${order.productName}<br><small style="color:var(--success)">$${order.price}</small></td>
                <td>${order.customerName}</td>
                <td>${order.contact}<br><small style="color:var(--text-muted)">ملاحظة: ${order.notes}</small></td>
                <td>${statusHtml}</td>
                <td>${actionsHtml}</td>
            </tr>
        `;
    }).join('');
}

function updateOrderStatus(index, newStatus) {
    const orders = getOrders();
    orders[index].status = newStatus;
    localStorage.setItem('store_orders', JSON.stringify(orders));
    renderAdminOrders();
}

const addProdForm = document.getElementById('add-product-form');
if (addProdForm) {
    addProdForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const products = getProducts();
        const newProd = {
            id: Date.now(),
            name: document.getElementById('prod-name').value,
            price: parseFloat(document.getElementById('prod-price').value),
            desc: document.getElementById('prod-desc').value,
            icon: document.getElementById('prod-icon').value || '💎'
        };
        products.push(newProd);
        localStorage.setItem('store_products', JSON.stringify(products));
        addProdForm.reset();
        renderAdminProducts();
        alert('تمت إضافة المنتج بنجاح!');
    });
}

function renderAdminProducts() {
    const list = document.getElementById('admin-products-list');
    if (!list) return;

    const products = getProducts();
    list.innerHTML = products.map(prod => `
        <div class="admin-prod-item">
            <div>
                <span>${prod.icon}</span> <strong>${prod.name}</strong> - <span style="color:var(--success)">$${prod.price}</span>
            </div>
            <button class="btn btn-danger" onclick="deleteProduct(${prod.id})">حذف</button>
        </div>
    `).join('');
}

function deleteProduct(id) {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    const products = getProducts().filter(p => p.id !== id);
    localStorage.setItem('store_products', JSON.stringify(products));
    renderAdminProducts();
}

// المزامنة الفورية بين التبويبات
window.addEventListener('storage', (event) => {
    if (event.key === 'store_products') {
        renderStoreProducts();
        renderAdminProducts();
    }
    if (event.key === 'store_orders') {
        renderAdminOrders();
    }
    if (event.key === 'store_settings') {
        applySiteSettings();
    }
});

// التشغيل عند فتح الصفحة
document.addEventListener('DOMContentLoaded', () => {
    applySiteSettings();
    renderStoreProducts();
    checkAdminAuth();
});


 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getDatabase } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBl1huhv0SzpOa6WVfQyu11CN8MYKEOgt8",
    authDomain: "majd-web-60b8d.firebaseapp.com",
    databaseURL: "https://majd-web-60b8d-default-rtdb.firebaseio.com",
    projectId: "majd-web-60b8d",
    storageBucket: "majd-web-60b8d.firebasestorage.app",
    messagingSenderId: "744850012832",
    appId: "1:744850012832:web:7ff6de64ea030612eee7c5"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const database = getDatabase(app);


  export { database };
