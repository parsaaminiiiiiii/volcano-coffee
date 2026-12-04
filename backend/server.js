
const express = require("express");
const cors = require("cors");
const crypto = require("crypto");

const app = express();

// آدرس‌های مجاز سایت
const allowedOrigins = [
    "https://parsaaminiiiiiii.github.io",
    "https://volcano-coffee.volcanocoffee.workers.dev"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json({ limit: "1mb" }));

const orders = [];

// قیمت محصولات
const menuItems = {
    "اسپرسو سینگل": 95000,
    "اسپرسو دبل": 110000,
    "آمریکانو": 135000,
    "لاته": 170000,
    "لاته طعم دار": 190000,
    "کارامل ماکیاتو": 190000,
    "موکا": 200000,
    "موکا نارگیل": 220000,
    "موکا فندقی": 220000,
    "کاپوچینو": 170000,
    "کاپوچینو طعم دار": 190000,
    "کورتادو": 165000,
    "شیر نساکافه": 180000,
    "فرانسه": 150000,
    "دمی تجاری": 220000,
    "دمی تخصصی": 250000,
    "آیس آمریکانو": 145000,
    "آیس لاته": 180000,
    "آیس لاته طعم دار": 200000,
    "آیس موکا": 210000,
    "آیس موکا نارگیل": 230000,
    "آیس موکا فندوق": 230000,
    "کلد برو": 160000,
    "کلد برو شیر": 220000,
    "تونیک کلد برو": 180000,
    "هایپ کلد برو": 250000,
    "دالگونا": 180000,
    "کوک اسپرسو": 180000,
    "هایپ اسپرسو": 220000,
    "چای": 95000,
    "ماسالا": 180000,
    "کرک": 180000,
    "پسته زعفران": 190000,
    "هات چاکلت": 200000,
    "هات چاکلت بادام زمینی": 210000,
    "دمنوش": 95000,
    "آفوگاتو": 160000,
    "بادوم زمینی": 240000,
    "شیک نوتلا": 250000,
    "شیک نارگیل": 270000,
    "شیک قهوه دارچین": 290000,
    "شیک موکا": 350000,
    "شیک پسته": 350000,
    "کوکی": 100000,
    "پروتئین بار _ فیت بار": 100000,
    "کیک شکلات": 200000,
    "کیک موز و کارامل": 200000,
    "کیک توت فرنگی": 200000,
    "تیرامیسو": 180000,
    "چیز کیک انبه": 250000,
    "چیز کیک توت فرنگی": 250000,
    "چیز کیک شکلاتی": 250000,
    "کیک سه شیر": 210000
};

// صفحه اصلی
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Volcano Coffee Backend is running ☕🔥"
    });
});

// بررسی وضعیت سرور
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        status: "online"
    });
});

// ثبت سفارش
app.post("/api/orders", (req, res) => {
    try {
        const {
            customerName,
            customerPhone,
            customerNote,
            items
        } = req.body;

        if (
            typeof customerName !== "string" ||
            !customerName.trim() ||
            typeof customerPhone !== "string" ||
            !customerPhone.trim() ||
            !Array.isArray(items) ||
            items.length === 0 ||
            items.length > 50
        ) {
            return res.status(400).json({
                success: false,
                message: "اطلاعات سفارش ناقص یا نامعتبر است."
            });
        }

        let total = 0;
        const validatedItems = [];

        for (const item of items) {
            const name = String(item.name || "").trim();
            const quantity = Number(item.quantity);
            const price = menuItems[name];

            if (
                !Object.prototype.hasOwnProperty.call(menuItems, name) ||
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                quantity > 50
            ) {
                return res.status(400).json({
                    success: false,
                    message: `اطلاعات محصول نامعتبر است: ${name}`
                });
            }

            total += price * quantity;

            validatedItems.push({
                name,
                price,
                quantity
            });
        }

        const order = {
            orderId:
                "VC-" +
                crypto.randomBytes(4).toString("hex").toUpperCase(),

            customerName: customerName.trim(),
            customerPhone: customerPhone.trim(),
            customerNote: String(customerNote || "").trim(),

            items: validatedItems,
            total,

            paymentStatus: "pending",
            orderStatus: "registered",

            createdAt: new Date().toISOString()
        };

        orders.push(order);

        console.log("New order registered:", order.orderId);

        return res.status(201).json({
            success: true,
            message: "سفارش با موفقیت ثبت شد.",
            order
        });

    } catch (error) {
        console.error("Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "خطا در ثبت سفارش."
        });
    }
});

// مشاهده سفارش با شماره پیگیری
app.get("/api/orders/:orderId", (req, res) => {
    const order = orders.find(
        item => item.orderId === req.params.orderId
    );

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "سفارش پیدا نشد."
        });
    }

    return res.json({
        success: true,
        order
    });
});

// تعداد سفارش‌های ثبت‌شده
app.get("/api/orders/count", (req, res) => {
    res.json({
        success: true,
        count: orders.length
    });
});

// اجرای سرور
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Volcano Coffee server running on port ${PORT}`);
});

