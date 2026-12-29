# دليل نشر متجر كعبول (KAABOOL Store) — الإنتاج

يحتوي هذا المجلد على جميع ملفات النشر الجاهزة لمتجر كعبول (**Saleor 3.23 + Celery Worker + PostgreSQL 15 + Valkey/Redis + واجهة KAABOOL**) بدون أي أسرار أو كلمات مرور مدمجة.

---

## الخيار الأفضل والأكثر استقراراً: خادم VPS (Ubuntu + Docker Compose + HTTPS تلقائي)

> **المتطلبات الموصى بها:** خادم Ubuntu 22.04/24.04 بذاكرة **4 GB RAM** على الأقل (2 vCPU) + دومين موصول بالـ IP عبر سجلات `A`:
> - `store.yourdomain.com` → IP الخادم
> - `api.yourdomain.com` → IP الخادم

### 1) استنساخ المستودع وتجهيز `.env`
```bash
git clone https://github.com/testlabt0-lab/kaabool-store.git
cd kaabool-store/deploy
cp .env.example .env
```
افتح `.env` وعدّل القيم:
- `STORE_DOMAIN`, `API_DOMAIN`, `DASHBOARD_DOMAIN`
- `SECRET_KEY` (ولّدها بـ `openssl rand -hex 32`)
- `RSA_PRIVATE_KEY` (ولّدها بـ `openssl genrsa 2048`)
- `POSTGRES_USER` و `POSTGRES_PASSWORD` (كلمة مرور قوية)

### 2) تشغيل جميع الخدمات مع HTTPS تلقائي (Caddy)
```bash
docker compose -f docker-compose.prod.yml up -d --build
```

### 3) تهيئة قاعدة البيانات وإنشاء حساب المدير (مرة واحدة فقط)
```bash
docker compose -f docker-compose.prod.yml exec api python manage.py migrate
docker compose -f docker-compose.prod.yml exec api python manage.py createsuperuser
```

### 4) النسخ الاحتياطي اليومي لقاعدة البيانات
```bash
docker compose -f docker-compose.prod.yml exec -T db pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB" > backup_$(date +%Y%m%d).sql
```

---

## الخيار البديل: النشر على Render (Blueprint)

1. ادخل إلى لوحة **Render** → **Blueprints** → **New Blueprint Instance**.
2. اربط مستودع `testlabt0-lab/kaabool-store`.
3. حدّد مسار الملف: `deploy/render.yaml`.
4. أدخل المتغيرات اليدوية المطلوبة (`RSA_PRIVATE_KEY`, `ALLOWED_HOSTS`, `ALLOWED_CLIENT_HOSTS`, `PUBLIC_URL`, `DASHBOARD_URL`).
5. بعد بدء تشغيل خدمة `kaabool-saleor-api`، شغّل `python manage.py migrate` و `createsuperuser` من نافذة **Shell** داخل الخدمة.

---

## قائمة التحقق الأمني قبل الإطلاق
- [ ] عدم رفع ملف `.env` أو أي مفاتيح خاصة إلى GitHub.
- [ ] تغيير بيانات التطوير (`admin@example.com` / `admin` و `saleor`).
- [ ] تفعيل **HTTPS** عبر Caddy أو Render فقط.
- [ ] إعداد بريد **SMTP** حقيقي لإشعارات الطلبات.
