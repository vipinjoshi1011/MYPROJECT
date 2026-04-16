# 🧪 Website Testing & Verification Guide

## Quick Start Testing

### 1. Local Server Setup
```powershell
cd c:\Users\vipin.joshi\Documents\AI_Training_13Oct\rivaz-production
python -m http.server 8000
```

Then open: **http://localhost:8000**

---

## 📋 Visual Testing Checklist

### ✅ Section Backgrounds
- [ ] **Films Section** - Warm peachy gradient visible
- [ ] **Offerings/Packages** - Soft cream gradient visible
- [ ] **Blogs Section** - Light beige gradient visible
- [ ] **About Section** - Subtle warm tone visible
- [ ] **Testimonials Section** - Rose-taupe gradient (premium feel)
- [ ] **Contact Section** - Professional warm tone visible

### ✅ Contact Form
- [ ] Input fields have proper spacing (wider padding)
- [ ] Labels are visible and bold
- [ ] Focus states work (border turns terracotta, background warming)
- [ ] Textarea has smooth borders
- [ ] Button has gradient background
- [ ] Button lifts on hover (translateY)
- [ ] Form is centered in grid

### ✅ Contact Popup
- [ ] Contact Us button visible
- [ ] On hover/click, 4 icons appear (WhatsApp, Instagram, YouTube, Facebook)
- [ ] Icons are circular and properly colored:
  - WhatsApp: Green (#25D366)
  - Instagram: Pink/Purple gradient
  - YouTube: Red (#FF0000)
  - Facebook: Blue (#1877F2)
- [ ] Icons scale up (1.1x) on hover
- [ ] Popup smoothly appears/disappears
- [ ] Popup is centered above button

### ✅ Contact Details (Left Column)
- [ ] Heading is large and terracotta colored
- [ ] Email link is styled with accent color
- [ ] Email link lifts on hover
- [ ] Location text is readable
- [ ] Map iframe is visible and not cut off
- [ ] "Open in Google Maps" link works
- [ ] Proper spacing between elements

### ✅ Blog Section
- [ ] Blog cards have proper spacing (2rem gap)
- [ ] Each blog image is 200px tall (prominent)
- [ ] Blog cards lift on hover (translateY -6px)
- [ ] Card shadows enhance on hover
- [ ] Blog titles are larger (1.2rem)
- [ ] "Read more →" links are terracotta colored
- [ ] Links change to teal on hover

### ✅ Testimonials Section
- [ ] Section has rose-taupe gradient background
- [ ] Testimonial cards have circular avatars (60px)
- [ ] Text is readable with good contrast
- [ ] Client names are in terracotta color
- [ ] Cards are properly spaced
- [ ] Marquee scrolls smoothly (8-10 seconds for full rotation)
- [ ] Scrolling pauses on hover

### ✅ Buttons Throughout
- [ ] All buttons have gradient backgrounds
- [ ] All buttons have shadows
- [ ] All buttons lift on hover
- [ ] Button text is white and readable
- [ ] No broken button styling

### ✅ Navigation & Header
- [ ] Header ribbon is visible at top
- [ ] Logo is properly sized
- [ ] Navigation links are accessible
- [ ] Mobile toggle works (on screens < 800px)
- [ ] Sticky positioning works while scrolling

### ✅ General Layout
- [ ] No horizontal scrolling on any screen size
- [ ] Content is centered properly
- [ ] Margins are consistent
- [ ] Border radius is smooth (14px)
- [ ] No overlapping elements
- [ ] Color palette is cohesive

---

## 📱 Responsive Design Testing

### Desktop Testing (1024px+)
```
Test in Chrome DevTools:
1. Ctrl+Shift+I (open DevTools)
2. Ctrl+Shift+M (toggle device mode)
3. Set width to 1200px
```

**Check:**
- [ ] Contact grid is 2-column (aside | form)
- [ ] Blog cards show 2-3 per row
- [ ] All sections are full width container
- [ ] Navigation is horizontal

### Tablet Testing (768px - 1024px)
```
In DevTools, set width to 800px
```

**Check:**
- [ ] Contact grid still works (2-column or becomes 1-column)
- [ ] Blog cards show 1-2 per row
- [ ] Images scale properly
- [ ] Text remains readable
- [ ] Navigation may compress

### Mobile Testing (375px - 768px)
```
In DevTools, set width to 375px
or use actual phone/device
```

**Check:**
- [ ] Contact grid is single column
- [ ] Form and details stack vertically
- [ ] Map is visible and responsive
- [ ] Blog cards are full width
- [ ] Images don't exceed container
- [ ] Text is readable without zooming
- [ ] Buttons are touch-friendly (>44px)
- [ ] Navigation toggle works

### iPhone/Android Specific
```
Test on actual device if possible:
- Chrome on Android
- Safari on iPhone
- Check touch responsiveness
- Verify form on keyboard open
```

---

## ⚙️ Functional Testing

### Form Testing
1. [ ] Go to contact form
2. [ ] Click Name field (should have focus styling)
3. [ ] Type a name
4. [ ] Tab to Email field
5. [ ] Enter email
6. [ ] Tab to Message field
7. [ ] Type message
8. [ ] Click "Send Enquiry"
9. [ ] Should open mailto link with pre-filled info

### Contact Popup Testing
1. [ ] Click "Contact Us" button
2. [ ] Popup should appear with 4 social icons
3. [ ] Click/hover each icon to verify links
4. [ ] Close popup by:
   - [ ] Clicking outside popup
   - [ ] Pressing Escape key
   - [ ] Clicking button again

### Navigation Testing
1. [ ] Click each nav link
2. [ ] Verify smooth scroll to section
3. [ ] Test on mobile (toggle menu)

### Carousel/Marquee Testing
1. [ ] Testimonials should auto-scroll
2. [ ] Films should auto-scroll (3 items visible)
3. [ ] Hover to pause both
4. [ ] Touch to pause (mobile)

---

## 🎨 Color Verification

### Expected Colors
```
Accent (Terracotta):     #b43b2e ← Used in buttons, links, headings
Accent 3 (Teal):         #0f6b5d ← Used in secondary highlights
Dark Text:               #0f1720 ← Main content
Muted Text:              #6b6b6b ← Secondary content

Section Backgrounds:
- Films:                 #faf8f6 → #f5f1ed (peachy)
- Packages:              #f9f5f0 → #faf8f6 (cream)
- Blogs:                 #f8f5f2 → #faf8f6 (beige)
- About:                 #fcfbf9 → #f9f5f0 (warm)
- Testimonials:          #f5e6e0 → #ede8e3 (rose-taupe)
- Contact:               #fcfbf9 → #f9f5f0 (warm)
```

### Check Using Browser DevTools
1. Right-click element → Inspect
2. Look at color in Styles panel
3. Verify it matches expected colors

---

## 🔄 Before & After Comparison

### Example: Contact Form

**BEFORE:**
```
Input field (basic styling):
┌─────────────────┐
│ Name: _________ │  ← thin border, small padding
└─────────────────┘
```

**AFTER:**
```
Input field (enhanced):
┌──────────────────┐
│ Name:            │
│ ________________ │  ← thick border, good padding,
└──────────────────┘     on focus: terracotta border
```

### Example: Blog Cards

**BEFORE:**
```
┌────────────────┐
│ ┌──────────────┤
│ │  Image       │
│ │ (160px)      │
│ └──────────────┤
│ Title          │
│ Content...     │
└────────────────┘
```

**AFTER:**
```
┌──────────────────┐
│ ┌────────────────┤
│ │    Image       │
│ │   (200px)      │
│ └────────────────┤
│ 
│ Larger Title
│ Better Content
│ 
│ [Read more →]
└──────────────────┘
  ↑ Lifts on hover
```

---

## 🐛 Common Issues & Solutions

### Issue: Sections don't have background colors
**Solution:** 
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check styles.css is loaded (DevTools → Network)

### Issue: Contact form inputs don't show focus styling
**Solution:**
- Check if CSS is properly loaded
- Click in input field to test
- Verify input:focus selector in styles.css

### Issue: Contact popup doesn't appear
**Solution:**
- Check if button has onclick handler (scripts.js)
- Verify .contact-popup CSS is present
- Check z-index isn't too low

### Issue: Scrolling carousel is jerky
**Solution:**
- Check JavaScript isn't throwing errors (DevTools → Console)
- Verify animation timing in CSS
- Try different browser

### Issue: Text appears too small on mobile
**Solution:**
- Check viewport meta tag in HTML
- Zoom should be 1 (not disabled)
- Minimum font size should be 16px

---

## ✅ Sign-Off Checklist

After completing all tests, verify:

**Visual Quality:**
- [ ] All sections have distinct backgrounds
- [ ] All hover states work smoothly
- [ ] Colors are consistent throughout
- [ ] Spacing looks professional
- [ ] Shadows create proper depth

**Functionality:**
- [ ] Contact form can be filled and submitted
- [ ] Contact popup shows and hides correctly
- [ ] All links navigate correctly
- [ ] Carousels animate smoothly
- [ ] Forms work on all devices

**Responsiveness:**
- [ ] Desktop layout (1024px+) correct
- [ ] Tablet layout (768px) correct
- [ ] Mobile layout (375px) correct
- [ ] No horizontal scrolling
- [ ] Images scale properly
- [ ] Text readable at all sizes

**Performance:**
- [ ] Page loads quickly
- [ ] Animations are smooth (60fps)
- [ ] No console errors
- [ ] No 404 errors in DevTools
- [ ] All images loaded properly

**Accessibility:**
- [ ] Can tab through form with keyboard
- [ ] Form submits with Enter key
- [ ] Focus states are visible
- [ ] Color contrast is adequate
- [ ] Images have alt text

---

## 📊 Testing Report Template

```
Date: ________
Tester: ________
Browser: Chrome / Firefox / Safari / Other: ________
Device: Desktop / Tablet / Mobile / Other: ________

Visual Quality:       ✓ / ✗
Functionality:        ✓ / ✗
Responsiveness:       ✓ / ✗
Performance:          ✓ / ✗
Accessibility:        ✓ / ✗

Issues Found:
1. ________________
2. ________________
3. ________________

Status: PASSED / FAILED / NEEDS FIXES

Sign-off: ________ Date: ________
```

---

## 🚀 Ready to Deploy?

Once ALL checkmarks are complete:
1. [ ] All visual tests passed
2. [ ] All functional tests passed
3. [ ] All responsive tests passed
4. [ ] No console errors
5. [ ] No broken links
6. [ ] Site loads quickly

**Then:** Website is ready for production! 🎉

---

**Testing Document v1.0**
Last Updated: April 10, 2026
