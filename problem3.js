function finalScore({ right, wrong, skip }){
  if (right + wrong + skip !== 100){
    return "Invalid";
  }
  else {
    let rigthAns = right * 1;
    let wrongAns = wrong * 0.5;
    let result = rigthAns - wrongAns;
    return Math.round(result)
  }
}