// Task 3 & 4: input
let name = prompt("Enter customer name:");
let amount = Number(prompt("Enter purchase amount:"));
let isPremium = confirm("Is the customer a premium member?");

// Task 1 & 2: data types
let discount = 0;                  // Number
let finalAmount = 0;
let nothing = null;                // Null
let notSet;                        // Undefined
let customer = { name: name, premium: isPremium };  // Object
let items = ["Shirt", "Shoes"];    // Array
// name is a String, isPremium is a Boolean

// Task 7: comparison
let eligible = amount >= 2000;

// Task 8: logical
let premiumEligible = isPremium && amount >= 2000;

// Task 9: ternary
let rate = premiumEligible ? 20 : eligible ? 10 : 0;

// Task 5 & 6: arithmetic and assignment
discount = (amount * rate) / 100;
finalAmount = amount;
finalAmount -= discount;

// Task 10: output
alert(
  "Customer: " + name +
  "\nPurchase: ₹" + amount +
  "\nPremium: " + (isPremium ? "Yes" : "No") +
  "\nDiscount: ₹" + discount +
  "\nFinal Payable: ₹" + finalAmount
)