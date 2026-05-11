# Image Migration Checklist - Shri Vadwala Mandir Dudhrejdham Website

## Overview
This document provides a comprehensive checklist for migrating images from the old website to the new modern React application. All image placeholders are currently in place and ready for your actual images.

---

## 📸 Image Locations & Placeholders

### 1. **Homepage Hero Section**
- **Location**: `src/pages/Home.jsx` - Hero section
- **Current**: Gold gradient placeholder (🙏 emoji)
- **Recommended Size**: 1200x600px or 16:9 aspect ratio
- **Purpose**: Main banner image of the temple
- **Action**: Replace the gradient div with an `<img>` tag
- **Suggested Images**:
  - Temple exterior with lights
  - Main temple dome/spire
  - Temple during festival

### 2. **About Section Image**
- **Location**: `src/pages/Home.jsx` - About section
- **Current**: Temple emoji placeholder (🕉️)
- **Recommended Size**: 600x500px
- **Purpose**: Secondary image showing temple details
- **Action**: Add actual temple photo

### 3. **Gallery Page Images (6 images)**
- **Location**: `src/pages/Gallery.jsx`
- **Current**: 6 placeholder cards with 📷 emoji
- **Recommended Size**: 400x300px each (4:3 ratio)
- **Images Needed**:
  1. `temple-exterior.jpg` - Temple building exterior
  2. `main-temple.jpg` - Main temple interior/deity
  3. `langar.jpg` - Annakshetra/langar service
  4. `gaushala.jpg` - Gaushala/cow shelter
  5. `festival.jpg` - Festival celebration
  6. `devotees.jpg` - Devotees/community gathering

### 4. **History Page Image**
- **Location**: `src/pages/History.jsx`
- **Current**: Temple emoji placeholder (🏛️)
- **Recommended Size**: 800x600px
- **Purpose**: Historical temple photo
- **Action**: Add temple exterior or historical photo

### 5. **Activities Page Images (6 service icons)**
- **Location**: `src/pages/Activities.jsx`
- **Current**: Emoji icons (🍛, 🐄, 📚, 🏛️, 🙏, ❤️)
- **Recommended Size**: 200x200px each
- **Images Needed**:
  1. Langar/food service photo
  2. Cow/gaushala photo
  3. Educational institution photo
  4. Dharmshala photo
  5. Mahakumbh service photo
  6. Emergency relief photo

### 6. **Festivals Page Images**
- **Location**: `src/pages/Festivals.jsx`
- **Current**: Emoji icons (🎉, 💡, 🎨)
- **Recommended Size**: 300x300px each
- **Images Needed**:
  1. Janmashtami celebration
  2. Diwali lights/celebration
  3. Holi/Dhuleti colors celebration

### 7. **Videos Page Thumbnails**
- **Location**: `src/pages/Videos.jsx`
- **Current**: Play button emoji placeholders
- **Recommended Size**: 400x300px each
- **Videos Needed**:
  1. Janmashtami celebration video
  2. Diwali darshan video
  3. Langar service video

---

## 🛠️ Implementation Steps

### Step 1: Prepare Images
1. Collect all temple images from the old website or take new photos
2. Optimize images for web:
   - Format: JPEG for photos, PNG for graphics
   - Compression: Use TinyPNG or similar tools
   - Dimensions: Follow recommended sizes above
3. Create a folder structure:
   ```
   src/assets/
   ├── images/
   │   ├── hero/
   │   ├── gallery/
   │   ├── festivals/
   │   ├── activities/
   │   └── videos/
   ```

### Step 2: Upload Images
1. Create the `src/assets/images/` directory
2. Upload images to respective subdirectories
3. Update file paths in the code

### Step 3: Update Components

#### Example: Gallery Component
```jsx
// Current (placeholder)
<div className="h-64 bg-gradient-to-br from-temple-200 to-gold-200">
  <div className="text-5xl mb-2">📷</div>
</div>

// Updated (with image)
<img 
  src="/src/assets/images/gallery/temple-exterior.jpg"
  alt="Temple Exterior"
  className="w-full h-64 object-cover"
/>
```

#### Example: Home Hero Section
```jsx
// Current (placeholder)
<div className="w-full h-96 bg-gradient-to-br from-gold-300 to-gold-100">
  <div className="text-8xl">🙏</div>
</div>

// Updated (with image)
<img 
  src="/src/assets/images/hero/temple-main.jpg"
  alt="Shri Vadwala Mandir"
  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
/>
```

