// ===================================================================
// ملف: database.js
// هذه هي لوحة التحكم المركزية لموقعك بالكامل.
// قم بإدارة كل المحتوى من هنا: أضف متاجر، غير الأسعار، عدّل الأيقونات.
// ===================================================================

const DATABASE = {
    // الإعدادات العامة للمنصة
    settings: {
        appName: "قمة الضالع",
        contactNumber: "+967776721773",
        currency: "ريال",
        footer: {
            description: "منصتكم الأولى في الضالع، نقدم وصولاً سهلاً وسريعاً لأفضل المتاجر والمطاعم مع خدمة توصيل لا مثيل لها.",
            credits: {
                designerProgrammer: "محمد عبدوه الجيلاني",
                ideaBy: "الدكتور طه المنصوب"
            },
            copyrightText: "جميع الحقوق محفوظة."
        },
        sidebarLinks: [
            { text: "الصفحة الرئيسية", href: "#", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>' },
            { text: "تتبع طلبك", href: "#", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>' },
            { text: "عن المنصة", href: "#", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>' },
            { text: "انضم كشريك", href: "#", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>' }
        ]
    },

    // جدول: الأقسام (Categories)
    categories: [
        { id: "cat1", name: "مطاعم", iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21h20M7 21v-2a5 5 0 0 1 5-5v0a5 5 0 0 1 5 5v2"/><path d="M12 4v2"/><path d="M12 14v-2"/><path d="M7 2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z"/></svg>' },
        { id: "cat2", name: "بقالات", iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 11 4-7"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="M3 11v10h18V11"/><path d="M12 11v10"/><path d="M8 11v10"/><path d="M16 11v10"/></svg>' },
        { id: "cat3", name: "صيدليات", iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M8 6h8"/><path d="m8 12 8 8"/><path d="m16 12-8 8"/></svg>' },
        { id: "cat4", name: "مخابز", iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11v1a8 8 0 0 1-8 8H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5"/><path d="M13 11a4 4 0 1 1 8 0v-1"/><path d="M18.5 7.5a1.5 1.5 0 0 1-3 0V6a1.5 1.5 0 0 1 3 0Z"/></svg>' }
    ],

    // جدول: المتاجر (Stores)
    stores: [
        { id: "store1", categoryId: "cat1", name: "مطعم الكبسة الملكية", description: "مأكولات يمنية أصيلة", coverImage: "https://via.placeholder.com/400x180.png?text=مندي" },
        { id: "store2", categoryId: "cat1", name: "برجر فيول", description: "برجر وساندويتشات عالمية", coverImage: "https://via.placeholder.com/400x180.png?text=برجر" },
        { id: "store3", categoryId: "cat2", name: "سوبرماركت المدينة", description: "كل احتياجات منزلك", coverImage: "https://via.placeholder.com/400x180.png?text=بقالة" },
        { id: "store4", categoryId: "cat2", name: "مركز الضالع التجاري", description: "جملة وتجزئة", coverImage: "https://via.placeholder.com/400x180.png?text=مركز+تجاري" },
        { id: "store5", categoryId: "cat3", name: "صيدلية الشفاء", description: "عناية طبية متكاملة", coverImage: "https://via.placeholder.com/400x180.png?text=صيدلية" },
        { id: "store6", categoryId: "cat3", name: "صيدلية دواءكم", description: "متوفر 24 ساعة", coverImage: "https://via.placeholder.com/400x180.png?text=دواء" },
        { id: "store7", categoryId: "cat4", name: "مخبز التنور الحديث", description: "خبز طازج يومياً", coverImage: "https://via.placeholder.com/400x180.png?text=خبز" },
        { id: "store8", categoryId: "cat4", name: "فرن وفطائر الأصالة", description: "معجنات وفطائر متنوعة", coverImage: "https://via.placeholder.com/400x180.png?text=فطائر" }
    ],

    // جدول: المنتجات (Products)
    products: [
        { storeId: "store1", name: "مندي دجاج", description: "نصف دجاجة مندي مع أرز فاخر", price: "2500" },
        { storeId: "store1", name: "مظبي لحم", description: "لحم طازج مشوي على الحجر", price: "4000" },
        { storeId: "store2", name: "برجر لحم كلاسيك", description: "شريحة لحم طازج مع الجبنة والخس", price: "1800" },
        { storeId: "store2", name: "دبل تشيز برجر", description: "شريحتان من اللحم مع جبنة مضاعفة", price: "2800" },
        { storeId: "store3", name: "زيت طبخ (1 لتر)", description: "زيت نباتي نقي", price: "1500" },
        { storeId: "store3", name: "أرز بسمتي (5 كجم)", description: "أرز هندي حبة طويلة", price: "5500" },
        { storeId: "store4", name: "حليب سائل (1 لتر)", description: "حليب كامل الدسم", price: "800" },
        { storeId: "store4", name: "سكر (2 كجم)", description: "سكر ناعم عالي الجودة", price: "1200" },
        { storeId: "store5", name: "بنادول اكسترا", description: "مسكن للألم والصداع", price: "500" },
        { storeId: "store5", name: "فيتامين سي فوار", description: "لتعزيز المناعة", price: "700" },
        { storeId: "store6", name: "كريم مرطب للبشرة", description: "للعناية اليومية بالبشرة", price: "1500" },
        { storeId: "store6", name: "شريط قياس السكر", description: "علبة تحتوي على 50 شريط", price: "3000" },
        { storeId: "store7", name: "خبز روتي", description: "كيس يحتوي على 10 حبات", price: "500" },
        { storeId: "store7", name: "كدم (خبز يمني)", description: "خبز الذرة التقليدي", price: "200" },
        { storeId: "store8", name: "فطيرة جبن سائل", description: "فطيرة طازجة بالجبن السائل", price: "400" },
        { storeId: "store8", name: "خبز صمون", description: "كيس يحتوي على 6 حبات", price: "300" }
    ]
};