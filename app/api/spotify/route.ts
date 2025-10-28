import { connectToDatabase } from "@/lib/actions/mongoose";
import { getSpotifyAccessToken } from "@/lib/actions/spotify";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const {albumname, artist} = await req.json();
        const token = await getSpotifyAccessToken();
        const query = `album:${albumname} artist:${artist}`;
        const url = `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=album&limit=1`;
        const res = await fetch(url, {
            headers : {
                Authorization : `Bearer ${token}`,
            },
        });

        const data = await res.json();
        const album = data.albums?.items?.[0];
        console.log(album);

        const albumData = {
            name : album.name,
            artist : album.artists.map((a : any) => a.name).join(", "),
            cover : album.images?.[0]?.url || "",
            spotifyID : album.id,
        };

        const {db} = await connectToDatabase();
        const newAlbum = await Album.create(albumData);
        return NextResponse.json({message: "Album saved to db", album : newAlbum});
    
    return NextResponse.json(data);
    } catch (error) {
        console.error(error);
    }
}