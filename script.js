    function checkNumber() {
     
    var userInput = document.getElementById("userNumber").value;

      var userNumber = +userInput;

      var randomNumber = Math.floor(Math.random() * 10) + 1;

      switch (true) {
        case (userInput === ""):
          alert(" Please enter a number");
          break;

        case (userNumber < 1 || userNumber > 10):
          alert(" Please choose a number between 1 and 10!");
          break;

        case (userNumber === randomNumber):
          alert(" Congrats! You guessed right! The number was: " + randomNumber);
          break;

        default:
          alert(" Better luck next time! The number was: " + randomNumber);
      }
    }