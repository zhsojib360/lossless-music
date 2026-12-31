export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        name: "Lossless Music API",
        status: "online",
        formats: ["FLAC"],
        quality: [
          "16-bit/44.1kHz",
          "24-bit/96kHz",
          "24-bit/192kHz"
        ]
      });
    }

    if (url.pathname === "/health") {
      return Response.json({ status: "ok" });
    }

    return Response.json(
      { error: "Not found" },
      { status: 404 }
    );
  }
};
