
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

// Diagnostic logging for receipt uploads: distinguishes browser/Worker delivery from Telegram failures.
app.use((req, res, next) => {
    if (req.method === "POST" && /\/api\/orders\/[^/]+\/receipt(?:\/chunk|\/complete)?$/.test(req.path)) {
        const startedAt = Date.now();
        console.log("Receipt request received:", req.path, "content-length:", req.headers["content-length"] || "unknown");
        res.on("finish", () => {
            console.log("Receipt request finished:", req.path, "status:", res.statusCode, "duration_ms:", Date.now() - startedAt);
        });
    }
    next();
});

app.use(express.json({ limit: "8mb" }));

const orders = [];

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

function escapeTelegramHtml(value) {
    return String(value ?? "").replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
}

async function sendTelegramMessage(message) {
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        console.warn("Telegram is not configured. Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.");
        return;
    }
    const response = await fetch("https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message, parse_mode: "HTML", disable_web_page_preview: true })
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.description || "Telegram sendMessage failed");
}

async function sendTelegramReceipt(order, receipt) {
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        throw new Error("تنظیمات اتصال تلگرام روی سرور کامل نیست.");
    }
    if (!receipt || typeof receipt.dataUrl !== "string") {
        throw new Error("فایل رسید روی سرور پیدا نشد.");
    }

    const match = receipt.dataUrl.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
    if (!match) throw new Error("فرمت رسید برای ارسال تلگرام معتبر نیست.");

    const buffer = Buffer.from(match[1], "base64");
    if (!buffer.length || buffer.length > 5 * 1024 * 1024) {
        throw new Error("حجم تصویر رسید معتبر نیست.");
    }

    const form = new FormData();
    form.append("chat_id", TELEGRAM_CHAT_ID);
    form.append("parse_mode", "HTML");
    form.append("caption", "🧾 <b>رسید پرداخت جدید</b>\nشماره سفارش: <code>" + escapeTelegramHtml(order.orderId) + "</code>\nمشتری: " + escapeTelegramHtml(order.customerName) + "\nمبلغ: " + Number(order.total).toLocaleString("en-US") + " تومان\nوضعیت: در انتظار بررسی مدیر");
    form.append("photo", new Blob([buffer], { type: "image/jpeg" }), "receipt.jpg");

    // ارسال عکس ممکن است روی ارتباطات کند بیشتر از ۲۵ ثانیه طول بکشد.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);
    try {
        console.log("Telegram sendPhoto started:", order.orderId, "bytes:", buffer.length);
        const response = await fetch("https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendPhoto", {
            method: "POST",
            body: form,
            signal: controller.signal
        });
        const responseText = await response.text();
        let result;
        try {
            result = JSON.parse(responseText);
        } catch {
            throw new Error("پاسخ نامعتبر از تلگرام (HTTP " + response.status + ").");
        }
        if (!response.ok || !result.ok) {
            console.error("Telegram sendPhoto API error:", order.orderId, "HTTP:", response.status, "description:", result.description || "unknown");
            throw new Error(result.description || "Telegram sendPhoto failed (HTTP " + response.status + ")");
        }
        console.log("Telegram sendPhoto succeeded:", order.orderId, "message_id:", result.result?.message_id);
        return result;
    } catch (error) {
        if (error.name === "AbortError") {
            throw new Error("ارسال عکس به تلگرام پس از ۹۰ ثانیه timeout شد.");
        }
        throw error;
    } finally {
        clearTimeout(timeout);
    }
}


