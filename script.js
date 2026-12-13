let selectedCharIndex = 0;
let soundEnabled = true;

function selectCharacter(index, element){
    selectedCharIndex = index;
    document.querySelectorAll(".char-option").forEach((card) => {
        card.classList.remove("selected");
    });
    element.classList.add("selected");
}


function toggleSound(){
    soundEnabled = !soundEnabled;
    document.getElementById("soundToggle").innerText = soundEnabled ? "ON" : "OFF";

}


function startGame(){
    //set timer based on difficulty
    const difficulty = document.getElementById("difficultySelect").value;

    // save the player's choices in the browser so game.html can read them
    localStorage.setItem("busDash_char", selectedCharIndex);
    localStorage.setItem("busDash_diff", difficulty);
    localStorage.setItem("busDash_sound", soundEnabled);

//navigate to the seperate gameplay page

    window.location.href = "game.html";
}