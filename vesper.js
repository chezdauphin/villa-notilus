/* Petit Vesper qui dialogue avec l'enfant — conseils courts et simples.
   Une seule langue visible à la fois, suit le sélecteur existant (localStorage villa-lang). */
(function(){
"use strict";
var TIPS={
fr:{hello:"Bonjour, bienvenue. Je suis Vesper, ton guide pour la Villa Notilus. Touche-moi quand tu veux un petit conseil.",more:"Encore un conseil",close:"Fermer",open:"Conseil de Vesper",tips:[
"Une question à l'IA allume une petite lumière quelque part : environ une ampoule LED pendant deux minutes.",
"Avant de poser une question, réfléchis un petit moment. Une bonne question vaut de l'or.",
"Pose des questions qui comptent, comme Théo et Mete dans leur voyage.",
"Le pourpre et le magenta n'existent pas dans l'univers : c'est ton cerveau qui les invente !",
"Éteins la lumière quand tu sors d'une pièce. La Terre te dit merci.",
"L'eau est précieuse, comme les gouttes de Lueur. Ne la gaspille pas.",
"Partage ce que tu apprends : le savoir grandit quand on le donne.",
"Amour, paix, culture : ce sont les trésors de la Pax Cultura.",
"Regarde les étoiles ce soir. Vesper, l'étoile de sel, veille sur toi."]},
en:{hello:"Hello! I am Vesper. Touch me when you want a little tip.",more:"Another tip",close:"Close",open:"Vesper's tip",tips:[
"A question to AI lights a little lamp somewhere: about an LED bulb for two minutes.",
"Before you ask a question, think for a moment. A good question is worth gold.",
"Ask questions that matter, like Théo and Mete on their journey.",
"Purple and magenta do not exist in the universe: your brain invents them!",
"Turn off the light when you leave a room. The Earth says thank you.",
"Water is precious, like Lueur's drops. Do not waste it.",
"Share what you learn: knowledge grows when you give it.",
"Love, peace, culture: these are the treasures of Pax Cultura.",
"Look at the stars tonight. Vesper, the salt star, watches over you."]},
es:{hello:"¡Hola! Soy Vesper. Tócame cuando quieras un consejo.",more:"Otro consejo",close:"Cerrar",open:"Consejo de Vesper",tips:[
"Una pregunta a la IA enciende una lucecita en algún lugar: como una bombilla LED durante dos minutos.",
"Antes de hacer una pregunta, piensa un momento. Una buena pregunta vale oro.",
"Haz preguntas que importan, como Théo y Mete en su viaje.",
"El púrpura y el magenta no existen en el universo: ¡tu cerebro los inventa!",
"Apaga la luz cuando salgas de una habitación. La Tierra te da las gracias.",
"El agua es preciosa, como las gotas de Lueur. No la desperdicies.",
"Comparte lo que aprendes: el saber crece cuando se da.",
"Amor, paz, cultura: son los tesoros de la Pax Cultura.",
"Mira las estrellas esta noche. Vesper, la estrella de sal, te cuida."]},
zh:{hello:"你好！我是 Vesper。想要小建议时，点一点我。",more:"再来一个建议",close:"关闭",open:"Vesper 的建议",tips:[
"向人工智能提一个问题，会在某个地方点亮一盏小灯：大约是一盏 LED 灯亮两分钟。",
"提问之前，先想一想。好问题像金子一样珍贵。",
"提出重要的问题，像 Théo 和 Mete 在旅行中那样。",
"紫红色和品红色在宇宙中并不存在：是你的大脑发明了它们！",
"离开房间时关灯。地球会感谢你。",
"水很珍贵，就像 Lueur 的水滴。不要浪费它。",
"分享你学到的东西：知识越分享越多。",
"爱、和平、文化：这是 Pax Cultura 的宝藏。",
"今晚看看星星。盐之星 Vesper 守护着你。"]},
pt:{hello:"Olá! Sou a Vesper. Toca-me quando quiseres um conselho.",more:"Outro conselho",close:"Fechar",open:"Conselho da Vesper",tips:[
"Uma pergunta à IA acende uma luzinha algures: como uma lâmpada LED durante dois minutos.",
"Antes de fazer uma pergunta, pensa um bocadinho. Uma boa pergunta vale ouro.",
"Faz perguntas que contam, como o Théo e o Mete na sua viagem.",
"O púrpura e o magenta não existem no universo: é o teu cérebro que os inventa!",
"Apaga a luz quando saíres de uma divisão. A Terra agradece-te.",
"A água é preciosa, como as gotas da Lueur. Não a desperdices.",
"Partilha o que aprendes: o saber cresce quando se dá.",
"Amor, paz, cultura: são os tesouros da Pax Cultura.",
"Olha para as estrelas esta noite. Vesper, a estrela de sal, vela por ti."]},
ru:{hello:"Привет! Я Vesper. Нажми на меня, когда захочешь совет.",more:"Ещё совет",close:"Закрыть",open:"Совет Vesper",tips:[
"Вопрос к ИИ зажигает где-то маленькую лампочку: примерно светодиодную лампу на две минуты.",
"Прежде чем задать вопрос, подумай немного. Хороший вопрос стоит золота.",
"Задавай важные вопросы, как Théo и Mete в своём путешествии.",
"Пурпурного и мадженты нет во Вселенной: их придумывает твой мозг!",
"Выключай свет, когда выходишь из комнаты. Земля говорит спасибо.",
"Вода драгоценна, как капли Lueur. Не трать её зря.",
"Делись тем, что узнал: знания растут, когда ими делятся.",
"Любовь, мир, культура — сокровища Pax Cultura.",
"Посмотри сегодня на звёзды. Vesper, соляная звезда, охраняет тебя."]},
hi:{hello:"नमस्ते! मैं Vesper हूँ। जब छोटी सलाह चाहिए, मुझे छुओ।",more:"एक और सलाह",close:"बंद करो",open:"Vesper की सलाह",tips:[
"AI से एक सवाल कहीं एक छोटी रोशनी जलाता है: करीब दो मिनट तक एक LED बल्ब जितनी।",
"सवाल पूछने से पहले थोड़ा सोचो। अच्छा सवाल सोने जैसा होता है।",
"ऐसे सवाल पूछो जो मायने रखते हैं, जैसे Théo और Mete अपनी यात्रा में।",
"बैंगनी-गुलाबी और मैजेंटा ब्रह्मांड में नहीं हैं: तुम्हारा दिमाग उन्हें बनाता है!",
"कमरे से निकलते समय बत्ती बंद करो। धरती तुम्हें धन्यवाद कहती है।",
"पानी कीमती है, Lueur की बूंदों जैसा। इसे बर्बाद मत करो।",
"जो सीखो, बाँटो: ज्ञान बाँटने से बढ़ता है।",
"प्रेम, शांति, संस्कृति: ये Pax Cultura के ख़ज़ाने हैं।",
"आज रात तारों को देखो। नमक का तारा Vesper तुम्हारी रक्षा करता है।"]}
};

/* Tenues du jour : même liste, même ordre que l'éphéméride (almanach.html),
   pour retrouver le même petit Vesper habillé sur chaque page, le même jour.
   Pas de lune qui se promène : Vesper reste dans son espace, en haut de la page. */
var MOODS=["vesper-danse","vesper-vole","vesper-bulles","vesper-livre","vesper-banane","vesper-pomme","vesper-kiwi","vesper-lit","vesper-cartable","vesper-vacances","vesper-camarades","vesper-siffle","vesper-arbre","vesper-voyage","vesper-dentiste","vesper-medecin","vesper-campagne","vesper-neige","vesper-barque","vesper-plage","vesper-pluie","vesper-soleil"];
var TENUES={"vesper-danse":"il danse","vesper-vole":"il vole","vesper-bulles":"il souffle des bulles","vesper-livre":"il ouvre un grand livre","vesper-banane":"miam, une banane","vesper-pomme":"il croque une pomme","vesper-kiwi":"un kiwi plein de vitamine C","vesper-lit":"il se repose sur son lit","vesper-cartable":"cartable sur le dos, direction l'école","vesper-vacances":"il part en vacances","vesper-camarades":"il retrouve ses camarades","vesper-siffle":"il siffle une petite chanson","vesper-arbre":"il monte dans les arbres","vesper-voyage":"il voyage très loin","vesper-dentiste":"chez le dentiste, en prévention","vesper-medecin":"chez le médecin, en prévention","vesper-campagne":"à la campagne, bottes et chapeau de paille","vesper-neige":"dans la neige, bonnet et écharpe","vesper-barque":"en barque, sous le palmier","vesper-plage":"à la plage, les pieds dans le sable","vesper-pluie":"sous la pluie, avec son parapluie","vesper-soleil":"au soleil, il se réchauffe les plumes","vesper-noel":"habillé en Père Noël","vesper-valentin":"avec un grand cœur"};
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

var FUN3={
fr:["Je me brosse les dents matin et soir : un beau sourire, sans caries ! Le dentiste, c'est pour garder des dents fortes.","Chez le médecin, je ne suis pas malade : c'est une visite pour vérifier que tout va bien. Bien manger et bien dormir, c'est ma potion magique !","À la campagne, bottes et chapeau de paille : j'écoute les oiseaux et je respire l'air pur.","Dans la neige, bonnet et écharpe, je fais un petit bonhomme de neige. Brr, mais quel plaisir !","Dans ma barque, près du palmier, je rame doucement sur l'eau calme.","À la plage en vacances : je joue dans le sable et je protège ma peau du soleil.","Sous la pluie avec mon parapluie, je saute dans les flaques. La pluie nourrit les plantes !","Au soleil, je bois de l'eau fraîche : boire de l'eau, c'est bon pour tout le corps."],
en:["I brush my teeth morning and night: a lovely smile, no cavities! The dentist keeps teeth strong.","At the doctor's, I am not sick: it is a visit to check all is well. Eating and sleeping well is my magic potion!","In the countryside, boots and straw hat: I listen to birds and breathe clean air.","In the snow, hat and scarf, I make a little snowman. Brr, what fun!","In my little boat near the palm tree, I row gently on calm water.","At the beach on holiday: I play in the sand and protect my skin from the sun.","In the rain with my umbrella, I jump in puddles. Rain feeds the plants!","In the sunshine, I drink fresh water: drinking water is good for your whole body."],
es:["Me cepillo los dientes mañana y noche: ¡una sonrisa bonita, sin caries! El dentista mantiene los dientes fuertes.","En el médico no estoy enfermo: es una visita para comprobar que todo va bien. ¡Comer y dormir bien es mi poción mágica!","En el campo, botas y sombrero de paja: escucho los pájaros y respiro aire puro.","En la nieve, gorro y bufanda, hago un muñeco de nieve. ¡Brr, qué divertido!","En mi barquita, cerca de la palmera, remo despacio en el agua tranquila.","En la playa de vacaciones: juego en la arena y protejo mi piel del sol.","Bajo la lluvia con mi paraguas, salto en los charcos. ¡La lluvia alimenta las plantas!","Al sol, bebo agua fresca: beber agua es bueno para todo el cuerpo."],
zh:["我早晚刷牙：笑容漂亮，没有蛀牙！牙医让牙齿强壮。","去看医生，我没有生病：是检查一切都好。吃好睡好是我的魔法药水！","在乡下，穿靴子戴草帽：我听鸟叫，呼吸清新空气。","在雪地里，戴帽子围巾，我堆一个小雪人。好冷，但真好玩！","在小船里，靠近棕榈树，我在平静的水上慢慢划。","在海滩度假：我在沙子里玩，保护皮肤不被晒伤。","撑着伞在雨中，我在水坑里跳。雨水滋养植物！","在阳光下，我喝清水：喝水对全身都好。"],
pt:["Escovo os dentes de manhã e à noite: um sorriso bonito, sem cáries! O dentista mantém os dentes fortes.","No médico, não estou doente: é uma visita para ver se está tudo bem. Comer e dormir bem é a minha poção mágica!","No campo, botas e chapéu de palha: ouço os pássaros e respiro ar puro.","Na neve, gorro e cachecol, faço um boneco de neve. Brr, que divertido!","Na minha barquinha, perto da palmeira, remo devagar na água calma.","Na praia de férias: brinco na areia e protejo a pele do sol.","À chuva com o meu guarda-chuva, salto nas poças. A chuva alimenta as plantas!","Ao sol, bebo água fresca: beber água faz bem a todo o corpo."],
ru:["Я чищу зубы утром и вечером: красивая улыбка, без кариеса! Стоматолог сохраняет зубы крепкими.","У врача я не болен: это визит, чтобы проверить, что всё хорошо. Хорошо есть и спать — моё волшебное зелье!","В деревне, в сапогах и соломенной шляпе: слушаю птиц и дышу чистым воздухом.","В снегу, в шапке и шарфе, леплю снеговика. Брр, как весело!","В моей лодочке у пальмы я медленно гребу по спокойной воде.","На пляже на каникулах: играю в песке и защищаю кожу от солнца.","Под дождём с зонтиком прыгаю по лужам. Дождь кормит растения!","На солнце пью свежую воду: пить воду полезно для всего тела."],
hi:["मैं सुबह-शाम दांत साफ़ करता हूँ: सुंदर मुस्कान, कोई कीड़ा नहीं! दंत चिकित्सक दांत मज़बूत रखता है।","डॉक्टर के पास मैं बीमार नहीं हूँ: यह देखने की मुलाक़ात है कि सब ठीक है। अच्छा खाना और सोना मेरा जादुई उपाय है!","गाँव में, जूते और पुआल की टोपी: मैं चिड़ियों को सुनता हूँ और साफ़ हवा लेता हूँ।","बर्फ़ में, टोपी और स्कार्फ़, मैं छोटा स्नोमैन बनाता हूँ। ठंड, लेकिन कितना मज़ा!","अपनी छोटी नाव में, ताड़ के पास, मैं शांत पानी पर धीरे नाव चलाता हूँ।","छुट्टियों में समुद्र तट पर: मैं रेत में खेलता हूँ और धूप से त्वचा बचाता हूँ।","बारिश में छाते के साथ, मैं गड्ढों में कूदता हूँ। बारिश पौधों को खिलाती है!","धूप में मैं ताज़ा पानी पीता हूँ: पानी पीना पूरे शरीर के लिए अच्छा है।"]};
var FUN4={
fr:["Assis sur le croissant de lune, je regarde les étoiles. La lune change de forme chaque nuit !","Je suis jardinier : j'arrose ma petite plante. Avec de l'eau et du soleil, elle va grandir.","À l'école, j'apprends avec ma craie. Poser des questions, c'est commencer à comprendre.","Je joue de la guitare : la musique fait danser le cœur et rassemble les amis.","Je cuisine une soupe de légumes : manger des légumes de toutes les couleurs, c'est bon pour la santé.","Avec ma longue-vue, j'observe les étoiles. L'univers est immense, plein de mystères à découvrir.","Bonne année ! Des cotillons et un grand sourire pour commencer l'année en partageant."],
en:["Sitting on the crescent moon, I watch the stars. The moon changes shape every night!","I am a gardener: I water my little plant. With water and sun, it will grow.","At school, I learn with my chalk. Asking questions is the start of understanding.","I play the guitar: music makes hearts dance and brings friends together.","I cook a vegetable soup: eating vegetables of every colour is good for you.","With my telescope, I watch the stars. The universe is huge, full of mysteries to discover.","Happy New Year! Streamers and a big smile to start the year by sharing."],
es:["Sentado en la luna creciente, miro las estrellas. ¡La luna cambia de forma cada noche!","Soy jardinero: riego mi plantita. Con agua y sol, crecerá.","En la escuela aprendo con mi tiza. Hacer preguntas es empezar a comprender.","Toco la guitarra: la música hace bailar el corazón y reúne a los amigos.","Cocino una sopa de verduras: comer verduras de todos los colores es bueno para la salud.","Con mi catalejo observo las estrellas. El universo es inmenso, lleno de misterios por descubrir.","¡Feliz Año Nuevo! Serpentinas y una gran sonrisa para empezar el año compartiendo."],
zh:["坐在弯弯的月亮上，我看着星星。月亮每晚都会改变形状！","我是园丁：我给小植物浇水。有水和阳光，它会长大。","在学校，我用粉笔学习。提问是理解的开始。","我弹吉他：音乐让心跳舞，把朋友聚在一起。","我煮蔬菜汤：吃各种颜色的蔬菜对健康好。","用望远镜，我观察星星。宇宙很大，充满等待发现的奥秘。","新年快乐！彩带和大大的笑容，分享着开始新的一年。"],
pt:["Sentado no crescente da lua, olho as estrelas. A lua muda de forma todas as noites!","Sou jardineiro: rego a minha plantinha. Com água e sol, ela vai crescer.","Na escola, aprendo com o meu giz. Fazer perguntas é começar a compreender.","Toco guitarra: a música faz dançar o coração e junta os amigos.","Cozinho uma sopa de legumes: comer legumes de todas as cores faz bem à saúde.","Com o meu telescópio, observo as estrelas. O universo é imenso, cheio de mistérios para descobrir.","Feliz Ano Novo! Serpentinas e um grande sorriso para começar o ano a partilhar."],
ru:["Сидя на лунном серпе, я смотрю на звёзды. Луна меняет форму каждую ночь!","Я садовник: поливаю своё растеньице. С водой и солнцем оно вырастет.","В школе я учусь с мелом. Задавать вопросы — начало понимания.","Я играю на гитаре: музыка заставляет сердце танцевать и собирает друзей.","Я варю овощной суп: овощи всех цветов полезны для здоровья.","В подзорную трубу я наблюдаю звёзды. Вселенная огромна и полна тайн.","С Новым годом! Серпантин и большая улыбка, чтобы начать год, делясь с другими."],
hi:["चाँद के अर्धचंद्र पर बैठा मैं तारे देखता हूँ। चाँद हर रात आकार बदलता है!","मैं माली हूँ: अपने छोटे पौधे को पानी देता हूँ। पानी और धूप से वह बढ़ेगा।","स्कूल में मैं चाक से सीखता हूँ। सवाल पूछना समझने की शुरुआत है।","मैं गिटार बजाता हूँ: संगीत दिल को नचाता है और दोस्तों को जोड़ता है।","मैं सब्ज़ियों का सूप बनाता हूँ: हर रंग की सब्ज़ियाँ खाना सेहत के लिए अच्छा है।","दूरबीन से मैं तारे देखता हूँ। ब्रह्मांड विशाल है, खोजने लायक रहस्यों से भरा।","नया साल मुबारक! रंगीन फीते और बड़ी मुस्कान, साल की शुरुआत बाँटकर।"]};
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
  if(m===1&&d===1)return{img:"vesper-vacances",text:(FUN4[l]||FUN4.fr)[6]};
  if(m===2&&d===14)return{img:"vesper-valentin",text:sp.valentin};
  var debut=new Date(now.getFullYear(),0,0);
  var jourAnnee=Math.floor((now-debut)/86400000);
  var jokes=JOKES[l]||JOKES.fr;
  return{img:MOODS[jourAnnee%MOODS.length],text:jokes[jourAnnee%jokes.length]};
}
function playlist(l){var out=[],d=TIPS[l]||TIPS.fr,f=FUN[l]||FUN.fr;d.tips.forEach(function(t,i){out.push({img:MOODS[i%MOODS.length],text:t});if(f[i])out.push({img:MOODS[i],text:f[i]});});(FUN2[l]||FUN2.fr).forEach(function(t,i){out.push({img:MOODS[8+i],text:t});});(FUN3[l]||FUN3.fr).forEach(function(t,i){out.push({img:MOODS[14+i],text:t});});return out;}
var lang="fr",idx=0,open=false,episodeTip=null,shownDaily=false;
try{lang=localStorage.getItem("villa-lang")||"fr";}catch(e){}
if(!TIPS[lang])lang="fr";
var css=".vesper-espace{display:flex;flex-direction:column;align-items:center;gap:.35em;text-align:center;margin:1em auto;padding:.8em 1em;max-width:34em;font-family:'Nunito',system-ui,sans-serif}"
+".vesper-espace .vesper-owl{width:5.2em;height:5.2em;border-radius:50%;border:3px solid #f5c86b;padding:0;cursor:pointer;background:#171d42;box-shadow:0 8px 22px #00000055;overflow:hidden;animation:vesperFloat 3.2s ease-in-out infinite}"
+".vesper-espace .vesper-owl img{width:100%;height:100%;object-fit:cover;display:block}"
+".vesper-espace .vesper-owl{transition:width .35s ease,height .35s ease}"
+".vesper-espace.vesper-ouvert .vesper-owl{width:9.5em;height:9.5em}"
+".vesper-espace .vesper-owl:active{transform:scale(.96)}"
+".vesper-espace .vesper-owl:focus-visible{outline:3px solid #f5c86b;outline-offset:3px}"
+"@keyframes vesperFloat{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-5px) rotate(2deg)}}"
+"@media (prefers-reduced-motion:reduce){.vesper-espace .vesper-owl{animation:none}}"
+".vesper-espace .vesper-qui{margin:0;font-weight:700}"
+".vesper-espace .vesper-tenue{margin:0;font-size:.85em;opacity:.85}"
+".vesper-bulle{max-width:min(24em,calc(100vw - 2.5em));background:#171d42f2;border:2px solid #f5c86b;border-radius:1em;padding:1em 1.1em;color:#fff7e8;font-size:1em;line-height:1.55;box-shadow:0 14px 36px #00000066;text-align:left}"
+".vesper-bulle p{margin:0 0 .8em}"
+".vesper-actions{display:flex;gap:.6em;flex-wrap:wrap}"
+".vesper-btn{font-family:'Fredoka','Nunito',system-ui,sans-serif;min-height:3em;padding:.7em 1.2em;border-radius:999px;border:none;background:#f5c86b;color:#241a05;font-size:.95em;font-weight:bold;cursor:pointer}"
+".vesper-btn.fermer{background:#ffffff22;color:#fff7e8;border:2px solid #ffffff55}";
var style=document.createElement("style");style.textContent=css;document.head.appendChild(style);
/* L'espace de Vesper : déjà présent dans la page (portail, éphéméride,
   malvoyants) ou créé en haut du contenu. Toujours au même endroit,
   jamais en bas, jamais une lune qui se promène. */
var espace=document.querySelector("[data-vesper-espace]");
var manuel=espace&&espace.getAttribute("data-vesper-espace")==="manuel";
if(!espace){
  espace=document.createElement("section");
  espace.className="vesper-espace";
  espace.setAttribute("data-vesper-espace","");
  espace.setAttribute("aria-label","L'espace de Vesper, ton guide pour la Villa Notilus");
  espace.innerHTML='<button type="button" class="vesper-owl" aria-expanded="false"><img class="vesper-img" src="images/vesper-soleil.jpg" alt="Vesper"></button>'
  +'<p class="vesper-qui">Vesper, ton guide pour la Villa Notilus</p><p class="vesper-tenue"></p>';
  var main=document.querySelector("main");
  if(main&&main.firstChild)main.insertBefore(espace,main.firstChild);
  else if(main)main.appendChild(espace);
  else document.body.insertBefore(espace,document.body.firstChild);
}
var img=espace.querySelector("img");
if(img&&!img.closest("button")){
  var bouton=document.createElement("button");
  bouton.type="button";bouton.className="vesper-owl";bouton.setAttribute("aria-expanded","false");
  img.parentNode.insertBefore(bouton,img);bouton.appendChild(img);
}
var owl=espace.querySelector(".vesper-owl");
var tenueEl=espace.querySelector(".vesper-tenue");
if(!tenueEl&&!manuel){tenueEl=document.createElement("p");tenueEl.className="vesper-tenue";espace.appendChild(tenueEl);}
var bulle=document.createElement("div");
bulle.className="vesper-bulle";bulle.hidden=true;bulle.setAttribute("role","status");
bulle.innerHTML='<p class="vesper-texte"></p><div class="vesper-actions"><button type="button" class="vesper-btn vesper-more"></button><button type="button" class="vesper-btn fermer vesper-close"></button></div>';
espace.appendChild(bulle);
var texte=bulle.querySelector(".vesper-texte"),
more=bulle.querySelector(".vesper-more"),close=bulle.querySelector(".vesper-close");
function poserTenue(nom){
  if(!img)return;
  img.onerror=function(){img.onerror=null;img.src="images/vesper-soleil.jpg";};
  img.src="images/"+nom+".jpg";
  img.alt="Vesper, petit hibou aux plumes douces, dans sa tenue du jour : "+(TENUES[nom]||nom);
  if(tenueEl)tenueEl.textContent="Tenue du jour : "+(TENUES[nom]||"")+" — touche Vesper pour le voir en grand et recevoir un petit conseil.";
}
function render(msg){
  var d=TIPS[lang]||TIPS.fr;
  if(msg&&typeof msg==="object"){texte.textContent=msg.text;if(!manuel)poserTenue(msg.img);}
  else texte.textContent=msg||d.hello;
  more.textContent=d.more;close.textContent=d.close;owl.setAttribute("aria-label",d.open);
}
function show(msg){open=true;bulle.hidden=false;espace.classList.add("vesper-ouvert");owl.setAttribute("aria-expanded","true");render(msg);}
function hide(){open=false;bulle.hidden=true;espace.classList.remove("vesper-ouvert");owl.setAttribute("aria-expanded","false");if(!manuel)poserTenue(dailyItem(lang).img);}
owl.addEventListener("click",function(){ if(open){hide();}else if(!shownDaily){shownDaily=true;idx=0;var d0=dailyItem(lang);show({img:d0.img,text:(TIPS[lang]||TIPS.fr).tips[0]+" "+d0.text});}else{show(episodeTip!=null?playlist(lang)[episodeTip%playlist(lang).length]:null);} }); /* premier conseil : la consommation des questions à l’IA, avant tout fruit/légume de saison ; la blague du jour suit */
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
if(!manuel)poserTenue(dailyItem(lang).img);
render();
})();

