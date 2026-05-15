import { lazy, useEffect, useState } from "react";

type NowPlayingData = {
    isPlaying: boolean;
    title: string | null;
    artist: string | null;
    album: string | null;
    albumImageUrl: string | null;
    songUrl: string | null;
    trackId: string | null;
};

const EMPTY_STATE: NowPlayingData = {
    isPlaying: false,
    title: null,
    artist: null,
    album: null,
    albumImageUrl: null,
    songUrl: null,
    trackId: null,
};

export default function SpotifyNowPlaying() {
    const [data, setData] = useState<NowPlayingData>(EMPTY_STATE);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const fetchNowPlaying = async () => {
            try {
                const response = await fetch("/api/spotify/now-playing");
                if (!response.ok) {
                    throw new Error("Failed to fetch now playing data");
                }

                const json = (await response.json()) as NowPlayingData;

                if (mounted) {
                    setData(json);
                    setLoading(false);
                }
            } 
            catch (error) {
                console.error("Error fetching now playing data:", error);
                if (mounted) {
                    setData(EMPTY_STATE);
                    setLoading(false);
                }
            }
        };

        fetchNowPlaying();
        const interval = setInterval(fetchNowPlaying, 30000); // Refresh every 30 seconds

        return () => {
            mounted = false;
            clearInterval(interval);
        };
    }, []);

    if (loading) {
        return (
            <section className = "fragment">
                <p className = "fragment-label">fragment 05</p>
                <h2>now playing</h2>
                <p className = "fragment-copy">checking spotify...</p>
            </section>
        );
    }

    return (
        <section className = "fragment">
            <p className = "fragment-label">fragment 05</p>
            <h2>now playing</h2>

            {data.trackId ? (
                <div className = "spotify-card">
                    <div className= "spotify-meta">
                        <p className= "spotify-status">
                            {data.isPlaying ? "currently playing" : "last detected"}
                        </p>

                        <h3> {data.title} </h3>

                        <p className= "spotify-copy"> 
                            {data.artist}
                            {data.album ? ` - ${data.album}` : ""} 
                        </p>

                        {data.songUrl && (
                            <a 
                                href={data.songUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="spotify-link"
                            >
                                open in spotify
                            </a>
                        )}
                    </div>

                    <div className="spotify-embed-wrap">
                        <iframe
                            title="Spotify Embed"
                            src={`https://open.spotify.com/embed/track/${data.trackId}?utm_source=generator`}
                            width = "100%"
                            height = "152"
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                            style={{ border: 0, borderRadius: "16px" }}
                        />
                    </div>
                </div>   
            ) : (
                <p className = "fragment-copy">
                    not playing anything right now. that silence counts too
                </p>
            )}
        </section>
    );
}