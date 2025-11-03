/*
  hw9-rr.js
  Author: Ralph Ramirez
  Description: Solutions for Exercises 1–20 (HW9)
  Notes:
    - Uses `var` for all variable declarations.
    - Uses camelCase for variable/function names.
    - Ends every statement with a semicolon.
    - Comments explain logic where required.
*/

// ------------------------------
// Exercise 1: Complex Arithmetic and Standard Rules
// ------------------------------
/*
  The expression: 3 + 5 * (10 / 2) - (8 - 4)
  Steps:
    1. (10 / 2) = 5
    2. 5 * 5 = 25
    3. (8 - 4) = 4
    4. 3 + 25 - 4 = 24
*/
var finalResult = 3 + 5 * (10 / 2) - (8 - 4);
console.log("Exercise 1 Result:", finalResult); // Expected output: 24;


// ------------------------------
// Exercise 2: Case Sensitivity Test
// ------------------------------
var projectIdentifier = "COMP484";
// The next line attempts to change the variable using different casing.
// ProjectIdentifier = "JS_Advanced"; // <-- would create or reference a different identifier.
// ❌ JavaScript is case-sensitive: 'projectIdentifier' !== 'ProjectIdentifier'.
// Therefore using 'ProjectIdentifier' does not reassign 'projectIdentifier'.

// Correct reassignment using exact same casing:
projectIdentifier = "JS_Advanced";
console.log("Exercise 2 Final Value:", projectIdentifier);


// ------------------------------
// Exercise 3: String Quoting Challenge
// ------------------------------
var courseDescription = "The course is \"interactive\" and involves 'scripting' logic.";
// Note: Outer quotes are double quotes; inner single quotes are used for 'scripting'.
// Also included double quotes around interactive (escaped here for clarity).
console.log("Exercise 3 courseDescription:", courseDescription);


// ------------------------------
// Exercise 4: Escaping and Console Output
// ------------------------------
var errorMessage = 'An internal server error occurred: \"Access Denied\"';
// Instruction explicitly required using backslash to escape the double quotes inside a single-quoted string.
console.log("Exercise 4 errorMessage:", errorMessage);


// ------------------------------
// Exercise 5: Type Coercion with Non-Plus Operators
// ------------------------------
var valueA = 10;
var valueB = "4";
var resultSubtraction = valueA - valueB; // numeric subtraction; "4" coerced to number 4
var resultMultiplication = valueA * valueB; // numeric multiplication; "4" coerced to number 4
console.log("Exercise 5 resultSubtraction:", resultSubtraction); // 6
console.log("Exercise 5 type of resultSubtraction:", typeof resultSubtraction); // number
console.log("Exercise 5 resultMultiplication:", resultMultiplication); // 40
console.log("Exercise 5 type of resultMultiplication:", typeof resultMultiplication); // number
console.log("Exercise 5 typeof valueB (after coercion in ops):", typeof valueB); // still string as original variable type unchanged


// ------------------------------
// Exercise 6: Understanding `null` and `undefined` Types
// ------------------------------
var unassignedVar;
var explicitNull = null;
console.log("Exercise 6 typeof unassignedVar:", typeof unassignedVar); // "undefined"
console.log("Exercise 6 typeof explicitNull:", typeof explicitNull); // "object"

/*
  Explanation:
  Historically, in JavaScript the `typeof` operator returns "object" for `null`.
  This is a long-standing language bug/quirk dating back to the first implementation
  where values were represented with a type tag; null had a tag that made typeof return "object".
  For compatibility reasons this behavior was never changed, so `typeof null === "object"`.
*/


// ------------------------------
// Exercise 7: Boolean Assignment and Type Identification
// ------------------------------
var isBlocking = true;
console.log("Exercise 7 typeof isBlocking (boolean):", typeof isBlocking); // "boolean"
isBlocking = "true"; // now a string
console.log("Exercise 7 typeof isBlocking (string):", typeof isBlocking); // "string"
// Demonstrates that JavaScript variables are dynamically/weakly typed — they hold values of any type.


// ------------------------------
// Exercise 8: Invalid Variable Naming
// ------------------------------
// The following lines would throw syntax errors if uncommented:

// var 1stVar = 5;   // Invalid: variable names cannot start with a digit.
// var my var = 3;   // Invalid: spaces are not allowed in identifier names.
// var @name = "x";  // Invalid: @ is not a permitted starting character for identifiers.

// Each is commented out and explained above to satisfy the exercise requirement.


// ------------------------------
// Exercise 9: Chained Shorthand Arithmetic
// ------------------------------
var counterValue = 50;
counterValue /= 5; // divide by 5 -> 10
counterValue -= 3; // subtract 3 -> 7
console.log("Exercise 9 counterValue:", counterValue); // 7


// ------------------------------
// Exercise 10: Prefix vs. Postfix Unary Operators
// ------------------------------
var x = 10;
var y_post = x++; // postfix: assignment happens first (y_post = 10), then x increments to 11
console.log("Exercise 10 y_post (x++):", y_post); // 10
console.log("Exercise 10 x after x++:", x); // 11

x = 10; // reinitialize
var z_pre = ++x; // prefix: x increments first (x becomes 11), then assignment (z_pre = 11)
console.log("Exercise 10 z_pre (++x):", z_pre); // 11
console.log("Exercise 10 x after ++x:", x); // 11