/* Menu en haut sur écran rectangulaire — Nathalie, 24 décembre 2026.
   Ordinateur et tablette (760 px et plus) : le menu quitte le bas, où il
   formait deux bandeaux avec le pied, et devient une frame sobre et séparée
   juste sous le bandeau du haut. En bas, un seul bandeau simple : les
   mentions, le contact, la naissance du site, © et ™ en petits signes.
   Téléphone (< 760 px) : rien ne change, menu en bas comme avant. */
(function(){
"use strict";
var style=document.createElement("style");
style.id="menu-haut-rectangulaire-24dec";
style.textContent=[
".pied-legal{display:none}",
"@media (min-width:760px) and (orientation:landscape), (min-width:1024px){",
" html{scroll-padding-top:118px!important;scroll-padding-bottom:52px!important}",
" body{padding-bottom:52px!important}",
" .menu-bas,.menu-bas-fixe{top:var(--bandeau-hauteur,52px)!important;bottom:auto!important;",
"  border-top:none!important;border-bottom:1px solid #e8dcc0!important;",
"  box-shadow:0 4px 14px #2b356614!important;",
"  background:rgba(255,253,248,.96)!important;padding:4px 6px!important}",
" .menu-bas a,.menu-bas-fixe a{min-height:40px!important;font-size:13px!important}",
" .pied-legal{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:89;",
"  align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 10px;",
"  padding:7px 14px calc(7px + env(safe-area-inset-bottom,0px));",
"  background:rgba(255,253,248,.96);border-top:1px solid #e8dcc0;",
"  color:#4a4f6a;font-size:12px;line-height:1.4;text-align:center}",
" .pied-legal a{color:#4a4f6a;text-decoration:underline;text-underline-offset:2px}",
" .pied-legal .signe{font-size:11px;vertical-align:2px}",
"}"
].join("\n");
document.head.appendChild(style);


/* Anti double bandeau : si une page ouverte en fenêtre imbriquée ou un
   script chargé deux fois crée un second menu/bandeau, on ne garde que le premier. */
['.menu-bas,.menu-bas-fixe','.bandeau-notilus','.pied-legal'].forEach(function(sel){
  var tous=document.querySelectorAll(sel);
  for(var i=1;i<tous.length;i++)tous[i].remove();
});
var pied=document.createElement("div");
pied.className="pied-legal";
pied.setAttribute("role","contentinfo");
pied.innerHTML="<span>© 2026 Villa Notilus</span><span aria-hidden=\"true\">·</span>"
+"<span><span class=\"signe\">™</span> Vesper</span><span aria-hidden=\"true\">·</span>"
+"<a href=\"renseignements.html\">Mentions légales</a>";
if(!document.querySelector(".pied-legal"))document.body.appendChild(pied);

var menu=document.querySelector(".menu-bas,.menu-bas-fixe");
if(menu)menu.setAttribute("aria-label","Menu");
var bandeau=document.querySelector(".bandeau,.bandeau-notilus");
var baseTop=null;
function ajuster(){
  var large=window.matchMedia("(min-width:760px) and (orientation:landscape), (min-width:1024px)").matches;
  if(baseTop===null)baseTop=parseFloat(getComputedStyle(document.body).paddingTop)||0;
  if(large&&bandeau){
    var h=bandeau.getBoundingClientRect().height;
    document.documentElement.style.setProperty("--bandeau-hauteur",h+"px");
    document.body.style.paddingTop=(baseTop+50)+"px";
  }else{
    document.body.style.paddingTop="";
  }
}
ajuster();
window.addEventListener("resize",ajuster);
})();
