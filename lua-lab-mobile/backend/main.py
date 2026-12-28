import os, json, subprocess, tempfile
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import URLError
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app=FastAPI(title="Lua Lab API",version="0.3.0")
app.add_middleware(CORSMiddleware,allow_origins=["*"],allow_methods=["*"],allow_headers=["*"])
SYSTEM=("Você é Lua Lab, especialista em Roblox Luau. Ajude a criar, explicar e revisar scripts "
"para experiências próprias e ambientes autorizados. Não ajude a injetar código em clientes, "
"burlar anticheat, roubar contas ou explorar jogos de terceiros. Dê exemplos seguros para Roblox Studio.")
class Chat(BaseModel): message:str=Field(min_length=1,max_length=12000)
class Run(BaseModel): code:str=Field(min_length=1,max_length=20000)
@app.get("/api/health")
def health(): return {"status":"ok","service":"Lua Lab"}
@app.post("/api/chat")
def chat(req:Chat):
 host=os.getenv("OLLAMA_HOST","http://127.0.0.1:11434"); model=os.getenv("OLLAMA_MODEL","qwen2.5-coder:3b")
 body=json.dumps({"model":model,"stream":False,"messages":[{"role":"system","content":SYSTEM},{"role":"user","content":req.message}]}).encode()
 try:
  with urlopen(Request(host.rstrip("/")+"/api/chat",data=body,headers={"Content-Type":"application/json"}),timeout=120) as r: data=json.loads(r.read())
  return {"reply":data.get("message",{}).get("content",""),"model":model}
 except URLError: raise HTTPException(503,"Modelo local indisponível no servidor.")
@app.post("/api/run-luau")
def run(req:Run):
 binary=os.getenv("LUAU_BIN")
 if not binary: raise HTTPException(503,"Luau CLI não configurado no servidor.")
 with tempfile.TemporaryDirectory(prefix="lualab-") as tmp:
  path=Path(tmp)/"main.luau";path.write_text(req.code,encoding="utf-8")
  try: result=subprocess.run([binary,str(path)],cwd=tmp,capture_output=True,text=True,timeout=3,check=False)
  except subprocess.TimeoutExpired: raise HTTPException(408,"Tempo limite excedido.")
  return {"output":(result.stdout+result.stderr)[:12000],"exit_code":result.returncode}
