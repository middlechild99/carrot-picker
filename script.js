let score = 0;
let scoreBoard = document.getElementById("scoreBoard");
let carrots = document.querySelectorAll(".carrot");

carrots.forEach((carrot) => {
    carrot.addEventListener("click", function () {
        // increase Score
        score++;
        scoreBoard.textContent = score;

        // stop Animation
        carrot.style.animation = "none";
        carrot.style.visibility = "hidden";

        // random delay (1-4 seconds)
       let delay = 1000 + Math.random() * 3000;

       setTimeout(() => {
        carrot.style.visibility = "visible";
        carrot.style.animation = "bounce 3s infinite";
       },delay);
      });
    });
