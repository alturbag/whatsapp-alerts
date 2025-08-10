# WhatsApp Alerts via Twilio (Starter)

## 1) المتطلبات
- Node.js LTS
- حساب Twilio مفعل وWhatsApp Sandbox
- انضم من واتسابك لرقم الـSandbox بإرسال كود الدعوة من Twilio Console

## 2) الإعداد
1. فك الضغط للمجلد.
2. انسخ الملف `.env.example` إلى `.env` وعبّئ القيم الحقيقية من Twilio.
3. ثبّت الاعتمادات:
   ```bash
   npm install
   ```
4. شغّل الخادم:
   ```bash
   npm start
   ```

## 3) اختبار محلي
```bash
curl -X POST http://localhost:3000/send   -H 'Content-Type: application/json'   -H 'x-api-key: change-this-long-random-key'   -d '{ "message": "🚀 تجربة إرسال", "to": "+966555544421" }'
```

## 4) نشر على Render (اختياري)
- ارفع المجلد على GitHub (ولا ترفع ملف `.env`).
- في Render: New + Web Service → اربط المستودع.
- Build Command: `npm install`
- Start Command: `npm start`
- ضع المتغيرات في Render Dashboard: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, FROM_NUMBER, TO_NUMBER, API_KEY
- بعد التشغيل استخدم:
```bash
curl -X POST https://YOUR-RENDER-URL/send   -H 'Content-Type: application/json'   -H 'x-api-key: change-this-long-random-key'   -d '{ "message": "🚀 رسالة من Render", "to": "+966555544421" }'
```
