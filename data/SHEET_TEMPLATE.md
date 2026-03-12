# Google Sheet Template

## Copy this structure to your Google Sheet

### Sheet Name: `Rides Data`

### Column Headers (Row 1):

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| Year | Month | Ride Name | Description | URL | Photo Links | Video Links | Status |

---

## Sample Data (Copy these rows):

### Row 2:
```
2026 | 01 | Ride 1 - New Year Kickoff | Endurance ride to Chikka Tirupathi | https://youtube.com/shorts/abc123 | https://drive.google.com/drive/folders/1a2b3c4d5e6f | https://youtube.com/watch?v=xyz789 | PUBLISHED
```

### Row 3:
```
2026 | 01 | Ride 2 - Website Launch Day | Celebrating gogreenin.org launch | https://youtube.com/shorts/FceLuIk_1n4 | https://drive.google.com/drive/folders/2b3c4d5e6f7g | | PUBLISHED
```

### Row 4:
```
2026 | 01 | Ride 3 - KBDA Cycle Ride | Powered by HCL Cyclothon | https://youtube.com/shorts/t1ylrrnwlGQ | https://drive.google.com/drive/folders/3c4d5e6f7g8h | https://youtube.com/watch?v=abc,https://youtube.com/watch?v=def | PUBLISHED
```

### Row 5 (Draft Example):
```
2026 | 02 | Ride 4 - Republic Day Special | Annual republic day celebration | | | | DRAFT
```

---

## Column Descriptions:

- **Year**: 4-digit year (e.g., 2026, 2027)
- **Month**: 2-digit month with leading zero (01-12)
- **Ride Name**: Full ride name with number (e.g., "Ride 1 - Description")
- **Description**: Brief description of the ride
- **URL**: Main link (Facebook post, YouTube video, etc.) - Optional
- **Photo Links**: Google Drive folder link OR comma-separated image URLs
- **Video Links**: Comma-separated YouTube/video URLs - Optional
- **Status**: Either "PUBLISHED" or "DRAFT"

---

## Important Notes:

1. **Month Format**: Always use 2 digits (01, 02, 03... 12)
2. **Status**: Only "PUBLISHED" rides appear on website
3. **Photo Links**: 
   - Google Drive folder: Script auto-extracts all images
   - Direct URLs: Separate with commas (no spaces)
4. **Video Links**: Separate multiple videos with commas
5. **Empty Cells**: Leave blank if no data (don't use "N/A" or "-")

---

## Data Validation (Optional but Recommended):

### For Month Column (B):
- Data validation: List of items
- Items: 01,02,03,04,05,06,07,08,09,10,11,12

### For Status Column (H):
- Data validation: List of items
- Items: PUBLISHED,DRAFT

---

## Quick Copy Template:

```csv
Year,Month,Ride Name,Description,URL,Photo Links,Video Links,Status
2026,01,Ride 1 - New Year Kickoff,Endurance ride to Chikka Tirupathi,https://youtube.com/shorts/abc123,https://drive.google.com/drive/folders/xyz,https://youtube.com/watch?v=abc,PUBLISHED
2026,01,Ride 2 - Website Launch,Celebrating gogreenin.org launch,https://youtube.com/shorts/FceLuIk_1n4,https://drive.google.com/drive/folders/abc,,PUBLISHED
2026,02,Ride 3 - Republic Day,Annual celebration ride,,,https://youtube.com/watch?v=def,DRAFT
```

---

## After Setup:

1. Fill in your ride data
2. Run: **Rides Admin** → **Generate JSON Files**
3. Check generated JSON in Apps Script logs
4. Your website auto-updates!

---

**Template Ready!** Start adding your rides. 🚴‍♂️
