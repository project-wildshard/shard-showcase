export function surface(p,triangles){
  const n=new Float64Array(p.length),area=new Float64Array(p.length/3)
  for(let f=0;f<triangles.length;f+=3){
    const i=3*triangles[f],j=3*triangles[f+1],k=3*triangles[f+2]
    if(Math.max(i,j,k)>=p.length)continue
    const x=p[j]-p[i],y=p[j+1]-p[i+1],z=p[j+2]-p[i+2]
    const u=p[k]-p[i],v=p[k+1]-p[i+1],w=p[k+2]-p[i+2]
    const a=y*w-z*v,b=z*u-x*w,c=x*v-y*u,size=Math.sqrt(a*a+b*b+c*c)
    for(let h=f;h<f+3;h++){
      const id=triangles[h],t=3*id
      area[id]+=size;n[t]+=a;n[t+1]+=b;n[t+2]+=c
    }
  }
  for(let i=0;i<n.length;i+=3){
    const length=Math.hypot(n[i],n[i+1],n[i+2])||1
    n[i]/=length;n[i+1]/=length;n[i+2]/=length
  }
  return {n,area}
}
