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

var MOODS=["vesper-danse","vesper-vole","vesper-bulles","vesper-livre","vesper-banane","vesper-pomme","vesper-kiwi","vesper-lit","vesper-cartable","vesper-vacances","vesper-camarades","vesper-siffle","vesper-arbre","vesper-voyage"];
var FUN={
fr:["Je danse ! Bouger ton corps te donne de l'énergie et de la joie.","Je vole vers la lune ! Rêver grand, c'est déjà voyager.","Des bulles ! Elles sont faites d'eau et d'air, deux trésors de la Terre.","J'ouvre un livre : chaque page est une porte vers un nouveau monde.","Miam, une banane ! Elle me donne de l'énergie, avec du potassium pour mes muscles.","Croque une pomme ! Ses fibres aident mon ventre à bien travailler.","Un kiwi ! Plein de vitamine C pour rester fort et en forme.","Sur le ventre, dans mon lit... Bien dormir aide ton cerveau à grandir."],
en:["I am dancing! Moving your body gives you energy and joy.","I fly to the moon! Dreaming big is already travelling.","Bubbles! They are made of water and air, two treasures of the Earth.","I open a book: every page is a door to a new world.","Yum, a banana! It gives me energy, with potassium for my muscles.","Crunch an apple! Its fibre helps my tummy work well.","A kiwi! Full of vitamin C to stay strong and fit.","On my belly, in my bed... Sleeping well helps your brain grow."],
es:["¡Estoy bailando! Mover tu cuerpo te da energía y alegría.","¡Vuelo hacia la luna! Soñar en grande ya es viajar.","¡Burbujas! Están hechas de agua y aire, dos tesoros de la Tierra.","Abro un libro: cada página es una puerta a un mundo nuevo.","¡Mmm, un plátano! Me da energía, con potasio para mis músculos.","¡Muérdete una manzana! Su fibra ayuda a mi barriga a trabajar bien.","¡Un kiwi! Lleno de vitamina C para estar fuerte y en forma.","Boca abajo, en mi cama... Dormir bien ayuda a tu cerebro a crecer."],
zh:["我在跳舞！活动身体能给你能量和快乐。","我飞向月亮！梦想远大，就是已经在旅行。","泡泡！它们由水和空气组成，是地球的两个宝藏。","我打开一本书：每一页都是一扇通往新世界的大门。","嗯，香蕉！它给我能量，还有钾让我的肌肉有力。","咬一口苹果！它的纤维帮助我的肚子好好工作。","猕猴桃！富含维生素C，让我强壮有活力。","趴在我的床上……睡得好能帮助你的大脑成长。"],
pt:["Estou a dançar! Mexer o corpo dá-te energia e alegria.","Voo para a lua! Sonhar em grande já é viajar.","Bolhas! São feitas de água e ar, dois tesouros da Terra.","Abro um livro: cada página é uma porta para um mundo novo.","Mmm, uma banana! Dá-me energia, com potássio para os meus músculos.","Trinca uma maçã! As suas fibras ajudam a minha barriga a trabalhar bem.","Um kiwi! Cheio de vitamina C para ficar forte e em forma.","De barriga para baixo, na minha cama... Dormir bem ajuda o teu cérebro a crescer."],
ru:["Я танцую! Движение даёт тебе энергию и радость.","Я лечу к луне! Мечтать о большом — уже путешествовать.","Пузыри! Они сделаны из воды и воздуха, двух сокровищ Земли.","Я открываю книгу: каждая страница — дверь в новый мир.","Ммм, банан! Он даёт мне энергию и калий для мышц.","Откуси яблоко! Его клетчатка помогает моему животику хорошо работать.","Киви! Полно витамина C, чтобы быть сильным и бодрым.","На животе, в моей кроватке... Хороший сон помогает твоему мозгу расти."],
hi:["मैं नाच रहा हूँ! शरीर हिलाने से ऊर्जा और खुशी मिलती है।","मैं चाँद की ओर उड़ता हूँ! बड़ा सपना देखना ही यात्रा है।","बुलबुले! ये पानी और हवा से बने हैं, धरती के दो ख़ज़ाने।","मैं किताब खोलता हूँ: हर पन्ना एक नई दुनिया का दरवाज़ा है।","वाह, केला! यह मुझे ऊर्जा देता है, मांसपेशियों के लिए पोटैशियम के साथ।","सेब खाओ! इसके रेशे मेरे पेट को अच्छा काम करने में मदद करते हैं।","कीवी! विटामिन C से भरपूर, मज़बूत और तंदुरुस्त रहने के लिए।","पेट के बल, अपने बिस्तर पर... अच्छी नींद तुम्हारे दिमाग़ को बढ़ने में मदद करती है।"]};

