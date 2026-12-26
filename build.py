"""Generate a self-contained booth game with validated puzzle layouts."""
from pathlib import Path
import json

root=Path(__file__).resolve().parent
layouts=[
 ("First fit",4,[2]*4),
 ("Six pack",6,[2]*6),
 ("Nested blocks",5,[3,2,2,1,1]),
 ("Nine squares",6,[2]*9),
 ("Mixed challenge",7,[3,3,2,2,2,1,1])
]
def compile_levels():
    levels=[]
    for name,target,sizes in layouts:
        if sum(s*s for s in sizes)>target**2 or len(sizes)>9:
            raise ValueError(name)
        tiles=[]
        for i,size in enumerate(sizes):
            x,y=1.75+3.25*(i%3),1.75+3.25*(i//3)
            if not 0<size<=3 or min(x,y,10-x,10-y)<size/2:
                raise ValueError(name)
            tiles.append(dict(s=size,x=x,y=y,a=0))
        levels.append(dict(name=name,target=target,sizes=sizes,tiles=tiles))
    return levels
if __name__=="__main__":
    html=(root/"template.html").read_text(encoding="utf8")
    assert html.count("LEVEL_DATA")==1
    (root/"index.html").write_text(html.replace("LEVEL_DATA",json.dumps(compile_levels())),encoding="utf8")
