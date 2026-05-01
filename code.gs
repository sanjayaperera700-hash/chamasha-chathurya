function doPost(e) {
  var sheetId = "1YASBT5DkV2DVqEIH9uZHk7iyq2GolHVLpfe0MJtpOwE"; // Your Spreadsheet ID
  var sheetName = "rsvp"; // The name of the sheet (tab)
  
  try {
    var ss = SpreadsheetApp.openById(sheetId);
    var sheet = ss.getSheetByName(sheetName);
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      // Add headers
      sheet.appendRow(["Full Name", "Attending", "Wishes", "Submitted At"]);
    }
    
    var data = JSON.parse(e.parameter.payload);
    
    // Append the data
    sheet.appendRow([
      data.fullName || "",
      data.attending || "",
      data.wish || "",
      data.submittedAt || new Date().toISOString()
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Handle GET requests if needed
function doGet(e) {
  return ContentService.createTextOutput("RSVP Service is Running!");
}
