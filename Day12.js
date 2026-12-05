function maskEmail(email) {
  const atIndex = email.indexOf("@");
  const firstChar = email[0];
  const lastCharBeforeAt = email[atIndex - 1];
  const domain = email.slice(atIndex);
  const middleLength = Math.max(0, atIndex - 2);
  const stars = "*".repeat(middleLength);

  return firstChar + stars + lastCharBeforeAt + domain;
}

let email = "user@example.com";
console.log(maskEmail(email));

let minIncomeForDuplex = 60000;
let minCreditScoreForDuplex = 700;
let minIncomeForCondo = 45000;
let minCreditScoreForCondo = 680;
let minIncomeForCar = 30000;
let minCreditScoreForCar = 650;

const duplexLoanMsg = getLoanMessage(85000, 850);
const condoLoanMsg = getLoanMessage(65000, 690);
const carLoanMsg = getLoanMessage(45000, 660);
const noLoanMsg = getLoanMessage(25000, 550);

console.log(duplexLoanMsg);
console.log(condoLoanMsg);
console.log(carLoanMsg);
console.log(noLoanMsg);