import { spotifyApiCalls } from './mmv_model.js';

const clientId = "3bd3f12eebc145d288a17e7aab49d19d";
const clientSecret = "7421d8350e6d47a1a94218580a236627";

async function run() {
    const spotify = new spotifyApiCalls(clientId, clientSecret);

    await spotify.getAccessToken();

    const artist = await spotify.searchForArtist("Tems");
    console.log("Artist:", artist);

    let topSong;

    if (artist) {
        topSong = await spotify.getSongsByArtists(artist.id);
        console.log("Top Song:", topSong);
    }

    if (artist && artist.id) {
        const recommendations = await spotify.getRecommendation(topSong.id);
        console.log("Recommendations:", recommendations);

        recommendations.forEach((rec, idx) => {
            const Name = rec.name; 
            console.log(`${idx}. ${Name}`);
        });  
    }
}


async function wiki() {
    const spotify = new spotifyApiCalls(clientId, clientSecret);
    try {
        const summary = await spotify.fetchSummary("Davido");
        console.log("Artist summary:  ", summary);
    } catch (e) {
        console.log("Error:  ", e)
    }
}


wiki();
// run();
