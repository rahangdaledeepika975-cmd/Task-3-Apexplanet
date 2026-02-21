function getJoke() {

    document.getElementById("joke").innerText = "Loading joke... 😂";

    fetch("https://official-joke-api.appspot.com/random_joke")
    .then(response => response.json())
    .then(data => {
        document.getElementById("joke").innerText =
            data.setup + " 😂 " + data.punchline;
    })
    .catch(error => {
        document.getElementById("joke").innerText =
            "Failed to load joke!";
    });
}
