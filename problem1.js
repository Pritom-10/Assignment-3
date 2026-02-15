function newPrice(currentPrice, discount) {
  if (0 > discount || discount > 100)
  {
     return "Invalid";
  }
  else if (typeof discount === "number" && typeof currentPrice === "number")
  {
   const disTotal = currentPrice * (discount / 100);
   let newPrice = currentPrice - disTotal;
   const result = newPrice.toFixed(3)
   return result;
  }
  else {
    return "Invalid"
  }
}