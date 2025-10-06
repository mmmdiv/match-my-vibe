import { spotifyApiCalls } from "./mmv_model.js";
import { matchMyVibeController } from "./mmv_controller.js";
import { matchMyVibeView } from "./mmv_view.js";

const clientId = "3bd3f12eebc145d288a17e7aab49d19d";
const clientSecret = "7421d8350e6d47a1a94218580a236627";

const mmv_model = new spotifyApiCalls(clientId, clientSecret);
const mmv_controller = new matchMyVibeController(mmv_model);
const mmv_view = new matchMyVibeView(mmv_model, mmv_controller);  
mmv_controller.connectView(mmv_view);

(async () => {
    await mmv_controller.initializeSpotifyApi(); 
    console.log("Spotify API initialized with access token");
})();