var FUN2={
fr:["Mon cartable est prêt ! Apprendre chaque jour fait grandir ton cerveau.","En vacances ! Se reposer, c'est aussi prendre soin de soi.","Avec mes camarades, on rit et on apprend ensemble.","Je siffle une petite chanson : la musique rend le cœur léger.","Je grimpe dans l'arbre ! Les arbres nous donnent de l'air pur.","Je voyage avec ma carte : le monde est plein de merveilles à découvrir."],
en:["My school bag is ready! Learning every day helps your brain grow.","On holiday! Resting is also taking care of yourself.","With my friends, we laugh and learn together.","I whistle a little song: music makes the heart light.","I climb the tree! Trees give us clean air.","I travel with my map: the world is full of wonders to discover."],
es:["¡Mi mochila está lista! Aprender cada día hace crecer tu cerebro.","¡De vacaciones! Descansar también es cuidarse.","Con mis amigos, reímos y aprendemos juntos.","Silbo una cancioncita: la música alegra el corazón.","¡Subo al árbol! Los árboles nos dan aire puro.","Viajo con mi mapa: el mundo está lleno de maravillas por descubrir."],
zh:["我的书包准备好了！每天学习让大脑成长。","度假啦！休息也是照顾自己。","和朋友们在一起，我们一起笑、一起学。","我吹一首小曲：音乐让心情变轻。","我爬上树！树木给我们清新的空气。","我带着地图旅行：世界充满值得发现的奇迹。"],
pt:["A minha mochila está pronta! Aprender todos os dias faz crescer o cérebro.","De férias! Descansar também é cuidar de ti.","Com os meus amigos, rimos e aprendemos juntos.","Assobio uma cançãozinha: a música torna o coração leve.","Subo à árvore! As árvores dão-nos ar puro.","Viajo com o meu mapa: o mundo está cheio de maravilhas para descobrir."],
ru:["Мой рюкзак готов! Учиться каждый день — значит помогать мозгу расти.","Каникулы! Отдыхать — тоже заботиться о себе.","С друзьями мы смеёмся и учимся вместе.","Я насвистываю песенку: музыка делает сердце лёгким.","Я залезаю на дерево! Деревья дают нам чистый воздух.","Я путешествую с картой: мир полон чудес, которые можно открыть."],
hi:["मेरा बस्ता तैयार है! हर दिन सीखने से दिमाग़ बढ़ता है।","छुट्टियों पर! आराम करना भी अपनी देखभाल है।","दोस्तों के साथ हम हँसते हैं और साथ सीखते हैं।","मैं छोटा गाना सीटी बजाता हूँ: संगीत दिल को हल्का करता है।","मैं पेड़ पर चढ़ता हूँ! पेड़ हमें साफ़ हवा देते हैं।","मैं नक्शे के साथ यात्रा करता हूँ: दुनिया खोजने लायक अजूबों से भरी है।"]};
var SPECIAL={
fr:{noel:"Joyeux Noël ! Je suis Vesper Père Noël : le plus beau cadeau, c'est de partager.",valentin:"Joyeuse Saint-Valentin ! Un cœur plein d'amour pour toi et tes amis."},
en:{noel:"Merry Christmas! I am Father Christmas Vesper: the best gift is sharing.",valentin:"Happy Valentine's Day! A heart full of love for you and your friends."},
es:{noel:"¡Feliz Navidad! Soy Vesper Papá Noel: el mejor regalo es compartir.",valentin:"¡Feliz San Valentín! Un corazón lleno de amor para ti y tus amigos."},
zh:{noel:"圣诞快乐！我是圣诞老人 Vesper：最好的礼物是分享。",valentin:"情人节快乐！一颗充满爱的心送给你和你的朋友。"},
pt:{noel:"Feliz Natal! Sou a Vesper Pai Natal: o melhor presente é partilhar.",valentin:"Feliz Dia dos Namorados! Um coração cheio de amor para ti e os teus amigos."},
ru:{noel:"С Рождеством! Я Vesper Дед Мороз: лучший подарок — делиться.",valentin:"С Днём святого Валентина! Сердце, полное любви, для тебя и твоих друзей."},
hi:{noel:"क्रिसमस मुबारक! मैं सांता Vesper हूँ: सबसे अच्छा उपहार है बाँटना।",valentin:"वैलेंटाइन दिवस मुबारक! तुम्हारे और तुम्हारे दोस्तों के लिए प्यार से भरा दिल।"}};
var JOKES={
fr:["Blague du jour : que dit un hibou quand il a faim ? J'ai un petit creux... de souris !","Blague du jour : pourquoi les poissons n'aiment pas l'ordinateur ? À cause de la souris !","Blague du jour : que fait une étoile quand elle est fatiguée ? Elle se couche dans le ciel.","Blague du jour : quel est le fruit préféré des hiboux ? La pomme... de pin !","Blague du jour : pourquoi la lune ne mange-t-elle jamais ? Parce qu'elle est déjà pleine.","Blague du jour : que dit la goutte d'eau à la pluie ? On se retrouve dans la rivière !","Blague du jour : quel arbre peut tenir dans ta main ? Un palmier... en miniature !","Blague du jour : pourquoi les livres ne se perdent-ils jamais ? Ils ont toujours une page de garde.","Blague du jour : que dit le vent à la feuille ? Accroche-toi, on voyage !","Blague du jour : quel est le comble pour un hibou ? Avoir peur du noir !"],
en:["Joke of the day: what does an owl say when hungry? I could eat a little mouse!","Joke of the day: why do fish dislike computers? Because of the mouse!","Joke of the day: what does a tired star do? It goes to bed in the sky.","Joke of the day: what is an owl's favourite fruit? A pine-apple!","Joke of the day: why does the moon never eat? Because it is already full.","Joke of the day: what does a drop say to the rain? See you in the river!","Joke of the day: why do books never get lost? They always have a cover page.","Joke of the day: what does the wind say to the leaf? Hold on, we are travelling!","Joke of the day: what is the worst thing for an owl? Being afraid of the dark!","Joke of the day: why do bananas wear sunscreen? So they do not peel!"],
es:["Chiste del día: ¿qué dice un búho con hambre? ¡Me comería un ratoncito!","Chiste del día: ¿por qué a los peces no les gusta el ordenador? ¡Por el ratón!","Chiste del día: ¿qué hace una estrella cansada? Se acuesta en el cielo.","Chiste del día: ¿por qué la luna nunca come? Porque ya está llena.","Chiste del día: ¿qué le dice la gota a la lluvia? ¡Nos vemos en el río!","Chiste del día: ¿qué le dice el viento a la hoja? ¡Agárrate, viajamos!","Chiste del día: ¿qué es lo peor para un búho? ¡Tener miedo a la oscuridad!","Chiste del día: ¿por qué los plátanos usan crema solar? ¡Para no pelarse!","Chiste del día: ¿qué hace un libro en la playa? Lee entre olas.","Chiste del día: ¿cuál es la fruta favorita del búho? ¡La piña del pino!"],
zh:["今日笑话：猫头鹰饿了说什么？我想吃一只小老鼠！","今日笑话：鱼为什么不喜欢电脑？因为有鼠标！","今日笑话：星星累了怎么办？它在天上睡觉。","今日笑话：月亮为什么从不吃饭？因为它已经满了。","今日笑话：水滴对雨说什么？河里见！","今日笑话：风对叶子说什么？抓紧，我们去旅行！","今日笑话：猫头鹰最怕什么？怕黑！","今日笑话：香蕉为什么涂防晒霜？怕晒脱皮！","今日笑话：书为什么从不迷路？因为它有封面。","今日笑话：什么树能放在手里？小小的棕榈树！"],
pt:["Piada do dia: o que diz uma coruja com fome? Comia um ratinho!","Piada do dia: porque é que os peixes não gostam do computador? Por causa do rato!","Piada do dia: o que faz uma estrela cansada? Deita-se no céu.","Piada do dia: porque é que a lua nunca come? Porque já está cheia.","Piada do dia: o que diz a gota à chuva? Vemo-nos no rio!","Piada do dia: o que diz o vento à folha? Agarra-te, vamos viajar!","Piada do dia: qual é o pior para uma coruja? Ter medo do escuro!","Piada do dia: porque é que as bananas usam protetor solar? Para não descascar!","Piada do dia: porque é que os livros nunca se perdem? Têm sempre capa.","Piada do dia: qual é a fruta preferida da coruja? A pinha!"],
ru:["Шутка дня: что говорит голодная сова? Я бы съела мышку!","Шутка дня: почему рыбы не любят компьютер? Из-за мышки!","Шутка дня: что делает уставшая звезда? Ложится спать в небе.","Шутка дня: почему луна никогда не ест? Она уже полная.","Шутка дня: что капля говорит дождю? Встретимся в реке!","Шутка дня: что ветер говорит листу? Держись, мы путешествуем!","Шутка дня: что хуже всего для совы? Бояться темноты!","Шутка дня: почему бананы мажутся кремом от солнца? Чтобы не облезть!","Шутка дня: почему книги никогда не теряются? У них всегда есть обложка.","Шутка дня: какой любимый фрукт у совы? Сосновая шишка!"],
hi:["आज का मज़ाक: भूखा उल्लू क्या कहता है? मुझे एक छोटा चूहा खाना है!","आज का मज़ाक: मछलियों को कंप्यूटर क्यों पसंद नहीं? माउस की वजह से!","आज का मज़ाक: थका तारा क्या करता है? आसमान में सो जाता है।","आज का मज़ाक: चाँद कभी खाना क्यों नहीं खाता? क्योंकि वह पहले से भरा है।","आज का मज़ाक: बूंद बारिश से क्या कहती है? नदी में मिलते हैं!","आज का मज़ाक: हवा पत्ते से क्या कहती है? पकड़ो, हम यात्रा पर हैं!","आज का मज़ाक: उल्लू के लिए सबसे बुरा क्या है? अंधेरे से डरना!","आज का मज़ाक: केले सनस्क्रीन क्यों लगाते हैं? छिलने से बचने के लिए!","आज का मज़ाक: किताबें कभी खोती क्यों नहीं? उनका हमेशा कवर होता है।","आज का मज़ाक: उल्लू का पसंदीदा फल कौन सा है? चीड़ का फल!"]};
function dailyItem(l){
  var now=new Date(),m=now.getMonth()+1,d=now.getDate(),sp=SPECIAL[l]||SPECIAL.fr;
  if(m===12&&(d===24||d===25))return{img:"vesper-noel",text:sp.noel};
  if(m===2&&d===14)return{img:"vesper-valentin",text:sp.valentin};
  var day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),d)/86400000);
  var jokes=JOKES[l]||JOKES.fr;
  return{img:MOODS[Math.abs(day)%MOODS.length],text:jokes[Math.abs(day)%jokes.length]};
}
function playlist(l){var out=[],d=TIPS[l]||TIPS.fr,f=FUN[l]||FUN.fr;d.tips.forEach(function(t,i){out.push({img:MOODS[i%MOODS.length],text:t});if(f[i])out.push({img:MOODS[i],text:f[i]});});(FUN2[l]||FUN2.fr).forEach(function(t,i){out.push({img:MOODS[8+i],text:t});});return out;}
var lang="fr",idx=0,open=false,episodeTip=null,shownDaily=false;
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
+".vesper-owl{animation:vesperFloat 3.2s ease-in-out infinite}"
+"@keyframes vesperFloat{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}"
+"@media (max-width:560px){.vesper-owl{width:68px;height:68px}}";
var style=document.createElement("style");style.textContent=css;document.head.appendChild(style);
var wrap=document.createElement("div");wrap.className="vesper-wrap";
wrap.innerHTML='<div class="vesper-bulle" hidden role="status"><p class="vesper-texte"></p><div class="vesper-actions"><button type="button" class="vesper-btn vesper-more"></button><button type="button" class="vesper-btn fermer vesper-close"></button></div></div>'
+'<button type="button" class="vesper-owl" aria-expanded="false"><img class="vesper-img" src="images/vesper.jpg" alt="Vesper"></button>';
document.body.appendChild(wrap);
var bulle=wrap.querySelector(".vesper-bulle"),texte=wrap.querySelector(".vesper-texte"),
more=wrap.querySelector(".vesper-more"),close=wrap.querySelector(".vesper-close"),owl=wrap.querySelector(".vesper-owl"),img=wrap.querySelector(".vesper-img");
function render(msg){
  var d=TIPS[lang]||TIPS.fr;
  if(msg&&typeof msg==="object"){texte.textContent=msg.text;img.src="images/"+msg.img+".jpg";}
  else texte.textContent=msg||d.hello;
  more.textContent=d.more;close.textContent=d.close;owl.setAttribute("aria-label",d.open);
}
function show(msg){open=true;bulle.hidden=false;owl.setAttribute("aria-expanded","true");render(msg);}
function hide(){open=false;bulle.hidden=true;owl.setAttribute("aria-expanded","false");}
owl.addEventListener("click",function(){ if(open){hide();}else if(!shownDaily){shownDaily=true;show(dailyItem(lang));}else{show(episodeTip!=null?playlist(lang)[episodeTip%playlist(lang).length]:null);} });
more.addEventListener("click",function(){ var pl=playlist(lang); idx=(idx+1)%pl.length; render(pl[idx]); });
close.addEventListener("click",hide);
document.querySelectorAll(".langue-bouton").forEach(function(b){
  b.addEventListener("click",function(){ if(TIPS[b.dataset.lang]){lang=b.dataset.lang; if(open){var pl=playlist(lang);render(pl[idx%pl.length]);} else render();} });
});
/* Conseil selon l'épisode lu */
if("IntersectionObserver" in window){
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        var n=parseInt((en.target.id||"").split("-")[1],10);
        if(n){episodeTip=n-1;idx=episodeTip%playlist(lang).length;}
      }
    });
  },{rootMargin:"-40% 0px -40% 0px"});
  document.querySelectorAll("section.episode").forEach(function(s){obs.observe(s);});
}
img.src="images/"+dailyItem(lang).img+".jpg";render();
})();
