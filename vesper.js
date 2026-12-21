/* Petit Vesper qui dialogue avec l'enfant — conseils courts et simples.
   Une seule langue visible à la fois, suit le sélecteur existant (localStorage villa-lang). */
(function(){
"use strict";
var TIPS={
fr:{hello:"Bonjour ! Je suis Vesper. Touche-moi quand tu veux un petit conseil.",more:"Encore un conseil",close:"Fermer",open:"Conseil de Vesper",tips:[
"Avant de poser une question, réfléchis un petit moment. Une bonne question vaut de l'or.",
"Une question à l'IA allume une petite lumière quelque part : environ une ampoule LED pendant deux minutes.",
"Pose des questions qui comptent, comme Théo et Mete dans leur voyage.",
"Le pourpre et le magenta n'existent pas dans l'univers : c'est ton cerveau qui les invente !",
"Éteins la lumière quand tu sors d'une pièce. La Terre te dit merci.",
"L'eau est précieuse, comme les gouttes de Lueur. Ne la gaspille pas.",
"Partage ce que tu apprends : le savoir grandit quand on le donne.",
"Amour, paix, culture : ce sont les trésors de la Pax Cultura.",
"Regarde les étoiles ce soir. Vesper, l'étoile de sel, veille sur toi."]},
en:{hello:"Hello! I am Vesper. Touch me when you want a little tip.",more:"Another tip",close:"Close",open:"Vesper's tip",tips:[
"Before you ask a question, think for a moment. A good question is worth gold.",
"A question to AI lights a little lamp somewhere: about an LED bulb for two minutes.",
"Ask questions that matter, like Théo and Mete on their journey.",
"Purple and magenta do not exist in the universe: your brain invents them!",
"Turn off the light when you leave a room. The Earth says thank you.",
"Water is precious, like Lueur's drops. Do not waste it.",
"Share what you learn: knowledge grows when you give it.",
"Love, peace, culture: these are the treasures of Pax Cultura.",
"Look at the stars tonight. Vesper, the salt star, watches over you."]},
es:{hello:"¡Hola! Soy Vesper. Tócame cuando quieras un consejo.",more:"Otro consejo",close:"Cerrar",open:"Consejo de Vesper",tips:[
"Antes de hacer una pregunta, piensa un momento. Una buena pregunta vale oro.",
"Una pregunta a la IA enciende una lucecita en algún lugar: como una bombilla LED durante dos minutos.",
"Haz preguntas que importan, como Théo y Mete en su viaje.",
"El púrpura y el magenta no existen en el universo: ¡tu cerebro los inventa!",
"Apaga la luz cuando salgas de una habitación. La Tierra te da las gracias.",
"El agua es preciosa, como las gotas de Lueur. No la desperdicies.",
"Comparte lo que aprendes: el saber crece cuando se da.",
"Amor, paz, cultura: son los tesoros de la Pax Cultura.",
"Mira las estrellas esta noche. Vesper, la estrella de sal, te cuida."]},
zh:{hello:"你好！我是 Vesper。想要小建议时，点一点我。",more:"再来一个建议",close:"关闭",open:"Vesper 的建议",tips:[
"提问之前，先想一想。好问题像金子一样珍贵。",
"向人工智能提一个问题，会在某个地方点亮一盏小灯：大约是一盏 LED 灯亮两分钟。",
"提出重要的问题，像 Théo 和 Mete 在旅行中那样。",
"紫红色和品红色在宇宙中并不存在：是你的大脑发明了它们！",
"离开房间时关灯。地球会感谢你。",
"水很珍贵，就像 Lueur 的水滴。不要浪费它。",
"分享你学到的东西：知识越分享越多。",
"爱、和平、文化：这是 Pax Cultura 的宝藏。",
"今晚看看星星。盐之星 Vesper 守护着你。"]},
pt:{hello:"Olá! Sou a Vesper. Toca-me quando quiseres um conselho.",more:"Outro conselho",close:"Fechar",open:"Conselho da Vesper",tips:[
"Antes de fazer uma pergunta, pensa um bocadinho. Uma boa pergunta vale ouro.",
"Uma pergunta à IA acende uma luzinha algures: como uma lâmpada LED durante dois minutos.",
"Faz perguntas que contam, como o Théo e o Mete na sua viagem.",
"O púrpura e o magenta não existem no universo: é o teu cérebro que os inventa!",
"Apaga a luz quando saíres de uma divisão. A Terra agradece-te.",
"A água é preciosa, como as gotas da Lueur. Não a desperdices.",
"Partilha o que aprendes: o saber cresce quando se dá.",
"Amor, paz, cultura: são os tesouros da Pax Cultura.",
"Olha para as estrelas esta noite. Vesper, a estrela de sal, vela por ti."]},
ru:{hello:"Привет! Я Vesper. Нажми на меня, когда захочешь совет.",more:"Ещё совет",close:"Закрыть",open:"Совет Vesper",tips:[
"Прежде чем задать вопрос, подумай немного. Хороший вопрос стоит золота.",
"Вопрос к ИИ зажигает где-то маленькую лампочку: примерно светодиодную лампу на две минуты.",
"Задавай важные вопросы, как Théo и Mete в своём путешествии.",
"Пурпурного и мадженты нет во Вселенной: их придумывает твой мозг!",
"Выключай свет, когда выходишь из комнаты. Земля говорит спасибо.",
"Вода драгоценна, как капли Lueur. Не трать её зря.",
"Делись тем, что узнал: знания растут, когда ими делятся.",
"Любовь, мир, культура — сокровища Pax Cultura.",
"Посмотри сегодня на звёзды. Vesper, соляная звезда, охраняет тебя."]},
hi:{hello:"नमस्ते! मैं Vesper हूँ। जब छोटी सलाह चाहिए, मुझे छुओ।",more:"एक और सलाह",close:"बंद करो",open:"Vesper की सलाह",tips:[
"सवाल पूछने से पहले थोड़ा सोचो। अच्छा सवाल सोने जैसा होता है।",
"AI से एक सवाल कहीं एक छोटी रोशनी जलाता है: करीब दो मिनट तक एक LED बल्ब जितनी।",
"ऐसे सवाल पूछो जो मायने रखते हैं, जैसे Théo और Mete अपनी यात्रा में।",
"बैंगनी-गुलाबी और मैजेंटा ब्रह्मांड में नहीं हैं: तुम्हारा दिमाग उन्हें बनाता है!",
"कमरे से निकलते समय बत्ती बंद करो। धरती तुम्हें धन्यवाद कहती है।",
"पानी कीमती है, Lueur की बूंदों जैसा। इसे बर्बाद मत करो।",
"जो सीखो, बाँटो: ज्ञान बाँटने से बढ़ता है।",
"प्रेम, शांति, संस्कृति: ये Pax Cultura के ख़ज़ाने हैं।",
"आज रात तारों को देखो। नमक का तारा Vesper तुम्हारी रक्षा करता है।"]}
};
var lang="fr",idx=0,open=false,episodeTip=null;
try{lang=localStorage.getItem("villa-lang")||"fr";}catch(e){}
if(!TIPS[lang])lang="fr";
var css=".vesper-wrap{position:fixed;right:14px;bottom:14px;z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:10px;font-family:'Nunito',system-ui,sans-serif}"
+".vesper-bulle{max-width:min(320px,calc(100vw - 40px));background:#171d42f2;border:2px solid #f5c86b;border-radius:18px;padding:16px 18px;color:#fff7e8;font-size:17px;line-height:1.55;box-shadow:0 14px 36px #00000088}"
+".vesper-bulle p{margin:0 0 12px}"
+".vesper-actions{display:flex;gap:10px;flex-wrap:wrap}"
+".vesper-btn{font-family:'Fredoka','Nunito',system-ui,sans-serif;min-height:52px;padding:12px 20px;border-radius:999px;border:none;background:#f5c86b;color:#241a05;font-size:16px;font-weight:bold;cursor:pointer}"
+".vesper-btn.fermer{background:#ffffff22;color:#fff7e8;border:2px solid #ffffff55}"
+".vesper-owl{width:76px;height:76px;border-radius:50%;border:3px solid #f5c86b;padding:0;cursor:pointer;background:#171d42;box-shadow:0 10px 28px #00000088;overflow:hidden}"
+".vesper-owl img{width:100%;height:100%;object-fit:cover;display:block}"
+".vesper-owl:active{transform:scale(.95)}"
+"@media (max-width:560px){.vesper-owl{width:68px;height:68px}}";
var style=document.createElement("style");style.textContent=css;document.head.appendChild(style);
var wrap=document.createElement("div");wrap.className="vesper-wrap";
wrap.innerHTML='<div class="vesper-bulle" hidden role="status"><p class="vesper-texte"></p><div class="vesper-actions"><button type="button" class="vesper-btn vesper-more"></button><button type="button" class="vesper-btn fermer vesper-close"></button></div></div>'
+'<button type="button" class="vesper-owl" aria-expanded="false"><img src="images/vesper.jpg" alt="Vesper"></button>';
document.body.appendChild(wrap);
var bulle=wrap.querySelector(".vesper-bulle"),texte=wrap.querySelector(".vesper-texte"),
more=wrap.querySelector(".vesper-more"),close=wrap.querySelector(".vesper-close"),owl=wrap.querySelector(".vesper-owl");
function render(msg){
  var d=TIPS[lang]||TIPS.fr;
  texte.textContent=msg||d.hello;
  more.textContent=d.more;close.textContent=d.close;owl.setAttribute("aria-label",d.open);
}
function show(msg){open=true;bulle.hidden=false;owl.setAttribute("aria-expanded","true");render(msg);}
function hide(){open=false;bulle.hidden=true;owl.setAttribute("aria-expanded","false");}
owl.addEventListener("click",function(){ if(open){hide();}else{show(episodeTip!=null?(TIPS[lang].tips[episodeTip%TIPS[lang].tips.length]):null);} });
more.addEventListener("click",function(){ idx=(idx+1)%TIPS[lang].tips.length; render(TIPS[lang].tips[idx]); });
close.addEventListener("click",hide);
document.querySelectorAll(".langue-bouton").forEach(function(b){
  b.addEventListener("click",function(){ if(TIPS[b.dataset.lang]){lang=b.dataset.lang; if(open)render(TIPS[lang].tips[idx%TIPS[lang].tips.length]); else render();} });
});
/* Conseil selon l'épisode lu */
if("IntersectionObserver" in window){
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        var n=parseInt((en.target.id||"").split("-")[1],10);
        if(n){episodeTip=n-1;idx=episodeTip%TIPS[lang].tips.length;}
      }
    });
  },{rootMargin:"-40% 0px -40% 0px"});
  document.querySelectorAll("section.episode").forEach(function(s){obs.observe(s);});
}
render();
})();
