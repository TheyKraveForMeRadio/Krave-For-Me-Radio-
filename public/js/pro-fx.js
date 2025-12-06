(async function(){
  const loadScript = (url) => new Promise((res, rej) => {
    if(document.querySelector(`script[src="${url}"]`)) return res();
    const s = document.createElement('script'); s.src = url; s.onload = res; s.onerror = rej; document.head.appendChild(s);
  });

  try {
    await loadScript('https:cdn.jsdelivr.nettsparticles@2.12.0 bufferLength;
        let x = 0;
        for(let i=0;i<bufferLength;i++){
          const v = dataArray[i] 2);
          if(i===0) c.moveTo(x,y); else c.lineTo(x,y);
          x += slice;
        }
        c.lineTo(canvas.width, canvas.height/2);
        c.stroke();
      }
      draw();
    }catch(e){ console.warn('viz attach error', e); }
  }

  function onFirstGesture(e){
    const main = document.getElementById('mainAudio');
    const fl = document.getElementById('floatAudio');
    if(main) attachVisualizerTo(main);
    if(fl) attachVisualizerTo(fl);
    window.removeEventListener('click', onFirstGesture);
    window.removeEventListener('touchstart', onFirstGesture);
  }
  window.addEventListener('click', onFirstGesture);
  window.addEventListener('touchstart', onFirstGesture);

})();