// قیمت محصولات
const menuItems = {
    "اسپرسو سینگل": 110000,
    "اسپرسو دبل": 135000,
    "آمریکانو": 180000,
    "لاته": 220000,
    "لاته طعم دار": 250000,
    "کارامل ماکیاتو": 250000,
    "موکا": 280000,
    "موکا نارگیل": 290000,
    "موکا فندقی": 290000,
    "کاپوچینو": 220000,
    "کاپوچینو طعم دار": 250000,
    "کورتادو": 200000,
    "شیر نساکافه": 220000,
    "فرانسه": 190000,
    "دمی تجاری": 280000,
    "دمی تخصصی": 280000,
    "آیس آمریکانو": 200000,
    "آیس لاته": 240000,
    "آیس لاته طعم دار": 270000,
    "آیس موکا": 300000,
    "آیس موکا نارگیل": 310000,
    "آیس موکا فندوق": 310000,
    "کلد برو": 160000,
    "کلد برو شیر": 220000,
    "تونیک کلد برو": 180000,
    "هایپ کلد برو": 250000,
    "دالگونا": 180000,
    "کوک اسپرسو": 180000,
    "هایپ اسپرسو": 220000,
    "چای": 110000,
    "ماسالا": 240000,
    "کرک": 240000,
    "پسته زعفران": 270000,
    "هات چاکلت": 270000,
    "هات چاکلت بادام زمینی": 290000,
    "دمنوش": 130000,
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

            paymentStatus: "awaiting_receipt",
            orderStatus: "registered",

            createdAt: new Date().toISOString()
        };

        orders.push(order);

        console.log("New order registered:", order.orderId);
        const telegramText = [
            "🛎️ <b>سفارش جدید Volcano Coffee</b>",
            "",
            "شماره سفارش: <code>" + escapeTelegramHtml(order.orderId) + "</code>",
            "نام مشتری: " + escapeTelegramHtml(order.customerName),
            "شماره تماس: " + escapeTelegramHtml(order.customerPhone),
            "",
            "<b>اقلام سفارش:</b>",
            ...order.items.map(item => "• " + escapeTelegramHtml(item.name) + " × " + item.quantity + " — " + (item.price * item.quantity).toLocaleString("en-US") + " تومان"),
            "",
            "💰 <b>مبلغ کل: " + order.total.toLocaleString("en-US") + " تومان</b>",
            "توضیحات: " + escapeTelegramHtml(order.customerNote || "ندارد"),
            "💳 وضعیت پرداخت: در انتظار واریز و ارسال رسید"
        ].join("\n");
        sendTelegramMessage(telegramText).catch(error => console.error("Telegram order notification failed:", error.message));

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


// دریافت تکه‌های کوچک تصویر رسید؛ این روش از ارسال یک بدنه بزرگ جلوگیری می‌کند.
const receiptUploads = new Map();

app.post("/api/orders/:orderId/receipt/chunk", (req, res) => {
    const orderId = req.params.orderId;
    const order = orders.find(item => item.orderId === orderId);
    if (!order) return res.status(404).json({ success: false, message: "سفارش پیدا نشد." });
    if (order.receiptSentAt) return res.status(409).json({ success: false, message: "رسید این سفارش قبلاً ارسال شده است." });

    const { chunkIndex, totalChunks, chunk, fileName } = req.body || {};
    if (!Number.isInteger(chunkIndex) || !Number.isInteger(totalChunks) ||
        totalChunks < 1 || totalChunks > 40 || chunkIndex < 0 ||
        chunkIndex >= totalChunks || typeof chunk !== "string" ||
        chunk.length < 1 || chunk.length > 180 * 1024 ||
        !/^[A-Za-z0-9+/=]+$/.test(chunk)) {
        return res.status(400).json({ success: false, message: "بخش ارسالی تصویر معتبر نیست." });
    }

    let upload = receiptUploads.get(orderId);
    if (!upload) {
        upload = { totalChunks, chunks: new Array(totalChunks), fileName: String(fileName || "receipt.jpg").slice(0, 120) };
        receiptUploads.set(orderId, upload);
    }
    if (upload.totalChunks !== totalChunks) {
        return res.status(409).json({ success: false, message: "تعداد بخش‌های تصویر با درخواست قبلی مطابقت ندارد." });
    }

    upload.chunks[chunkIndex] = chunk;
    return res.json({ success: true, received: chunkIndex + 1, totalChunks });
});

