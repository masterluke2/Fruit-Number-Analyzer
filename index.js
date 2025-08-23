const BASE_NUMBER = 42;

function greetUser(name) {
  var msg = "Hello, " + name + "!";
  console.log(msg);
  return msg;
}

function escapeHtml(str) {
  var s = (str == null) ? "" : String(str);
  return s.replace(/[&<>"']/g, function(ch) {
    switch (ch) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case "\"": return "&quot;";
      case "'": return "&#39;";
      default: return ch;
    }
  });
}

function promptForNumber(message) {
  while (true) {
    var value = prompt(message);
    if (value === null) return 0; 
    value = value.trim().replace(",", ".");
    var n = Number(value);
    if (!isNaN(n)) return n;
    alert("Please enter a valid number.");
  }
}

function runDemo() {
  var output = document.getElementById("output");
  output.innerHTML = "";

  var rawName = prompt("What's your name?");
  var name = (rawName && rawName.trim()) ? rawName.trim() : "Guest";
  var userNumber = promptForNumber("Enter a number:");

  var sum = BASE_NUMBER + userNumber;
  var difference = BASE_NUMBER - userNumber;
  var product = BASE_NUMBER * userNumber;
  var quotient = BASE_NUMBER / userNumber; 

  console.log("--- Arithmetic Results ---");
  console.log("Name:", name);
  console.log("BASE_NUMBER:", BASE_NUMBER);
  console.log("User Number:", userNumber);
  console.log("Sum:", sum);
  console.log("Difference:", difference);
  console.log("Product:", product);
  console.log("Quotient:", quotient);

  var sentence = prompt("Enter a short sentence:") || "";
  var upper = sentence.toUpperCase();
  var lower = sentence.toLowerCase();

  var signIf;
  if (userNumber > 0) signIf = "positive";
  else if (userNumber < 0) signIf = "negative";
  else signIf = "zero";

  var signTernary = (userNumber > 0) ? "positive" : ((userNumber < 0) ? "negative" : "zero");

  var range = [];
  if (userNumber >= 1) {
    for (var i = 1; i <= userNumber; i++) {
      range.push(i);
    }
  } else if (userNumber <= -1) {
    for (var j = 1; j >= userNumber; j--) {
      range.push(j);
    }
  }

  var countdown = [];
  var w = 5;
  while (w >= 0) {
    countdown.push(w);
    w--;
  }

  var fruits = [];
  for (var k = 1; k <= 3; k++) {
    var f = prompt("Enter favorite fruit #" + k + ":");
    fruits.push((f && f.trim()) ? f.trim() : "(empty)");
  }

  var greeting = greetUser(name);

  var html = "";

  html += "<section>";
  html += "<h2>1) Variables & Constants, Arithmetic</h2>";
  html += "<ul>";
  html += "<li>Name: <strong>" + escapeHtml(name) + "</strong></li>";
  html += "<li>BASE_NUMBER: <code>" + BASE_NUMBER + "</code></li>";
  html += "<li>User Number: <code>" + userNumber + "</code></li>";
  html += "<li>Sum: <code>" + sum + "</code></li>";
  html += "<li>Difference: <code>" + difference + "</code></li>";
  html += "<li>Product: <code>" + product + "</code></li>";
  html += "<li>Quotient: <code>" + quotient + "</code></li>";
  html += "</ul>";
  html += "<small>(Arithmetic results also logged to the console)</small>";
  html += "</section>";

  html += "<section>";
  html += "<h2>2) Strings & String Methods</h2>";
  html += "<p>Original: <code>" + escapeHtml(sentence) + "</code></p>";
  html += "<p>Uppercase: <code>" + escapeHtml(upper) + "</code></p>";
  html += "<p>Lowercase: <code>" + escapeHtml(lower) + "</code></p>";
  html += "</section>";

  html += "<section>";
  html += "<h2>3) If Statements & Ternary Operator</h2>";
  html += "<p>If statement says your number is: <strong>" + signIf + "</strong></p>";
  html += "<p>Ternary says: <strong>" + signTernary + "</strong></p>";
  html += "</section>";

  html += "<section>";
  html += "<h2>4) Loops</h2>";
  html += "<p>For loop (1 → your number):</p>";
  html += "<pre>" + (range.length ? range.join(", ") : "(no numbers to display for this input)") + "</pre>";
  html += "<p>While loop countdown from 5:</p>";
  html += "<pre>" + countdown.join(", ") + "</pre>";
  html += "</section>";

  html += "<section>";
  html += "<h2>5) Functions & Arrays</h2>";
  html += "<p>greetUser(name): <strong>" + escapeHtml(greeting) + "</strong></p>";
  html += "<p>Your 3 favorite fruits:</p>";
  html += "<pre>[ " + fruits.map(escapeHtml).join(", ") + " ]</pre>";
  html += "</section>";

  output.innerHTML = html;
}

document.getElementById("runBtn").addEventListener("click", runDemo);
document.getElementById("clearBtn").addEventListener("click", function () {
  document.getElementById("output").innerHTML = "";
  console.clear();
});
