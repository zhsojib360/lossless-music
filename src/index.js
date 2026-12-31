const tracks = [
  {
    id: "demo-1",
    title: "Lossless Demo Track",
    artist: "Free Music Demo",
    album: "Demo Collection",
    duration: 180,
    url: "https://archive.org/download/testmp3testfile/mpthreetest.mp3"
  }
];

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/manifest.json") {
      return Response.json({
        id: "lossless-music",
        name: "Lossless Music",
        version: "1.0.0",
        description: "Free music demo extension",
        capabilities: ["search", "stream"]
      });
    }

    if (url.pathname === "/search") {
      return Response.json({ tracks });
    }

    if (url.pathname === "/health") {
      return Response.json({ status: "ok" });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  }
};
