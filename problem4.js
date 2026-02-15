function gonoVote(array) {
  if (Array.isArray(array))
  {
    const checkHa = "ha"
    const checkNa = "na"
    let haCou = 0
    let naCou = 0
    for (const part of array)
    {
      if (checkHa.includes(part))
      {
        haCou++
      }
      else if (checkNa.includes(part)) {
        naCou++
      }
    }
    if (naCou > haCou)
    {
      return false
    }
    else if (haCou > naCou)
    {
      return true
    }
    else {
      return "equal"
    }
  }
  else {
    return "Invalid"
  }
}