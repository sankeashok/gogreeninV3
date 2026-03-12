# 🚀 Quick Start: Code-Free Ride Management

## 5-Minute Setup

### Step 1: Create Google Sheet (2 minutes)

1. Go to [Google Sheets](https://sheets.google.com)
2. Click **+ Blank** to create new sheet
3. Rename it: `GoGreenIn Rides Admin`
4. Create a sheet tab named: `Rides Data`
5. Add these column headers in Row 1:

```
Year | Month | Ride Name | Description | URL | Photo Links | Video Links | Status
```

### Step 2: Add Sample Data (1 minute)

Copy this sample row to test:

```
2026 | 01 | Ride 4 - Republic Day Special | Annual republic day celebration ride | https://youtube.com/shorts/abc123 | https://drive.google.com/drive/folders/xyz | https://youtube.com/watch?v=def456 | PUBLISHED
```

### Step 3: Install Apps Script (2 minutes)

1. In your Google Sheet, click: **Extensions** → **Apps Script**
2. Delete all default code
3. Open `rides-admin-script.js` from this project
4. Copy ALL the code
5. Paste into Apps Script editor
6. Click **Save** (💾 icon)
7. Name it: `Rides Admin`

### Step 4: Run First Time

1. Click **Run** (▶️ icon)
2. Click **Review permissions**
3. Choose your Google account
4. Click **Advanced** → **Go to Rides Admin (unsafe)**
5. Click **Allow**
6. Wait for "Execution completed"

### Step 5: Test It!

1. Go back to your Google Sheet
2. You'll see new menu: **Rides Admin**
3. Click: **Rides Admin** → **Generate JSON Files**
4. Check the logs for success message

---

## Daily Usage (30 seconds per ride)

### Adding a New Ride:

1. Open your Google Sheet
2. Add new row with:
   - **Year**: 2026
   - **Month**: 02 (for February)
   - **Ride Name**: Ride 5 - Valentine's Day Ride
   - **Description**: Romantic evening ride
   - **URL**: (Facebook/YouTube link)
   - **Photo Links**: (Google Drive folder link)
   - **Video Links**: (YouTube links, comma-separated)
   - **Status**: PUBLISHED

3. Click: **Rides Admin** → **Generate JSON Files**
4. Done! ✅

---

## Photo Management Options

### Option A: Google Drive (Recommended)

1. Create folder: `GoGreenIn Media/2026/02-February/Ride05/`
2. Upload all photos to this folder
3. Right-click folder → **Share** → **Anyone with link can view**
4. Copy folder link
5. Paste in **Photo Links** column
6. Script auto-extracts all images!

### Option B: Direct URLs

1. Upload photos to GitHub: `data/2026/02-February/Ride05/`
2. Get image URLs
3. Paste comma-separated: `img1.jpg, img2.jpg, img3.jpg`

---

## Auto-Update Setup (Optional)

### Make it fully automatic:

1. In Apps Script, click **Triggers** (⏰ clock icon)
2. Click **+ Add Trigger**
3. Settings:
   - Function: `generateAllJSON`
   - Event source: **Time-driven**
   - Type: **Hour timer**
   - Interval: **Every hour**
4. Click **Save**

Now your website auto-updates every hour! 🎉

---

## Troubleshooting

**"Rides Admin" menu not showing?**
- Refresh the Google Sheet
- Wait 10 seconds after opening

**Script errors?**
- Check column names match exactly
- Ensure Year and Month are numbers
- Verify Status is "PUBLISHED" or "DRAFT"

**JSON not generating?**
- Check Apps Script logs: **View** → **Logs**
- Ensure at least one row has Status = "PUBLISHED"

**Photos not loading?**
- Verify Google Drive folder is public
- Check folder link is correct
- Ensure images are in supported formats (JPG, PNG)

---

## What Gets Generated?

The script creates files like:

```
data/
├── 2026/
│   └── events.json  ← Auto-generated from your Sheet!
├── 2027/
│   └── events.json
└── 2028/
    └── events.json
```

Each `events.json` contains all rides for that year, properly formatted for your website.

---

## Next Steps

1. ✅ Setup complete? Test with sample data
2. ✅ Working? Add your real ride data
3. ✅ Want auto-updates? Setup hourly trigger
4. ✅ Need simpler entry? Use `rides-form.html`

---

## Support

**Questions?** Check `RIDES_ADMIN_SETUP.md` for detailed guide.

**Need help?** Contact: prabhakarrao.cm@gmail.com
