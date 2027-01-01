# Video lookup service

A small Python service that finds the video files behind a link, using [yt-dlp](https://github.com/yt-dlp/yt-dlp) and FastAPI. The older [image server](../../api/README.md) calls it to make clips. You do not need it to show thumbnails. For those, [use the examples](../../examples/README.md).

## Endpoints

| Address | Reply |
| --- | --- |
| `/api/info?query=VIDEO_LINK` | What yt-dlp knows about the video, as JSON. Add `&format=` to choose a yt-dlp format. |
| `/api/version` | The yt-dlp version, as JSON |

## Files here

| File | What it does |
| --- | --- |
| [api/v1/yt-dlp.py](api/v1/yt-dlp.py) | Both endpoints |
| [requirements.txt](requirements.txt) | Python packages |
| [vercel.json](vercel.json) | Sends each address to the Python file on Vercel |

## Where next

- [The code that calls this service](../../helpers/get-ffmpeg-url.ts)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [About this repository](../../README.md)
