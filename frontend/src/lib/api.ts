export async function scanID(idFile: File, liveFrame: File) {
    const formData = new FormData();
    formData.append("id_image", idFile);
    formData.append("live_frame", liveFrame);
  
    const res = await fetch("http://localhost:5173/api/scan_id", {
      method: "POST",
      body: formData
    });
  
    return await res.json();
  }
  