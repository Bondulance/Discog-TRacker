export async function getSpotifyAccessToken() {
    const client_id = process.env.SPOTIFY_CLIENT;
    const client_secret = process.env.SPOTIFY_SECRET;

    const authOptions = {
    method: "POST",
    headers: {
      "Authorization": "Basic " + Buffer.from(client_id + ":" + client_secret).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
    }),
  };

  const res = await fetch("https://accounts.spotify.com/api/token", authOptions);
  const data = await res.json();
  return data.access_token;
}