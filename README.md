# Shri Vadwala Mandir Dudhrejdham - Modern Web App

A premium, modern, responsive web application for Shri Vadwala Mandir Dudhrejdham built with React, Tailwind CSS, and shadcn/ui components.

## 🌟 Features

### Core Features
- ✅ **Gujarati-First Design**: Primary language is Gujarati with English as secondary
- ✅ **Bilingual Support**: Easy toggle between Gujarati (ગુજરાતી) and English
- ✅ **Dark/Light Mode**: Automatic theme detection with manual toggle
- ✅ **Fully Responsive**: Mobile-first design, optimized for all devices
- ✅ **Fast Performance**: Built with Vite for lightning-fast development and production builds
- ✅ **Accessible**: Semantic HTML, ARIA labels, keyboard navigation

### Pages
1. **Home** - Hero, about temple, services, festivals preview, gallery preview, donation CTA
2. **History** - Detailed temple history and heritage information
3. **Activities** - Services: Annakshetra, Gaushala, Education, Dharmshala, Mahakumbh, Emergency Relief
4. **Festivals** - Major festivals: Janmashtami, Diwali, Holi-Dhuleti, Guru Purnima
5. **Gallery** - Photo gallery with modal view (ready for image upload)
6. **Videos** - Video section with categories (ready for YouTube/video links)
7. **Donate** - Donation categories, WhatsApp CTA, contact details, impact statistics
8. **Contact** - Contact form, location, phone, email, map placeholder

## 🚀 Getting Started

### Installation
```bash
npm install
npm run dev
```

### Build for Production
```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/     # Navbar, Footer
├── context/        # Language & Theme context
├── data/          # All content (Gujarati & English)
├── pages/         # All 8 pages
├── App.jsx        # Main app with routing
└── index.css      # Global styles
```

## 🎨 Customization

### Update Content
Edit `src/data/content.js` with temple information, contact details, services, etc.

### Add Images
1. Create `src/assets/images/` directory
2. Add your temple images
3. See `IMAGE_MIGRATION_CHECKLIST.md` for detailed requirements

### Change Colors
Edit `tailwind.config.js` to customize temple colors.

## 🌐 Multilingual Support

Use the `useLanguage` hook:
```jsx
const { language, t } = useLanguage();
return <h1>{t('ગુજરાતી', 'English')}</h1>;
```

## 📱 Responsive Design

- Mobile-first approach
- Tested on all devices
- Dark mode support

## 🔧 Key Technologies

- React 18+
- React Router
- Tailwind CSS
- Lucide React Icons
- Vite

## 📞 Contact

- Email: dudhrejvadwala@gmail.com
- Phone: 96879 21008 / 98255 68108

## 📋 Image Migration

See `IMAGE_MIGRATION_CHECKLIST.md` for complete image upload guide with 21 image placeholders ready for migration.

---

**Status**: Production Ready ✅
**Last Updated**: May 2026
