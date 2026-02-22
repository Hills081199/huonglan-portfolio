# Portfolio - Do Thi Huong Lan

Portfolio chuyên nghiệp cho chuyên gia quy hoạch đô thị - Do Thi Huong Lan (杜蕙兰)

## 🚀 Cài đặt và Chạy

### Yêu cầu
- Node.js 18.17.0 hoặc cao hơn
- npm hoặc yarn

### Các bước cài đặt

1. **Cài đặt dependencies:**
```bash
npm install
```

2. **Chạy development server:**
```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem trang web.

3. **Build cho production:**
```bash
npm run build
```

4. **Chạy production server:**
```bash
npm start
```

## 📦 Deploy lên Vercel

### Cách 1: Deploy qua Vercel CLI

1. Cài đặt Vercel CLI:
```bash
npm i -g vercel
```

2. Login vào Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

Để deploy production build:
```bash
vercel --prod
```

### Cách 2: Deploy qua Vercel Website (Đơn giản nhất)

1. Push code lên GitHub repository của bạn

2. Truy cập [vercel.com](https://vercel.com)

3. Đăng nhập và click **"Add New Project"**

4. Import repository GitHub của bạn

5. Vercel sẽ tự động phát hiện Next.js và cấu hình build:
   - **Framework Preset:** Next.js
   - **Build Command:** `next build`
   - **Output Directory:** (để mặc định)

6. Click **"Deploy"**

Sau vài phút, trang web của bạn sẽ được deploy và bạn sẽ nhận được URL như: `https://your-project-name.vercel.app`

## 🏗️ Cấu trúc dự án

```
huonglan-portfolio/
├── pages/
│   ├── _app.js       # App wrapper component
│   └── index.js      # Homepage với full portfolio
├── package.json      # Dependencies và scripts
├── next.config.js    # Next.js configuration
└── .gitignore        # Git ignore rules
```

## 🛠️ Công nghệ sử dụng

- **Next.js 14** - React framework
- **React 18** - UI library
- **CSS-in-JS** - Inline styles với styled-jsx
- **Google Fonts** - Playfair Display, IBM Plex Sans/Mono, Noto Serif SC

## 📝 Features

- ✅ Responsive design
- ✅ Smooth scroll navigation
- ✅ Animated reveals và transitions
- ✅ SEO optimized
- ✅ Vercel deployment ready

## 🎨 Sections

1. **Hero** - Giới thiệu chính
2. **About** - Thông tin chi tiết và thống kê
3. **Timeline** - Kinh nghiệm và học vấn
4. **Projects** - Các dự án thi đấu
5. **Research** - Công bố khoa học
6. **Skills** - Kỹ năng và ngôn ngữ

## 📧 Liên hệ

- Email: hlanworkplace68@gmail.com
- Phone: +84 963 378 716
- WeChat: vn_duxianglan68

---

Built with ❤️ using Next.js
