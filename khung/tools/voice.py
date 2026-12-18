"""Chỉ tạo các câu chưa có trong bộ nhớ đệm."""
import os,sys,json
from pathlib import Path
os.environ.setdefault("HF_HUB_OFFLINE","1")
import numpy as np
from vieneu import Vieneu
tts=Vieneu(backend="onnx")
for job in json.load(sys.stdin):
    print("Đọc dòng",job["row"],"•",job["voice"],flush=True)
    a=np.asarray(tts.infer(job["text"],voice=job["voice"])).squeeze()
    nz=np.flatnonzero(np.abs(a)>.012)
    if not len(nz):
        raise RuntimeError("Không có tiếng ở dòng "+str(job["row"]))
    a=a[max(0,nz[0]-3500):nz[-1]+5600]
    path=Path(job["file"])
    tmp=path.with_suffix(".tmp.wav")
    tts.save(a*.87/max(.01,np.max(np.abs(a))),str(tmp))
    tmp.replace(path)

