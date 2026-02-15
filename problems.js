//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
  if (0 > discount || discount > 100) {
    return "Invalid";
  } else if (typeof discount === "number" && typeof currentPrice === "number") {
    const disTotal = currentPrice * (discount / 100);
    let newPrice = currentPrice - disTotal;
    const result = newPrice.toFixed(3);
    return result;
  } else {
    return "Invalid";
  }
}
console.log(newPrice(500, 20));

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
  if (otp.length === 8 && otp.startsWith("ph-")) {
    return true;
  } else if (typeof otp !== "string") {
    return "Invalid";
  } else {
    return false;
  }
}

//Problem-03: BCS Final Score Calculator
function finalScore({ right, wrong, skip }) {
  if (right + wrong + skip !== 100) {
    return "Invalid";
  } else {
    let rigthAns = right * 1;
    let wrongAns = wrong * 0.5;
    let result = rigthAns - wrongAns;
    return Math.round(result);
  }
}

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
  if (Array.isArray(array)) {
    const checkHa = "ha";
    const checkNa = "na";
    let haCou = 0;
    let naCou = 0;
    for (const part of array) {
      if (checkHa.includes(part)) {
        haCou++;
      } else if (checkNa.includes(part)) {
        naCou++;
      }
    }
    if (naCou > haCou) {
      return false;
    } else if (haCou > naCou) {
      return true;
    } else {
      return "equal";
    }
  } else {
    return "Invalid";
  }
}

//Problem-05: Text Analyzer for an AI Company
function analyzeText(str) {
  if (typeof str !== "string" || str.trim() === "") {
    return "Invalid";
  } else {
    const parts = str.split(" ");
    const lengths = parts.join("").length;
    let bigWord = "";
    for (let part of parts) {
      if (part.length > bigWord.length) {
        bigWord = part;
      }
    }
    return {
      longwords: bigWord,
      token: lengths,
    };
  }
}
