// ON LOOP order receiver.
// Paste this whole file into: Google Sheet → Extensions → Apps Script.
// Every website order becomes a new row, and you get an email.

const OWNER_EMAIL = "onloopapparel@gmail.com"; // ← change to the email that should get orders

const COLUMNS = ["Date", "Order ID", "Name", "Phone", "Email", "City", "Address",
                 "Items", "Subtotal", "Delivery", "Total (COD)", "Notes", "Status"];

function doPost(e) {
  const o = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

  if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
  sheet.appendRow([new Date(), o.orderId, o.name, "'" + o.phone, o.email, o.city, o.address,
                   o.items, o.subtotal, o.delivery, o.total, o.notes, "New"]);

  const summary =
    `Order ${o.orderId}\n\n${o.name}\n${o.phone}\n${o.address}, ${o.city}\n\n` +
    `Items: ${o.items}\nTotal to collect (cash): Rs ${o.total}\nNotes: ${o.notes || "-"}`;

  MailApp.sendEmail(OWNER_EMAIL, `New order ${o.orderId} — Rs ${o.total}`, summary);

  if (o.email) {
    MailApp.sendEmail(o.email, `Your ON LOOP order ${o.orderId}`,
      `Thank you, ${o.name}.\n\nWe've received your order and will call you shortly to confirm.\n` +
      `You'll pay Rs ${o.total} in cash on delivery.\n\n${o.items}\n\n— ON LOOP`);
  }

  return ContentService.createTextOutput("ok");
}
