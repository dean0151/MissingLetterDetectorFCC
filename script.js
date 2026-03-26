// ============================
// 🔍 FUNCTION: FIND MISSING LETTER
// ============================
// PURPOSE:
// Check a sequence of letters and return the missing one if a gap exists
//
// MENTAL MODEL:
// Walk through the string → compare each letter with the next →
// if the sequence skips a step, calculate and return the missing letter

function fearNotLetter(str) {

  // 🔁 Loop through the string by index
  // We stop at length - 1 because we compare i with i + 1
  for (let i = 0; i < str.length - 1; i++) {

    // 🔢 Convert current and next letters to character codes (numbers)
    // charCodeAt(i) → turns "a" into 97, "b" into 98, etc.
    let current = str.charCodeAt(i);        // current letter as number
    let next = str.charCodeAt(i + 1);       // next letter as number

    // 🧠 Check if the sequence is broken
    // Normally: next should equal current + 1
    if (next != current + 1) {

      // 🎯 If there's a gap:
      // the missing letter is exactly current + 1
      // Convert that number back into a letter
      return String.fromCharCode(current + 1);
    }
  }

  // ✅ If no gaps found, return undefined (all letters present)
  return undefined;
}