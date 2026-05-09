import yt_dlp
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from fastapi.responses import StreamingResponse
from urllib.parse import quote
import httpx

app = FastAPI(title="YTDownloader API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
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
            
            # Filter and simplify formats based on strict requirements:
            # - Resolution: 720p (720) to 1080p (1080)
            # - Format: MP4 only
            formats = []
            for f in info.get("formats", []):
                # Check for video, direct URL, and MP4 extension
                if f.get("vcodec") != "none" and f.get("url") and f.get("ext") == "mp4":
                    height = f.get("height") or 0
                    
                    # Only allow 720p to 1080p
                    if 720 <= height <= 1080:
                        res = f.get("format_note") or f.get("resolution") or f"{height}p"
                        
                        formats.append({
                            "format_id": f.get("format_id"),
                            "resolution": str(res),
                            "ext": "mp4",
                            "url": f.get("url"),
                            "filesize": f.get("filesize") or f.get("filesize_approx"),
                            "quality": "HD" if height >= 720 else "SD"
                        })

            if not formats:
                raise HTTPException(
                    status_code=400, 
                    detail="No suitable formats found. This project only supports 720p to 1080p MP4 videos."
                )

            # Sort formats by resolution/height
            formats.sort(key=lambda x: int("".join(filter(str.isdigit, x["resolution"])) or 0), reverse=True)

            return {
                "title": info.get("title", "YouTube Video"),
                "thumbnail": info.get("thumbnail"),
                "duration": info.get("duration"),
                "formats": formats,
                "source": "youtube"
            }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Could not extract video info: {str(e)}")

@app.get("/api/download")
async def download_proxy(url: str, filename: str):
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
    uvicorn.run(app, host="0.0.0.0", port=8001) # Port 8001 for YouTube project
