# Code-Free Ride Management System
## Google Sheets + Apps Script Setup

### Step 1: Create Google Sheet

1. **Go to**: [Google Sheets](https://sheets.google.com)
2. **Create new sheet** named: `GoGreenIn Rides Admin`
3. **Create these columns** in Row 1:

| Year | Month | Ride Name | Description | URL | Photo Links | Video Links | Status |
|------|-------|-----------|-------------|-----|-------------|-------------|--------|

### Step 2: Sheet Structure

**Column Details:**
- **Year**: 2026, 2027, etc.
- **Month**: 01, 02, 03... 12
- **Ride Name**: "Ride 1 - New Year Kickoff"
- **Description**: Brief ride description
- **URL**: Facebook/YouTube link (optional)
- **Photo Links**: Google Drive folder link OR comma-separated image URLs
- **Video Links**: Comma-separated video URLs
- **Status**: PUBLISHED / DRAFT

**Example Row:**
```
2026 | 01 | Ride 4 - Republic Day Special | Annual republic day celebration | https://fb.com/post123 | https://drive.google.com/drive/folders/xyz | https://youtube.com/watch?v=abc | PUBLISHED
```

### Step 3: Setup Google Drive for Photos

1. **Create folder structure**:
   ```
   GoGreenIn Media/
   ├── 2026/
   │   ├── 01-January/
   │   │   ├── Ride01/
   │   │   ├── Ride02/
   │   │   └── Ride03/
   │   └── 02-February/
   └── 2027/
   ```

2. **Share folders**: Make them "Anyone with link can view"
3. **Copy folder links** to paste in Google Sheet

### Step 4: Install Apps Script

1. **In your Google Sheet**, click: `Extensions` → `Apps Script`
2. **Delete default code**
3. **Copy-paste** the code from `rides-admin-script.js`
4. **Save** (Ctrl+S) and name it: "Rides Admin"

### Step 5: Configure Script

1. **In Apps Script**, click the gear icon ⚙️ (Project Settings)
2. **Copy** the Script ID
3. **In the script**, update line 2 with your Sheet URL

### Step 6: Deploy Web App

1. **Click**: `Deploy` → `New deployment`
2. **Select type**: Web app
3. **Execute as**: Me
4. **Who has access**: Anyone
5. **Click Deploy**
6. **Copy** the web app URL

### Step 7: Setup Auto-Generation

1. **In Apps Script**, click: `Triggers` (clock icon ⏰)
2. **Add Trigger**:
   - Function: `generateAllJSON`
   - Event source: Time-driven
   - Type: Hour timer
   - Interval: Every hour
3. **Save**

### Step 8: Manual Generation

**To generate JSON files immediately:**
1. In Google Sheet, click: `Rides Admin` menu → `Generate JSON Files`
2. Wait 10-30 seconds
3. Check your GitHub repo for new commits

### Step 9: Connect to GitHub (Optional Auto-Commit)

**For automatic GitHub updates:**
1. Create GitHub Personal Access Token
2. In Apps Script, add token to script properties
3. Script will auto-commit JSON changes

---

## How to Add New Rides (Code-Free!)

### Method 1: Google Sheet Entry
1. Open your Google Sheet
2. Add new row with ride details
3. Set Status to "PUBLISHED"
4. Wait 1 hour OR run manual generation
5. JSON files auto-update!

### Method 2: Google Form (Coming Soon)
- Fill simple form
- Auto-populates Google Sheet
- Zero technical knowledge needed

---

## Photo Management

### Option A: Google Drive Folders
1. Upload photos to Drive folder
2. Get shareable link
3. Paste link in "Photo Links" column
4. Script auto-extracts all images

### Option B: Direct Image URLs
1. Upload images to GitHub repo: `data/2026/01-January/Ride01/`
2. Get image URLs
3. Paste comma-separated in "Photo Links" column

---

## Testing

1. **Add test ride** in Google Sheet
2. **Run**: `Rides Admin` → `Generate JSON Files`
3. **Check**: `data/2026/events.json` file
4. **Verify**: Website shows new ride

---

## Troubleshooting

**JSON not generating?**
- Check Sheet column names match exactly
- Ensure Status = "PUBLISHED"
- Check Apps Script execution logs

**Photos not showing?**
- Verify Google Drive folder is public
- Check image URLs are accessible
- Ensure comma separation for multiple URLs

**Website not updating?**
- Clear browser cache
- Check JSON file was updated
- Verify file paths in JSON

---

## Benefits

✅ **No coding required** - Just fill spreadsheet  
✅ **Team collaboration** - Multiple admins can edit  
✅ **Version history** - Google Sheets tracks changes  
✅ **Automatic backups** - Google Drive handles it  
✅ **Mobile friendly** - Edit from phone via Sheets app  
✅ **Scheduled updates** - Auto-generates every hour  

---

**Next Steps**: See `rides-admin-script.js` for the Apps Script code
