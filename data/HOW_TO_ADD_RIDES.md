# How to Add New Rides - Quick Guide

## Automated Process (Recommended)

### Step 1: Organize Files
```
data/YYYY/MM-Month/RideXX - DD-Mon-YYYY - Ride Name/
├── photo1.jpg
├── photo2.jpg
├── video1.mp4
└── ...
```

### Step 2: Generate Ride Page
```bash
python generate_ride_page.py
```

Edit the script with your ride details:
```python
ride_folder = "data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha"
ride_name = "Ride to Vidhana Soudha 🏛️"
ride_date = "February 1, 2026"
output_file = "ride-feb-2026-vidhana-soudha.html"
youtube_links = ["https://youtu.be/xxxxx"]  # Optional
```

### Step 3: Update events.json
Add to `data/YYYY/events.json`:
```json
{
  "name": "Ride01 - 01-Feb-2026 - ride to Vidhana Soudha",
  "url": "ride-feb-2026-vidhana-soudha.html",
  "photos": ["data/2026/02-February/Ride01.../photo1.jpg", ...],
  "videos": ["data/2026/02-February/Ride01.../video1.mp4", ...],
  "description": "Ride description"
}
```

### Step 4: Update script-reimagined-v2.js
Add to the year's `monthlyData`:
```javascript
{month: 'Feb', rides: 1, cyclists: 5, events: [
    {name: 'Ride01 - ...', url: 'ride-feb-2026-vidhana-soudha.html', photos: [...], videos: [...]}
]}
```

### Step 5: Push to Remote
```bash
git add -A
git commit -m "Production copy1.XX - Added [Ride Name]"
git push
```

---

## Manual Process (If needed)

### 1. Create HTML File
Copy `ride5-republic-day.html` as template

### 2. Update Content
- Change title, date, ride name
- Update thumbnail (first photo)
- Add all photos in `<div class="media-grid">`
- Add all videos
- Add YouTube links if any

### 3. Follow Steps 3-5 above

---

## Important Notes

✅ **First photo = Thumbnail** (used in social media previews)
✅ **Filename format**: `ride-[month]-[year]-[short-name].html`
✅ **Always update 3 files**: HTML page, events.json, script-reimagined-v2.js
✅ **Test locally** before pushing

---

## Quick Checklist

- [ ] Photos/videos in correct folder
- [ ] Run `generate_ride_page.py` (or create HTML manually)
- [ ] Update `events.json`
- [ ] Update `script-reimagined-v2.js`
- [ ] Test page locally
- [ ] Commit with meaningful message
- [ ] Push to remote
- [ ] Post to Strava (see STRAVA_POSTING_GUIDE.md)

---

## Example Folder Structure

```
GGI_Prod/
├── ride-feb-2026-vidhana-soudha.html  ← Generated page
├── data/
│   └── 2026/
│       ├── events.json  ← Update this
│       └── 02-February/
│           └── Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/
│               ├── GGI 01Febride 0.jpg  ← Thumbnail
│               ├── GGI 01Febride 1.jpg
│               └── GGI 01Febride 5.mp4
└── script-reimagined-v2.js  ← Update this
```
