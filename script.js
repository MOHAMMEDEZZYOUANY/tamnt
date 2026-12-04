const WHATSAPP_NUMBER = "212600000000";
const ADMIN_PASSWORD = "change-me-1234";

const properties = [
  {
    id: 1,
    title: "أرض فلاحية بموقع مميز",
    city: "agadir",
    location: "أكادير",
    type: "farm",
    area: 5000,
    price: 450000,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
    description: "أرض فلاحية بمساحة 5000 متر مربع، مناسبة للاستثمار الفلاحي."
  },
  {
    id: 2,
    title: "أرض سكنية في آيت ملول",
    city: "ait",
    location: "آيت ملول",
    type: "res",
    area: 300,
    price: 380000,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
    description: "أرض سكنية مناسبة لبناء منزل أو مشروع سكني."
  },
  {
    id: 3,
    title: "محل تجاري بتارودانت",
    city: "taroudant",
    location: "تارودانت",
    type: "commercial",
    area: 120,
    price: 650000,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
    description: "محل تجاري بموقع مناسب للأنشطة التجارية."
  },
  {
    id: 4,
    title: "فيلا عصرية بأكادير",
    city: "agadir",
    location: "أكادير",
    type: "villa",
    area: 450,
    price: 1800000,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
    description: "فيلا عصرية بمساحة واسعة وتصميم أنيق."
  },
  {
    id: 5,
    title: "أرض فلاحية باشتوكة",
    city: "chtouka",
    location: "اشتوكة آيت باها",
    type: "farm",
    area: 10000,
    price: 950000,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
    description: "أرض فلاحية مناسبة للمشاريع والاستثمار."
  },
  {
    id: 6,
    title: "أرض سكنية بتيزنيت",
    city: "tiznit",
    location: "تيزنيت",
    type: "res",
    area: 250,
    price: 280000,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
    description: "قطعة أرض سكنية بمساحة مناسبة."
  }
];

const $ = id => document.getElementById(id);

let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
let leads = JSON.parse(localStorage.getItem("soussLeads") || "[]");
let currentType = "all";

// عرض الثمن
function money(price) {
  return new Intl.NumberFormat("fr-MA").format(price) + " DH";
}

// أسماء الأنواع
function typeName(type) {
  const names = {
    farm: "أرض فلاحية",
    res: "أرض سكنية",
    commercial: "عقار تجاري",
    villa: "دار / فيلا"
  };
  return names[type] || type;
}

// عرض العقارات
function renderProperties() {
  const type = $("type").value;
  const city = $("city").value;
  const budget = $("budget").value;
  const sort = $("sort").value;

  let result = properties.filter(p => {
    if (type !== "all" && p.type !== type) return false;
    if (city !== "all" && p.city !== city) return false;

    if (budget === "low" && p.price >= 500000) return false;
    if (budget === "mid" && (p.price < 500000 || p.price > 1000000)) return false;
    if (budget === "high" && p.price <= 1000000) return false;

    return true;
  });

  if (currentType !== "all") {
    result = result.filter(p => p.type === currentType);
  }

  if (sort === "asc") result.sort((a,b) => a.price-b.price);
  if (sort === "desc") result.sort((a,b) => b.price-a.price);
  if (sort === "area") result.sort((a,b) => b.area-a.area);

  $("count").textContent = result.length + " عقارات متوفرة";

  $("cards").innerHTML = result.map(p => `
    <article class="card">
      <div class="photo">
        <img src="${p.image}" alt="${p.title}">
        <span class="tag">${typeName(p.type)}</span>
        <button class="heart" onclick="toggleFavorite(${p.id})">
          ${favorites.includes(p.id) ? "♥" : "♡"}
        </button>
      </div>
      <div class="cardbody">
        <span class="loc">⌖ ${p.location}</span>
        <h3>${p.title}</h3>
        <div class="specs">
          <span>▦ ${p.area} م²</span>
          <span>نوع: ${typeName(p.type)}</span>
        </div>
        <div class="cardfoot">
          <span class="price">${money(p.price)}</span>
          <button class="details" onclick="showDetails(${p.id})">
            التفاصيل ←
          </button>
        </div>
      </div>
    </article>
  `).join("");

  $("empty").hidden = result.length !== 0;
}

