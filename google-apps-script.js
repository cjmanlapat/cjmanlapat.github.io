/* =====================================================================
   CONTACT FORM → GOOGLE SHEET + EMAIL ALERT
   ---------------------------------------------------------------------
   This copy is for reference. The live version already runs in the
   Google Apps Script project "Portfolio Contact Form" in the
   ccmanlapat@up.edu.ph Google account. Every message sent from the
   portfolio:
     1. is saved as a new row in the "Portfolio Contact Messages" sheet,
     2. sends an email notification to NOTIFY_EMAIL (Reply goes to the visitor).
   ===================================================================== */

var SHEET_ID = "17eaEeT83pw2wTNRn0_7YdJOzSq6IILLqkwOzrJoF6ZU";   // Portfolio Contact Messages
var NOTIFY_EMAIL = "ccmanlapat@up.edu.ph";

function doPost(e) {
  var p = (e && e.parameter) || {};
  var message = String(p.message || "").slice(0, 5000);
  if (!p.email || !message) return ContentService.createTextOutput("ignored");

  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName("Messages") || ss.insertSheet("Messages");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Date", "Name", "Email", "Subject", "Message", "Page"]);
    sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  sheet.appendRow([new Date(), p.name || "", p.email || "", p.subject || "", message, p.page || ""]);

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: p.email,
    subject: "New portfolio message: " + (p.subject || "(no subject)"),
    body: "From: " + (p.name || "") + " <" + p.email + ">\n\n" + message +
          "\n\nSaved in your sheet: https://docs.google.com/spreadsheets/d/" + SHEET_ID +
          "\n— Sent from your portfolio contact form"
  });
  return ContentService.createTextOutput("ok");
}

/* Run this once from the editor (select setup ▸ Run) to create the
   header row and give the script permission to use the sheet and email. */
function setup() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName("Messages") || ss.insertSheet("Messages");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Date", "Name", "Email", "Subject", "Message", "Page"]);
    sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  var first = ss.getSheetByName("Sheet1");
  if (first && ss.getSheets().length > 1 && first.getLastRow() === 0) ss.deleteSheet(first);
  MailApp.sendEmail(NOTIFY_EMAIL, "Portfolio contact form is connected",
    "Your portfolio contact form is set up. New messages will be saved to:\nhttps://docs.google.com/spreadsheets/d/" + SHEET_ID);
}
