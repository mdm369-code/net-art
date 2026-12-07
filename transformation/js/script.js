
function changeMood(selectedMood) {

    document.body.className = selectedMood;

    let mood = document.getElementById("mood");
    let description = document.getElementById("description");

    if (selectedMood == "happy") {
        mood.innerHTML = "Happy!";
        description.innerHTML = "Everything feels bright!";
    }

    else if (selectedMood == "sad") {
        mood.innerHTML = "Sad";
        description.innerHTML = "Everything feels a little blue.";
    }

    else if (selectedMood == "angry") {
        mood.innerHTML = "Angry!";
        description.innerHTML = "Full of energy!";
    }

    else if (selectedMood == "calm") {
        mood.innerHTML = "Calm";
        description.innerHTML = "Feeling peaceful.";
    }

}