// البحث والفلاتر
$("searchForm").addEventListener("submit", e => {
  e.preventDefault();
  renderProperties();
  $("listings").scrollIntoView({behavior:"smooth"});
});

$("type").addEventListener("change", renderProperties);
$("city").addEventListener("change", renderProperties);
$("budget").addEventListener("change", renderProperties);
$("sort").addEventListener("change", renderProperties);

// أزرار أنواع العقارات
$("tabs").addEventListener("click", e => {
  const button = e.target.closest("button[data-type]");
  if (!button) return;

  currentType = button.dataset.type;

  document.querySelectorAll("#tabs button").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
  $("type").value = "all";
  renderProperties();
});

// مسح الفلاتر
$("reset").addEventListener("click", () => {
  $("type").value = "all";
  $("city").value = "all";
  $("budget").value = "all";
  $("sort").value = "featured";
  currentType = "all";

  document.querySelectorAll("#tabs button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.type === "all");
  });

  renderProperties();
});

// المفضلة
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(x => x !== id);
  } else {
    favorites.push(id);
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));
  renderProperties();
}

// تفاصيل العقار
function showDetails(id) {
  const p = properties.find(x => x.id === id);
  if (!p) return;

  $("detail").innerHTML = `
    <img class="detailimg" src="${p.image}" alt="${p.title}">
    <div class="detailbody">
      <span class="loc">${p.location} · ${typeName(p.type)}</span>
      <h2>${p.title}</h2>
      <p>${p.description}</p>
      <div class="facts">
        <span>المساحة: ${p.area} م²</span>
        <span>الثمن: ${money(p.price)}</span>
      </div>
      <br>
      <button class="btn green" onclick="contactProperty(${p.id})">
        استفسر عن العقار عبر واتساب
      </button>
    </div>
  `;

  $("modal").classList.add("open");
}

$("close").addEventListener("click", () => {
  $("modal").classList.remove("open");
});

$("modal").addEventListener("click", e => {
  if (e.target.dataset.close === "1") {
    $("modal").classList.remove("open");
  }
});

// التواصل بخصوص عقار
function contactProperty(id) {
  const p = properties.find(x => x.id === id);
  const message = `السلام عليكم، أريد الاستفسار عن العقار: ${p.title}، المدينة: ${p.location}، الثمن: ${money(p.price)}`;
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
}

// إرسال طلب الزبون
$("contactForm").addEventListener("submit", e => {
  e.preventDefault();

  const lead = {
    id: Date.now(),
    name: $("name").value.trim(),
    phone: $("phone").value.trim(),
    city: $("leadCity").value,
    type: $("leadType").value,
    budget: $("leadBudget").value,
    area: $("leadArea").value,
    subject: $("subject").value,
    message: $("message").value,
    date: new Date().toLocaleString("fr-MA"),
    status: "جديد"
  };

  if (!lead.name || !lead.phone) {
    alert("المرجو إدخال الاسم ورقم الهاتف");
    return;
  }

  leads.push(lead);
  localStorage.setItem("soussLeads", JSON.stringify(leads));

  const text = `
طلب جديد من موقع سوس قابضة

الاسم: ${lead.name}
الهاتف: ${lead.phone}
المدينة: ${lead.city}
نوع العقار: ${lead.type}
الميزانية: ${lead.budget || "غير محددة"}
المساحة: ${lead.area || "غير محددة"}
الموضوع: ${lead.subject}

الرسالة:
${lead.message}
`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
    "_blank"
  );

  alert("تم حفظ الطلب. أكمل الإرسال من واتساب.");
  $("contactForm").reset();
});

// قائمة الهاتف
$("menu").addEventListener("click", () => {
  $("nav").classList.toggle("show");
});

