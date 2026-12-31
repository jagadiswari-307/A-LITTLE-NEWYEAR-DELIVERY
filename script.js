
const friends = {
    "muskaan": {
        name: "Muskaan",
        image: "person1.jpg"
    },
    "shalini": {
        name: "Shalini",
        image: "person2.jpg"
    },
    "bhavya": {
        name: "Bhavya",
        image: "person3.jpg"
    },
    "annie": {
        name: "Annie",
        image: "person4.jpg"
    },
    "niharika": {
        name: "Niharika",
        image: "person5.jpg"
    },
    "ramya": {
        name: "Ramya",
        image: "person6.jpg"
    },
    "reshma": {
        name: "Reshma",
        image: "person7.jpg"
    },
    "deepika": {
        name: "Deepika",
        image: "person8.jpg"
    }
};

// Change screens
function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.add("hidden");
    });

    document.getElementById(screenId).classList.remove("hidden");
}

// Welcome screen
function showNamePage() {
    showScreen("namePage");
    document.getElementById("friendName").focus();
}

// Return to welcome
function goBack() {
    showScreen("welcome");
}

// Return to name entry
function returnToName() {
    showScreen("namePage");
    document.getElementById("friendName").value = "";
    document.getElementById("errorMessage").textContent = "";
}

// Clear error when typing
document.getElementById("friendName").addEventListener("input", function() {
    document.getElementById("errorMessage").textContent = "";
});

// Find the correct letter
document.getElementById("nameForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredName = document
        .getElementById("friendName")
        .value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    const friend = friends[enteredName];

    if (!enteredName) {
        document.getElementById("errorMessage").textContent =
            "Please enter your name first ♡";
        return;
    }

    if (friend) {
        const letterImage = document.getElementById("letterImage");

        document.getElementById("displayName").textContent = friend.name;

        letterImage.onerror = function() {
            this.alt = "Sorry, this letter could not be loaded. Please check the image file.";
        };

        letterImage.src = "images/" + friend.image;

        showScreen("letterPage");

    } else {
        document.getElementById("errorMessage").textContent =
            "Oops! We couldn't find your letter. Check your name and try again ♡";
    }
});
