// UE 5.9 Wasm intro shell. No external network, storage or browser permissions.
;(function(){
    const sceneMarkup="<style>@font-face{font-family:brush;src:url(./shell/brush.woff2);font-display:swap}\n*{box-sizing:border-box;margin:0;padding:0}\n:host{overflow:hidden;background:#05060b;color:#fff2d5;touch-action:none;height:100%;font-family:\"Songti SC\",\"STSong\",\"Noto Serif SC\",serif;-webkit-user-select:none;user-select:none;overscroll-behavior:none}\n#scene,#scene video,#arrival,#photo,.ink,.maples,#flash{position:fixed;inset:0;width:100%;height:100%;border:none;outline:0;overflow:hidden}\n#scene{cursor:default;background:#040509}\n#scene video{display:block;object-fit:contain;outline:none}\n#arrival{z-index:2;isolation:isolate;transition:opacity .38s;background:#050a12}\n#photo{background:url(./shell/overture.jpg) center 40% / cover;filter:contrast(1.08) saturate(.94)}\n.ink{background:radial-gradient(ellipse at 54% 37%,transparent 25%,#080d1c40 56%,#050612af 110%),linear-gradient(90deg,#030710f5,#050915aa 23%,#02071300 54%),linear-gradient(0deg,#0b080fc4 -4%,transparent 44%)}\n.maples i{position:absolute;display:block;top:-12%;left:var(--x);width:var(--w);aspect-ratio:1;animation:fall var(--t) linear infinite;animation-delay:var(--d);background:linear-gradient(156deg,#fab355,#d7321e 45%,#690d0e);clip-path:polygon(48% 0,58% 32%,72% 11%,68% 44%,97% 26%,75% 61%,96% 65%,57% 72%,52% 100%,48% 70%,10% 75%,25% 63%,0 45%,31% 47%,13% 16%,41% 35%)}\n@keyframes fall{0%{transform:translate3d(0,0,0) rotate(25deg)}45%{transform:translate3d(-10vw,58vh,0) rotate(145deg) rotateY(90deg)}100%{transform:translate3d(-29vw,120vh,0) rotate(310deg) rotateY(391deg)}}\narticle{position:absolute;left:23%;top:50%;transform:translate(-50%,-48%);text-align:center;font-size:clamp(72px,min(10.6vw,17.3vh),190px);color:#fff4db;line-height:1;text-shadow:0 4px 18px #08071096}\n.arc{position:absolute;pointer-events:none;color:#d2ac6b;width:2.52em;height:2.52em;left:50%;top:27%;transform:translate(-50%,-50%) rotate(5deg);opacity:.67;z-index:-1}\nsmall{color:#edd09d;display:block;font:normal max(11px,.095em) Georgia,serif;letter-spacing:.55em;padding-left:.55em}\nh1{position:relative;font:normal 1em/1.23 brush,serif;letter-spacing:.03em;padding-left:.1em;white-space:nowrap}\nh1 i{position:absolute;top:20%;right:-.83em;font:normal .16em/1.3 brush;color:#fff1d6;background:#a82019;width:1.38em;height:1.4em;border-radius:.2em;border:1.4px solid #cd644b;outline:1px solid #792118;transform:rotate(-6deg)}\np{letter-spacing:.34em;padding-left:.34em;font-size:max(14px,.133em);font-weight:600;color:#f7dba8}\nbutton{background:linear-gradient(90deg,transparent 0%,#49362970 50%,transparent 100%);border:0;border-block:1px solid transparent;border-image:linear-gradient(90deg,transparent 4%,#d7ba80c4 50%,transparent 96%) 1;outline:0;color:#fff2d2;font:600 clamp(16px,1.45vw,26px) / 2.6 \"Songti SC\",serif;letter-spacing:.31em;text-indent:.31em;cursor:pointer;margin-top:clamp(57px,11.5vh,155px);position:relative;min-width:13.6em;transition:filter .22s}\nbutton:after,button:before{content:'';position:absolute;width:.37em;height:.37em;transform:rotate(45deg);top:43%;left:1.33em;background:#dabc80;box-shadow:0 0 10px #dda76a}\nbutton:after{left:auto;right:1.33em}\nbutton:disabled{cursor:wait;color:#efdcbbde}\nbutton:disabled:before,button:disabled:after{animation:glint 1.7s ease infinite}\nbutton:enabled:hover,button:focus-visible{filter:brightness(1.25);text-shadow:0 0 18px #e3ab54}\n@keyframes glint{50%{opacity:.3;transform:rotate(225deg) scale(.65)}}\naside{position:absolute;bottom:5%;left:23%;transform:translateX(-50%);white-space:nowrap;font-size:clamp(13px,1vw,20px);letter-spacing:.08em;text-shadow:0 1px 6px #000;font-weight:500;line-height:1}\naside span:first-child{padding-right:1.2em;border-right:1px solid #ffd89566;margin-right:1.2em}aside b{font-weight:600;color:#f7cb86}\nbody.live #arrival{opacity:0;pointer-events:none}\nbody.live #arrival[hidden]{display:none}\n#flash{background:#fff4dd;opacity:0;pointer-events:none;z-index:4}\n@media(max-aspect-ratio:5/6){#photo{background-position:58% 42%}.ink{background:linear-gradient(transparent 16%,#0a0d1663 44%,#070811db 94%)}article{top:68%;left:50%;font-size:min(19vw,10vh)}aside{left:50%;bottom:4%}button{margin-top:7vh}}\n@media(max-height:535px){button{margin-top:8vh}aside{display:none}}\n@media(prefers-reduced-motion:reduce){.maples{display:none}button:disabled:before,button:disabled:after{animation:none}}\n</style><div id=\"arrival\">\n    <div id=\"photo\"></div>\n    <div class=\"ink\"></div>\n    <div class=\"maples\" aria-hidden=\"true\"></div>\n    <article>\n        <div class=\"arc\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 200 200\" fill=\"none\">\n                <path d=\"M141 12a94 94 0 1 0 48 112A90 90 0 1 1 141 12\" fill=\"currentColor\"/>\n                <circle cx=\"100\" cy=\"100\" r=\"98\" stroke=\"currentColor\" stroke-width=\".28\" stroke-dasharray=\".45 2.8\"/>\n            </svg>\n        </div>\n        <small>O B O R O</small>\n        <h1>胧月<i>壹</i></h1>\n        <p>月 影 神 社</p>\n        <button type=\"button\" id=\"enter\" tabindex=\"-1\" aria-live=\"polite\" disabled>正在唤醒神社</button>\n    </article>\n    <aside id=\"how\"><span>金光 <b>K</b> 弹反</span><span>红字 <b>空格</b> 闪避</span></aside>\n</div>\n"
    const url=new URL(document.baseURI)
    const harness=url.searchParams.get('harness')==='1'
    const cover=()=>document.body.dataset.cover
    let shadow,root,observer,dial,peak=0
    const font=new FontFace('brush','url(./shell/brush.woff2)')
    document.fonts.add(font)
    font.load().catch(()=>{})
    const showPercent=value=>{
        if(!dial||!Number.isFinite(value))return
        peak=Math.min(1,Math.max(peak,.013,value))
        dial.setAttribute('stroke-dasharray',peak+' 1')
    }
    addEventListener('ue-progress',evt=>showPercent(evt.detail.fraction))
    function refresh(){
        if(!root)return
        const mode=cover()
        const button=shadow.getElementById('enter')
        if(mode==='failed'||mode==='ended'||mode==='lifted'){
            observer.disconnect()
            if(mode==='lifted')setTimeout(()=>root.remove(),680)
            else root.hidden=true
            return
        }
        const value=Number(document.getElementById('progressbar')?.getAttribute('aria-valuenow'))/100
        if(value>0)showPercent(value)
        button.textContent=mode==='click'?'踏入神社':mode==='level'?'正在点灯':mode==='engine'?'正在载入庭院':mode==='ready'?'月色已至':'正在唤醒神社'
        if(mode==='click'){
            button.disabled=false
            showPercent(1)
        }
    }
    function dressPage(){
        document.documentElement.lang='zh-Hans'
        const turn=document.getElementById('rotate')
        if(turn){
            const tip=turn.querySelector('span')
            tip.removeAttribute('data-i18n')
            tip.textContent='请将手机横过来，踏入神社'
            turn.style.background='linear-gradient(#0409158a,#060c19f5),url(./shell/overture.jpg) 62% center/cover'
            turn.style.color='#ffedc7'
            turn.style.fontFamily='"Songti SC","Noto Serif SC",serif'
            turn.style.letterSpacing='.095em'
            turn.querySelector('svg').style.stroke='#e9c68c'
        }
        const icon=document.createElement('link')
        icon.rel='icon'
        icon.href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M45 5A29 29 0 1 0 60 42A26 26 0 0 1 45 5" fill="#efcc88"/></svg>')
        document.head.append(icon)
        document.querySelector('canvas')?.setAttribute('aria-label','胧月，月影神社')
    }
    window.ue.shell.register({
        hideLoader:true,
        show(container){
            if(harness)return
            dressPage()
            root=document.createElement('div')
            container.append(root)
            shadow=root.attachShadow({mode:'open'})
            shadow.innerHTML=sceneMarkup
            const style=document.createElement('style')
            style.textContent=':host{position:absolute;inset:0;color-scheme:dark}#arrival{pointer-events:none}button{pointer-events:none}svg .dial{transition:stroke-dasharray .42s ease-out}'
            shadow.append(style)
            const svg=shadow.querySelector('svg')
            dial=document.createElementNS('http://www.w3.org/2000/svg','circle')
            for(const [k,v] of Object.entries({class:'dial',cx:100,cy:100,r:98,fill:'none',stroke:'#fff1c2','stroke-width':.67,'stroke-dasharray':'.015 1',pathLength:'1',transform:'rotate(-90 100 100)'}))dial.setAttribute(k,v)
            svg.appendChild(dial)
            for(let i=0;i<23;i++){
                const leaf=document.createElement('i')
                leaf.style.cssText='--x:'+((i*19)%129)+'%;--t:'+(10+i%7)+'s;--d:-'+(i*3.08%16)+'s;--w:'+(5+i%9)+'px;opacity:'+(0.25+i%5*.08)
                shadow.querySelector('.maples').append(leaf)
            }
            observer=new MutationObserver(refresh)
            observer.observe(document.body,{attributes:true,attributeFilter:['data-cover']})
            const gauge=document.getElementById('progressbar')
            if(gauge)observer.observe(gauge,{attributes:true,attributeFilter:['aria-valuenow']})
            refresh()
        },
        handoff(){showPercent(1)}
    })
    const playing=()=>!harness&&cover()==='lifted'
    const bindFullscreen=function bindFullscreen(playing){
    let pointer=null,released=0,requested=false
    function toggle(){
        if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
        else document.documentElement.requestFullscreen?.().catch(()=>{})
    }
    function cancel(){pointer=null;requested=false;released=0}
    function fromHUD(){
        if(!playing())return
        if(pointer!==null){requested=true;return}
        if(released&&performance.now()-released<2000){
            cancel()
            toggle()
        }
    }
    addEventListener('pointerdown',e=>{
        if(!playing()||!e.isPrimary||e.button!==0)return
        cancel()
        pointer=e.pointerId
    },true)
    addEventListener('pointerup',e=>{
        if(e.pointerId!==pointer)return
        pointer=null
        released=performance.now()
        if(requested)fromHUD()
    },true)
    addEventListener('pointercancel',e=>{if(e.pointerId===pointer)cancel()},true)
    addEventListener('blur',cancel)
    return {toggle,fromHUD}
}
    const {toggle:full,fromHUD}=bindFullscreen(playing)
    addEventListener('oboro-fullscreen',fromHUD)
    async function save(id=0){
        const active=()=>playing()&&(!id||Number(document.body.dataset.postcard)===id)
        const canvas=document.querySelector('canvas')
        if(!canvas?.width||!active())return
        let dest=canvas
        // UE has submitted a clean frame. Let the compositor present before capture.
        if(id)await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
        if(!active())return
        if(canvas.captureStream&&window.ImageCapture){
            let track,frame,timer
            try{
                track=canvas.captureStream(30).getVideoTracks()[0]
                const deadline=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Capture timeout')),8500)})
                frame=await Promise.race([new ImageCapture(track).grabFrame(),deadline])
                dest=document.createElement('canvas')
                dest.width=frame.width;dest.height=frame.height
                dest.getContext('2d').drawImage(frame,0,0)
            }catch{dest=canvas}
            finally{clearTimeout(timer);frame?.close();track?.stop()}
        }
        if(!active())return
        const blob=await new Promise(resolve=>dest.toBlob(resolve,'image/png'))
        if(!blob||!active())return
        const href=URL.createObjectURL(blob),anchor=document.createElement('a')
        anchor.href=href
        anchor.download='胧月-UE-'+Date.now()+'.png'
        anchor.click()
        setTimeout(()=>URL.revokeObjectURL(href),8000)
        canvas.animate([{filter:'brightness(2.2)'},{filter:'brightness(1)'}],{duration:210})
    }
    addEventListener('oboro-save',async({detail:id})=>{
        if(!id||Number(document.body.dataset.postcard)!==id)return
        try{await save(id)}
        catch(e){console.warn('保存画面失败',e)}
        finally{
            // Never release the HUD of a newer capture after cancel/re-entry.
            if(Number(document.body.dataset.postcard)===id)delete document.body.dataset.postcard
        }
    })
    addEventListener('keydown',evt=>{
        if(!playing()||evt.repeat||evt.ctrlKey||evt.metaKey||evt.altKey)return
        if(evt.code==='KeyF')full()
        if(evt.code==='KeyV'&&document.body.dataset.photo!=='1')save().catch(e=>console.warn('保存画面失败',e))
    },true)
    addEventListener('contextmenu',e=>{if(playing())e.preventDefault()},true)
})()
