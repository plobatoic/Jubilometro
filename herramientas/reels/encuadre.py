# Encuadre de los reels 3D: proyecta muñecos y atrezo con la cámara del motor (fov 30, 9:16) y busca la cámara
# más cercana con la que todo queda dentro (márgenes 4,5 %, pies visibles) y por debajo de los textos (techo).
# Uso: adaptar el diccionario ESC con las cajas de cada escena; `python3 herramientas/reels/encuadre.py S2`,
# o desde otro script: `sys.path.insert(0, 'herramientas/reels'); from encuadre import *; resuelve(MI_ESC)`.
# Coordenadas relativas al decorado (sin el desplazamiento x del set). Muñeco de pie: ~3,15 de alto (3,4 con gorra).
# Proyecta puntos clave de cada escena con la cámara del reel (fov 30, 9:16) y dice dónde caen en pantalla (0..1).
import numpy as np, json, sys
FOV=30; AS=9/16
def proyecta(cam_pos, mira, pts):
    p=np.array(cam_pos,float); m=np.array(mira,float); f=m-p; f/=np.linalg.norm(f)
    r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f)
    t=np.tan(np.radians(FOV/2)); out=[]
    for q in pts:
        v=np.array(q,float)-p; z=v@f; x=(v@r)/(z*t*AS); y=(v@u)/(z*t)
        out.append(((x+1)/2,(1-y)/2))
    return np.array(out)
def caja(x0,x1,y0,y1,z0,z1): return [[x,y,z] for x in (x0,x1) for y in (y0,y1) for z in (z0,z1)]
def muneco(x,z,alto=3.15,ancho=0.68,sent=False):
    if sent: return caja(x-ancho,x+ancho,0.35,alto-0.4,z-0.3,z+0.9)
    return caja(x-ancho,x+ancho,0,alto,z-0.3,z+0.3)
def informe(nombre, cam, elems, texto=0.45, sub=0.70):
    for k in ("desde","hasta"):
        c=cam[k]; lin=[]
        for n,pts in elems.items():
            a=proyecta(c["pos"],c["mira"],pts); x0,y0=a.min(0); x1,y1=a.max(0)
            aviso=("CORTA" if x0<0.03 or x1>0.97 or y1>1.0 else "")
            lin.append(f"{n}: x {x0:.2f}-{x1:.2f} y {y0:.2f}-{y1:.2f} {aviso}")
        print(f"{nombre} [{k}] "+" | ".join(lin))
import itertools
muro=lambda cx,cz,esc,filas=7: caja(cx-2.5*0.5*esc, cx+2.5*0.5*esc, 0, filas*0.3*esc, cz-0.15, cz+0.15)
def ok(cam, elems, techo, margen=0.045, suelo=0.975):
    peor=1
    for pts in elems.values():
        a=proyecta(cam["pos"],cam["mira"],pts); x0,y0=a.min(0); x1,y1=a.max(0)
        if x0<margen or x1>1-margen or y1>suelo or y0<techo: return False
    return True
def _proy(P, M, pts):
    T=np.tan(np.radians(FOV/2)); f=M-P; f=f/np.linalg.norm(f,axis=1,keepdims=True)
    r=np.cross(f,[0,1,0]); r=r/np.linalg.norm(r,axis=1,keepdims=True); u=np.cross(r,f)
    v=pts[None,:,:]-P[:,None,:]; z=np.einsum('nmk,nk->nm',v,f)
    return (np.einsum('nmk,nk->nm',v,r)/(z*T*AS)+1)/2, (1-np.einsum('nmk,nk->nm',v,u)/(z*T))/2, z
def _evalua(P, M, elems, techo, margen=0.045, suelo=0.975):
    bien=np.ones(len(P),bool); izq=np.full(len(P),9.); der=np.full(len(P),-9.)
    for pts in elems.values():
        X,Y,Z=_proy(P,M,np.array(pts,float)); x0=X.min(1); x1=X.max(1)
        bien&=(x0>=margen)&(x1<=1-margen)&(Y.max(1)<=suelo)&(Y.min(1)>=techo)&(Z.min(1)>0.5)
        izq=np.minimum(izq,x0); der=np.maximum(der,x1)
    return bien, np.abs(izq-(1-der))
def busca(elems, techo, zc=0.3, cx0=0.0):
    # 19-12-2026: vectorizado con numpy (todas las cámaras de cada distancia a la vez); mismas reglas que ok()
    C=np.array(list(itertools.product(np.arange(cx0-1.2,cx0+1.21,0.2),np.arange(1.6,3.61,0.2),np.arange(cx0-1.0,cx0+1.01,0.1),np.arange(2.4,4.21,0.1))))
    for z in np.arange(8.0,20.01,0.1):
        P=np.c_[C[:,0],C[:,1],np.full(len(C),z)]; M=np.c_[C[:,2],C[:,3],np.full(len(C),zc)]
        o1,d1=_evalua(P,M,elems,techo); o2,d2=_evalua(P+[0.25,0.05,1.0],M+[0.1,0.05,0],elems,techo); o=o1&o2
        if o.any():
            i=int(np.argmin(np.where(o,d1+d2,9e9)))
            h={"pos":[float(v) for v in P[i]],"mira":[float(v) for v in M[i]]}
            d={"pos":[h["pos"][0]+0.25,h["pos"][1]+0.05,h["pos"][2]+1.0],"mira":[h["mira"][0]+0.1,h["mira"][1]+0.05,zc]}
            return z,h,d
    return None
