// Problem-01 : Calculate the VAT Amount
function calculateVAT(amount) {
  if (typeof amount !== "number") {
    return "Invalid, you have pass a string";
  } else if (amount < 0) {
    return "Invalid";
  } else {
    const vat = 7.5;
    const vatAmount = (amount * vat) / 100;
    return vatAmount;
  }
}

const paidVat = calculateVAT("foo");
console.log(paidVat);

// Problem-02 :  Valid  Bangladeshi Number
function validContact(contactNumber) {
  if (typeof contactNumber !== "string") {
    return "Invalid";
  } else if (contactNumber.length !== 11) {
    return false;
  } else if (!contactNumber.startsWith("01")) {
    return false;
  } else if (contactNumber.includes(" ")) {
    return false;
  } else {
    return true;
  }
}

const isValidContact = validContact(true);
console.log(isValidContact);

// Problem-03 : Admission Success  (📚 Will He Succeed?)

function willSuccess(marks) {
  let passCount = 0;
  let failCount = 0;
  if (Array.isArray(marks)) {
    for (const item of marks) {
      if (item >= 50) {
        passCount++;
      } else {
        failCount++;
      }
    }
    if (passCount > failCount) {
      return true;
    } else {
      return false;
    }
  } else {
    return "Invalid";
  }
}

const marks = [48, 48, 50, 50, 100];
const isSuccess = willSuccess(marks);
console.log(isSuccess);

// Problem-04: Valid Proposal
function validProposal(person1, person2) {
  const ageDif = Math.abs(person1.age - person2.age);
  if (typeof person1 !== "object" || typeof person2 !== "object") {
    return "Invalid";
  } else {
    if (person1.gender !== person2.gender && ageDif <= 7) {
      return true;
    }
    return false;
  }
}
const person1 = { name: "Rahul", gender: "male", age: 28 };
const person2 = { name: "mitu", gender: "female", age: 42 };
const isValidProposal = validProposal(person1, person2);
console.log(isValidProposal);

// Problem-05: Let’s Calculate Total Sleep Time
function calculateSleepTime(seconds) {
  let totalSecond = 0;
  for (const second of seconds) {
    if (typeof second !== "number") {
      return "Invalid";
    } else {
      totalSecond += second;
    }
  }
  const hour = Math.floor(totalSecond / 3600);
  const remainingSecond = totalSecond % 3600;
  const minute = Math.floor(remainingSecond / 60);
  const secondRemain = remainingSecond % 60;

  return {
    hours: hour,
    minutes: minute,
    seconds: secondRemain,
  };
}

const seconds = [1000, 600, 3004, 503, 437, 280, 143, 490, 490, 400];
const totalTime = calculateSleepTime(seconds);
console.log(totalTime);
