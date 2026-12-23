const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TikSave · Tải video TikTok</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#19172c;font:16px Arial,sans-serif;background:#faf9ff}header,footer,main{width:min(1080px,91%);margin:auto}header,footer,form,button,.brand{display:flex;align-items:center}header,footer{justify-content:space-between;padding:25px 0}header{font-weight:bold}.brand{font-size:23px;letter-spacing:-1px;gap:10px}svg{width:22px;height:22px}.brand svg{background:#6739ef;color:white;padding:8px;border-radius:12px;width:39px;height:39px}a{color:inherit;text-decoration:none;font-size:14px}a:hover{text-decoration:underline}
section{text-align:center;padding:85px 18px 58px;background:radial-gradient(ellipse at bottom,#dfd4ff,transparent 72%),linear-gradient(125deg,#eeeaff,#f4f2ff 55%,#e0f8ff);border-radius:32px;position:relative;overflow:hidden}
h1{font-size:clamp(36px,6vw,66px);letter-spacing:-.052em;margin:0 0 36px;line-height:1.13}span{color:#6739ef}form{padding:9px;background:white;border-radius:19px;max-width:760px;margin:auto;gap:8px;box-shadow:0 12px 36px #452b9221}input{min-width:0;flex:1;border:none;padding:15px;font:inherit}button{cursor:pointer;justify-content:center;gap:8px;color:white;background:#6739ef;font:bold 16px Arial;border:none;padding:17px 24px;border-radius:13px}button:hover{filter:brightness(.93)}#paste{color:#5534be;background:#f1edff;padding:12px}button:disabled{opacity:.65}p,footer{color:#605e75;line-height:1.6}section p{font-size:14px;margin:20px 0 0}#status{font-weight:bold;color:#4722ac}h2{text-align:center;margin:55px 0 28px;font-size:29px;letter-spacing:-1px}ol{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;list-style:none;padding:0;margin-bottom:48px}li{padding:26px;background:white;border:1px solid #e7e4f1;border-radius:20px}b{display:inline-block;background:#efeaff;color:#6739ef;padding:9px 12px;border-radius:12px}h3{margin-bottom:6px}li p{margin:0;font-size:15px}footer{border-top:1px solid #dedbe9;font-size:13px;gap:18px}
@media(max-width:660px){form{flex-wrap:wrap}#save{width:100%}ol{grid-template-columns:1fr}section{padding:52px 12px 30px}input{padding:9px;font-size:16px}li{padding:18px}h2{font-size:24px}}
</style>
<header><div class="brand"><svg id="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>TikSave</div><a href="#guide">Hướng dẫn ↓</a></header>
<main><section><h1>Tải video TikTok<br><span>không dính logo</span></h1>
<form><input required aria-label="Liên kết TikTok" placeholder="Dán liên kết TikTok vào đây…" autocomplete="off"><button type="button" id="paste">Dán</button><button id="save"><svg><use href="#icon"/></svg>Tải MP4</button></form>
<p id="status" role="status"></p><p>Liên kết được gửi tới TikWM để tìm bản video không có logo.</p></section>
<h2 id="guide">Cách tải video TikTok</h2><ol>
<li><b>01</b><h3>Sao chép liên kết</h3><p>Mở video công khai trên TikTok, chọn Chia sẻ rồi chọn Sao chép liên kết.</p></li>
<li><b>02</b><h3>Dán vào TikSave</h3><p>Nhấn Dán hoặc dán trực tiếp liên kết vào ô phía trên.</p></li>
<li><b>03</b><h3>Lưu video</h3><p>Nhấn Tải MP4 và tìm video trong thư mục tải xuống trên thiết bị.</p></li></ol></main>
<footer>TikSave<small>Chỉ tải video bạn sở hữu hoặc được phép lưu.</small></footer>
<script>
const input=document.querySelector('input'),msg=document.querySelector('#status'),btn=document.querySelector('#save')
document.querySelector('#paste').onclick=async()=>{
 try{input.value=await navigator.clipboard.readText();msg.textContent=''}
 catch{input.focus();msg.textContent='Hãy dán trực tiếp vào ô liên kết.'}
}
async function checkedVideo(response){
 if(!response.ok)throw Error()
 const file=await response.blob()
 if(file.size<1024||await file.slice(4,8).text()!=='ftyp')throw Error()
 return file.slice(0,file.size,'video/mp4')
}
async function getFile(url){
 try{
 const api=await fetch('https://www.tikwm.com/api/?url='+encodeURIComponent(url),{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(18000)})
 const {data}=await api.json()
 const video=new URL(data.play)
 if(video.protocol!=='https:'||!/(^|\\.)(tiktokcdn(-us|-eu)?\\.com|tiktokv\\.com|tikwm\\.com|byteoversea\\.com)$/.test(video.hostname))throw Error()
 msg.textContent='Đang tải MP4…'
 return await checkedVideo(await fetch(video,{referrerPolicy:'no-referrer',credentials:'omit',signal:AbortSignal.timeout(90000)}))
 }catch{
 msg.textContent='Đang thử lại qua máy chủ TikSave…'
 await new Promise(resolve=>setTimeout(resolve,1200))
 const r=await fetch('/download',{method:'POST',body:url})
 if(!r.ok)throw Error('Chưa tải được video ('+r.status+'). Hãy thử lại sau hoặc dùng liên kết đầy đủ dạng @tên/video/…')
 try{return await checkedVideo(r)}catch{throw Error('Tệp video bị lỗi. Hãy thử lại sau.')}
 }
}
document.querySelector('form').onsubmit=async e=>{
 e.preventDefault();btn.disabled=true;msg.textContent='Đang lấy video…'
 try{
 const url=input.value.match(/https:\\/\\/[^\\s]+/i)?.[0]
 if(!url)throw Error('Vui lòng dán liên kết TikTok.')
 if(!/^https:\\/\\/(?:(?:www|vm|vt|m)\\.)?tiktok\\.com\\//i.test(url))throw Error('Liên kết TikTok không hợp lệ.')
 const file=await getFile(url)
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='TikSave-'+Date.now()+'.mp4';a.textContent='Nhấn để lưu lại MP4'
 msg.replaceChildren('Video đã sẵn sàng. ',a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},120000)
 }catch(err){msg.textContent=err.message}finally{btn.disabled=false}
}
</script></html>`
export default {
 async fetch(request){
 const path=new URL(request.url).pathname
 if(path==='/' && request.method==='GET')return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8'}})
 if(path!=='/download'||request.method!=='POST')return new Response(null,{status:404})
 const raw=await request.text()
 if(raw.length>4096||!/^https:\/\/(?:(?:www|vm|vt|m)\.)?tiktok\.com\/[^/]/i.test(raw))return new Response(null,{status:400})
 try{
 const url=new URL(raw)
 url.hash=''

 const response=await fetch('https://www.tikwm.com/api/?url='+encodeURIComponent(url.href),{signal:AbortSignal.timeout(20000)})
 if(!response.ok){console.warn('TikWM HTTP',response.status);return new Response(null,{status:503})}
 const {data}=await response.json()
 if(!data?.play){console.warn('No playable video');return new Response(null,{status:422})}
 const video=new URL(data.play)
 if(video.protocol!=='https:'||!/(^|\.)(tiktokcdn(-us|-eu)?\.com|tiktokv\.com|tikwm\.com|byteoversea\.com)$/.test(video.hostname))throw Error()
 const media=await fetch(video,{redirect:'error',signal:AbortSignal.timeout(90000)})
 if(media.status!==200||!media.headers.get('content-type')?.startsWith('video/mp4')||Number(media.headers.get('content-length')||1024)<1024){console.warn('Media unavailable',media.status);return new Response(null,{status:502})}
 return new Response(media.body,{headers:{'Content-Type':'video/mp4','Cache-Control':'no-store','Content-Disposition':'attachment; filename="TikSave.mp4"'}})
 }catch{return new Response(null,{status:502})}
 }
}