def desequilibrio(cam,elems):
    a=np.vstack([proyecta(cam["pos"],cam["mira"],p) for p in elems.values()]); return abs(a[:,0].min()-(1-a[:,0].max()))
ESC={
 "S1":({"luis":muneco(-0.55,0.9,3.4,0.85),"sarg":muneco(1.35,-0.2,3.4,1.1)},0.51,0.3,0.4),
 "S2":({"luis":muneco(-1.0,0.9,3.15,1.0),"muro":muro(0.4,-0.7,1.15)},0.43,0.0,0.2),
 "S3":({"sarg":muneco(0.25,0.6,3.4,1.1),"luis":muneco(-0.95,-0.7,3.4,1.0)},0.37,0.0,-0.2),
 "S4":({"luis":muneco(-0.55,1.2,3.3,1.1),"muro":muro(0.4,-0.7,1.15)},0.33,0.0,0.2),
 "S5":({"luis":muneco(0.9,0.9,3.3,1.1),"arco":caja(-0.95,2.75,0,4.5,0.2,0.4)},0.40,0.4,0.9),
 "S6":({"luis":muneco(-1.0,0.9,3.15,0.8),"muro":muro(0.4,-0.7,1.15)},0.42,0.0,0.2),
 "S7":({"luis":muneco(-0.5,0.9,3.3,1.0),"senal":caja(0.3,2.0,0,3.05,0.1,0.3)},0.42,0.4,0.4),
 "S8":({"luis":muneco(-0.6,-0.78,3.15,0.75,True),"paco":muneco(0.78,-0.78,3.3,0.75,True),"banco":caja(-1.3,1.3,0,1.3,-1.4,-0.5),"globo":caja(-0.1,0.55,2.6,3.55,-0.6,-0.4)},0.38,-0.6,0.1),
 "S9":({"luis":muneco(-0.8,0.7,3.4,0.85),"paco":muneco(0.85,0.5,3.4,0.8)},0.53,0.3,0.0),
}
def _rect(P, M, pts):
    X,Y,Z=_proy(P,M,np.array(pts,float)); return X.min(1),X.max(1),Y.min(1),Y.max(1)
def busca_sin_solape(elems, techo, pares, zc=0.3, cx0=0.0, holg=0.01):
    """Como busca(), pero además exige que cada par (a, b) de `pares` no se pise en pantalla (p. ej. cabeza / rótulo).
    Devuelve la línea de cámara lista para pegar en el reel (o None). 19-12-2026 (vender casa)."""
    C=np.array(list(itertools.product(np.arange(cx0-1.4,cx0+1.41,0.2),np.arange(1.6,4.41,0.2),np.arange(cx0-1.0,cx0+1.01,0.1),np.arange(2.4,4.21,0.1))))
    for z in np.arange(8.0,22.01,0.1):
        P=np.c_[C[:,0],C[:,1],np.full(len(C),z)]; M=np.c_[C[:,2],C[:,3],np.full(len(C),zc)]
        o=np.ones(len(P),bool); dd=np.zeros(len(P))
        for dP,dM in (([0,0,0],[0,0,0]),([0.25,0.05,1.0],[0.1,0.05,0])):
            okk,d=_evalua(P+np.array(dP),M+np.array(dM),elems,techo); o&=okk; dd+=d
            for a,b in pares:
                ax0,ax1,ay0,ay1=_rect(P+np.array(dP),M+np.array(dM),elems[a]); bx0,bx1,by0,by1=_rect(P+np.array(dP),M+np.array(dM),elems[b])
                o&=(ax1+holg<bx0)|(bx1+holg<ax0)|(ay1+holg<by0)|(by1+holg<ay0)
        if o.any():
            i=int(np.argmin(np.where(o,dd,9e9))); h=[float(v) for v in P[i]]; m=[float(v) for v in M[i]]
            return f"{{ desde: {{ pos: [{h[0]+0.25:.2f}, {h[1]+0.05:.2f}, {h[2]+1.0:.1f}], mira: [{m[0]+0.1:.2f}, {m[1]+0.05:.2f}, {zc}] }}, hasta: {{ pos: [{h[0]:.2f}, {h[1]:.2f}, {h[2]:.1f}], mira: [{m[0]:.2f}, {m[1]:.2f}, {zc}] }} }}"
    return None

def resuelve(ESC, sel=None):
    """Busca y escribe la cámara de cada escena. Otro reel puede importar este módulo y pasarle su propio ESC."""
    for k in (sel or list(ESC)):
        el,techo,zc,cx0=ESC[k]; r=busca(el,techo,zc,cx0)
        if not r: print(k,"SIN SOLUCIÓN"); continue
        z,h,d=r; print(k, "hasta", [round(v,2) for v in h["pos"]], [round(v,2) for v in h["mira"]], "desde", [round(v,2) for v in d["pos"]], [round(v,2) for v in d["mira"]])
        print(f'  {k}: {{ desde: {{ pos: {[round(v,2) for v in d["pos"]]}, mira: {[round(v,2) for v in d["mira"]]} }}, hasta: {{ pos: {[round(v,2) for v in h["pos"]]}, mira: {[round(v,2) for v in h["mira"]]} }} }},')
        informe(k,{"desde":d,"hasta":h},el)
if __name__ == "__main__": resuelve(ESC, sys.argv[1:])
