import yt_dlp
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="Facebook Video Downloader API")

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class VideoRequest(BaseModel):
    url: str

class VideoFormat(BaseModel):
    format_id: str
    resolution: Optional[str]
    ext: str
    url: str
    filesize: Optional[float]
    quality: Optional[str]

class VideoInfo(BaseModel):
    title: str
    thumbnail: Optional[str]
    duration: Optional[float]
    formats: List[VideoFormat]
    source: str

@app.post("/api/extract", response_model=VideoInfo)
async def extract_info(request: VideoRequest):
    if not request.url:
        raise HTTPException(status_code=400, detail="URL is required")

    ydl_opts = {
        'format': 'best',
        'quiet': True,
        'no_warnings': True,
        'skip_download': True,
    }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(request.url, download=False)
            
            # Filter and simplify formats based on updated requirements:
            # - Resolution: Minimum 720p, no maximum cap
            # - Format: MP4 only
            # - Audio: Must include audio track
            formats = []
            for f in info.get("formats", []):
                # Check for combined formats (video + audio) with a URL and MP4 extension
                if (f.get("vcodec") != "none" and 
                    f.get("acodec") != "none" and 
                    f.get("url") and 
                    f.get("ext") == "mp4"):
                    
                    height = f.get("height") or 0
                    res = f.get("format_note") or f.get("resolution") or f"{height}p"
                    
                    formats.append({
                        "format_id": f.get("format_id"),
                        "resolution": str(res),
                        "ext": "mp4",
                        "url": f.get("url"),
                        "filesize": f.get("filesize") or f.get("filesize_approx"),
                        "height": height
                    })

            if not formats:
                # Try to find Facebook's direct HD or SD links in the info object
                # These are often available even when combined formats aren't in the formats list
                direct_urls = []
                if info.get("url"): # Best combined URL found by yt-dlp
                    direct_urls.append({
                        "resolution": "Best Available",
                        "url": info.get("url"),
                        "height": info.get("height") or 720
                    })
                
                # Some FB videos have specific entries in the info dict
                for key in ["hd", "sd"]:
                    if info.get(key):
                        direct_urls.append({
                            "resolution": key.upper(),
                            "url": info.get(key),
                            "height": 1080 if key == "hd" else 360
                        })
                
                for d in direct_urls:
                    formats.append({
                        "format_id": "direct",
                        "resolution": d["resolution"],
                        "ext": "mp4",
                        "url": d["url"],
                        "filesize": None,
                        "height": d["height"]
                    })

            if not formats:
                raise HTTPException(
                    status_code=400, 
                    detail="This video is served in separate streams that require merging. Please try another video or install ffmpeg on the server."
                )

            # Sort formats by height (highest first)
            formats.sort(key=lambda x: x["height"], reverse=True)
            
            # Final cleanup for UI
            final_formats = []
            seen_urls = set()
            for f in formats:
                if f["url"] not in seen_urls:
                    f["quality"] = "HD" if f["height"] >= 720 else "SD"
                    # Remove height helper
                    height = f.pop("height")
                    # If resolution is just a number, add 'p'
                    if f["resolution"].isdigit():
                        f["resolution"] = f"{f['resolution']}p"
                    final_formats.append(f)
                    seen_urls.add(f["url"])

            return {
                "title": info.get("title", "Facebook Video"),
                "thumbnail": info.get("thumbnail"),
                "duration": info.get("duration"),
                "formats": final_formats,
                "source": "facebook"
            }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Extraction error: {str(e)}")
        raise HTTPException(status_code=400, detail=f"Could not extract video info. Error: {str(e)}")

@app.get("/api/download")
async def download_proxy(url: str, filename: str):
    from fastapi.responses import StreamingResponse
    from urllib.parse import quote
    import httpx

    # Clean filename
    clean_filename = "".join([c for c in filename if c.isalnum() or c in (" ", ".", "_", "-")]).strip()
    if not clean_filename:
        clean_filename = "video"
    
    encoded_filename = quote(f"{clean_filename}.mp4")

    async def stream_video():
        # Increase timeout and use a larger buffer for faster streaming
        async with httpx.AsyncClient(timeout=None, follow_redirects=True) as client:
            async with client.stream("GET", url) as response:
                # 64KB chunks for better throughput
                async for chunk in response.aiter_bytes(chunk_size=65536):
                    yield chunk

    return StreamingResponse(
        stream_video(),
        headers={
            "Content-Disposition": f"attachment; filename*=UTF-8''{encoded_filename}",
            "Content-Type": "video/mp4"
        }
    )

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
