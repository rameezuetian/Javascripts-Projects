const gameContainer = document.querySelector(".Container"),
      userResult = document.querySelector(".user_result img"),
      computerResult = document.querySelector(".cpu_result img"),
      resultText = document.querySelector(".result_text h2"),
      optionImages = document.querySelectorAll(".option_image");

const choices = ["rock", "paper", "scissors"];

optionImages.forEach((image, index) => {
    image.addEventListener("click", () => {
        image.classList.add("active");

        optionImages.forEach((otherImage, otherIndex) => {
            if (index !== otherIndex) {
                otherImage.classList.remove("active");
            }
        });

        let imgSrc = image.getAttribute("src");
        userResult.setAttribute("src", imgSrc);

        let randomNumber = Math.floor(Math.random() * 3);
        let computerImgPath = `images/${choices[randomNumber]}.png`;
        computerResult.setAttribute("src", computerImgPath);

        let userChoice = choices[index];
        let computerChoice = choices[randomNumber];

        // Determine winner
        let result = determineWinner(userChoice, computerChoice);
        resultText.textContent = result;
    });
});

function determineWinner(user, computer) {
    if (user === computer) {
        return "It's a Draw!";
    }

    if (
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
    ) {
        return "You Win!";
    }

    return "Computer Wins!";
}