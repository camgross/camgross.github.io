/**
 * GreaterThan Media contact form handler (Google Apps Script web app).
 *
 * The site's Contact form posts here. Each message is emailed to TO_ADDRESS,
 * with Reply-To set to the sender, so you can answer straight from your inbox.
 * Setup steps are in README.md next to this file.
 */

var TO_ADDRESS = 'cam@camgross.com';   // where messages are delivered
var SUBJECT_PREFIX = '[camgross.github.io] ';
var MAX_PER_HOUR = 20;                 // simple guard against floods
var MAX_LEN = { name: 200, email: 320, message: 5000 };

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Honeypot: real visitors never fill this hidden field.
  if (p._gotcha) return json_({ ok: true });

  var name = clean_(p.name, MAX_LEN.name);
  var email = clean_(p._replyto || p.email, MAX_LEN.email);
  var message = clean_(p.message, MAX_LEN.message);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json_({ ok: false, error: 'Please fill in your name, a valid email and a message.' });
  }

  var cache = CacheService.getScriptCache();
  var count = Number(cache.get('sent_this_hour') || 0);
  if (count >= MAX_PER_HOUR) {
    return json_({ ok: false, error: 'Too many messages right now. Please email directly.' });
  }
  cache.put('sent_this_hour', String(count + 1), 3600);

  MailApp.sendEmail({
    to: TO_ADDRESS,
    replyTo: email,
    subject: SUBJECT_PREFIX + 'Message from ' + name,
    body: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
  });

  return json_({ ok: true });
}

// A plain visit to the web app URL shows this, so you can check it is deployed.
function doGet() {
  return json_({ ok: true, status: 'Contact form handler is running.' });
}

// Run this once from the editor to check that mail arrives.
function testSend() {
  MailApp.sendEmail(TO_ADDRESS, SUBJECT_PREFIX + 'Test', 'The contact form script can send mail.');
}

function clean_(value, max) {
  return String(value || '').trim().slice(0, max);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
