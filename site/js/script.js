/* =========================================================
   script.js — written by Rahman MD Apurbo (Student ID: 25229569)
   Two things live here, both only used on the index page:

   1) showWelcomeMessage()
      Builds a time-of-day welcome message with JS and injects
      it into the #welcome-banner box on the homepage.

   2) generateFanCard()
      Takes the fan's name from the input box and builds a
      little personalized "XO fan card" with a random fan
      number, a random loyalty year, and a random favorite
      track suggestion.
   ========================================================= */

function showWelcomeMessage() {
	var banner = document.getElementById("welcome-banner");
	if (!banner) return; // only exists on index.html

	var hour = new Date().getHours();
	var greeting;
	if (hour < 12) {
		greeting = "Good morning";
	} else if (hour < 18) {
		greeting = "Good afternoon";
	} else {
		greeting = "Good evening";
	}

	banner.textContent = greeting + ", fan! Welcome to the official Gene Hackerman website. Glad you stopped by.";
}

var sampleTracks = [
	"Midnight Echoes",
	"Kissland",
	"Neon Heartbeat",
	"Afterglow",
	"Silhouette",
	"City Lights Fade",
	"Glass House"
];

function generateFanCard() {
	var nameInput = document.getElementById("fan-name");
	var output = document.getElementById("fan-card-output");
	if (!nameInput || !output) return;

	var name = nameInput.value.trim();
	if (name === "") {
		output.innerHTML = "Type your name first so I know who to make the card for!";
		output.classList.add("show");
		return;
	}

	var fanNumber = Math.floor(1000 + Math.random() * 9000);
	var memberSince = 2020 + Math.floor(Math.random() * 6);
	var track = sampleTracks[Math.floor(Math.random() * sampleTracks.length)];

	output.innerHTML =
		'<div class="card-number">FAN CARD #' + fanNumber + '</div>' +
		'<div><strong>' + name + '</strong> has been part of the XO fanbase since ' + memberSince + '.</div>' +
		'<div>Recommended track for you: <em>"' + track + '"</em></div>';

	output.classList.add("show");
}

window.addEventListener("DOMContentLoaded", showWelcomeMessage);
