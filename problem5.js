function analyzeText(str) {
  if (typeof str !== "string" || str.trim() === "") {
    return "Invalid";
  }
  else {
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