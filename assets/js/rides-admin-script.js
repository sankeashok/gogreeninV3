// GoGreenIn Rides Admin - Google Apps Script
// This script reads Google Sheet data and generates events.json files

const SHEET_NAME = 'Rides Data';
const GITHUB_REPO = 'YOUR_GITHUB_USERNAME/YOUR_REPO_NAME';
const GITHUB_TOKEN = PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');

// Main function to generate all JSON files
function generateAllJSON() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);
  
  // Group rides by year
  const yearData = {};
  
  rows.forEach(row => {
    const status = row[7]; // Status column
    if (status !== 'PUBLISHED') return;
    
    const year = row[0];
    const month = String(row[1]).padStart(2, '0');
    const rideName = row[2];
    const description = row[3];
    const url = row[4];
    const photoLinks = row[5];
    const videoLinks = row[6];
    
    if (!year || !month || !rideName) return;
    
    // Initialize year structure
    if (!yearData[year]) {
      yearData[year] = {
        year: parseInt(year),
        title: `${year - 2008} Years Legacy`,
        months: {}
      };
    }
    
    // Initialize month structure
    if (!yearData[year].months[month]) {
      yearData[year].months[month] = {
        name: getMonthName(month),
        rides: 0,
        cyclists: 0,
        events: []
      };
    }
    
    // Add event
    yearData[year].months[month].events.push({
      name: rideName,
      url: url || '',
      photos: parseLinks(photoLinks),
      videos: parseLinks(videoLinks),
      description: description || ''
    });
    
    yearData[year].months[month].rides++;
  });
  
  // Generate JSON files for each year
  Object.keys(yearData).forEach(year => {
    const jsonContent = JSON.stringify(yearData[year], null, 2);
    saveToGitHub(year, jsonContent);
    Logger.log(`Generated: ${year}/events.json`);
  });
  
  SpreadsheetApp.getUi().alert('✅ JSON files generated successfully!');
}

// Parse comma-separated links or Google Drive folder
function parseLinks(linkString) {
  if (!linkString) return [];
  
  // Check if it's a Google Drive folder link
  if (linkString.includes('drive.google.com/drive/folders/')) {
    return getDriveImages(linkString);
  }
  
  // Otherwise, split by comma
  return linkString.split(',').map(link => link.trim()).filter(link => link);
}

// Get images from Google Drive folder
function getDriveImages(folderUrl) {
  try {
    const folderId = folderUrl.match(/folders\/([a-zA-Z0-9_-]+)/)[1];
    const folder = DriveApp.getFolderById(folderId);
    const files = folder.getFiles();
    const images = [];
    
    while (files.hasNext()) {
      const file = files.next();
      const mimeType = file.getMimeType();
      
      if (mimeType.startsWith('image/') || mimeType.startsWith('video/')) {
        images.push(file.getUrl());
      }
    }
    
    return images;
  } catch (e) {
    Logger.log('Error accessing Drive folder: ' + e);
    return [];
  }
}

// Save JSON to GitHub (optional - requires GitHub token)
function saveToGitHub(year, jsonContent) {
  if (!GITHUB_TOKEN) {
    Logger.log('GitHub token not set. Skipping auto-commit.');
    return;
  }
  
  const path = `data/${year}/events.json`;
  const url = `https://api.github.com/repos/${GITHUB_REPO}/contents/${path}`;
  
  try {
    // Get current file SHA (needed for update)
    const getResponse = UrlFetchApp.fetch(url, {
      headers: { 'Authorization': 'token ' + GITHUB_TOKEN },
      muteHttpExceptions: true
    });
    
    let sha = null;
    if (getResponse.getResponseCode() === 200) {
      sha = JSON.parse(getResponse.getContentText()).sha;
    }
    
    // Update or create file
    const payload = {
      message: `Update ${year} rides data`,
      content: Utilities.base64Encode(jsonContent),
      sha: sha
    };
    
    UrlFetchApp.fetch(url, {
      method: 'put',
      headers: {
        'Authorization': 'token ' + GITHUB_TOKEN,
        'Content-Type': 'application/json'
      },
      payload: JSON.stringify(payload)
    });
    
    Logger.log(`Committed to GitHub: ${path}`);
  } catch (e) {
    Logger.log('GitHub commit error: ' + e);
  }
}

// Helper: Get month name
function getMonthName(monthNum) {
  const months = ['January', 'February', 'March', 'April', 'May', 'June',
                  'July', 'August', 'September', 'October', 'November', 'December'];
  return months[parseInt(monthNum) - 1];
}

// Create custom menu
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Rides Admin')
    .addItem('Generate JSON Files', 'generateAllJSON')
    .addItem('Preview JSON', 'previewJSON')
    .addItem('Setup GitHub', 'setupGitHub')
    .addToUi();
}

// Preview JSON without saving
function previewJSON() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const rows = data.slice(1);
  
  const yearData = {};
  
  rows.forEach(row => {
    if (row[7] !== 'PUBLISHED') return;
    
    const year = row[0];
    const month = String(row[1]).padStart(2, '0');
    
    if (!yearData[year]) {
      yearData[year] = { year: parseInt(year), title: `${year - 2008} Years Legacy`, months: {} };
    }
    
    if (!yearData[year].months[month]) {
      yearData[year].months[month] = { name: getMonthName(month), rides: 0, cyclists: 0, events: [] };
    }
    
    yearData[year].months[month].events.push({
      name: row[2],
      url: row[4] || '',
      photos: parseLinks(row[5]),
      videos: parseLinks(row[6]),
      description: row[3] || ''
    });
    
    yearData[year].months[month].rides++;
  });
  
  const jsonPreview = JSON.stringify(yearData, null, 2);
  const ui = SpreadsheetApp.getUi();
  ui.alert('JSON Preview', jsonPreview.substring(0, 500) + '...', ui.ButtonSet.OK);
}

// Setup GitHub token
function setupGitHub() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.prompt('GitHub Setup', 
    'Enter your GitHub Personal Access Token:\n(Create at: github.com/settings/tokens)', 
    ui.ButtonSet.OK_CANCEL);
  
  if (response.getSelectedButton() === ui.Button.OK) {
    const token = response.getResponseText();
    PropertiesService.getScriptProperties().setProperty('GITHUB_TOKEN', token);
    ui.alert('✅ GitHub token saved successfully!');
  }
}
