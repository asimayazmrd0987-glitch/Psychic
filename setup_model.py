"""Install the local model using resumable range requests and verify its digest."""
from pathlib import Path
import hashlib, os, subprocess, concurrent.futures
URL="https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf"
SIZE=1117320736
SHA="6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e"
PART=8*1024*1024
root=Path(__file__).resolve().parent/"models"
root.mkdir(exist_ok=True)
dst=root/"qwen.gguf"
def digest(path):
 h=hashlib.sha256()
 with path.open("rb") as f:
  for block in iter(lambda:f.read(1024*1024),b''):h.update(block)
 return h.hexdigest()
def download(start):
 length=min(PART,SIZE-start)
 part=root/f"qwen.{start}.part"
 if not part.exists() or part.stat().st_size!=length:
  subprocess.run(["curl","-fsSL","--max-time","180","--retry","3","-r",f"{start}-{start+length-1}",URL,"-o",str(part)],check=True)
 if part.stat().st_size != length:raise ValueError("Expected a partial response for "+str(start))
 return part
if dst.exists() and digest(dst)==SHA:
 print("Model already verified.")
else:
 with concurrent.futures.ThreadPoolExecutor(max_workers=int(os.getenv("MODEL_WORKERS","6"))) as ex:
  pieces=list(ex.map(download,range(0,SIZE,PART)))
 pending=root/"qwen.partial"
 with pending.open('wb') as f:
  for part in pieces:f.write(part.read_bytes())
 if digest(pending)!=SHA:raise ValueError("Model digest mismatch. Do not use this download.")
 os.replace(pending,dst)
 for part in pieces:part.unlink()
 print("Verified Qwen2.5 1.5B Instruct Q4_K_M")