document.querySelectorAll("#nav a").forEach(a => {
  a.addEventListener("click", () => $("nav").classList.remove("show"));
});

// السنة الحالية
$("year").textContent = new Date().getFullYear();

// لوحة الإدارة
$("adminOpen").addEventListener("click", () => {
  $("adminModal").classList.add("open");
  $("adminModal").setAttribute("aria-hidden", "false");
});

function closeAdmin() {
  $("adminModal").classList.remove("open");
  $("adminModal").setAttribute("aria-hidden", "true");
}

$("adminClose").addEventListener("click", closeAdmin);

$("adminModal").addEventListener("click", e => {
  if (e.target.dataset.adminClose === "1") closeAdmin();
});

$("adminLoginBtn").addEventListener("click", () => {
  if ($("adminPassword").value !== ADMIN_PASSWORD) {
    alert("كلمة المرور غير صحيحة");
    return;
  }

  $("adminLogin").hidden = true;
  $("adminContent").hidden = false;
  renderLeads();
});

// عرض الزبائن
function renderLeads() {
  const search = $("leadSearch").value.toLowerCase();

  const filtered = leads.filter(l =>
    l.name.toLowerCase().includes(search) ||
    l.phone.includes(search)
  );

  $("leadStats").innerHTML = `
    <div class="stat"><b>${leads.length}</b><span>كل الطلبات</span></div>
    <div class="stat"><b>${leads.filter(l => l.status === "جديد").length}</b><span>طلبات جديدة</span></div>
    <div class="stat"><b>${leads.filter(l => l.status === "تم التواصل").length}</b><span>تم التواصل</span></div>
  `;

  $("leadTableWrap").innerHTML = `
    <table class="lead-table">
      <thead>
        <tr>
          <th>الاسم</th>
          <th>الهاتف</th>
          <th>المدينة</th>
          <th>الحالة</th>
          <th>حذف</th>
        </tr>
      </thead>
      <tbody>
        ${filtered.map(l => `
          <tr>
            <td>${l.name}</td>
            <td dir="ltr">${l.phone}</td>
            <td>${l.city}</td>
            <td>
              <select onchange="changeStatus(${l.id},this.value)">
                <option ${l.status === "جديد" ? "selected" : ""}>جديد</option>
                <option ${l.status === "تم التواصل" ? "selected" : ""}>تم التواصل</option>
                <option ${l.status === "مكتمل" ? "selected" : ""}>مكتمل</option>
              </select>
            </td>
            <td>
              <button class="delete-lead" onclick="deleteLead(${l.id})">حذف</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

$("leadSearch").addEventListener("input", renderLeads);

// تغيير حالة الزبون
function changeStatus(id, status) {
  leads = leads.map(l => l.id === id ? {...l, status} : l);
  localStorage.setItem("soussLeads", JSON.stringify(leads));
  renderLeads();
}

// حذف زبون
function deleteLead(id) {
  if (!confirm("واش متأكد من حذف هاد الطلب؟")) return;

  leads = leads.filter(l => l.id !== id);
  localStorage.setItem("soussLeads", JSON.stringify(leads));
  renderLeads();
}

// تصدير CSV
$("exportLeads").addEventListener("click", () => {
  if (!leads.length) {
    alert("ما كاين حتى طلب للتصدير");
    return;
  }

  const columns = [
    "الاسم", "الهاتف", "المدينة", "نوع العقار",
    "الميزانية", "المساحة", "الموضوع", "الرسالة", "التاريخ"
  ];

  const rows = leads.map(l => [
    l.name, l.phone, l.city, l.type,
    l.budget, l.area, l.subject, l.message, l.date
  ]);

  const csv = "\uFEFF" + [columns, ...rows]
    .map(row => row.map(v =>
      `"${String(v ?? "").replace(/"/g, '""')}"`
    ).join(";")).join("\n");

  const blob = new Blob([csv], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = "souss-holding-leads.csv";
  a.click();

  URL.revokeObjectURL(url);
});

// تشغيل الموقع
renderProperties();