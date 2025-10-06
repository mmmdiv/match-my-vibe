let clientId="3bd3f12eebc145d288a17e7aab49d19d"
let clientSecret="7421d8350e6d47a1a94218580a236627"


export class spotifyApiCalls {
    constructor(clientId, clientSecret) {
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.accessToken = null;
    }

    async getAccessToken() {
        const authString = btoa(`${this.clientId}:${this.clientSecret}`);
        const url = "https://accounts.spotify.com/api/token";
        const headers = {
            "Authorization": `Basic ${authString}`,
            "Content-Type": "application/x-www-form-urlencoded"
        };
        const body = "grant_type=client_credentials";

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: headers,
                body: body
            });

            if (!response.ok) throw new Error("Failed to retrieve access token");

            const data = await response.json();
            this.accessToken = data.access_token;
        } catch (error) {
            console.error("Error in getAccessToken:", error);
        }
    }

    getAuthHeader() {
        if (!this.accessToken) {
            throw new Error("Access token is missing. Please authenticate first.");
        }
        return { "Authorization": `Bearer ${this.accessToken}` };
    }

    async searchForArtist(artistName) {
        const url = "https://api.spotify.com/v1/search";
        const headers = this.getAuthHeader();
        const query = `?q=${encodeURIComponent(artistName)}&type=artist&limit=1`;
        const queryUrl = `${url}${query}`;
    
        try {
            const response = await fetch(queryUrl, {
                method: "GET",
                headers: headers
            });
    
            console.log("Response status:", response.status);
    
            if (!response.ok) throw new Error("Failed to fetch artist data");
    
            const data = await response.json();
            const artist = data.artists.items[0];
    
            if (!artist) {
                console.log("No artists with that name exist...");
                return null;
            }
            return artist;
        } catch (error) {
            console.error("Error in searchForArtist:", error);
            return null;
        }
    }
    

    async getSongsByArtists(artist_id) {
        const url = `https://api.spotify.com/v1/artists/${artist_id}/top-tracks`;
        const headers = this.getAuthHeader();

        try {
            const response = await fetch(url, {
                method: "GET",
                headers: headers
            });

            if (!response.ok) throw new Error("Failed to fetch top tracks");

            const data = await response.json();
            return data.tracks[2];
        } catch (error) {
            console.error("Error in getSongsByArtists:", error);
            return null;
        }
    }

    async getRecommendation(track_id) {
        const url = `https://api.spotify.com/v1/recommendations`;
        const headers = this.getAuthHeader();
        const params = new URLSearchParams({
            "seed_tracks": track_id,
            "limit": 10
        });

        try {
            const response = await fetch(`${url}?${params}`, {
                method: "GET",
                headers: headers
            });

            if (!response.ok) throw new Error("Failed to retrieve recommendations");

            const data = await response.json();
            return data.tracks;
        } catch (error) {
            console.error("Error in getRecommendation:", error);
            return null;
        }
    }

    async fetchSummary(topic) {
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`;
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error("Network response was not ok " + response.statusText);
            }
            const data = await response.json();
            return data.extract; 
        } catch (error) {
            console.error("There was a problem with the fetch operation:", error);
            throw error; 
        }
    }
}