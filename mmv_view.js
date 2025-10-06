export class matchMyVibeView {
    #model;
    #controller;
    #artist1Input;
    #artist2Input;
    #artist1SearchButton;
    #artist2SearchButton;
    #blendButton;
    #summaryButton;
    #topSong1;
    #topSong2;
    #recommendationsList;
    #summaries
    
    

    constructor(model, controller) {
        this.#model = model;
        this.#controller = controller;

        
        this.#artist1Input = document.getElementById("artist1-input");
        this.#artist2Input = document.getElementById("artist2-input");
        this.#artist1SearchButton = document.getElementById("artist1-search");
        this.#artist2SearchButton = document.getElementById("artist2-search");
        this.#topSong1 = document.getElementById("top-song1");
        this.#topSong2 = document.getElementById("top-song2");
        this.#recommendationsList = document.getElementById("recommendations-list");
        this.#blendButton = document.getElementById("blendButton");
        this.#summaryButton = document.getElementById("summaryButton");
        this.#summaries = []


        this.#bindEventListeners();
    }

    #bindEventListeners() {
        let artistSelected1;
        let artistSelected2;
        let artistName1;
        let artistName2;
        this.#artist1SearchButton.addEventListener("click", async () => {
            const artistName = this.#artist1Input.value.trim();
            if (artistName) {
                artistName1 = artistName;
                artistSelected1 = await this.#controller.searchAndDisplayArtist(artistName, "artistBox1");
                console.log("Artist 1 stored as", artistSelected1);
            } else {
                this.displayError("Please enter a name for 'Your Artist'.");
            }
        });

        this.#artist2SearchButton.addEventListener("click", async () => {
            const artistName = this.#artist2Input.value.trim();
            if (artistName) {
                artistName2 = artistName;
                artistSelected2 = await this.#controller.searchAndDisplayArtist(artistName, "artistBox2");
                console.log("Artist 2 stored as", artistSelected2);
            } else {
                this.displayError("Please enter a name for 'Their Artist'.");
            }
        });

        this.#blendButton.addEventListener("click", () => {
            console.log("Artist 1:", artistSelected1);
            console.log("Artist 2:", artistSelected2);
            if (artistSelected1 && artistSelected2) {
                this.#controller.getRecommendationsAndDisplay(artistSelected1, artistSelected2);
            } else {
                this.displayError("Please enter a name for 'Their Artist'.");
            }
        });

        this.#summaryButton.addEventListener("click", () => {
            console.log("Artist 1:", artistSelected1);
            console.log("Artist 2:", artistSelected2);
            if (artistSelected1 && artistSelected2) {
                this.#controller.getSummary(artistName1);
                this.#controller.getSummary(artistName2);
            } else {
                this.displayError("Please enter a name for 'Their Artist'.");
            }
        });
    }

    displayArtist(artist, artistBoxId) {
        const artistBox = document.getElementById(artistBoxId);
        artistBox.innerHTML = "";
        const artistImage = document.createElement("img");
        artistImage.src = artist.images[0].url;
        artistImage.alt = "Artist Image";
        artistImage.style.width = "186px";
        artistImage.style.height = "250px";
        artistBox.appendChild(artistImage);
    }

    displayRecommendations(recommendations) {
        this.#recommendationsList.innerHTML = ""; 
        recommendations.forEach(track => {
            const listItem = document.createElement("div");
            listItem.classList.add("recommendation-item");
            listItem.innerHTML = `
                <img src="${track.album.images[0].url}" alt="${track.name} Album Art" />
                <p>${track.name} by ${track.artists.map(artist => artist.name).join(", ")}</p>
                <button class="preview-button" onclick="playPreview('${track.preview_url}')">Play Preview</button>
            `;
            this.#recommendationsList.appendChild(listItem);
        });
    }

    displayError(message) {
        const errorContainer = document.createElement("div");
        errorContainer.className = "error-message";
        errorContainer.innerText = message;
        document.body.appendChild(errorContainer);

        setTimeout(() => {
            errorContainer.remove();
        }, 3000);
    }

    displaySummary(summary) {
        const summaryContainer = document.getElementById("summary_display");
        if (!summaryContainer) {
            console.error("Element with id 'summary_display' not found.");
            return;
        }

        this.#summaries.push(summary);
        if (this.#summaries.length > 2) {
            this.#summaries.shift();
        }

        summaryContainer.innerHTML = "";
        this.#summaries.forEach(text => {
            summaryContainer.innerHTML += `
                <div style="width: 100%; text-align: left; margin-bottom: 10px;">
                    ${text}
                </div>
            `;
        });
    }
    
}
let currentAudio = null;

function playPreview(previewUrl) {
    if (!previewUrl) {
        alert("Preview is not available for this song.");
        return;
    }

    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }

    currentAudio = new Audio(previewUrl);
    currentAudio.play();

    currentAudio.onended = () => {
        currentAudio = null;
    };
}


window.playPreview = playPreview;
