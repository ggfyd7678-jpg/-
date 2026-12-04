
// =================================
// إعدادات الورشة
// =================================

// اكتب رقم واتساب صاحب الورشة هنا
// مثال: 201012345678
const WHATSAPP_NUMBER = "201032580249";

// بيانات الورشة
const WORKSHOP_PHONE = "201032580249";
const WORKSHOP_ADDRESS = "محله الزياد";
const WORKSHOP_HOURS = "يومياً من 11 صباحاً إلى 10 مساءً";


// =================================
// القائمة الرئيسية للموبايل
// =================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// =================================
// عرض بيانات الورشة
// =================================

document.getElementById("displayPhone").textContent = WORKSHOP_PHONE;
document.getElementById("displayAddress").textContent = WORKSHOP_ADDRESS;
document.getElementById("displayHours").textContent = WORKSHOP_HOURS;


// =================================
// تحديد أقل تاريخ للحجز
// =================================

const bookingDate = document.getElementById("bookingDate");

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localDate;


// =================================
// إرسال الحجز إلى واتساب
// =================================

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const car = document.getElementById("carType").value.trim();
    const model = document.getElementById("carModel").value.trim();
    const service = document.getElementById("serviceType").value;
    const date = document.getElementById("bookingDate").value;
    const problem = document.getElementById("problem").value.trim();

    // التأكد من صحة رقم العميل المصري
    const phonePattern = /^01[0125][0-9]{8}$/;

    if (!phonePattern.test(phone)) {
        alert('01xxxxxxxxx: من فضلك أدخل رقم هاتف مصري صحيح.');
        return;
    }

    // التأكد من إدخال البيانات الأساسية
    if (!name || !car || !service || !date) {
        alert("من فضلك أكمل جميع البيانات المطلوبة.");
        return;
    }

    // التأكد من إعداد رقم الورشة
    if (!/^20\d{10,11}$/.test(WHATSAPP_NUMBER)) {
        alert("رقم واتساب الورشة غير مضبوط. يرجى تعديله داخل ملف script.js.");
        return;
    }

    // تجهيز رسالة الحجز
    const message = `
🚗 *طلب حجز جديد - AutoCare Pro*

👤 اسم العميل: ${name}

📱 رقم العميل: ${phone}

🚘 نوع السيارة: ${car}

📅 موديل السيارة: ${model || "غير محدد"}

🔧 الخدمة المطلوبة: ${service}

🗓️ تاريخ الحجز: ${date}

📝 وصف المشكلة:
${problem || "لم يتم تحديد المشكلة"}

----------------------
يرجى تأكيد موعد الحجز.
`;

    // فتح واتساب برسالة جاهزة
    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});


// =================================
// زر واتساب العائم
// =================================

document.getElementById("whatsappButton").addEventListener("click", function(event) {

    event.preventDefault();

    if (!/^20\d{10,11}$/.test(WHATSAPP_NUMBER)) {
        alert("أضف رقم واتساب الورشة في ملف script.js أولاً.");
        return;
    }

    window.open(
        "https://wa.me/" + WHATSAPP_NUMBER,
        "_blank"
    );

});
