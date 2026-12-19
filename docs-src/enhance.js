/* Builds the VS Code style code windows, the tabs and the playground inside a page.  Generated from the old single-page docs, then kept by hand. */
var OPT = { copy: 'Copy' };
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  var KW=/^(const|let|var|function|return|new|if|else|true|false|null|undefined|await|async|for|of|in|class|import|from|export|default|try|catch|throw|this|typeof)$/;
  function hlJs(s){
    var re=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g,out='',last=0,m;
    while((m=re.exec(s))){
      out+=esc(s.slice(last,m.index));last=re.lastIndex;var t=m[0],rest=s.slice(last,last+3);
      if(m[1])out+='<span class="c">'+esc(t)+'</span>';
      else if(m[2])out+='<span class="'+(/^\s*:/.test(rest)?'p':'s')+'">'+esc(t)+'</span>';
      else if(m[3])out+='<span class="n">'+t+'</span>';
      else if(KW.test(t))out+='<span class="k">'+t+'</span>';
      else if(/^\s*\(/.test(rest))out+='<span class="f">'+t+'</span>';
      else if(/^\s*:/.test(rest))out+='<span class="p">'+t+'</span>';
      else if(/^[A-Z][a-z]/.test(t))out+='<span class="t">'+t+'</span>';
      else out+=esc(t);
    }
    return out+esc(s.slice(last));
  }
  function hlHtml(s){
    var parts=s.split(/(<script[^>]*>[\s\S]*?<\/script>)/);
    function tags(p){return p.replace(/(<!--[\s\S]*?-->)|(<\/?)([A-Za-z][\w-]*)((?:\s+[\w:-]+(?:=(?:"[^"]*"|'[^']*'))?)*)\s*(\/?>)|([^<]+)|(<)/g,function(m,c,o,n,a,e,tx,lt){
      if(c)return '<span class="c">'+esc(c)+'</span>';
      if(n){var at=a.replace(/\s+([\w:-]+)(=("[^"]*"|'[^']*'))?/g,function(x,k,eq,v){return ' <span class="at">'+k+'</span>'+(v?'=<span class="s">'+esc(v)+'</span>':'');});return '<span class="tg">'+esc(o)+n+'</span>'+at+'<span class="tg">'+esc(e)+'</span>';}
      return esc(tx||lt||m);});}
    return parts.map(function(p){var m=p.match(/^(<script[^>]*>)([\s\S]*?)(<\/script>)$/);return m?tags(m[1])+hlJs(m[2])+tags(m[3]):tags(p);}).join('');
  }
  function hlHttp(s){return s.split('\n').map(function(L){var m=L.match(/^(GET|POST|PUT|DELETE)(\s+)(\S+)(.*)$/);if(m)return '<span class="k">'+m[1]+'</span>'+m[2]+'<span class="u">'+esc(m[3])+'</span>'+hlJs(m[4]);return hlJs(L);}).join('\n');}
  function hlCss(s){return esc(s).replace(/(\/\*[\s\S]*?\*\/)/g,'<span class="c">$1</span>').replace(/(--[\w-]+)(\s*:)/g,'<span class="p">$1</span>$2').replace(/(#[0-9a-fA-F]{3,8})\b/g,'<span class="n">$1</span>').replace(/^([^\n{]+)(\{)/gm,'<span class="t">$1</span>$2');}
  /* generic highlighter for C#, PHP, Python, Dart */
  var LANG={
    cs:{cm:/\/\/[^\n]*|\/\*[\s\S]*?\*\//.source,str:/\$?@?"(?:\\.|[^"\\\n])*"/.source,kw:/^(using|namespace|class|record|struct|interface|public|private|protected|internal|static|async|await|var|new|return|if|else|void|string|int|bool|double|decimal|null|true|false|foreach|for|while|in|try|catch|throw|override|virtual|readonly|get|set|this|base|out|ref|params|typeof|nameof|is|as|and|or|not|Task|object|long|float|char|byte|yield|default|switch|case|break|continue|where|select|from|let|init|required|file|global)$/},
    php:{cm:/\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//.source,str:/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/.source,vars:1,kw:/^(function|return|if|else|elseif|foreach|for|while|as|new|use|namespace|class|public|private|protected|static|echo|true|false|null|array|fn|try|catch|throw|extends|implements|interface|const|match|isset|empty|abstract|final|self|parent|print)$/},
    py:{cm:/#[^\n]*/.source,str:/"""[\s\S]*?"""|'''[\s\S]*?'''|[fbrFBR]?"(?:\\.|[^"\\\n])*"|[fbrFBR]?'(?:\\.|[^'\\\n])*'/.source,kw:/^(def|class|return|if|elif|else|for|in|while|import|from|as|with|try|except|finally|raise|None|True|False|await|async|lambda|pass|yield|not|and|or|is|global|nonlocal|break|continue|self)$/},
    dart:{cm:/\/\/[^\n]*|\/\*[\s\S]*?\*\//.source,str:/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/.source,kw:/^(final|var|const|class|extends|implements|with|import|void|async|await|return|if|else|for|in|while|new|null|true|false|late|required|static|Future|String|int|double|bool|override|super|this|try|catch|throw|dynamic|List|Map|Set|abstract|mixin|enum|switch|case|break|continue|get|set|factory|typedef|show|hide|as|is|part|library|export|yield)$/}
  };
  function hlGen(s,o){
    var re=new RegExp('('+o.cm+')|('+o.str+')|(\\b\\d+(?:\\.\\d+)?\\b)|(\\$[A-Za-z_]\\w*)|(@?[A-Za-z_]\\w*)','g'),out='',last=0,m;
    while((m=re.exec(s))){
      out+=esc(s.slice(last,m.index));last=re.lastIndex;var t=m[0],rest=s.slice(last,last+3);
      if(m[1])out+='<span class="c">'+esc(t)+'</span>';
      else if(m[2])out+='<span class="s">'+esc(t)+'</span>';
      else if(m[3])out+='<span class="n">'+t+'</span>';
      else if(m[4])out+=o.vars?'<span class="p">'+t+'</span>':esc(t);
      else if(t.charAt(0)==='@')out+='<span class="f">'+esc(t)+'</span>';
      else if(o.kw.test(t))out+='<span class="k">'+t+'</span>';
      else if(/^\s*\(/.test(rest))out+='<span class="f">'+t+'</span>';
      else if(/^[A-Z][a-z]/.test(t))out+='<span class="t">'+t+'</span>';
      else out+=esc(t);
    }
    return out+esc(s.slice(last));
  }
  function hlRazor(s){
    var depth=0,inCode=false;
    return s.split('\n').map(function(L){
      var tr=L.trim();
      if(!inCode&&/^@(page|inject|using|implements|inherits|model|namespace|attribute|rendermode|layout)\b/.test(tr))return hlGen(L,LANG.cs);
      if(!inCode&&/^@(code|functions)\s*\{|^@\{/.test(tr)){inCode=true;depth=0;}
      if(inCode){var o=hlGen(L,LANG.cs);for(var i=0;i<L.length;i++){if(L[i]==='{')depth++;else if(L[i]==='}')depth--;}if(depth<=0&&/\}/.test(L))inCode=false;return o;}
      return hlHtml(L).replace(/(@[A-Za-z_][\w.]*(?:\([^)]*\))?)/g,'<span class="cm">$1</span>');
    }).join('\n');
  }
  function hlIni(s){return s.split('\n').map(function(L){var t=L.trim();if(/^[#;]/.test(t))return '<span class="c">'+esc(L)+'</span>';if(/^\[.*\]$/.test(t))return '<span class="t">'+esc(L)+'</span>';var m=L.match(/^(\s*)([^=\s][^=]*)=(.*)$/);if(m)return esc(m[1])+'<span class="p">'+esc(m[2])+'</span>=<span class="s">'+esc(m[3])+'</span>';return esc(L);}).join('\n');}
  function hlDocker(s){return s.split('\n').map(function(L){if(/^\s*#/.test(L))return '<span class="c">'+esc(L)+'</span>';var m=L.match(/^(\s*)(FROM|RUN|CMD|COPY|ADD|WORKDIR|ENV|EXPOSE|ENTRYPOINT|ARG|USER|VOLUME|AS)\b(.*)$/);if(m)return esc(m[1])+'<span class="k">'+m[2]+'</span>'+esc(m[3]).replace(/(&quot;[^&]*&quot;|"[^"]*")/g,'<span class="s">$1</span>');return esc(L);}).join('\n');}
  function hlNginx(s){return s.split('\n').map(function(L){if(/^\s*#/.test(L))return '<span class="c">'+esc(L)+'</span>';var m=L.match(/^(\s*)([a-z_]+)(\s+)(.*?)(;|\{)\s*$/);if(m)return esc(m[1])+'<span class="p">'+m[2]+'</span>'+m[3]+'<span class="s">'+esc(m[4])+'</span>'+m[5];return esc(L);}).join('\n');}
  var PROMPT={term:'PS D:\\my-project&gt;',cmd:'D:\\my-project&gt;',bash:'you@linux:~/my-project$',zsh:'you@mac my-project %'},SHELL={term:'powershell',cmd:'cmd',bash:'bash',zsh:'zsh'};
  function hlTerm(L,fl){
    if(L.indexOf('> ')===0||L.indexOf('$ ')===0){
      var cmd=L.slice(2),first=true;
      var h=cmd.replace(/("[^"]*"|'[^']*')|(\s#.*$)|(\s-{1,2}[\w-]+)|(\S+)/g,function(m,s1,cm,fl2,w){if(s1)return '<span class="s">'+esc(s1)+'</span>';if(cm)return '<span class="c">'+esc(cm)+'</span>';if(fl2)return '<span class="fl">'+esc(fl2)+'</span>';if(first){first=false;return '<span class="cm">'+esc(w)+'</span>';}return esc(w);});
      return '<span class="pr">'+PROMPT[fl||'term']+'</span> '+h;
    }
    if(/^\s*#/.test(L))return '<span class="c">'+esc(L)+'</span>';
    var e=esc(L);
    if(/^(OK|PASS|ALL PASS)\b/.test(L)||/ PASS$/.test(L))return '<span class="ok">'+e+'</span>';
    if(/FAIL|CHECK THE NUMBERS|Error:/.test(L))return '<span class="er">'+e+'</span>';
    return e.replace(/(https?:\/\/[^\s]+)/g,'<span class="u">$1</span>');
  }
  var ICON={js:'#f1e05a',html:'#e34c26',json:'#cbcb41',css:'#563d7c',http:'#89e051',cs:'#68217a',php:'#777bb4',py:'#3572a5',dart:'#00b4ab',razor:'#512bd4',ini:'#999',docker:'#2496ed',nginx:'#009639'};
  var NAME={js:'JavaScript',html:'HTML',json:'JSON',css:'CSS',http:'HTTP',cs:'C#',php:'PHP',py:'Python',dart:'Dart',razor:'Razor',ini:'INI',docker:'Dockerfile',nginx:'nginx',term:'PowerShell',cmd:'Command Prompt',bash:'Bash',zsh:'Zsh'};
  function makeWin(pre){
    var lang=pre.getAttribute('data-lang')||'js',file=pre.getAttribute('data-file')||'',code=pre.querySelector('code').textContent.replace(/\n+$/,''),isTerm=!!PROMPT[lang];
    var lines;
    if(isTerm)lines=code.split('\n').map(function(L){return hlTerm(L,lang);});
    else{var h=lang==='html'?hlHtml(code):lang==='http'?hlHttp(code):lang==='css'?hlCss(code):LANG[lang]?hlGen(code,LANG[lang]):lang==='razor'?hlRazor(code):lang==='ini'?hlIni(code):lang==='docker'?hlDocker(code):lang==='nginx'?hlNginx(code):hlJs(code);lines=h.split('\n');}
    var body=lines.map(function(x){return '<span class="l">'+(x||' ')+'</span>';}).join('');
    var w=document.createElement('div');w.className='vsc';
    w.innerHTML='<div class="vsc-bar"><span class="dots"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></span><span class="t">'+(isTerm?'TERMINAL - my-project - Visual Studio Code':esc(file||NAME[lang])+' - my-project - Visual Studio Code')+'</span><button type="button" class="cp"></button></div>'+
      (isTerm?'<div class="vsc-tabs"><span>PROBLEMS</span><span>OUTPUT</span><span>DEBUG CONSOLE</span><span class="on term">TERMINAL</span><span>PORTS</span></div>':'<div class="vsc-tabs"><span class="on"><i style="background:'+(ICON[lang]||'#999')+'"></i>'+esc(file||NAME[lang])+'</span></div>')+
      '<pre class="vsc-code '+(isTerm?'tm':'ed')+'"><code>'+body+'</code></pre>'+
      '<div class="vsc-st'+(isTerm?' tm':'')+'"><span>'+(isTerm?SHELL[lang]:'')+'</span>'+(isTerm?'':'<span>'+NAME[lang]+'</span><span>UTF-8</span><span>Ln '+lines.length+'</span>')+'</div>';
    var b=w.querySelector('.cp');function lab(t){b.textContent=t?'OK':OPT.copy;}lab(false);
    b.onclick=function(){var t=isTerm?code.split('\n').filter(function(x){return x.indexOf('> ')===0||x.indexOf('$ ')===0}).map(function(x){return x.slice(2)}).join('\n')||code:code;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){lab(true)},function(){});setTimeout(function(){lab(false)},1200);};
    pre.parentNode.replaceChild(w,pre);
  }

export function enhance(root, opts) {
  OPT = Object.assign(OPT, opts || {});
  var lang = (opts && opts.lang) || 'en';
  [].forEach.call(root.querySelectorAll('[data-en]'), function (e) { e.textContent = e.getAttribute('data-' + lang) || e.getAttribute('data-en'); });   // text inside the diagrams
  [].forEach.call(root.querySelectorAll('pre[data-lang]'), makeWin);
  /* ---- tabs (stacks, operating systems) ---- */
  [].forEach.call(root.querySelectorAll('.tabs'),function(t){
    var btns=[].slice.call(t.querySelectorAll(':scope>.tablist>button')),panels=[].slice.call(t.querySelectorAll(':scope>.tabpanel'));
    function pick(i){btns.forEach(function(b,k){b.classList.toggle('on',k===i);});panels.forEach(function(p,k){p.classList.toggle('on',k===i);});}
    btns.forEach(function(b,i){b.onclick=function(){pick(i)};});
    var start=0;if(t.hasAttribute('data-os')){var ua=(navigator.userAgent||'').toLowerCase();start=/mac/.test(ua)?2:/linux|x11/.test(ua)&&!/android/.test(ua)?1:0;}
    pick(start);
  });


  /* ---- playground: switch the show / hide variables on the real map ---- */
  (function(){
    var box=root.querySelector('#pg');if(!box)return;
    var frame=box.querySelector('iframe'),side=box.querySelector('.pg-side'),out=box.querySelector('.pg-code'),cnt=box.querySelector('.pg-count'),state={};
    var G=[['Header',['header','title','warehouseSelect','floor','pills','workersPill','vehiclesPill','alertsPill','liveBadge']],['Controls',['legend','scaleBar','layerButtons','zoomButtons','themeButton']],['Map',['zones','aisles','gates','gateBadges','rackLabels','stations','parking','cartStands','restRooms','packStations','grid','routeLine','navCard']],['Live',['chargers','driverNames','vehicles','workers','carts','loadLabels','alertBadges','picks']],['Tooltip',['tooltip','tipCapacity','tipBinGrid','tipMovements','tipItems','tipGates','tipVehicles','tipNextPick']]];
    var html='';G.forEach(function(g){html+='<h4>'+g[0]+'</h4>';g[1].forEach(function(k){state[k]=true;html+='<label data-k="'+k+'"><input type="checkbox" checked data-k="'+k+'"><i></i><code>'+k+'</code></label>';});});
    side.querySelector('.pg-list').innerHTML=html;
    function map(){try{var m=frame.contentWindow&&frame.contentWindow.map;return m&&typeof m.setShow==='function'?m:null;}catch(e){return null;}}   /* before the map is ready window.map is the <div id=map> element */
    function refresh(){var off=Object.keys(state).filter(function(k){return !state[k]}),total=Object.keys(state).length;cnt.textContent=(total-off.length)+' / '+total;[].forEach.call(side.querySelectorAll('label[data-k]'),function(l){l.classList.toggle('off',!state[l.getAttribute('data-k')]);});out.textContent=off.length?'show: { '+off.map(function(k){return k+': false'}).join(', ')+' }':'// nothing hidden: every variable is true (default)';}
    function apply(k){var m=map();if(m){var o={};o[k]=state[k];m.setShow(o);}}
    side.addEventListener('change',function(e){var t=e.target;if(t.type==='checkbox'){state[t.getAttribute('data-k')]=t.checked;apply(t.getAttribute('data-k'));refresh();}});
    function all(v){Object.keys(state).forEach(function(k){state[k]=v;});[].forEach.call(side.querySelectorAll('input[type=checkbox]'),function(c){c.checked=v;});var m=map();if(m)m.setShow(state);refresh();}
    box.querySelector('[data-a=all]').onclick=function(){all(true)};box.querySelector('[data-a=none]').onclick=function(){all(false)};
    box.querySelector('[data-a=theme]').onchange=function(e){var m=map();if(m)m.setTheme(e.target.value);};
    box.querySelector('[data-a=color]').onchange=function(e){var m=map();if(m)m.setColorMode(e.target.value);};
    box.querySelector('[data-a=entities]').onchange=function(e){var m=map();if(m)m.setEntityMode(e.target.value);};
    var tries=0,t=setInterval(function(){var m=map();if(m){clearInterval(t);m.setTheme(box.querySelector('[data-a=theme]').value,true);box.classList.add('ready');}else if(++tries>60){clearInterval(t);box.querySelector('.pg-warn').style.display='block';}},300);
    refresh();
  })();

}
