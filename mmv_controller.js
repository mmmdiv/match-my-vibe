export class matchMyVibeController {
    #model;
    #view;
    #recommendationsList

    constructor(model) {
        this.#model = model;
        this.#view = null;
    }
    
    connectView(view) {
        this.#view = view;
    }

    async initializeSpotifyApi() {
        await this.#model.getAccessToken();
        console.log("Spotify API initialized with access token");
    }

    async searchAndDisplayArtist(artistName, artistBoxId) {
        if (!this.#view) {
            console.error("View is not connected");
            return;
        }

        try {
            const artist = await this.#model.searchForArtist(artistName);
            console.log("Artist fetched:", artist.id);
            if (artist) {
                this.#view.displayArtist(artist, artistBoxId);
                return artist.id;
            } else {
                this.#view.displayError("No artists with that name exist...");
            }
        } catch (error) {
            console.error("Error in searchAndDisplayArtist:", error);
            this.#view.displayError("Error retrieving artist data.");
        }
    }
    

    async getRecommendationsAndDisplay(artist_id1, artist_id2) {
        if (!this.#view) {
            console.error("View is not connected");
            return;
        }

        try {
            const mostPopularSong1 = await this.#model.getSongsByArtists(artist_id1);
            const mostPopularSong2 = await this.#model.getSongsByArtists(artist_id2);

            if (!mostPopularSong1 || !mostPopularSong2) {
                this.#view.displayError("Could not retrieve songs for one or both artists.");
                return;
            }

            const recommendedSongs1 = await this.#model.getRecommendation(mostPopularSong1.id);
            const recommendedSongs2 = await this.#model.getRecommendation(mostPopularSong2.id);

            const recommendationsList = [...(recommendedSongs1 || []), ...(recommendedSongs2 || [])];
            recommendationsList.sort(() => Math.random() - 0.5);

            if (recommendationsList.length > 0) {
                this.#view.displayRecommendations(recommendationsList);
            } else {
                this.#view.displayError("No similar songs found...");
            } 
        } catch (error) {
            console.error("Error in getRecommendationsAndDisplay:", error);
            this.#view.displayError("Error retrieving recommendations.");
        }
    }

    async getSummary(artistName) {
        if (!this.#view) {
            console.error("View is not connected");
            return;
        }
    
        try {
            const summary = await this.#model.fetchSummary(artistName);
            this.#view.displaySummary(summary);
        } catch (error) {
            this.#view.displayError("Error retrieving summary.");
        }
    }
    

}