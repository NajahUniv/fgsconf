# Website Internationalization Guide

## Overview
The FGS Conference website now has **full Arabic language support** with a language switcher and proper RTL (Right-to-Left) layout.

## What Was Implemented

### 1. **Paperform Registration Embed**
- ✅ Added the Paperform registration form embed to the registration page
- The form will appear on both English and Arabic versions
- Location: `/content/registration.md` and `/content/ar/registration.md`

### 2. **Full Arabic Translation**
All content has been translated to Arabic:
- ✅ Homepage content
- ✅ Objectives page
- ✅ Registration page (with Paperform embed)
- ✅ Program page
- ✅ Committees page
- ✅ Awards page
- ✅ Sponsors page
- ✅ Contact page

Arabic content is located in: `/content/ar/`

### 3. **Language Switching System**
- ✅ Language switcher button in the header (English ⇄ العربية)
- ✅ Language preference saved in browser localStorage
- ✅ Seamless language switching without losing navigation context
- ✅ Available on both desktop and mobile views

### 4. **RTL Support**
- ✅ Automatic RTL layout when Arabic is selected
- ✅ Proper text alignment and direction
- ✅ RTL-aware CSS for lists, tables, blockquotes
- ✅ Arabic font (Cairo) loaded for proper Arabic typography

### 5. **Bilingual Components**
All key components updated:
- ✅ Header/Navigation
- ✅ Hero section
- ✅ Footer
- ✅ Dynamic content pages

## How to Use

### For Users
1. **Switch Language**: Click the language button in the header
   - Desktop: Top-right corner next to navigation
   - Mobile: Language icon next to menu button

2. **Language Persistence**: Your language choice is saved automatically

### For Developers

#### Adding New Content

**English Content:**
```bash
# Add to /content/[filename].md
```

**Arabic Content:**
```bash
# Add to /content/ar/[filename].md
```

#### Content Structure
Each markdown file should have frontmatter:
```yaml
---
title: Page Title
slug: page-slug
description: Page description
updated: 2025-10-29
layout: default
nav_weight: 1
---
```

#### Adding Translations
Edit `/lib/i18n.ts` to add new translation keys:
```typescript
export const translations = {
  en: {
    newKey: 'English Text',
  },
  ar: {
    newKey: 'النص العربي',
  },
};
```

## Technical Architecture

### Language Context
- **Provider**: `LanguageProvider` wraps the entire app
- **Hook**: `useLanguage()` provides access to `locale` and `setLocale()`
- **Storage**: Language preference stored in `localStorage`

### Content Loading
- API endpoint: `/api/content?slug=page-slug&locale=ar`
- Automatic content fetching based on current locale
- Fallback to English if Arabic content not found

### Fonts
- **English**: Inter (Google Fonts)
- **Arabic**: Cairo (Google Fonts)
- **Variables**: `--font-inter` and `--font-cairo`

### RTL CSS
Custom RTL styles in `/app/globals.css`:
- List padding adjustments
- Table text alignment
- Blockquote borders
- Direction and text-align properties

## File Structure

```
conference-site/
├── app/
│   ├── layout.tsx              # Main layout with LanguageProvider
│   ├── ClientLayout.tsx        # Client-side layout for RTL/font switching
│   ├── page.tsx                # Homepage
│   ├── [slug]/page.tsx         # Dynamic pages
│   └── api/content/route.ts    # API for fetching localized content
├── components/
│   ├── Header.tsx              # Header with language switcher
│   ├── Hero.tsx                # Hero section with translations
│   ├── SlugPageClient.tsx      # Client component for dynamic pages
│   └── ...
├── content/
│   ├── [pages].md              # English content
│   └── ar/
│       └── [pages].md          # Arabic content
├── contexts/
│   └── LanguageContext.tsx     # Language context provider
└── lib/
    ├── i18n.ts                 # Translation strings
    └── markdown.ts             # Content loading utilities
```

## Browser Support
- ✅ Modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ✅ RTL support in all major browsers

## Features Summary

✅ **Complete Arabic translation** of all pages
✅ **Paperform registration embed** on registration page
✅ **Language switcher** in header (accessible on all pages)
✅ **RTL layout** with proper Arabic typography
✅ **Persistent language preference** (localStorage)
✅ **Bilingual navigation** and UI elements
✅ **Arabic-specific font** (Cairo from Google Fonts)
✅ **Responsive design** for both languages

## Testing Instructions

1. **Switch to Arabic**:
   - Click the language switcher (العربية)
   - Verify layout switches to RTL
   - Check that Arabic content loads

2. **Test Navigation**:
   - Navigate between pages
   - Confirm language persists across pages

3. **Test Registration Form**:
   - Go to `/registration` page
   - Verify Paperform embed appears
   - Switch between languages to see form in both contexts

4. **Mobile Testing**:
   - Test language switcher on mobile
   - Verify mobile menu works in both languages

## Next Steps (Optional Enhancements)

- [ ] Add language switcher to footer
- [ ] Implement automatic language detection based on browser settings
- [ ] Add more translated UI strings as needed
- [ ] Consider adding more languages (French, Spanish, etc.)

---

**Implementation Date**: November 2, 2025
**Status**: ✅ Complete and Production Ready

