# GoGreenIn Website - Maintenance Guide

## 📋 Table of Contents
1. [Quick Reference](#quick-reference)
2. [Adding New Rides](#adding-new-rides)
3. [Updating Content](#updating-content)
4. [Managing Media](#managing-media)
5. [Common Tasks](#common-tasks)
6. [Troubleshooting](#troubleshooting)
7. [Git Workflow](#git-workflow)

---

## 🚀 Quick Reference

### Project Structure
```
GGI_Prod/
├── index.html                    # Main website
├── styles-reimagined-v2.css      # Styling
├── script-reimagined-v2.js       # Functionality (UPDATE THIS FOR NEW RIDES)
├── data/                         # Event data by year
│   ├── 2008-2026/               # Year folders
│   └── events.json              # Event metadata (optional)
└── temp_unused_files/           # Archived files
```

### Key Files to Update
- **New Rides**: `script-reimagined-v2.js` (yearData object)
- **Styling**: `styles-reimagined-v2.css`
- **Structure**: `index.html`

---

## 🚴 Adding New Rides

### Step 1: Prepare Media Files
1. Create folder: `data/YEAR/MONTH/RideXX - Date - Name/`
2. Add photos (JPG format recommended)
3. Add videos (MP4 format recommended)

**Example:**
```
data/2026/01-January/Ride03 - 18-Jan-2026 - KBDA Cyclothon/
├── IMG-20260118-WA0003.jpg
├── IMG-20260118-WA0010.jpg
└── VID-20260119-WA0020.mp4
```

### Step 2: Update JavaScript (CRITICAL)
Open `script-reimagined-v2.js` and find the `yearData` object:

```javascript
'2026': {
    monthlyData: [
        {month: 'Jan', rides: 3, cyclists: 25, events: [
            {
                name: 'Ride 3 - 18-Jan-2026 - KBDA Cyclothon',
                url: 'https://youtube.com/shorts/t1ylrrnwlGQ',
                photos: [
                    'data/2026/01-January/Ride03/IMG-20260118-WA0003.jpg',
                    'data/2026/01-January/Ride03/IMG-20260118-WA0010.jpg'
                ],
                videos: [
                    'data/2026/01-January/Ride03/VID-20260119-WA0020.mp4'
                ],
                description: 'KBDA Cycle Ride powered by HCL Cyclothon'
            }
        ]}
    ]
}
```

### Step 3: Update Ride Count
```javascript
{month: 'Jan', rides: 3, cyclists: 25, events: [...]}
//                    ↑ Increment this number
```

### Step 4: Test Locally
1. Open `index.html` in browser
2. Click on the year (e.g., 2026)
3. Expand the month
4. Verify photos/videos appear
5. Check YouTube link works

---

## 📝 Updating Content

### Adding YouTube Links
```javascript
{
    name: 'Ride 2 - Website Launch Day',
    url: 'https://youtube.com/shorts/FceLuIk_1n4',  // Add here
    photos: [...],
    videos: [...]
}
```

### Adding Facebook Links
```javascript
{
    name: 'Event 4 - Tour-De-Mysore 2025',
    url: 'https://www.facebook.com/reel/1532990601217812',  // Facebook URL
    photos: [...]
}
```

### Adding Google Drive Links
```javascript
{
    name: 'Ride 3 - 17th Anniversary Celebration',
    url: 'https://drive.google.com/drive/folders/1G30nMM-8f7A0kyYcdw6-KDJsxLUGGiHv',
    additionalUrl: 'https://youtu.be/MEbBPBkV_rM'  // Optional second link
}
```

---

## 🖼️ Managing Media

### Current Approach (GitHub)
**Pros:** Simple, version controlled
**Cons:** Repo size grows, 1GB limit

### Recommended: Cloud Storage

#### Option 1: Google Drive (Recommended)
```javascript
// Upload to Google Drive → Get shareable link → Extract file ID
photos: [
    'https://drive.google.com/uc?export=view&id=FILE_ID_HERE'
]
```

#### Option 2: Cloudinary (Best Performance)
```javascript
// Sign up at cloudinary.com → Upload → Get URL
photos: [
    'https://res.cloudinary.com/YOUR_CLOUD/image/upload/v1234567890/ride-photo.jpg'
]
```

#### Option 3: ImgBB (Simple)
```javascript
// Upload at imgbb.com → Get direct link
photos: [
    'https://i.ibb.co/ABC123/photo.jpg'
]
```

### Migration Steps
1. Upload existing photos to cloud storage
2. Get direct URLs
3. Replace local paths in `script-reimagined-v2.js`
4. Test all images load correctly
5. Delete local files from `data/` folder
6. Commit changes

---

## 🔧 Common Tasks

### 1. Update "Under Construction" Message
**File:** `index.html`
```html
<div class="construction-flash">
    🚧 This website is under construction
</div>
```

**To Remove:** Delete the entire `<div class="construction-flash">` block

### 2. Change Join Community Link
**File:** `index.html`
```html
<a href="https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform" 
   target="_blank" class="join-btn priority">JOIN COMMUNITY</a>
```

### 3. Update Social Media Links
**File:** `index.html` (footer section)
```html
<a href="https://www.facebook.com/GoGreenIn.org/">Facebook</a>
<a href="https://www.instagram.com/gogreenrao/">Instagram</a>
```

### 4. Modify Theme Colors
**File:** `styles-reimagined-v2.css`
```css
:root {
    --primary: #00ff88;      /* Main green color */
    --secondary: #ff6b35;    /* Orange accent */
    --dark: #0a0a0a;        /* Dark background */
}
```

### 5. Update Statistics
**File:** `index.html` (stats-row section)
```html
<div class="stat">
    <span class="number" data-target="17">0</span>
    <span class="label">Years</span>
</div>
```

---

## 🐛 Troubleshooting

### Issue: New Ride Not Showing
**Solution:**
1. Check `script-reimagined-v2.js` has the ride data
2. Verify ride count is updated
3. Clear browser cache (Ctrl+F5)
4. Check browser console for errors (F12)

### Issue: Photos Not Loading
**Solution:**
1. Verify file paths are correct
2. Check file names match exactly (case-sensitive)
3. Ensure files exist in the folder
4. Check file permissions

### Issue: YouTube Link Not Working
**Solution:**
1. Verify URL format is correct
2. Check the `url` field is populated
3. Ensure link opens in new tab

### Issue: Modal Not Opening
**Solution:**
1. Check JavaScript console for errors
2. Verify `yearData` object syntax is correct
3. Look for missing commas or brackets

### Issue: Mobile Layout Broken
**Solution:**
1. Check responsive CSS in `styles-reimagined-v2.css`
2. Test on actual mobile device
3. Verify viewport meta tag in `index.html`

---

## 📦 Git Workflow

### Daily Workflow
```bash
# 1. Check status
git status

# 2. Add changes
git add .

# 3. Commit with meaningful message
git commit -m "Production copy1.X - description of changes"

# 4. Push to remote
git push origin master
```

### Commit Message Format
```
Production copy1.X - brief description

Examples:
- Production copy1.8 - Streamlined join flow, added 11 Jan ride
- Production copy1.11 - Added Ride3 details & Ride2 YT link
- Production copy1.12 - Auto-load latest ride in LATEST UPDATES
```

### Best Practices
1. **Commit frequently** - After each logical change
2. **Meaningful messages** - Describe what changed
3. **Test before push** - Always test locally first
4. **Pull before push** - `git pull` to get latest changes
5. **Backup important files** - Keep local copies

### Undo Last Commit (Not Pushed)
```bash
git reset --soft HEAD~1
```

### Undo Last Commit (Already Pushed)
```bash
git revert HEAD
git push origin master
```

---

## 📊 Content Management Best Practices

### 1. Naming Conventions
- **Rides:** `RideXX - DD-MMM-YYYY - Event Name`
- **Photos:** `IMG-YYYYMMDD-WAXXXX.jpg`
- **Videos:** `VID-YYYYMMDD-WAXXXX.mp4`

### 2. File Organization
```
data/
└── YEAR/
    └── MM-Month/
        └── RideXX - Date - Name/
            ├── photos/
            └── videos/
```

### 3. Data Entry Order
1. Create folder structure
2. Add media files
3. Update `script-reimagined-v2.js`
4. Test locally
5. Commit and push

### 4. Quality Checks
- [ ] All photos load correctly
- [ ] Videos play properly
- [ ] YouTube links open in new tab
- [ ] Ride count is accurate
- [ ] Cyclist count is updated
- [ ] Mobile view works
- [ ] No console errors

---

## 🔄 Automatic Updates

### Latest Ride Auto-Display
The website automatically shows the newest ride in "LATEST UPDATES" section.

**How it works:**
- Reads from `yearData` in `script-reimagined-v2.js`
- Finds most recent year with data
- Displays first event from first month
- Updates automatically when you add new rides

**No manual HTML updates needed!**

---

## 📞 Support & Resources

### Documentation Files
- `README.md` - Project overview
- `CONTENT_MANAGEMENT.md` - Non-technical guide
- `GOOGLE_SHEETS_SETUP.md` - Newsletter integration
- `QUICK_START.md` - Quick setup guide

### Useful Links
- **GitHub Repo:** https://github.com/sankeashok/gogreenin.git
- **Live Site:** https://gogreenin.org
- **Facebook:** https://www.facebook.com/GoGreenIn.org/
- **Instagram:** https://www.instagram.com/gogreenrao/

### Contact
- **Email:** prabhakarrao.cm@gmail.com
- **Community Form:** https://docs.google.com/forms/d/e/1FAIpQLSc-w0_2NGRsqiSUqDAiFzO2F6dtd7mAY1N-bXx02eR1WWbQ7g/viewform

---

## 🎯 Quick Checklist for Adding New Ride

- [ ] Create folder: `data/YEAR/MONTH/RideXX - Date - Name/`
- [ ] Add photos and videos to folder
- [ ] Open `script-reimagined-v2.js`
- [ ] Find correct year in `yearData` object
- [ ] Add new ride object with name, url, photos, videos
- [ ] Update ride count for the month
- [ ] Update cyclist count (optional)
- [ ] Save file
- [ ] Test in browser (open `index.html`)
- [ ] Verify photos/videos load
- [ ] Check YouTube link works
- [ ] Commit: `git add . && git commit -m "Added RideXX"`
- [ ] Push: `git push origin master`

---

**Last Updated:** February 2026
**Version:** 1.0
**Maintained by:** GoGreenIn Team
