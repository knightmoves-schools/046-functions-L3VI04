// Declare a function named square that takes one number and returns that number multiplied by itself
function square(number) {
  return number * number;
}

// Assign the innerHTML of the HTML element with the id "result" to the return value of square(5)
document.getElementById("result").innerHTML = square(5);

