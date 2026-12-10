const fs=require("fs"),path=require("path");
const dist=path.resolve("dist");
const posterB64="data:image/jpeg;base64,"+fs.readFileSync(path.join(dist,"bg/poster.jpg")).toString("base64");
let html=fs.readFileSync(path.join(dist,"posts/2026-12-09-first-blog/index.html"),"utf8");
html=html.replace(/<link rel="stylesheet" href="([^"]+)">/g,(m,href)=>{
  const c=path.join(dist,href.replace(/^\/Ryu\//,""));
  return fs.existsSync(c)?"<style>"+fs.readFileSync(c,"utf8")+"</style>":m;
});
html=html.split("/Ryu/bg/poster.jpg").join(posterB64);
html=html.split('src="/Ryu/bg/bg.mp4"').join("");
fs.writeFileSync(".preview/posts-first.html",html,"utf8");
console.log("ok");