// Comment: postfix (x++) returns the original value then increments; prefix (++x) increments first then returns the new value.


// ------------------------------
// Exercise 11: Loose Equality and Coercion
// ------------------------------
var testNumber = 0;
var testBoolean = false;
if (testNumber == testBoolean) {
  console.log("Exercise 11: 0 and false are loosely equal (==).");
}
/*
  Explanation:
  Loose equality (==) performs type coercion. false is coerced to 0 (numeric) when compared to a number,
  so 0 == false evaluates to true.
*/


// ------------------------------
// Exercise 12: Strict Inequality Test
// ------------------------------
var versionA = 10.0;
var versionB = "10.0";
if (versionA !== versionB) {
  console.log("Exercise 12: versionA and versionB are NOT strictly equal (different types or values).");
} else {
  console.log("Exercise 12: versionA and versionB are strictly equal.");
}


// ------------------------------
// Exercise 13: Logical OR and AND Combination
// ------------------------------
var isLoggedIn = true;
var isSubscriber = false;
var isTrialExpired = false;

if ((isLoggedIn && isSubscriber) || (isLoggedIn && !isTrialExpired)) {
  console.log("Exercise 13: Access granted.");
} else {
  console.log("Exercise 13: Access denied.");
}


// ------------------------------
// Exercise 14: Simulating XOR using Nested Conditionals
// ------------------------------
var conditionA = true;
var conditionB = false;

if ((conditionA && !conditionB) || (!conditionA && conditionB)) {
  console.log("Exercise 14: XOR Success");
} else {
  console.log("Exercise 14: XOR Fail");
}


// ------------------------------
// Exercise 15: Converting IF/ELSE to Ternary Operator
// ------------------------------
var scriptLoadType = "deferred";
var loadStatus;

if (scriptLoadType === "deferred") {
  loadStatus = "Non-blocking";
} else {
  loadStatus = "Potentially Blocking";
}
console.log("Exercise 15 loadStatus (if/else):", loadStatus);

// Ternary equivalent:
var loadStatusTernary = (scriptLoadType === "deferred") ? "Non-blocking" : "Potentially Blocking";
console.log("Exercise 15 loadStatusTernary (ternary):", loadStatusTernary);


// ------------------------------
// Exercise 16: Commenting and Code Structure
// ------------------------------
/*
  calculateRenderTime
  -------------------
  Purpose:
    Calculate the estimated render time for a page by combining:
      - HTML parsing time
      - CSS processing time
      - JavaScript execution time
    (This is a conceptual placeholder - implementation would measure start/end timestamps.)
*/
function calculateRenderTime() {
  // Placeholder: would return a numeric value (e.g., milliseconds) in a real implementation.
  return null;
}
console.log("Exercise 16 calculateRenderTime (placeholder):", calculateRenderTime());


// ------------------------------
// Exercise 17: Date Object Formatting Challenge (MM/DD/YYYY)
// ------------------------------
var now = new Date();
var month = now.getMonth() + 1; // months are zero-indexed
var day = now.getDate();
var year = now.getFullYear();

// Ensure two-digit month/day formatting:
if (month < 10) {
  month = "0" + month;
}
if (day < 10) {
  day = "0" + day;
}

var formattedDate = "Today is " + month + "/" + day + "/" + year;
console.log("Exercise 17 formattedDate:", formattedDate);


// ------------------------------
// Exercise 18: Mixed Type Arithmetic Explanation
// ------------------------------
var val1 = 20;
var val2 = "5";
var sumResult = val1 + val2; // string concatenation due to + with a string operand -> "205"
var diffResult = val1 - val2; // numeric subtraction; "5" coerced to number -> 15
console.log("Exercise 18 sumResult (20 + '5'):", sumResult);
console.log("Exercise 18 diffResult (20 - '5'):", diffResult);

/*
  Explanation:
    The `+` operator acts as string concatenation when either operand is a string.
    So 20 + "5" produces the string "205".
    Other arithmetic operators like `-`, `*`, `/` force numeric coercion, so "5" is coerced to 5,
    and 20 - "5" results in the number 15.
*/


// ------------------------------
// Exercise 19: Conditional based on Type Check
// ------------------------------
var dataInput = 484;
if (typeof dataInput === "number") {
  console.log("Exercise 19: Input is numeric.");
} else {
  dataInput = true;
  console.log("Exercise 19: dataInput reassigned, new type:", typeof dataInput);
}


// ------------------------------
// Exercise 20: Simulating DOM Manipulation Timing Failure (Conceptual)
// ------------------------------
/*
  Timing issue explanation:
    If this script runs while placed in the <head> without `defer` or `async`, and the DOM <body>
    has not yet been parsed/created, referencing `document.body` or `document.getElementById(...)`
    can return `null`. Attempting to set `.innerHTML` on a null reference causes the error:
      "Cannot set property 'innerHTML' of null".
    To prevent this, either:
      - Place scripts just before the closing </body> tag,
      - Use the `defer` attribute on the script tag so it runs after parsing,
      - Or run DOM-manipulation code inside a DOMContentLoaded or window.onload handler.
*/

// Safe DOM injection (works when run after document.body exists):
var headerElement = document.createElement("h1");
headerElement.innerHTML = "Interactive Layer Loaded";
document.body.appendChild(headerElement);
// If this runs too early (before body element exists), document.body would be null and the append would fail.

console.log("Exercise 20: Attempted to inject <h1> into document body.");