app.post("/api/orders/:orderId/receipt/complete", async (req, res) => {
    const orderId = req.params.orderId;
    const order = orders.find(item => item.orderId === orderId);
    if (!order) return res.status(404).json({ success: false, message: "سفارش پیدا نشد." });
    if (order.receiptSentAt) {
        return res.status(200).json({ success: true, message: "رسید این سفارش قبلاً با موفقیت ارسال شده است.", orderId, paymentStatus: order.paymentStatus });
    }

    const upload = receiptUploads.get(orderId);
    const { totalChunks, fileName, mimeType } = req.body || {};
    if (!upload || totalChunks !== upload.totalChunks || upload.chunks.some(chunk => typeof chunk !== "string")) {
        return res.status(400).json({ success: false, message: "آپلود تصویر کامل نشده است؛ دوباره تلاش کنید." });
    }

    const base64 = upload.chunks.join("");
    const sizeBytes = Math.floor(base64.length * 3 / 4);
    if (sizeBytes < 1 || sizeBytes > 5 * 1024 * 1024 || mimeType !== "image/jpeg") {
        return res.status(413).json({ success: false, message: "حجم یا فرمت رسید معتبر نیست." });
    }

    order.receipt = {
        fileName: String(fileName || upload.fileName || "receipt.jpg").slice(0, 120),
        mimeType: "image/jpeg",
        dataUrl: "data:image/jpeg;base64," + base64,
        uploadedAt: new Date().toISOString()
    };

    try {
        console.log("Sending chunked payment receipt to Telegram:", orderId, "chunks:", totalChunks);
        await sendTelegramReceipt(order, order.receipt);
        order.receiptSentAt = new Date().toISOString();
        order.paymentStatus = "receipt_submitted";
        receiptUploads.delete(orderId);
        console.log("Chunked payment receipt sent to Telegram:", orderId);
        return res.status(201).json({ success: true, message: "رسید با موفقیت به تلگرام ارسال شد.", orderId, paymentStatus: order.paymentStatus });
    } catch (error) {
        console.error("Chunked Telegram receipt notification failed:", orderId, error.message);
        return res.status(502).json({
            success: false,
            message: "ارسال عکس به تلگرام ناموفق بود: " + error.message + " برای تلاش مجدد، دوباره همین رسید را ارسال کنید."
        });
    }
});

 // ثبت تصویر رسید پرداخت
app.post("/api/orders/:orderId/receipt", async (req, res) => {
    const order = orders.find(item => item.orderId === req.params.orderId);
    if (!order) return res.status(404).json({ success: false, message: "سفارش پیدا نشد." });
    if (order.receiptSentAt) return res.status(409).json({ success: false, message: "رسید این سفارش قبلاً به تلگرام ارسال شده است." });

    const { receiptDataUrl, fileName } = req.body || {};
    const match = typeof receiptDataUrl === "string"
        ? receiptDataUrl.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/)
        : null;
    if (!match && !order.receipt) return res.status(400).json({ success: false, message: "فقط تصویر JPG، PNG یا WEBP قابل قبول است." });

    if (match) {
        const sizeBytes = Buffer.from(match[2], "base64").length;
        if (sizeBytes < 1 || sizeBytes > 5 * 1024 * 1024) {
            return res.status(413).json({ success: false, message: "حجم رسید باید حداکثر ۵ مگابایت باشد." });
        }

        order.receipt = {
            fileName: String(fileName || "receipt").slice(0, 120),
            mimeType: "image/" + match[1],
            dataUrl: receiptDataUrl,
            uploadedAt: new Date().toISOString()
        };
    }

    try {
        console.log("Sending payment receipt to Telegram:", order.orderId);
        await sendTelegramReceipt(order, order.receipt);
        order.receiptSentAt = new Date().toISOString();
        order.paymentStatus = "receipt_submitted";
        console.log("Payment receipt sent to Telegram:", order.orderId);
        return res.status(201).json({ success: true, message: "رسید با موفقیت به تلگرام ارسال شد.", orderId: order.orderId, paymentStatus: order.paymentStatus });
    } catch (error) {
        console.error("Telegram receipt notification failed:", order.orderId, error.message);
        return res.status(502).json({
            success: false,
            message: "ارسال عکس به تلگرام ناموفق بود: " + error.message + " برای تلاش مجدد، دوباره همین رسید را ارسال کنید."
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

    const safeOrder = { ...order };
    if (safeOrder.receipt) {
        safeOrder.receipt = {
            fileName: safeOrder.receipt.fileName,
            mimeType: safeOrder.receipt.mimeType,
            uploadedAt: safeOrder.receipt.uploadedAt
        };
    }

    return res.json({
        success: true,
        order: safeOrder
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