### Step 4: Optimize for Performance
1. Use lazy loading for images below the fold
2. Implement responsive images using `srcSet`
3. Add `alt` text for accessibility
4. Consider using WebP format for better compression

---

## 📋 Detailed Image Requirements

### Image Specifications

| Section | Quantity | Size | Format | Quality |
|---------|----------|------|--------|---------|
| Hero | 1 | 1200x600 | JPEG | High |
| About | 1 | 600x500 | JPEG | High |
| Gallery | 6 | 400x300 | JPEG | High |
| History | 1 | 800x600 | JPEG | High |
| Activities | 6 | 200x200 | JPEG/PNG | Medium |
| Festivals | 3 | 300x300 | JPEG | High |
| Videos | 3 | 400x300 | JPEG | High |
| **Total** | **21** | - | - | - |

---

## 🎨 Image Content Guidelines

### Photography Style
- **Aesthetic**: Spiritual, respectful, community-centered
- **Lighting**: Natural light preferred, well-lit spaces
- **Composition**: Clear subject, good framing
- **Colors**: Warm tones, temple colors (reds, golds)

### Required Images Checklist

#### Temple Structure
- [ ] Main temple exterior (daytime)
- [ ] Main temple exterior (nighttime with lights)
- [ ] Temple dome/spire close-up
- [ ] Temple entrance/gateway
- [ ] Temple courtyard
- [ ] Sacred banyan tree

#### Services
- [ ] Langar/kitchen in operation
- [ ] Devotees receiving meals
- [ ] Gaushala with cows
- [ ] Educational institution
- [ ] Dharmshala accommodation
- [ ] Mahakumbh service

#### Festivals
- [ ] Janmashtami decoration/celebration
- [ ] Diwali lights
- [ ] Holi/Dhuleti colors
- [ ] Guru Purnima gathering
- [ ] Festival crowd/devotees

#### Community
- [ ] Devotees in prayer
- [ ] Community gathering
- [ ] Volunteers/staff
- [ ] Children at school
- [ ] Elderly receiving service

---

## 🔗 Code File References

### Files to Update with Images

1. **src/pages/Home.jsx**
   - Line ~60: Hero image placeholder
   - Line ~85: About section image

2. **src/pages/Gallery.jsx**
   - Lines ~50-100: Gallery grid images

3. **src/pages/History.jsx**
   - Line ~35: History page image

4. **src/pages/Activities.jsx**
   - Lines ~40-80: Service section images

5. **src/pages/Festivals.jsx**
   - Lines ~80-120: Festival images

6. **src/pages/Videos.jsx**
   - Lines ~30-70: Video thumbnail images

---

## 📱 Responsive Image Implementation

### For Different Screen Sizes
```jsx
<picture>
  <source media="(max-width: 640px)" srcSet="/images/temple-mobile.jpg" />
  <source media="(max-width: 1024px)" srcSet="/images/temple-tablet.jpg" />
  <img src="/images/temple-desktop.jpg" alt="Temple" className="w-full" />
</picture>
```

---

## 🚀 Performance Optimization Tips

1. **Image Compression**
   - Use TinyPNG.com or similar
   - Aim for <200KB per image
   - Use JPEG for photos, PNG for graphics

2. **Lazy Loading**
   ```jsx
   <img src="..." loading="lazy" />
   ```

3. **Responsive Images**
   - Create 3 sizes: mobile (640px), tablet (1024px), desktop (1920px)
   - Use `srcSet` attribute

4. **Modern Formats**
   - Consider WebP format
   - Fallback to JPEG for older browsers

---

## 📞 Support & Questions

For questions about image placement or requirements:
- Contact: dudhrejvadwala@gmail.com
- Phone: 96879 21008 / 98255 68108

---

## ✅ Completion Checklist

- [ ] All 21 images collected and optimized
- [ ] Images uploaded to `src/assets/images/` directory
- [ ] Gallery page updated with real images
- [ ] Home page hero updated
- [ ] About section image updated
- [ ] History page image updated
- [ ] Activities page images updated
- [ ] Festivals page images updated
- [ ] Videos page thumbnails updated
- [ ] All images have proper alt text
- [ ] Images are responsive on mobile/tablet/desktop
- [ ] Performance tested (page load time < 3s)
- [ ] SEO metadata updated with image descriptions

---

## 📝 Notes

- All placeholder components are ready for image integration
- Current emoji placeholders can be replaced without code restructuring
- Consider creating a content management system for easy image updates in the future
- Backup original images before compression
- Test images on different browsers and devices

---

**Last Updated**: May 2026
**Status**: Ready for Image Migration
