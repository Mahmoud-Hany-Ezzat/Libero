/*
 * قاعدة اللعيبة الواحدة: كل ألعاب ليبرو بتقرا من هنا، وكل لعيب ليه سطر واحد بس.
 *
 * الاسم|الاسم بالإنجليزي|المركز|التقييم|الصورة|الفئات|الشروط|الشهرة|أسماء تانية للبحث...
 *
 * المركز   GK أو DEF أو MID أو FWD. فاضي = لسه متحددش.
 * التقييم  من 60 لـ 99، تقدير للعبة مش رقم رسمي. فاضي = لسه متقيّمش.
 * الصورة   من img/players: رقم EA لو ‎.png، أو اسم الملف كامل بامتداده. فاضي = أول حرف من الاسم.
 * الفئات   فئات المزاد (id من js/data.js) مفصولين بفاصلة: europe,epl:94
 *          لو اللعيب مختلف في فئة: الفئة:التقييم:المركز:النسخة، والفاضي بياخد الأساسي.
 *          النسخة بتظهر بين قوسين في المزاد بس، والمعلق بيقول الاسم من غيرها.
 *          أي لعيب ليه فئة لازم يكون ليه مركز وتقييم.
 * الشروط   شروط "مين ينفع؟": كل رمز في alphabet قصاده الشرط اللي في نفس الترتيب في keys.
 * الشهرة   ترتيب نتايج البحث، ومستوى صعوبة اللوحة.
 *
 * الأندية والمنتخبات والبطولات من Wikidata وويكيبيديا (ديسمبر 2026).
 */
window.LIBERO_PLAYERS_DATA = {
    keys: "real barca atleti sevilla valencia manutd mancity liverpool arsenal chelsea spurs everton newcastle juve milan inter roma napoli bayern bvb psg marseille lyon monaco ajax porto benfica galatasaray fenerbahce ahly zamalek ismaily pyramids hilal nassr ittihad masry itialex mokawloon enppi smouha wadi eg br ar fr es it de en pt nl be hr uy co ma dz tn sn ci ng cm gh wc ucl euro afcon copa ballon cafcl",
    alphabet:
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=*-_~^!",
    players: `
ليونيل ميسي|Lionel Messi|FWD|99|158023|ucl:98,liga|*=S^bu~|228|ميسي|ليو ميسي
كريستيانو رونالدو|Cristiano Ronaldo|FWD|97|20801|europe,ucl,epl:94,liga|*-IY^afn|215|كرستيانو رونالدو
بيليه|Pelé|||||=R|185|إدسون أرانتيس دو ناسيمنتو
دييجو مارادونا|Diego Maradona|FWD|98|190042|seriea|=Sbdr|177|مارادونا|ديجو ماردونا
نيمار|Neymar|FWD|90|190871|ucl|*HRbu|160|نيمار دا سيلفا
زين الدين زيدان|Zinedine Zidane|MID|96|1397|europe,ucl,liga:95,seriea:95|*-=T^an|148|زيزو|زين الدين يزيد زيدان
ديفيد بيكهام|David Beckham|MID|86|250|ucl|*Xafou|140|ديفد بيكام
كيليان مبابي|Kylian Mbappé|||||=Taux|134
يوهان كرويف|Johan Cruyff|FWD|96|190045|europe|*Z^by|129
فرانشيسكو توتي|Francesco Totti|FWD|92|1238|seriea|=Vq|126
رونالدو نازاريو|Ronaldo|FWD|95|37576|liga,seriea|=R^abop~|125|رونالدو
زلاتان إبراهيموفيتش|Zlatan Ibrahimović|FWD|92|41236|uel,seriea:91|bfnopuy|120|زلتان ابراهيموفيتش|إبراهيموفيتش
فرانز بيكنباور|Franz Beckenbauer|DEF|96|168473|europe|*-=W^s|116|فرانز بكنباور|فرانتس بكنباور
رونالدينيو|Ronaldinho|FWD|94|28130|liga|*=R^bou~|115|جائزة الكرة الذهبية الأوروبية|رونالدينو
لوكا مودريتش|Luka Modrić|MID|94|177003|europe:93,ucl,liga:93|*1^ako|114
جانلويجي بوفون|Gianluigi Buffon|GK|96|1179|europe:95,seriea|=Vnu|114|جيانلويجي بوفون
لويس سواريز|Luis Suárez|FWD|92|176580|liga|*2bchy~|113
كريم بنزيما|Karim Benzema|FWD|91|165153|ucl:90,liga|*HJT^aw|108|كريم مصطفى بنزيما
مسعود أوزيل|Mesut Özil|||||=CWai|107|مسعود أوجيل|ميزوت اوزيل
روبرت ليفاندوفسكي|Robert Lewandowski|FWD|92|188545|europe,ucl|*bst|106
محمد صلاح|Mohamed Salah|FWD|93|209331|africa,epl|*MQhjq|106|محمد صلاح حامد محروس غالي|مو صلاح
أندريس إنييستا|Andrés Iniesta|MID|95|41|europe:94,ucl:94,liga|*-=Ub|105|اندريس انيستا|أندرياس إنيستا
تييري هنري|Thierry Henry|FWD|95|1625|europe:93,epl|*-=Tbinx|104|تيرى هينرى|تيري أونري
فرانك لامبارد|Frank Lampard|MID|91|5471|europe:89,uel:89,epl|*Xgj|104|جائزة الكرة الذهبية الأوروبية
ميشيل بلاتيني|Michel Platini|||||*-T^n|104|بلاتيني
لامين يامال|Lamine Yamal|||||-=Ub|102|لامين چامال|الأمين جمال
ميروسلاف كلوزه|Miroslav Klose|||||=Ws|102|ميروسلاف كلوزو
إيكر كاسياس|Iker Casillas|GK|93|5479|europe:92,ucl:92,liga|*-=Uaz|101
أنطوان جريزمان|Antoine Griezmann|FWD|89|194765|uel|=Tbc|101
واين روني|Wayne Rooney|FWD|91|54050|epl|*Xfl|101|واين رونىي
كاكا|Kaká|MID|93|138449|ucl:92,seriea|*=R^ao|100|ريكاردو كاكا
روبن فان بيرسي|Robin van Persie|FWD|89|262112|epl|CZfi|99|روبين فان بيرسي|فان بيرسي
إرلينج هالاند|Erling Haaland|FWD|91|239085|europe|*gt|99|إيرلينغ هالاند|آرلينج براوت هولاند
هاري كين|Harry Kane|FWD|91|202126|epl|X^ks|99
مانويل نوير|Manuel Neuer|GK|93|167495|europe,ucl|*=Ws|99|مانويل نيور|مانويل نيوير
ستيفن جيرارد|Steven Gerrard|MID|92|13743|europe:90,uel:90,epl|*Xh|97|ستيڤين چيرارد|Steven Gerrard
بيب غوارديولا|Pep Guardiola|||||*Ubq|96|جوزيب غوارديولا
تشافي هيرنانديز|Xavi Hernández|MID|95|10535|europe:93,ucl:93,liga|*-=Ub|96
توماس مولر|Thomas Müller|||||*=Ws|96
جورج ويا|George Weah|FWD|92|w173139.jpg|africa|^gjouvx|95|جائزة الكرة الذهبية الأوروبية|جورج وياه
أوزيبيو|Eusébio|||||*AY^|95|جائزة الكرة الذهبية الأوروبية
فيرينتس بوشكاش|Ferenc Puskás|||||*Ua|94|جائزة الكرة الذهبية الأوروبية
جاريث بيل|Gareth Bale|FWD|88|71557|europe|*ak|94|غاريث بال
كيفين دي بروين|Kevin De Bruyne|MID|93|192985|epl|*0gjr|94|كيفن دي بروين|دي بروين
آريين روبن|Arjen Robben|FWD|90|9014|europe|*Zajs|93|أرين روبن|ارين روبين
إدين هازارد|Eden Hazard|||||*0aj|93|ايدن هازارد
بول بوجبا|Paul Pogba|MID|86|195864|uel|=Tfnx|93|بوغبا
ساديو ماني|Sadio Mané|FWD|90|208722|africa|*7I_hs|93|ساديو مانيه
ديدييه دروجبا|Didier Drogba|FWD|91|31432|africa,epl:90|*8Bjv|93|ديديه دروجبا
خاميس رودريغيز|James Rodríguez|||||*3alsxz|92
فرناندو توريس|Fernando Torres|FWD|86|49369|uel,epl:76::نسخة تشيلسي,seriea:70::نسخة ميلان|*-=Uchjo|92|جائزة الكرة الذهبية الأوروبية
ماريو بالوتيلي|Mario Balotelli|||||*Vghopv|92
صامويل إيتو|Samuel Eto o|FWD|92|9676|africa,liga:91|*+_abjlp|91|سامويل إيتو|صاموئيل إيتو
ألفريدو دي ستيفانو|Alfredo Di Stéfano|||||*3SU^a~|91|الفريدو دى ستيفانو مصري|جائزة الكرة الذهبية الأوروبية
جيرارد بيكيه|Gerard Piqué|DEF|90|152729|liga|*-=Ubf|91|جيرارد بيكى
لوكاس بودولسكي|Lukas Podolski|||||=BWips|91|بودولسكي|نيكولاس بيندتنر
روبرتو باجيو|Roberto Baggio|FWD|93|1114|seriea|V^nop|91|روبرتو باجو
كارلو أنشيلوتي|Carlo Ancelotti|||||*Voq|91
جيرد مولر|Gerd Müller|FWD|94|190048|europe|*-=W^s|91|جيرد موللير
سيرخيو راموس|Sergio Ramos|DEF|94|155862|europe:92,ucl:93,liga|*-=Uadu|90|سيرجيو راموس|Sergio Ramos
سيرجيو أجويرو|Sergio Agüero|FWD|92|153079|epl|Sbcg~|90|سيرخيو أغويرو|سيرجيو ليونيل إغويرو
ليف ياشين|Lev Yashin|GK|94|238380|europe|^|90
غاري لينيكر|Gary Lineker|||||Xbkl|89|جائزة الكرة الذهبية الأوروبية
روميلو لوكاكو|Romelu Lukaku|||||0Cfjlpqr|89|رومالو لوكاكو
أوليفييه جيرو|Olivier Giroud|||||*=Tijo|89|اوليفيه جيرو|أوليفييه جوناثان جيرو
ماركو فان باستن|Marco van Basten|FWD|96|192181|europe:95,seriea|*-Z^oy|89|جائزة الكرة الذهبية الأوروبية|مارك فان باستن
فرانك ريبيري|Franck Ribéry|||||*BTsv|89|بلال ريبيري|فرانك هنري بيير ريبيري
تشابي ألونسو|Xabi Alonso|||||*-=Uahs|88|تشابيير ألونسو|تشابيير ألونسو أولانو
تيبو كورتوا|Thibaut Courtois|GK|90|192119|ucl,liga|*0acj|88
ماركوس راشفورد|Marcus Rashford|||||Xbf|88
جورج بست|George Best|||||*^f|88|جورج بيست
ريان غيغز|Ryan Giggs|||||*f|88|راين جيجز
أندريه شيفتشينكو|Andriy Shevchenko|FWD|93|13128|europe:91,ucl:90,seriea|*^jo|88|أندري شيفتشينكو|أندريه شيفشينكو
خوليو إجلسياس|Julio Iglesias|||||Ua|87|خوليو اجليسياس
دييجو فورلان|Diego Forlán|FWD|88|266691|uel|2cfp~|87|فورلان|دييكو فورلان
أليساندرو ديل بييرو|Alessandro Del Piero|FWD|92|238382|seriea|*=Vn|87|أليساندرو دل بييرو
فيليب لام|Philipp Lahm|DEF|91|121939|europe|*=Ws|87
توني كروس|Toni Kroos|MID|92|182521|europe:91,ucl:91,liga|*=Was|86
سيسك فابريغاس|Cesc Fàbregas|||||-=Ubijx|86
عثمان ديمبيلي|Ousmane Dembélé|||||*=T^btu|86|مسور عثمان ديمبيلي
إدينسون كافاني|Edinson Cavani|||||2efru~|86
أندريا بيرلو|Andrea Pirlo|MID|94|7763|europe:91,seriea|*=Vnop|86|بيرلو
أنخيل دي ماريا|Ángel Di María|||||*=ASafnu~|85
داني ألفيش|Daniel Alves|DEF|91|146530|ucl:90,uel:90,liga|*Rbdnu~|85|داني ألفيس|دانييل ألفيز
دافيد فيا|David Villa|FWD|88|113422|liga|*-=Ubce|85|ديفيد فيا
لوثار ماتيوس|Lothar Matthäus|MID|92|238435|europe,seriea:90|-=W^ps|85|لوتار ماتيوس|لوثار ماثيوس
فابيو كانافارو|Fabio Cannavaro|DEF|93|1183|europe:92,seriea|=V^anpr|84|جائزة الكرة الذهبية الأوروبية|كنافارو
هيغو لوريس|Hugo Lloris|||||=Tkw|84|هوجو لوريس|إيغو لوريس
روبرتو كارلوس|Roberto Carlos|DEF|92|238430|liga|*=CRap~|83
راؤول|Raúl|FWD|90|45661|ucl:89,liga|*Ua|83|راؤول غونزاليس
فينيسيوس جونيور|Vinícius Júnior|||||*Ra|83
بوبي تشارلتون|Bobby Charlton|||||*=X^f|83|بوبى شارلتون|جائزة الكرة الذهبية الأوروبية
مايكل بالاك|Michael Ballack|||||Wjs|83
باولو مالديني|Paolo Maldini|DEF|97|238439|europe:96,ucl:96,seriea|*Vo|83|جائزة الكره الذهبية الأوروبية|مالديني
أوليفر كان|Oliver Kahn|||||*-Ws|83|جائزة الكرة الذهبية الأوروبية
دافيد دي خيا|David de Gea|||||Ucf|82|ديفيد دى خيا|ديفيد دي غيا
جود بيلينغهام|Jude Bellingham|||||*Xat|81|چود بيلينجام|جود بيلينقهام
سيرجيو بوسكيتس|Sergio Busquets|MID|91|189511|liga|*-=Ub|81
إيريك كانتونا|Eric Cantona|||||Tfv|81|إيريك دانيال پيير كانتونا
جون تيري|John Terry|DEF|91|13732|europe:89,epl|*Xj|81
لويس فيغو|Luís Figo|||||*Y^abp|80|جائزة الكرة الذهبية الأوروبية|لويس فيكو
مارسيلو|Marcelo Vieira|DEF|90|176676|ucl:89,liga|*Ra|80|مارسيلو فييرا
مايكل أوين|Michael Owen|||||X^afhm|80|جائزة الكرة الذهبية الأوروبية|Michael Owen
كاسيميرو|Casemiro|MID|88|200145|ucl|*Rafz~|80|كارلوس هنريكي كاسيميرو
روماريو|Romário|||||=Rbey~|80|روماريو دو سوزا فاريا
إيفان راكيتيتش|Ivan Rakitić|MID|87|168651|uel|*1bd|80
سون هيونغ مين|Son Heung-min|||||k|80|كوري|سون
باولو ديبالا|Paulo Dybala|||||=Snq|80
كارليس بويول|Carles Puyol|DEF|91|238384|europe:90,ucl:90,liga|*-=Ub|79
جوردي ألبا|Jordi Alba|DEF|87|189332|liga|*-Ube|79|خوردي البا
ريفالدو|Rivaldo|||||*=R^bo~|79|جائزة الكرة الذهبية الأوروبية
ديدييه ديشان|Didier Deschamps|||||*-=Tejnv|79|ديدياه ديشامب|ديديي ديشان
جيروم بواتينغ|Jérôme Boateng|||||*=Wgsw|79|جيروم بواتنج
رياض محرز|Riyad Mahrez|FWD|88|204485|africa|*5_g|79|رياض كريم محرز
غارينشيا|Garrincha|||||=R|79|جارينشا
ويسلي سنايدر|Wesley Sneijder|||||*BZapy|78|شنايدر|ويسلي شنايدر
رافائيل فاران|Raphaël Varane|DEF|87|201535|ucl|*=Taf|78|رافييل فاران
نيمانيا فيديتش|Nemanja Vidić|DEF|90|140601|epl|*fp|78
إدوين فان دير سار|Edwin van der Sar|GK|88|51539|ucl,epl|*Zfny|78|أدوين فان در سار|أديون فان دير سار
هرنان كرسبو|Hernán Crespo|||||Sjop|78|هيرنان كريسبو
ماركو رويس|Marco Reus|||||Wt|78|ماركو ريوس
لويس فان خال|Louis van Gaal|||||Zy|78
روبينيو|Robinho|||||Rago~|77|كأس أمريكا الجنوبية 2007|Robinho
يايا توريه|Yaya Touré|MID|91|20289|africa,epl:89|*8_bgx|77|يحيى توريه|يحيى توري
ديفيد سيلفا|David Silva|MID|90|168542|epl|-=Ueg|77|دافيد سيلفا
جوردان هندرسون|Jordan Henderson|||||*Xhjy|77|احو فيتش|جوردان هينديرسون
دينيس بيركامب|Dennis Bergkamp|||||Zipy|77|جائزة الكرة الذهبية الأوروبية|بيركامب
نجولو كانتي|N Golo Kanté|MID|88|215914|epl|*=CJTj|77|نكولو كانتي|نكولو كانطي
يورغن كلينسمان|Jürgen Klinsmann|||||-=Wkpsx|77|جائزة الكرة الذهبية الأوروبية|يورجن كلينزمان
ماريو غوتزه|Mario Götze|||||=Wst|77
غونزالو هيغواين|Gonzalo Higuaín|||||Sajnor|76|جونزالو هيجوين
رود فان نيستلروي|Ruud van Nistelrooy|||||Zaf|76|رود فان نستلروي|رود فانستلروي
سامي خضيرة|Sami Khedira|MID|85|179846|ucl|*=Wan|76
بيبي|Pepe|DEF|85|120533|ucl|*-Yaz|76|كيبلر بيبي|كيبلر لافيران ليما فيريرا
أرتورو فيدال|Arturo Vidal|MID|87|181872|seriea|bnps~|76
فيليبي كوتينيو|Philippe Coutinho|||||*Rbhps~|76
رودري|Rodri|||||*-=U^bcg|76
دييجو جودين|Diego Godín|DEF|89|182493|uel,liga|2cp~|76
ماريو ماندجوكيتش|Mario Mandžukić|||||*1cnos|76
باستيان شفاينشتايغر|Bastian Schweinsteiger|||||*=Wfs|76
كارلوس تيفيز|Carlos Tevez|||||*Sfgn|76|كارلوس ألبرتو تيفيز|كارلوس تافيز
رحيم ستيرلينغ|Raheem Sterling|||||Xghij|76
زيكو|Zico|||||R|76
بيبي رينا|Pepe Reina|||||-=Ubhors|75|خوسيه ريينا
ألكس سانشيز|Alexis Sánchez|||||bdfipv~|75|اليكسيس سانشيز|أليكسيس سانتشيز
خوان ماتا|Juan Mata|MID|84|178088|uel|*-=BUefj|75|خوان ماتا مانويل|خوان مانويل ماتا
ريو فيرديناند|Rio Ferdinand|DEF|90|7289|epl|*Xf|75|ريو فرديناند
بيتر تشيك|Petr Čech|GK|90|48940|uel:89,epl|*ij|75|بيتر تشيخ|بيتير تشيخ
تياجو سيلفا|Thiago Silva|DEF|89|164240|ucl|*Rjouz~|75
رود خوليت|Ruud Gullit|||||*-Z^jo|75|جائزة الكرة الذهبية الأوروبية|رود غوليت
آلان شيرار|Alan Shearer|FWD|92|51|epl|Xm|75|آلان شيرر|شيرار
كيسوكي هوندا|Keisuke Honda|||||o|75
ماتس هوملز|Mats Hummels|||||=Wqst|75|ماتس هوميل
أشرف حكيمي|Achraf Hakimi|DEF|89|235212|africa|*4aptu|74|أشرف حكيمي موح
ليليان تورام|Lilian Thuram|DEF|89|1615|seriea|-=Tbnx|74|تورام|ليليان ثيورام
فيكتور فالديس|Víctor Valdés|GK|86|106573|liga|*-=Ubf|74|فكتور فالديز|فيكتور فالديز
ناني|Nani|||||*-CYef|74|لويس ناني
هنريخ مخيتاريان|Henrikh Mkhitaryan|||||fipqt|74|هنريك مخيتريان
فيرجيل فان دايك|Virgil van Dijk|DEF|92|203376|europe:90,epl|*Zh|74|فيرجيل فان ديك
أليسون بيكر|Alisson Becker|GK|90|212831|epl|*Rhq~|74
كيلور نافاس لام|Keylor Navas|||||*au|73|كيلور نافاس
خافيير ماسكيرانو|Javier Mascherano|||||*Sbh|73|كأس أمريكا الجنوبية 2007|خافيير أليخاندرو ماسكيرانو
بيير إيمريك أوباميانج|Pierre-Emerick Aubameyang|FWD|88|188567|africa|bijotvx|73|بيير إيميريك أوباميانغ|بيير أوباميانج
دييغو كوستا|Diego Costa|||||RUcj|73|دييغو دا سيلفا كوستا
ديوغو جوتا|Diogo Jota|||||Ychz|73|دييجو جوتا|ديوغو جوزيه تيكسييرا دا سيلفا
هاري ماجواير|Harry Maguire|DEF|75|203263|europe,epl|Xf|73
بول سكولز|Paul Scholes|MID|90|246|epl|*Xf|73
باتريك فييرا|Patrick Vieira|MID|91|238427|epl|-=Tginop|73
كيفن كيغان|Kevin Keegan|||||*X^hm|73|جوزيف كيفن كيغان
دافيد لويز|David Luiz|||||*ARiju|73|ديفيد لويز|لويزو
آشلي كول|Ashley Cole|DEF|89|34079|europe:88,epl|*Xijq|73
جورجيو كيليني|Giorgio Chiellini|DEF|90|138956|seriea|-Vnq|73|جورجيو كيلليني|جورجو كييليني
فويتشيك شتشيسني|Wojciech Szczęsny|||||binq|72
أردا توران|Arda Turan|MID|73|143745|liga|Bbc|72|Arda Turan|توران أردا
روبرتو فيرمينو|Roberto Firmino|||||*Rh~|72
آرون رامزي|Aaron Ramsey|||||in|72|نيكولاس بيندتنر
بوكايو ساكا|Bukayo Saka|||||Xi|72
إيفان بيريشيتش|Ivan Perišić|||||*1kpst|72
خافيير زانيتي|Javier Zanetti|DEF|89|1041|seriea|*Sp|72
هيديتوشي ناكاتا|Hidetoshi Nakata|||||q|72
ماريو غوميز|Mario Gomez|||||*Ws|72
إيمانويل أديبايور|Emmanuel Adebayor|||||agikx|71
ألفارو موراتا|Álvaro Morata|||||*-BUacjno|71
ألفارو أربيلوا|Álvaro Arbeloa|||||*-=Uah|71|آربيلوا
خريستو ستويتشكوف|Hristo Stoichkov|||||*I^b|71|جائزة الكرة الذهبية الأوروبية|هريستو ستويتشكوف
ميكل أرتيتا|Mikel Arteta|||||Ubilu|71
بيدري|Pedri|||||-=Ub|71|پيدرو جونزاليز لوپيز
ديكو|Deco|||||*AYbjz|71
برونو فرنانديز|Bruno Fernandes|||||Yf|71|الهلال
شيردان شاكيري|Xherdan Shaqiri|||||*hpsw|71
أندري أرشافين|Andrey Arshavin|||||i|71|نيكولاس بيندتنر|اندريه ارشافين
باولو روسي|Paolo Rossi|||||*=V^no|71
ليوناردو بونوتشي|Leonardo Bonucci|DEF|89|184344|seriea|-CVnop|71
يوزوا كيميش|Joshua Kimmich|||||*Ws|71|جوشوا كيميش
داني كارفاخال|Dani Carvajal|DEF|87|204963|ucl,liga|*-Ua|70|دانيال كارفاخال
مايكل لاودروب|Michael Laudrup|||||*abny|70
نيكولا أنيلكا|Nicolas Anelka|||||*-CTaghijnu|70
كلاس يان هونتيلار|Klaas-Jan Huntelaar|||||Zaoy|70|Klaas-Jan Huntelaar|هونتيلار
فيران توريس|Ferran Torres|||||-=Ubegu|70|فران توريس
ماريو كيمبس|Mario Kempes|||||=Se|70
كريستيان إريكسن|Christian Eriksen|||||fkpy|70|كريستيان إريكسين
مايكل كاريك|Michael Carrick|||||*Xfk|70
أشلي يونغ|Ashley Young|||||Xflp|70
آندريه شورله|André Schürrle|||||=Wjt|70|أندري شويرله
دافيد تريزيغيه|David Trezeguet|||||-=Tnx|70|تريزيجيه|ديفيد تريزيغية
فرانك ريكارد|Frank Rijkaard|||||*-Zoy|70|جائزة الكرة الذهبية الأوروبية
لويس إنريكي|Luis Enrique|||||Uab|69|لويس انريكه
تشيشاريتو|Javier Hernández|||||adf|69|خافيير هيرنانديز
رونالد كومان|Ronald Koeman|||||*-Zby|69|رونالد كويمان
إريك أبيدال|Eric Abidal|||||*Tbwx|69
ممفيس ديباي|Memphis Depay|||||Zbcfw|69
مارك أندريه تير شتيجن|Marc-André ter Stegen|GK|89|192448|liga|*Wby|69
شينجي كاغاوا|Shinji Kagawa|||||ft|69|شينجي كاجوا
باتريس إيفرا|Patrice Evra|||||*Tfnvx|69
بارك جي سونغ|Park Ji-Sung|||||*f|69|باك جى سونج
إدين دجيكو|Edin Džeko|||||Cgpq|69
فينسنت كومباني|Vincent Kompany|DEF|90|251483|epl|0g|69|فنسنت كومباني|فينسينت كومباني
جابرييل باتيستوتا|Gabriel Batistuta|FWD|91|221162|seriea|Spq~|69|باتستوتا|جابريل عمر باتستوتا
دونغا|Dunga|||||=R~|69|كارلوس دونغا
راؤول ألبيول|Raúl Albiol|||||-=Uaer|68
دافيد ألابا|David Alaba|||||*as|68|دافيد أولاتوكونبو ألابا|ديفيد ألابا
صامويل أومتيتي|Samuel Umtiti|||||=Tbw|68
دييغو سيميوني|Diego Simeone|||||Scdp~|68|دييغو بابلو سيميوني غونزاليس
دينو زوف|Dino Zoff|GK|93|w180661.jpg|seriea|-=Vnr|68|جائزة الكرة الذهبية الأوروبية
سالفاتوري سكيلاتشي|Salvatore Schillaci|||||Vnp|68
أردا غولر|Αrda Güler|||||*Ca|67
غورغي هاجي|Gheorghe Hagi|||||Bab|67|غيورغيه هاجي
فيديريكو فالفيردي|Federico Valverde|||||*2a|67|فيدي فالفيردي
رافاييل فان در فارت|Rafael van der Vaart|||||Zaky|67|Rafael van der Vaart|رافائيل فان دير فارت
غافي|Gavi|||||=Ub|67
راداميل فالكاو|Radamel Falcao|FWD|90|167397|uel|3Bcfjxz|67|رادميل فالكاو غارسيا
ديان لوفرين|Dejan Lovren|||||*1hw|67
تاكومي مينامينو|Takumi Minamino|||||hx|67
ثيو والكوت|Theo Walcott|||||Xil|67|نيكولاس بيندتنر
كاي هافيرتز|Kai Havertz|||||*Wij|67|كاى هافيرتس|حكاي لوكاس هافيرتز
ينس ليمان|Jens Lehmann|||||Wiot|67
بير ميرتيساكر|Per Mertesacker|||||=Wi|67|Per Mertesacker|بير ميرتساكر
جوردان بيكفورد|Jordan Pickford|||||Xl|67
فيليبو إنزاجي|Filippo Inzaghi|FWD|86|1198|ucl|*=Vno|67
جوزيبي مياتزا|Giuseppe Meazza|||||=Vnop|67|جوسيبي مياتزا
يوتو ناغاتومو|Yūto Nagatomo|||||Bpv|67
خفيتشا كفاراتسخيليا|Khvicha Kvaratskhelia|||||*ru|67
يوليان دراكسلر|Julian Draxler|||||=AWu|67
هالك|Hulk|||||Rz|67|جيفانيلدو دي سوزا
جيمي فاردي|Jamie Vardy|||||X|67
كلارنس سيدورف|Clarence Seedorf|MID|89|1256|ucl,seriea:88|*Zaopy|66
دافور شوكر|Davor Šuker|||||*1adi|66|جائزة الكرة الذهبية الأوروبية|لاعبو كرة قدم كروات
فرانشيسكو إيسكو|Isco|||||*Uade|66|ايسكو|فرانسيسكو الاركون سواريز
أنطونيو روديغر|Antonio Rüdiger|||||*Wajq|66
مايكل إيسيان|Michael Essien|MID|88|45674|africa|*/ajow|66
إيلكاي غوندوغان|İlkay Gündoğan|||||*BWbgt|66|إلكاي غوندوغان
أنسو فاتي|Ansu Fati|||||Ubx|66|أنسومان فاتي
سيزار أزبيليكويتا|César Azpilicueta|DEF|85|184432|uel|*Ucdjv|66
جولييان ألفاريز|Julián Alvarez|||||*=Scg~|66
سمير نصري|Samir Nasri|||||Tdgiv|66
أوله غونار سولشار|Ole Gunnar Solskjær|||||*f|66
لوك شاو|Luke Shaw|||||Xf|66
جانلويجي دوناروما|Gianluigi Donnarumma|GK|88|230621|seriea|*-Vgou|66|جيانلويجي دوناروما
واتارو إندو|Wataru Endō|||||h|66
ديرك كويت|Dirk Kuyt|||||CZh|66|ديرك كاوت
ديكلان رايس|Declan Rice|||||Xi|66
فريدريك ليونغبرغ|Freddie Ljungberg|||||i|66|Fredrik Ljungberg
جون أوبي ميكيل|Mikel John Obi|MID|82|164477|africa|*9_j|66|جون أوبي ميكل
لاوتارو مارتينيز|Lautaro Martínez|||||=Sp~|66
روبرتو مانشيني|Roberto Mancini|||||V|66
تياغو ألكانتارا|Thiago Alcântara|||||*Ubhs|65
ريكاردو كواريزما|Ricardo Quaresma|FWD|72|20775|seriea|*-Ybjpz|65|ريكاردو كواريسما
بيبيتو|Bebeto|||||=JRd~|65
خيسوس نافاس|Jesús Navas|FWD|82|146536|uel|-=Udg|65
شكودران مصطفي|Shkodran Mustafi|DEF|66|192227|europe:65,epl|=Weil|65
جاري نيفيل|Gary Neville|DEF|85|244|epl|*Xf|65|غاري نيفل
بيتر شمايكل|Peter Schmeichel|GK|92|238428|europe:89,epl|*-fg|65
أنتونيو فالنسيا|Antonio Valencia|||||f|65|لويس فالنسيا
فيل فودين|Phil Foden|||||*Xg|65
كول بالمر|Cole Palmer|||||*Xgj|65
جيمي كاراجر|Jamie Carragher|DEF|85|5467|epl|*Xh|65
روبي كين|Robbie Keane|||||hkp|65
ديفوك أوريغي|Divock Origi|||||*0ho|65
إيميليانو مارتينيز|Emiliano Martínez|||||=Sij~|65|داميان إيميليانو مارتينيز|ديبو مارتينيز
برانيسلاف إيفانوفيتش|Branislav Ivanović|DEF|85|178372|uel|*j|65|برانسلاف ايفانوفيتش
ديلي ألي|Dele Alli|||||Xkl|65
تيم كاهيل|Tim Cahill|||||l|65
بافيل نيدفيد|Pavel Nedvěd|MID|91|6235|seriea|^n|65|بافل نيدفيد|جائزة الكرة الذهبية الأوروبية
أنطونيو كونتي|Antonio Conte|||||*Vn|65|كونتي|أنتونيو كونتي
كارلو بيوتي|Carlo Biotti|||||o|65|Giudice Biotti
كافو|Cafu|DEF|91|5003|seriea|*=Roq~|65
ألبيرتو جيلاردينو|Alberto Gilardino|||||*=Vo|65|ألبرتو جيلاردينو|ألبرتو جيلاردينيو
جينارو جاتوزو|Gennaro Gattuso|MID|87|243030|seriea|*=Vo|65|جنارو غاتوزو
كارل-هاينتس رومنيغه|Karl-Heinz Rummenigge|||||*-W^ps|65|جائزة الكرة الذهبية الأوروبية|كارل رومينيغه
ماورو إيكاردي|Mauro Icardi|||||BSpu|65
ماريك هامشيك|Marek Hamšík|||||r|65
فابيو كوينتراو|Fábio Coentrão|||||*AYax|64
ناتشو|Nacho|||||*-Ua|64|ناتشو فيرنانديز
ريكاردو كارفاليو|Ricardo Carvalho|||||*-Yajxz|64
ترينت ألكسندر أرنولد|Trent Alexander-Arnold|DEF|87|231281|epl|*Xah|64|ترنت ألكسندر-أرنولد|ترنت الكساندريه ارنولد
مارتين أوديغارد|Martin Ødegaard|||||ai|64
توماس فيرمايلين|Thomas Vermaelen|DEF|76|157304|liga|*0biqy|64|نيكولاس بيندتنر
ألكسندر كيرجاكوف|Aleksandr Kerzhakov|||||d|64|الكساندريه كيرجاكوف|ألكسندر كيرزاكوف
داني ويلبيك|Danny Welbeck|||||Xfij|64|داني ويلبك
سرخيو روميرو|Sergio Romero|||||Sfx|64
جو هارت|Joe Hart|||||Xgk|64|جوي هارت
باكاري سانيا|Bacary Sagna|||||Tgi|64
كاسبر شمايكل|Kasper Schmeichel|||||g|64
سانتي كازورلا|Santi Cazorla|||||-Ui|64|نيكولاس بيندتنر
ويليان بورجس دا سيلفا|Willian|||||Rij~|64
جوليو سيزار|Júlio César|GK|89|48717|seriea|*ARp~|64
دانييلي دي روسي|Daniele De Rossi|MID|86|53302|seriea|=Vq|64|دانييل دي روسي
كلاوديو رانييري|Claudio Ranieri|||||Vq|64|كلوديو رانييرى
ياكوب بواشتشيكوفسكي|Jakub Błaszczykowski|||||t|64|جاكوب بلاشتشيكوفسكي
ماوريسيو بوتشيتينو|Mauricio Pochettino|||||Su|64
فريديريكو تشافيز غويديس|Fred|||||Rw~|64|فريد تشافيز|فريد تشافيز غويديس
برونو ألفيش|Bruno Alves|||||-CYz|64|برونو ألفيز
ماريو زاغالو|Mário Zagallo|||||=R|64
بول برايتنر|Paul Breitner|||||*-=Was|63|جائزة الكرة الذهبية الأوروبية|بول بريتنر
دينيس تشيريشيف|Denis Cheryshev|||||*Uade|63
فيسنتي ديل بوسكي|Vicente del Bosque|||||Ua|63|فسينتي ديل بوسكي|فيسنتي دل بوسكي
ماتيو كوفاتشيتش|Mateo Kovačić|||||*1agjp|63
برناردو سيلفا|Bernardo Silva|||||*AYagx|63
داني أولمو|Dani Olmo|||||-=Ub|63
كيفين برينس بواتينج|Kevin-Prince Boateng|FWD|70|173909|liga|/bkot|63|كيفن برينس بواتينغ|برينس بواتينج
كوكي|Koke|MID|86|193747|uel,liga|Uc|63|كوكي ريسوريكيون
توبي ألدرفيريلد|Toby Alderweireld|||||0cky|63
تشيرو إيموبيلي|Ciro Immobile|||||-Vdnt|63
ليوناردو أراوجو|Leonardo Araújo|||||=Reou~|63|ليوناردو ارواجو
مروان فلايني|Marouane Fellaini|MID|76|176944|uel,epl:74|0fl|63|مروان فيلايني
روي كين|Roy Keane|MID|90|240|epl|*f|63
فابيان بارتيز|Fabien Barthez|||||*-=Tfvx|63|بارتيز
فيل جونز|Phil Jones|DEF|70|194957|europe:69,epl|Xf|63
ليروي ساني|Leroy Sané|||||BWgs|63|ليروي سانيه
جيمس ميلنر|James Milner|||||*Xghm|63|جايمس ميلنر
فرناندينيو|Fernandinho|||||Rg~|63
كايل ووكر|Kyle Walker|||||*Xgko|63|كايل ووكار
نيكلاس بندتنر|Nicklas Bendtner|FWD|68|167706|europe:66,epl|in|63|نيكلاس بينتنر|نيكولاس بيندتنر
مارسيل ديسايي|Marcel Desailly|||||*-=Tjov|63|مارسيل دوسايي
تيمو فيرنر|Timo Werner|||||*Wjk|63
ليتون باينز|Leighton Baines|||||Xl|63|ليتون بينز
فرانكو باريزي|Franco Baresi|DEF|94|166906|europe:93,seriea|*=Vo|63|جائزة الكرة الذهبية الأوروبية
مايكل أوليسه|Michael Olise|||||Ts|63
جمال موسيالا|Jamal Musiala|||||*Ws|63
سقراط|Sócrates|||||R|63|سقراطيس
أنتونيو دي ناتالي|Antonio Di Natale|||||V|63|أنطونيو دي ناتالي
يوب هاينكس|Jupp Heynckes|||||-=W|63|جوب هينكس
أسامواه جيان|Asamoah Gyan|||||/|63
رودريغو غوس|Rodrygo|||||*Ra|62|رودريجو جويس|رودريغو سيلفا دو غوس
كيبا أريزابالاغا|Kepa Arrizabalaga|||||*Uaij|62
لوكاس فاسكيز|Lucas Vázquez|||||*Ua|62|لوكاس فازكيز|لوكاس فاسكويز
باتريك كلايفرت|Patrick Kluivert|||||*Zbemoy|62|باتريك كلويفرت
تياغو موتا|Thiago Motta|||||*RVbcpu|62|تييجو موتا
كلاوديو برافو|Claudio Bravo|||||*bg~|62|كلوديو برافو
جواو فيليكس|João Félix|||||AIYbcjo|62
أكسيل فيتسل|Axel Witsel|||||0Act|62
ماكسي رودريغيز|Maxi Rodriguez|||||Sch|62|ماكسيمليانو رودريغيز
هيروشي كييوتاكه|Hiroshi Kiyotake|||||d|62|هيروشي كيوتاكي|هيروشي كييوتاكي
نيكولاس أوتامندي|Nicolás Otamendi|||||=ASegz~|62
ديميتار برباتوف|Dimitar Berbatov|||||fkx|62|برباتوف
كودي خاكبو|Cody Gakpo|||||Zh|62|كودى جاكبو|جاكبو
توماش روسيتسكي|Tomáš Rosický|||||it|62|توماس روزيتسكي|توماس روزيسكي
جاك ويلشير|Jack Wilshere|||||Xi|62
غرانيت تشاكا|Granit Xhaka|||||i|62
أوسكار دوس سانتوس إمبوابا جونيور|Oscar|||||Rj|62|أوسكار دوس سانتوس
يان فيرتونغن|Jan Vertonghen|||||0Aky|62|يان فيرتونخن
أليساندرو نيستا|Alessandro Nesta|DEF|93|1088|ucl:92,seriea|*=Vo|62|ألساندرو نيستا|نستا
بنجامين بافار|Benjamin Pavard|||||*=Tpsv|62
دييغو ميليتو|Diego Milito|||||*Sp|62|دييغو البرتو ميليتو
رودي فولر|Rudi Völler|||||*=Wqv|62
بوبي روبسون|Bobby Robson|||||X|62|سير بوبي روبسون|سير روبرت ويليام روبسون
إدواردو كامافينجا|Eduardo Camavinga|||||*Ta|61
فرينكي دي يونغ|Frenkie de Jong|||||Zby|61
خوان رومان ريكيلمي|Juan Román Riquelme|||||Sb|61|ريكيلمي|كأس أمريكا الجنوبية 2007
بويان كركيتش|Bojan Krkić|||||*Uboqy|61|Bojan krkick|بوجان كريكتش
جواو كانسيلو|João Cancelo|||||AHYbegnps|61
رافينيا دياز|Raphinha|||||Rb|61|رافايل دياس بيلولى
غابرييل جيسوس|Gabriel Jesus|||||Rbgi~|61|غابرييل خيسوس
فرناندو يورينتي|Fernando Llorente|||||-=Udknr|61|فيرناندو ليورنتي
جيدون سانشو|Jadon Sancho|||||Xfjt|61
كريس سمولينغ|Chris Smalling|||||Xfqz|61
كولو توريه|Kolo Touré|DEF|86|119152|africa|8_ghi|61|كولو توري
جون ستونز|John Stones|||||*Xglp|61
اينزو فرنانديز|Enzo Fernández|||||=ASgj~|61
إمري تشان|Emre Can|||||Whnst|61
كيني دالغليش|Kenny Dalglish|||||*h|61|جائزة الكرة الذهبية الأوروبية|كيني دالقليش
ألكسندر إيساك|Alexander Isak|||||hmt|61
ألكسندر باتو|Alexandre Pato|||||Rjo|61|الكساندريه باتو|باتو
حكيم زياش|Hakim Ziyech|FWD|84|208670|africa|*4Bjy|61
ريتشارليسون|Richarlison|||||Rkl~|61|ريتشارلزون
يوشينوري موتو|Yoshinori Muto|||||m|61
فابيو كابيلو|Fabio Capello|||||Vnoq|61|فابيو كابيللو|كابيلو
كلاوديو ماركيزيو|Claudio Marchisio|||||Vn|61|كلوديو ماركيزيو
بليز ماتويدي|Blaise Matuidi|||||=Tnu|61
أدريان رابيو|Adrien Rabiot|||||Tnouv|61
رفائيل لياو|Rafael Leão|||||BYo|61
أندرياس بريمه|Andreas Brehme|||||=Wps|61|جائزة الكرة الذهبية الأوروبية
فكتور أوسيمين|Victor Osimhen|||||9Br|61|فيكتور اوسيمين
ماركو فيراتي|Marco Verratti|||||-Vu|61
ديميتري باييت|Dimitri Payet|||||Tv|61
ريفيلينو|Rivelino|||||=HR|61|روبرتو ريفالينو|روبرتو ريفلينو
جوست فونتين|Just Fontaine|||||T|61|جاست فونتين|جوست لويس فونتين
كاكاو|Cacau|||||W|61|كلاوديمير جيرونيمو باريتو
داريو سرنا|Darijo Srna|||||1|61
كارلوس فالديراما|Carlos Valderrama|||||3|61
لويس أراغونيس|Luis Aragonés|||||Uac|60
كلود ماكيليلي|Claude Makelélé|MID|88|1668|liga|*Tajuv|60
ماركو أسينسيو|Marco Asensio|||||*CUau|60|Marco Asensio
جيوفاني فان برونكهورست|Giovanni van Bronckhorst|||||*Zbi|60
إبراهيم أفيلاي|Ibrahim Afellay|MID|72|158372|liga|*Zb|60
رافاييل ماركيز|Rafael Márquez|||||*bx|60|رفائيل ماركيز
بيدرو رودريغز|Pedro|||||*-=Ubjq|60|بيدرو رودريغيز|بيدرو رودريغز ليديزما
مارك فان بوميل|Mark van Bommel|||||*Zbos|60|فان بوميل
عادل رامي|Adil Rami|||||=CTdeov|60
ماركوس روخو|Marcos Rojo|DEF|75|201862|uel|Sf|60|Marcos Rojo|فاوستينو ماركوس البيرتو روخو
فيديريكو كييزا|Federico Chiesa|||||-Vhn|60
لويس دياز|Luis Díaz|||||3hsz|60|لويس فرناندو دياز
تاكوما أسانو|Takuma Asano|||||i|60
غاري كاهيل|Gary Cahill|||||*Xj|60
ماركو ماتيراتزي|Marco Materazzi|||||*=Vlp|60|ماتيرازي|ماركو ماتراتزي
إينر فالنسيا|Enner Valencia|||||Cl|60|إنير بالنسيا|إينير فالنسيا
جبنة ابن الجبنة|Aleksandar Mitrovic|||||Hm|60|الكساندريه ميتروفينا|ميترو
بينيديكت هوفيديس|Benedikt Höwedes|||||=Wn|60
أندريا بارزالي|Andrea Barzagli|||||=Vn|60|أندريا بارزاجلي
كينغسلي كومان|Kingsley Coman|||||*ITnsu|60
سولي مونتاري|Sulley Muntari|||||*/Jop|60
روي باتريسيو|Rui Patrício|||||-Yq|60
لورينزو إينسيني|Lorenzo Insigne|||||-Vr|60
تاكاشي أوسامي|Takashi Usami|||||s|60
دراغان ستويكوفتش|Dragan Stojković|||||*v|60
هيروكي ساكاي|Hiroki Sakai|||||v|60
غوردون بانكس|Gordon Banks|||||=X|60
تاكيفوسا كوبو|Takefusa Kubo|||||a|59
أنطونيو كاسانو|Antonio Cassano|||||Vaopq|59|أنتونيو كاسانو|أنتونيو كسانو
مارك كوكورييا|Marc Hagit Cucurella|||||-=Uabj|59
هنريك لارسون|Henrik Larsson|||||*bf|59
لوران بلان|Laurent Blanc|||||-=Tbfprv|59|لورون بلون
تيتو فيلانوفا|Tito Vilanova|||||Ub|59|Francesc Vilanova|Tito Vilanova
سيرجي روبيرتو|Sergi Roberto|||||*Ub|59
يان أوبلاك|Jan Oblak|GK|91|200389|uel:90,liga|Ac|59|جان أوبلاك
أنتوني مارسيال|Anthony Martial|||||Tdfwx|59
تيم هاوارد|Tim Howard|||||fl|59
دالي بليند|Daley Blind|DEF|80|190815|uel|Zfsy|59
مايكون|Maicon|||||*Rgpqx~|59
جاك غريليش|Jack Grealish|||||*Xgl|59
فيدران تشورلوكا|Vedran Ćorluka|||||1gk|59|فيدران كورلوكا
دانييل ستوريدج|Daniel Sturridge|||||*Xghj|59|ستار ريدج|دانييل ستريدجج
ميلان باروش|Milan Baroš|||||*Bhw|59
راؤول ميريلس|Raul Meireles|||||*CYhjz|59
كارلوس فيلا|Carlos Vela|||||i|59
روبير بيريز|Robert Pires|||||-=Tiv|59|روبير بيريس|روبيرت بيريز
كريستيان بوليسيك|Christian Pulisic|||||*jot|59|كريستيان بوليسيتش
فلوران مالودا|Florent Malouda|||||*PTjw|59
بول غاسكوين|Paul Gascoigne|||||Xklm|59
رومان بافليوتشينكو|Roman Pavlyuchenko|||||k|59
لاندون دونوفان|Landon Donovan|||||ls|59|لاندون دانوفان
روي كوستا|Rui Costa|||||*AYo|59
ستيفان الشعراوي|Stephan El Shaarawy|||||Voqx|59|ستيفان كريم الشعراوي
خاقان جال خان أوغلي|Hakan Çalhanoğlu|||||op|59|هاكان تشالهان اوجلو|خاقان جال خان أوغلو
هاكان شوكور|Hakan Şükür|||||Bp|59
بيسنتي ليزارازو|Bixente Lizarazu|||||*-=Tsu|59|ليزارازو
هانزي فليك|Hansi Flick|||||Ws|59|هانس ديتر فليك
جواو موتينيو|João Moutinho|||||-Yxz|59
نيكو وليمز|Nico Williams|||||-=U|59
لويجي ريفا|Gigi Riva|||||-V|59|جائزة الكرة الذهبية الأوروبية
أوريلين تشواميني|Aurélien Tchouaméni|||||*Tax|58|أوريلين دجاني تشواميني
فرناندو غاغو|Fernando Gago|||||Saeq|58
نوري شاهين|Nuri Şahin|||||aht|58
إدغار ديفيدز|Edgar Davids|||||*Zbknopy|58|ايدجار ديفيدز
ياري ليتمانن|Jari Litmanen|||||*bhy|58|جائزة الكرة الذهبية الأوروبية|Jari Litmanen
ميراليم بيانيتش|Miralem Pjanić|||||bnqw|58
جول كوندي|Jules Koundé|||||Tbd|58
مارتن ديميكيليس|Martín Demichelis|||||Scgs|58|ديميكيليس|مارتن ديمايشلاس
لوكاس هيرنانديز|Lucas Hernandez|||||*=Tcsu|58
جون أوشي|John O Shea|||||*f|58
ماتيس دي ليخت|Matthijs de Ligt|||||Zfnsy|58|ماتيس دى ليجت
غاريث باري|Gareth Barry|||||Xgl|58
ألكسيس ماك أليستير|Alexis Mac Allister|||||=Sh~|58|أليكسيس ماك أليستير
ريان بابل|Ryan Babel|||||BZhy|58
فلوريان فيرتز|Florian Wirtz|||||Wh|58
ويليام غالاس|William Gallas|||||Tijkv|58
ديفيد أوسبينا|David Ospina|GK|78|176550|uel|3Iir|58|دافيد أوسبينا
سيرج غنابري|Serge Gnabry|||||*Wis|58|سيرجى جنابرى|سيرجي نابري
فكتور غيوكيريس|Viktor Gyökeres|||||i|58|ڤيكتور جيوكيريس
يوري جيركوف|Yuri Zhirkov|||||j|58|يوري زهيركوف|يوري زيركوف
جيرمين ديفو|Jermain Defoe|||||Xk|58|جيرمان ديفو
إيريك داير|Eric Dier|||||Xksx|58
كلينت ديمبسي|Clint Dempsey|||||k|58
دوشان فلاهوفيتش|Dušan Vlahović|||||n|58|دوسان ڤلاهوڤيك
دوغلاس كوستا|Douglas Costa|||||Rns|58
زبيغنيو بونيك|Zbigniew Boniek|||||*nq|58
أدريانو|Adriano|||||Rpq~|58
ماسيميليانو أليغري|Massimiliano Allegri|||||Vr|58|ماسيمليانو آليغري
إيفيكا أوليتش|Ivica Olić|||||1s|58|Ivica Olić|إيفيتسا أوليتش
ديزيري دوي|Désiré Doué|||||*Tu|58
فيرناندو موسليرا|Fernando Muslera|||||2B~|58|فرناندو موسليرا
أحمد موسى|Ahmed Musa|||||9I_|58
ميكيل أويارزابال|Mikel Oyarzabal|||||-=U|58
فريتز فالتر|Fritz Walter|||||=W|58|فريتز فالتير
ستانلي ماثيوس|Stanley Matthews|||||X^|58
ريمون كوبا|Raymond Kopa|||||*T^a|57|ريموند كوبا
إستبان كمبياسو|Esteban Cambiasso|||||*Sap|57|استيبان كامبياسو|استبان كامبياسو
خافيير سافيولا|Javier Saviola|||||ASabdx|57
إبراهيما كوناتي|Ibrahima Konaté|||||Tah|57|ابراهيما كوناتيه
أندرياس كريستنسن|Andreas Christensen|||||*bj|57
لوكا دين|Lucas Digne|||||Tblqu|57|لوكاس دينييه
باولينيو|Paulinho|||||Rbk|57
فيليبي لويس|Filipe Luís|DEF|86|164169|uel|Rcjy~|57
ميسون ماونت|Mason Mount|||||*Xfj|57|ماسون مونت
جيسي لينجارد|Jesse Lingard|MID|74|207494|uel|Xf|57
سيمون مينيوليه|Simon Mignolet|||||*0h|57|سيمون ماينوليت|سيمون ميغنوليت
جورجينيو فينالدوم|Georginio Wijnaldum|||||*JZhmqu|57
بيتر كراوتش|Peter Crouch|||||Xhk|57|بيتر جيمس كراوتش
يون آرنه ريسه|John Arne Riise|||||*hqx|57|جون أرني رييسه
ألكس أوكسليد-تشامبرلين|Alex Oxlade-Chamberlain|||||*Xhi|57|اليكس اوكسليد تشامبرلين
جونيتشي إيناموتو|Junichi Inamoto|||||Bi|57
ناتشو مونريال|Nacho Monreal|||||Ui|57
ميكل ميرينو|Mikel Merino|||||-=Uimt|57
سالومون كالو|Salomon Kalou|||||*8_j|57|سالمون كالو|سولومون كالو
عمر سيفوري|Omar Sívori|||||SV^nr~|57|جائزة الكرة الذهبية الأوروبية
جوفاني تراباتوني|Giovanni Trapattoni|||||*Vn|57|جيوفاني تراباتوني
فابيو كوالياريلا|Fabio Quagliarella|||||Vnr|57|Fabio Quagliarella
لوكا توني|Luca Toni|||||=Vnqs|57|لوكا طوني
جان بيير بابان|Jean-Pierre Papin|||||*T^osv|57|بابين
دانييل باساريلا|Daniel Passarella|||||=Sp|57
رامون دياز|Ramón Díaz|||||Sprx|57
ماركو أرناوتوفيتش|Marko Arnautović|||||*p|57
ريناتو سانشيز|Renato Sanches|||||-AYqsu|57
دريس ميرتنز|Dries Mertens|||||0Br|57
كاريكا|Careca|||||Rr|57
جورجينيو|Jorginho|||||=Rs|57
ليون غوريتسكا|Leon Goretzka|||||*Ws|57|ليون جوريتزكا
ستيف مانداندا|Steve Mandanda|||||=Tv|57
أندريه آيو|André Ayew|||||/Cv|57|أندري أيوو
روجيه ميلا|Roger Milla|||||+_x|57
ليونيل سكالوني|Lionel Scaloni|||||S|57
بيرتي فوغتس|Berti Vogts|||||-=W|57
بوبي مور|Bobby Moore|||||=X|57|جائزة الكرة الذهبية الأوروبية
دانيلو لويز دا سيلفا|Danilo|||||*Ragnz|56|دانيلو لويز
والتر صامويل|Walter Samuel|||||*Sapq|56|والتر سامويل
سانتياغو بيرنابيو|Santiago Bernabéu Yeste|||||Ua|56|سنتياغو برنابيو
إزيكييل غاراي|Ezequiel Garay|||||ASae|56|إيزكييل جاراي|جاراي
رشدي رتشبر|Rüştü Reçber|||||Cb|56|روشتو ريتشبر
جانلوكا زامبروتا|Gianluca Zambrotta|||||=Vbno|56|جيان لوكا زامبروتا|جيانلوكا زامبروتا
ياسبر سيلسن|Jasper Cillessen|||||Zbey|56
هكتور بيليرين|Héctor Bellerín|||||Ubi|56|هيكتور بيليرين
فرانك دي بور|Frank de Boer|||||*BZby|56
ايتانا بونماتي|Aitana Bonmatí|||||Ub|56
سيمون كيير|Simon Kjær|||||Cdoq|56|سيمون كجاير
ماركو مارين|Marko Marin|||||Wdj|56|ماركو مارين دا سيلفا
دارين فليتشر|Darren Fletcher|||||*f|56|دارين فليتشير
دينيس لو|Denis Law|||||*^fg|56
نيمانيا ماتيتش|Nemanja Matić|||||Afjqw|56
خوان سيباستيان فيرون|Juan Sebastián Verón|||||Sfjp|56|خوان سبيستيان فيرون|خوان فيرون
يوري تيليمانس|Youri Tielemans|||||0fx|56
ألكساندر كولاروف|Aleksandar Kolarov|||||gpq|56|الكساندريه كولاروف|ألكسندر كولاروف
دانييل آغر|Daniel Agger|||||h|56|دانيال اغر
غلين جونسون|Glen Johnson|||||Xhj|56
جيرفينيو|Gervinho|FWD|74|170733|seriea|8_iq|56|جرفينيو|نيكولاس بيندتنر
لوكاس فابيانسكي|Łukasz Fabiański|||||i|56|Łukasz Fabiański
رييس جيمس|Reece James|||||*Xj|56|ريس چيمس
خوان كوادرادو|Juan Cuadrado|||||3jnp|56
مارتن ستيكلنبيرغ|Maarten Stekelenburg|||||Zlqxy|56|Maarten Stekelenburg
أركاديوش ميليك|Arkadiusz Milik|||||nrvy|56
يوري دجوركاييف|Youri Djorkaeff|||||-=Tpux|56|يوري جوركاييف|يوري دجوركيف
سمير هاندانوفيتش|Samir Handanović|||||p|56
ديان ستانكوفيتش|Dejan Stanković|||||*p|56
يان سومر|Yann Sommer|||||ps|56
ماركينيوس|Marquinhos|||||*Rqu~|56|مندر دالاس|ماركينهوس
ألفونسو ديفيز|Alphonso Davies|||||*s|56
خافي مارتينيز|Javi Martínez|||||*-=Us|56|خافي مارتينز
هولغر بادشتوبر|Holger Badstuber|||||*Ws|56|هولغر بادستوبر|هولغر بادستوبير
رومان فايدنفيلر|Roman Weidenfeller|||||=Wt|56
كوجي ناكاتا|Koji Nakata|||||v|56
بيير ليتبارسكي|Pierre Littbarski|||||=W|56|بيير ليتباريسكي
غاريث ساوثغيت|Gareth Southgate|||||X|56
بيتر بوش|Peter Bosz|||||Z|56
جولين لوبيتيغي|Julen Lopetegui|||||Uab|55
إيدر ميليتاو|Éder Militão|||||*Raz~|55|إيدر غابرييل ميليتاو
خوسيه أنتونيو رييس|José Antonio Reyes|||||AUacdi|55
إبراهيم دياز|Brahim Díaz|||||*4Uago|55
لوكا يوفيتش|Luka Jović|||||*Aao|55
فابينيو تافاريس|Fabinho|||||*JRahx|55
باو كوبارسي|Pau Cubarsí|||||=Ub|55
أنتوني غوردون|Anthony Gordon|||||Xblm|55
جيوفاني دوس سانتوس|Giovani dos Santos|||||Bbk|55
كيران تريبير|Kieran Trippier|||||Xcgkm|55
ياسين بونو|Yassine Bounou|GK|89|209981|africa,uel:88|4Hcd|55
يانيك كاراسكو|Yannick Carrasco|||||0cx|55|يانيك فيريرا كاراسكو
جون هيتينغا|John Heitinga|||||Zcly|55
كريستيان فييري|Christian Vieri|||||Vcnopx|55|فييري
خوان كابديفيلا|Joan Capdevila|||||-=AUc|55|خوان كابدفيليا
إيفر بانيجا|Éver Banega|MID|85|178562|uel|Scdep|55|إفير بانيغا
ياغو أسباس|Iago Aspas|||||Udh|55
أندير هيريرا|Ander Herrera|MID|80|191740|uel|Ufu|55
أوين هارغريفز|Owen Hargreaves|||||*Xfgs|55
إيميرك لابورت|Aymeric Laporte|||||*-=IUg|55|ايميرك لابورتى
جو كول|Joe Cole|||||Xhj|55
آندي روبرتسون|Andy Robertson|DEF|87|216267|epl|*hk|55|أندرو روبرتسون
دومينيك سوبوسلاي|Dominik Szoboszlai|||||h|55|دومينيك سزوبوسزلاى
إيميل هيسكي|Emile Heskey|||||Xh|55
مارتين شكرتيل|Martin Škrtel|||||Ch|55
جبريل سيسيه|Djibril Cissé|||||*Thv|55|جبريل سيسي|دجيبريل سيسيه
ريتشارد مادن|Richard Madden|||||h|55
سوكراتيس باباستاثوبولوس|Sokratis Papastathopoulos|||||iot|55
ستيفان ليختشتاينر|Stephan Lichtsteiner|||||in|55|Stephan Lichtsteiner|ستيفان ليكتستينر
لوران كوشيلني|Laurent Koscielny|||||Ti|55|لورينت كوستشيلني
ألكسندر لاكازيت|Alexandre Lacazette|||||Tiw|55
باولو فيريرا|Paulo Ferreira|||||*Yjz|55
روس باركلي|Ross Barkley|MID|72|199189|europe|Xjl|55
كلاوديو بيتزارو|Claudio Pizarro|||||*js|55|كلوديو بيتزارو|كلاوديو بيزارو
أوزفالدو أرديليس|Osvaldo Ardiles|||||=Sku|55
آرون لينون|Aaron Lennon|||||Xkl|55
داني روز|Danny Rose|||||Xkm|55
فيل جاغيلكا|Phil Jagielka|||||Xl|55
حاتم بن عرفة|Hatem Ben Arfa|||||Tmuvw|55
لوسيو|Lúcio|||||*=Rnps|55
ماتيا دي تشيليو|Mattia De Sciglio|DEF|76|206058|seriea|Vnow|55|ماتيا دي شيليو
لياندرو باريديس|Leandro Paredes|||||=Snqu~|55
جاني ريفيرا|Gianni Rivera|||||*-V^o|55|جائزة الكرة الذهبية الأوروبية|جياني ريفيرا
إغنازيو أباتي|Ignazio Abate|||||Vor|55
فيليب مكسيس|Philippe Mexès|||||Toq|55
ديدا|Dida|GK|86|3712|ucl,seriea|*=Ro~|55
دانييلي مسارو|Daniele Massaro|||||*=Voq|55|دانييل ماسارو
جيورجوس كاراغونيس|Giorgos Karagounis|||||-Ap|55
ستيفان دي فري|Stefan de Vrij|||||Zp|55
مارسيلو بروزوفيتش|Marcelo Brozović|||||1Ip|55
فابيان رويز|Fabián Ruiz|||||*-=Uru|55|فابيان رويز بينيا
إريك مكسيم تشوبو-موتينغ|Éric Maxim Choupo-Moting|||||+su|55|اريك ماكسيم تشوبو موتينج|إيريك ماكسيم تشوبو موتينغ
توماس مونييه|Thomas Meunier|||||0tu|55
ماتياس غينتر|Matthias Ginter|||||=Wt|55
فنسنت أبو بكر|Vincent Aboubakar|||||+I_z|55|فينسنت ابوبكر|فينسنت أبو بكر
هاريس سيفيروفيتش|Haris Seferovic|||||AB|55
أوناي سيمون|Unai Simón|||||-=U|55
بيتر شيلتون|Peter Shilton|||||*X|55
دوماغوي فيدا|Domagoj Vida|||||1|55
حميد ألتينتوب|Hamit Altıntop|||||Bas|54|Hamit Altıntop|حميد التنتوب
ماركوس يورينتي|Marcos Llorente|||||*=Uac|54
فرناندو هييرو|Fernando Hierro|DEF|90|161840|liga|*Ua|54|فرناندو رويز هيرو
خورخي فالدانو|Jorge Valdano|||||=Sa|54|جورج فالدانو
إيدور غوديونسن|Eiður Guðjohnsen|||||*bjkx|54|ايدور غوديونسون
مارتن كاسيريس|Martín Cáceres|||||*2bdn~|54
روبرت إنكه|Robert Enke|||||ACWb|54|Robert Enke|روبرت إينكه
إيمانويل بوتي|Emmanuel Petit|||||-=Tbijx|54|ايمانويل بيتيت
تشيكي بيغريستين|Txiki Begiristain|||||*Ub|54|تكسيكي بيغريستين
يوهان نيسكينز|Johan Neeskens|||||*Zby|54|يوهانس ياكوبس نيسكينز
نوربيرتو مورارا نيتو|Neto|||||Rbein|54
باولو فوتري|Paulo Futre|||||*AYcovz|54
رودريغو دي بول|Rodrigo De Paul|||||=Sce~|54|رودريجو دى باول
أليساندرو فلورينزي|Alessandro Florenzi|||||-Veoqu|54
ليساندرو مارتينيز|Lisandro Martínez|||||=Sfy~|54
تيدي شيرنغهام|Teddy Sheringham|||||*Xfk|54
جوني إيفانز|Jonny Evans|||||*f|54
سكوت ماكتوميني|Scott McTominay|||||fr|54
رافاييل بيريرا دا سيلفا|Rafael Pereira da Silva|||||Rfw|54|رافاييل بيريرا داسيلفا
أندريه أونانا|André Onana|GK|84|226753|africa|+fpy|54
ماتيو دارميان|Matteo Darmian|DEF|75|184392|seriea|Vfop|54|ماتيو دارمين
إيدرسون|Ederson|GK|88|210257|epl|*ACRg~|54|إيدرسون مورايس
نايجل دي يونغ|Nigel de Jong|||||BZgoy|54|Nigel de Jong|نيغل دي يونغ
جورجوس ساماراس|Giorgos Samaras|||||Hg|54|جيورجيوس ساماراس
بابلو زاباليتا|Pablo Zabaleta|||||Sg|54
دانييل فان بويتن|Daniel Van Buyten|||||*0gsv|54|دانيل فان بوتين|دانيل فان بويتن
فكتور موزيس|Victor Moses|||||9C_hjp|54|فيكتور موسيس
آدم لالانا|Adam Lallana|||||*Xh|54
برادلي باركولا|Bradley Barcola|||||*Thuw|54
جيلبرتو سيلفا|Gilberto Silva|||||=Ri~|54|جلبيرتو سيلفا|جيلبيرتو سيلفا
ريو ميايتشي|Ryo Miyaichi|||||i|54
بيرند لينو|Bernd Leno|||||Wi|54
سول كامبل|Sol Campbell|||||Xikm|54
جورجينهو|Jorginho|||||*-Vijr|54
غابرييل مارتينيلي|Gabriel Martinelli|||||HRi|54|جبريل مارتينيلى
جانلوكا فيالي|Gianluca Vialli|||||*Vjn|54|جيانلوكا فياللي
مارك شوارزر|Mark Schwarzer|||||j|54
كاليدو كوليبالي|Kalidou Koulibaly|DEF|89|201024|africa,seriea:87|7H_jr|54|خاليدو كوليبالي
غيلفي سيغوردسون|Gylfi Sigurðsson|||||kl|54
موسى سيسوكو|Moussa Sissoko|||||Tkm|54
ياكوبو إيغبيني|Yakubu|||||9l|54
مانويل لوكاتيلي|Manuel Locatelli|||||-Vno|54
مهدي بن عطية|Medhi Benatia|DEF|84|177509|africa|4nqsv|54|المهدي بن عطية
أندرسون هيرنانيس|Hernanes|||||Rnp|54|أندرسون هيرنانيز|اندريسون هيرنانيز
ريكاردو مونتوليفو|Riccardo Montolivo|MID|76|159287|seriea|Vo|54
جاشينتو فاكيتي|Giacinto Facchetti|||||*-Vp|54|جائزة الكرة الذهبية الأوروبية|جياشينتو فاكيتي
راجا ناينغولان|Radja Nainggolan|||||0pq|54|راديا ناينجولان
خافيير باستوري|Javier Pastore|||||Squ|54|خافيير باستور|خافيير ماتياس باستوري
علي دائي|Ali Daei|||||s|54
نيكو كوفاتش|Niko Kovač|||||1s|54
سيب ماير|Sepp Maier|||||*-=Ws|54
يوناتان تاه|Jonathan Tah|||||Ws|54
نونو مينديش|Nuno Mendes|||||*Yu|54|نونو مينديز
بريسنيل كيمبيمبي|Presnel Kimpembe|||||*=Tu|54|بريسنيل كيمبابي
جيريمي تولالان|Jérémy Toulalan|||||Twx|54
دانييل سوباشيتش|Danijel Subašić|||||1x|54
بريل إمبولو|Breel Embolo|||||x|54
جيرالد فانينبورغ|Gerald Vanenburg|||||*-Zy|54
كارلوس ألبرتو توريس|Carlos Alberto Torres|||||=R|54|كارلوس ألبرتو
أندري كراماريتش|Andrej Kramarić|||||1|54
ألفارو نيغريدو|Álvaro Negredo|||||-Uadeg|53
تيو هرنانديز|Théo Hernandez|||||*HTaco|53
ألفارو أودريوزولا|Álvaro Odriozola|DEF|72|234035|liga|*Uas|53|ألفارو اودريوزولا أرزالوس
دنزل دومفريس|Denzel Dumfries|||||Zap|53|دينزل دومفريس
نيلسون سيميدو|Nélson Semedo|DEF|74|227928|ucl|ACYb|53
فرانك كيسي|Franck Kessié|||||8_bo|53|فرانك كيسييه
خوليو ساليناس|Julio Salinas|||||*Ubc|53
لوك دي يونج|Luuk de Jong|FWD|72|189805|uel|Zbdmz|53
ساندور كوتشيس|Sándor Kocsis|||||b|53|ساندور كوتشيش
إرنستو فالفيردي|Ernesto Valverde|||||Ub|53
خوسيه خيمينيز|José María Giménez|||||2c|53|خوسيه ماريا خيمينيز
كارلوس مارتشينا|Carlos Marchena|||||-=AUde|53
إريك لاميلا|Erik Lamela|||||Sdkq|53
سالفاتوري سيريغو|Salvatore Sirigu|||||-Vdru|53
بابلو أيمار|Pablo Aimar|||||ASe|53|خوان بابلو إيمار
روبرتو أيالا|Roberto Ayala|||||Seor|53|روبيرتو ايالا
هيلدر بوستيغا|Hélder Postiga|||||Yekz|53
توماش كوشتشاك|Tomasz Kuszczak|||||*f|53|توماس كوتشاك|توماس كوزاتش
أندرسون|Anderson|MID|70|167963|epl|*Rfz~|53|أندرسون أوليفيرا
ويس براون|Wes Brown|||||*Xf|53
روبن دياز|Rúben Dias|||||*AYg|53|روبن دياس
أولكسندر زينتشنكو|Oleksandr Zinchenko|||||giy|53
غايل كليشي|Gaël Clichy|||||Tgi|53
ريان شرقي|Rayan Cherki|||||Tgw|53|رايان تشيركى
مانويل أكانجي|Manuel Akanji|||||*gpt|53
أندي كارول|Andy Carroll|FWD|72|182836|europe:71,epl|Xhm|53|أندرو كارول|أندري كارول
إيان راش|Ian Rush|||||*hmn|53|إيان جايمس راش
داروين نونيز|Darwin Núñez|||||2AHh|53|داروين|داروين غابرييل نونيز ريبيرو
دافيد رايا|David Raya|||||-=Ui|53|ديڤيد رايا
ألكس إيووبي|Alex Iwobi|||||9il|53|اليكس ايووبى
تاكيهيرو تومياسو|Takehiro Tomiyasu|||||iy|53
كيران غيبس|Kieran Gibbs|||||Xi|53|نيكولاس بيندتنر|كييرا جيبس
سياد كولاشيناتس|Sead Kolašinac|||||iv|53|سياد كولاسيناك
نوانكو كانو|Nwankwo Kanu|||||*9ipy|53
دينيس زكريا|Denis Zakaria|||||jnx|53
أدريان موتو|Adrian Mutu|||||jnp|53
رودريغو بنتانكور|Rodrigo Bentancur|||||2kn|53
كازويوكي تودا|Kazuyuki Toda|||||k|53
سيدو دومبيا|Seydou Doumbia|||||8_mq|53
أوبافيمي مارتينس|Obafemi Martins|||||9mp|53|اوبافيمى مارتينز|أوبا أوبا مارتينس
خوناس غوتيريز|Jonás Gutiérrez|||||Sm|53|يوناس خويترريز
سيرجي ألينيكوف|Sergei Aleinikov|||||n|53
جيريمي مينيز|Jérémy Ménez|||||Toqux|53
غونار نوردال|Gunnar Nordahl|||||oq|53
يوان غوركوف|Yoann Gourcuff|||||*Tow|53
ريكاردو رودريغيز|Ricardo Rodriguez|||||o|53
جوزيبي بيرغومي|Giuseppe Bergomi|||||=Vp|53|جوسيبي برغومي
نيكولو باريلا|Nicolò Barella|||||-Vp|53
ماتياس زامر|Matthias Sammer|||||*-W^pt|53|جائزة الكرة الذهبية الأوروبية
إزيكييل لافيتزي|Ezequiel Lavezzi|||||Sru|53|إزكويل لافيزي
رافاييل غيريرو|Raphaël Guerreiro|||||-Yst|53
أولي هونيس|Uli Hoeneß|||||*-=Ws|53
أندري يارمولينكو|Andriy Yarmolenko|||||t|53
كيفن تراب|Kevin Trapp|||||Wu|53
وحيد خليلهودزيتش|Vahid Halilhodžić|||||u|53|وحيد حاليلوزيتش|وحيد حليلوزيتش
باتريك مبوما|Patrick Mboma|||||+_u|53
ماثيو فالبوينا|Mathieu Valbuena|||||CTvw|53
جوردان آيو|Jordan Ayew|||||/v|53
جيلما سانتوس|Djalma Santos|||||=R|53
أوفه زيلر|Uwe Seeler|||||W|53|جائزة الكرة الذهبية الأوروبية|أوفه سيلر
غيدو بوخفالت|Guido Buchwald|||||=W|53
يوناس هكتور|Jonas Hector|||||W|53
آرنه فريدريش|Arne Friedrich|||||W|53|Arne Friedrich|أرني فريدريخ
جوتي|Guti|MID|84|9593|liga|*Ua|52|خوسيه مارياغوتي
ييرزي دوديك|Jerzy Dudek|||||*ah|52|جيرزي دوديك
ديدي|Didi|||||=Ra|52
بابلو سارابيا|Pablo Sarabia|||||Uadu|52
داني سيبايوس|Dani Ceballos|||||*Uai|52
كريستيان بانوتشي|Christian Panucci|||||*Vajopqx|52
ياري مينا|Yerry Mina|||||3bl|52
ألكسندر هليب|Aliaksandr Hleb|||||*bi|52|ألكساندر هليب
سيدو كيتا|Seydou Keita|MID|85|12259|africa|*bdeqv|52|سيدو كييتا
ألكس سونج|Alex Song|MID|80|157503|africa,liga:74|+bi|52|اليكس سونج|ألكساندر سونغ
مارك بارترا|Marc Bartra|||||*Ubt|52|Marc Bartra
باكو ألكاسير|Paco Alcácer|||||Ubet|52|باكو القصر
رونالد أراوخو|Ronald Araújo|||||2bh|52|رونالد ارواخو
نيكولا كالينيتش|Nikola Kalinić|||||1coq|52
إمره بلوز أوغلي|Emre Belözoğlu|||||BCcmp|52|امره بلوز اوجلو|ايمري بيلوزوغلو
ألكسندر سورلوث|Alexander Sørloth|||||c|52|اليكساندر سورلوث
شيمي فرساليكو|Šime Vrsaljko|||||1cp|52
أديمولا لوكمان|Ademola Lookman|||||9cl|52
راؤول خيمينيز|Raúl Jiménez|||||Ac|52
لويس فابيانو|Luís Fabiano|FWD|84|136194|uel|Rdz~|52|Luís Fabiano
غاري ميديل|Gary Medel|||||dp~|52
فيليب سينديروس|Philippe Senderos|||||eilo|52|فيليب سندروس|فيليب سيندروس
ميتشي باتشوايي|Michy Batshuayi|||||0BCejtv|52
أندي كول|Andy Cole|||||*Xfgim|52
فوتر فيغورست|Wout Weghorst|||||Zfy|52
كوبي ماينو|Kobbie Mainoo|||||Xf|52
بن فوستر|Ben Foster|||||Xf|52
توم كليفرلي|Tom Cleverley|||||Xfl|52
باولو وانشوب|Paulo Wanchope|||||g|52
جوي بارتون|Joey Barton|||||Xgmv|52
ديفيد سيمان|David Seaman|||||Xgi|52
جو|Jô|||||BRgl|52|Jô
سامي هيبيا|Sami Hyypiä|||||*h|52
ألبيرتو أكويلاني|Alberto Aquilani|||||Vhnoq|52|أكويلاني|ألبرتو أكويلاني
ريان خرافنبيرخ|Ryan Gravenberch|||||Zhsy|52|ريان جراڤينبيرتش
إدواردو دا سيلفا|Eduardo da Silva|||||1i|52
ماثيو ديبوتشي|Mathieu Debuchy|||||Tim|52
مانويل ألمونيا|Manuel Almunia|||||Ui|52
وليم صليبا|William Saliba|||||Tiv|52|ويليام صليبا|وليم ألان أندريه جبرييل صليبا
نوني مادويكي|Noni Madueke|||||Xij|52|نونى مادويك
بن تشيلويل|Ben Chilwell|||||*Xj|52
ماريو بازاليتش|Mario Pašalić|||||1jox|52
فيني جونز|Vinnie Jones|||||j|52
جانفرانكو زولا|Gianfranco Zola|||||Vjr|52|جيانفرانكو زولا
لوكاس مورا|Lucas Moura|||||Rku|52
ناصر الشاذلي|Nacer Chadli|||||04kx|52
لوكاس نيل|Lucas Neill|||||Bl|52
سالومون روندون|Salomón Rondón|||||lm|52|خوسي روندون|خوسيه سولومون روندون
سلافن بيليتش|Slaven Bilić|||||1l|52
فابيان شير|Fabian Schär|||||m|52
فيديريكو بيرنارديسكي|Federico Bernardeschi|||||-Vn|52
ماورو كامورانيزي|Mauro Camoranesi|||||=Vn|52|Mauro Camoranesi|ماورو جيرمان كامورانيزي
لوكاس بيليا|Lucas Biglia|MID|72|158963|seriea|So|52
نيكلاس فولكروغ|Niclas Füllkrug|||||Wot|52
سينيشا ميهايلوفيتش|Siniša Mihajlović|||||*pq|52|سينيسا ميهايلوفيتش
رودريغو بالاسيو|Rodrigo Palacio|||||Sp|52
باولو روبرتو فالكاو|Paulo Roberto Falcão|||||Rq|52
دايوت أوباميكانو|Dayot Upamecano|||||Ts|52
أناتولي تيموشوك|Anatolii Tymoshchuk|||||*s|52|أناتولي تايموسشك
نيكلاس زوله|Niklas Süle|||||*Wst|52
دانتي بونفيم|Dante|||||*Rs|52|دانتي بونفيم كوستا سانتوس
فيتور فيريرا|Vitinha|||||*Yuz|52
جارزينيو|Jairzinho|||||=Rv|52
كاميل غليك|Kamil Glik|||||x|52
براق يلماز|Burak Yılmaz|||||BC|52|براق يلماظ|براق ييلماز
فاتح تريم|Fatih Terim|||||B|52
ألباي أوزلان|Alpay Özalan|||||C|52
زينهو|Zinho|||||=R|52
سيزار سامبايو|César Sampaio|||||R~|52
نيلتون سانتوس|Nílton Santos|||||=R~|52
خيراردو مارتينو|Gerardo Martino|||||S|52
سيزار لويس مينوتي|César Luis Menotti|||||S|52
أوفه باين|Uwe Bein|||||=W|52|أوفه بين
رينيه هيغيتا|René Higuita|||||3|52|هيجيتا
بيتر أوديموينغي|Peter Odemwingie|||||9|52|أوسازي أوديموينغي|أوسازي أوديموينيغي
هوغو سانشيز|Hugo Sánchez|||||ac|51
خوانفران|Juanfran Torres|DEF|85|146760|uel|-Uac|51|خوان فرانشيسكو توريس
فيرلاند ميندي|Ferland Mendy|||||*Taw|51
باكو خينتو|Paco Gento|||||*Ua|51|فرانشيسكو خينتو|فرنشيسكو خينتو لوبيز
خوسيه كاييخون|José Callejón|||||Uar|51|خوسي كاييخون|خوسيه ماريا كاليخون
غابرييل هاينزه|Gabriel Heinze|||||Safquv|51|جابريل هاينزه|غابرييل هاينتسه
دانييل غويزا|Daniel González Güiza|||||-CUb|51|داني غويزا
فيليب كوكو|Phillip Cocu|||||Zb|51
مارك أوفرمارس|Marc Overmars|||||*Zbiy|51
يون أندوني غويكوتشيا|Jon Andoni Goikoetxea|||||*Ub|51
ديميتريو ألبرتيني|Demetrio Albertini|||||*Vbco|51|ديميتريو ألبيرتيني
آرثر ميلو|Arthur Melo|||||Rbhn~|51|آرتور ميلو|أرثور ميلو
إريك غارسيا|Eric García|||||=Ubg|51
مانو تريغيروس|Manu Trigueros|||||Ub|51
توماس ليمار|Thomas Lemar|||||=Tcx|51|توما ليمار
ماتيوس كونيا|Matheus Cunha|||||Rcf|51|ماتيوس كونها
ساؤول نيغيز|Saúl Ñíguez|||||Ucdj|51
كريستيان أبياتي|Christian Abbiati|GK|80|1219|seriea|*Vcno|51
لوكاس توريرا|Lucas Torreira|||||2Bci|51
خالد بولحروز|Khalid Boulahrouz|||||Zdj|51
ستيفان يوفيتيتش|Stevan Jovetić|||||dgpx|51|ستيفان يوفيتش
أندريه سيلفا|André Silva|||||Ydoz|51
ألبرتو مورينو|Alberto Moreno|||||*Udh|51
أندريس غواردادو|Andrés Guardado|||||e|51|كأس أمريكا الجنوبية 2007
فكتور ليندلوف|Victor Lindelöf|||||Af|51|فيكتور ليندلوف|فيكتور لينديلوف
لويس ساها|Louis Saha|||||*Tfklm|51
لوريس كاريوس|Loris Karius|GK|66|203775|europe,ucl,epl|Whm|51
توني آدمز|Tony Adams|||||Xi|51|توني آدامز
لياندرو تروسار|Leandro Trossard|||||0i|51
كورت زوما|Kurt Zouma|||||*Tjl|51
روبرت غرين|Robert Green|||||Xj|51
تورغان هازارد|Thorgan Hazard|||||0jt|51|تورجان هازار
إدريسا غي|Idrissa Gueye|||||7_lu|51|ادريسا جاى
يوهان كاباي|Yohan Cabaye|||||Tmu|51
فابيو غروسو|Fabio Grosso|||||=Vnpw|51
يورغن كوهلر|Jürgen Kohler|||||*-=Wnst|51
فينتشينزو ياكوينتا|Vincenzo Iaquinta|||||=Vn|51|فينشينسو ياكوينتا
أوليفر بيرهوف|Oliver Bierhoff|||||-Wox|51|أوليفير بيرهوف
ألساندرو كوستاكورتا|Alessandro Costacurta|||||*Vo|51|أليساندرو كوستاكورتا
ماسيمو أمبروزيني|Massimo Ambrosini|||||*Voq|51
دافيدي أستوري|Davide Astori|||||Voq|51|دافيده آستوري
أليسيدس غيغيا|Alcides Ghiggia|||||2=Voq|51
إيفان سترينيتش|Ivan Strinić|||||1or|51
مايك ماينان|Mike Maignan|||||To|51
ماركوس تورام|Marcus Thuram|||||Tp|51
بيوتر زيلينسكي|Piotr Zieliński|||||pr|51
باتريك شيك|Patrik Schick|||||q|51
كلاوديو كانيجيا|Claudio Caniggia|||||ASq~|51|كلوديو كانيجيا
سردار آزمون|Sardar Azmoun|||||q|51
غييرمو ستابيلي|Guillermo Stábile|||||Sr|51
مارسيل يانسن|Marcell Jansen|||||Ws|51|Marcell Jansen
كورينتين توليسو|Corentin Tolisso|||||*=Tsw|51
لويس غوستافو|Luiz Gustavo|||||*CIRsv|51
تورشتن فرينغس|Torsten Frings|||||Wst|51|تروستين فرينغز|تورستن فرينجس
وداد إبيشيفيتش|Vedad Ibišević|||||u|51|وداد ايبيشيفيتش|فيداد إبيشيفيتش
جاي جاي أوكوتشا|Jay-Jay Okocha|MID|90|570|africa|9C_u|51|جي-جي أوكوتشا
أندريه بيير جينياك|André-Pierre Gignac|||||Tv|51
نبيل فقير|Nabil Fekir|||||=Tw|51|نبيل فكر
رينوس ميتشيلز|Rinus Michels|||||Zy|51
أنجيلوس خاريستياس|Aggelos Charisteas|||||-Iy|51
أولي واتكينز|Ollie Watkins|||||HX|51|اولى واتكينس
موللر|Müller|||||=R|51
فيليكس ماغات|Felix Magath|||||*-W|51|فيليكس ماغاث
ماركوس ألونسو ميندوزا|Marcos Alonso Mendoza|||||*Uabj|50|مارکوس آلونسو
إيميليو بوتراغينيو|Emilio Butragueño|||||Ua|50|جائزة الكرة الذهبية الأوروبية
إيفان زامورانو|Iván Zamorano|||||adp|50|زامورانو
روبيرتو سولدادو|Roberto Soldado|||||CUaek|50
إيمرسون|Emerson|||||Ranoq~|50
روبرت بروسينتشكي|Robert Prosinečki|||||*1abd|50
كريستيان كاريمبو|Christian Karembeu|||||*-=Ta|50
ألفونس أريولا|Alphonse Areola|||||=Tau|50
مارك هيوز|Mark Hughes|||||bfjls|50
لويس سواريز ميرامونتيس|Luis Suárez|||||*-U^bp|50|لويس سواريز
كريم أديمي|Karim Adeyemi|||||Wbt|50
فيرمين لوبيز|Fermín López|||||-Ub|50
ريتشارد ويتشغه|Richard Witschge|||||*Zby|50
أندريه غوميش|André Gomes|||||-AYbel|50
فافا|Vavá|||||=Rc|50
توماس بارتي|Thomas Partey|||||/ci|50|يعقوب بارتى
لويس مورييل|Luis Muriel|||||3d|50|لويس موريال
ديوغو دالوت|Diogo Dalot|||||Yfoz|50
دوايت يورك|Dwight Yorke|||||*f|50
سفيان أمرابط|Sofyan Amrabat|||||4Cfy|50
نصير مزراوي|Noussair Mazraoui|||||4fy|50
روكي سانتا كروز|Roque Santa Cruz|||||*Ugs|50
واين بريدج|Wayne Bridge|||||Xgj|50
شاي غيفن|Shay Given|||||gm|50
جيريمي دوكو|Jérémy Doku|||||0g|50|جيريمي بافور دوكو
يوشكو غفارديول|Joško Gvardiol|||||1g|50|جوسكو جفارديول|Joško Gvardiol
ناثان أكي|Nathan Aké|||||*CZgj|50
جو غوميز|Joe Gomez|||||*Xh|50
هاري كيول|Harry Kewell|||||*Bh|50
جويل ماتيب|Joël Matip|DEF|80|197061|africa|*+h|50
أبو ديابي|Abou Diaby|||||Tiv|50
سيلفان ويلتورد|Sylvain Wiltord|||||-Tivw|50
سيباستيان لارسون|Sebastian Larsson|||||i|50|سباستيان لارسون
إيبيريتشي إيزي|Eberechi Eze|||||Xi|50|ابيريكى از|إيبيريتشي أولوتشي إيزي
راميريز|Ramires|||||*ARj|50|راميرس
ستيفن بينار|Steven Pienaar|||||klty|50
ستيب بليتيكوسا|Stipe Pletikosa|||||1k|50
نيكو كرانيتشار|Niko Kranjčar|||||1k|50|نيكو كرانيكار
جوزيف يوبو|Joseph Yobo|||||9C_lv|50|جوسيف يوبو
توماس هيتزلسبيرغر|Thomas Hitzlsperger|||||Wls|50|Thomas Hitzlsperger|توماس هيتسلبيرجر
أنطونيو كاندريفا|Antonio Candreva|||||Vnp|50|انتونيو كاندريفا|أنطونيو تشاندريفا
ميلوش كراسيتش|Miloš Krasić|||||Cn|50
ميركو فوتشينيتش|Mirko Vučinić|||||nq|50|ميركو فوسينيتش
سيلفيو بيولا|Silvio Piola|||||=Vn|50
ليوناردو سبيناتسولا|Leonardo Spinazzola|||||-Vnqr|50|ليوناردو سبينازولا
ألكس ساندرو|Alex Sandro|||||Rnz~|50|اليكس ساندرو
زفونيمير بوبان|Zvonimir Boban|||||*1o|50
كاخا كالادزه|Kakha Kaladze|||||*o|50|كاخه كالادزه|كاخه كلادزه
روبرتو دونادوني|Roberto Donadoni|||||*JVo|50|روبيرتو دونادوني
أنته ريبيتش|Ante Rebić|||||1o|50|أنت ريبيتش
تشارلز دي كاتيلايير|Charles De Ketelaere|||||0o|50|تشارلز د كيتيلاير
روبن غوسينس|Robin Gosens|||||Wp|50
ساندرو ماتسولا|Sandro Mazzola|||||*-Vp|50|ساندرو مازولا
غوران بانديف|Goran Pandev|||||*Bpr|50
نيكولاس بورديسو|Nicolás Burdisso|||||Spq|50
فينتشينزو مونتيلا|Vincenzo Montella|||||Vq|50|فينتشنزو مونتيلا|فينتشينزو مونطيلا
أندريا بيلوتي|Andrea Belotti|||||-AVq|50
مايكل برادلي|Michael Bradley|||||q|50|ميكائيل برادلي
جيوفاني دي لورينزو|Giovanni Di Lorenzo|||||-Vr|50
إدموندو|Edmundo|||||Rr~|50
باولو غيريرو|Paolo Guerrero|||||s|50
فرانتس يوزيف شتراوس|Franz Josef Strauß|||||Ws|50
يوليان براندت|Julian Brandt|||||Wty|50|جوليان براندت
يان كولر|Jan Koller|||||tx|50
مارسيل شميلزر|Marcel Schmelzer|||||Wt|50|مارسيل تشميلزر|مارسيل شميلتزر
لوكاس بيتشيك|Łukasz Piszczek|||||t|50|Łukasz Piszczek|لوكاس بيسزيتش
جواو نيفيز|João Neves|||||*AYu|50
دييغو لوغانو|Diego Lugano|||||2Cu~|50
إنزو فرانسيسكولي|Enzo Francescoli|||||2v~|50
بيوتر شفيرتشفسكي|Piotr Świerczewski|||||v|50
جونينيو برنامبوكانو|Juninho Pernambucano|||||Rw|50
ألكسندر غولوفين|Aleksandr Golovin|||||x|50|الكساندريه جولوفين
إرين دردييوك|Eren Derdiyok|||||B|50|Eren Derdiyok
لويزاو|Luizão|||||=R|50|لويس كارلوس بونبوناتو جولارت
ليونيداس دا سيلفا|Leônidas|||||R|50
بيدرو تروليو|Pedro Troglio|||||S|50
سيموني إنزاغي|Simone Inzaghi|||||V|50
كيفن كوراني|Kevin Kurányi|||||W|50|Kevin Kurányi
لارس بيندر|Lars Bender|||||W|50
جيوف هورست|Geoff Hurst|||||=X|50
بيدرو سيا|Pedro Cea|||||2=~|50
أندريس إسكوبار|Andrés Escobar|||||3|50|Andres Escobar
لاسانا ديارا|Lassana Diarra|||||Taijuv|49
بيرند شوستر|Bernd Schuster|||||-Wabc|49|جائزة الكرة الذهبية الأوروبية|برنارد تشوستر
إندريك طيبي|Endrick|||||Raw|49
نيكو باز|Nico Paz|||||*Sa|49
إستيبان غرانيرو|Esteban Granero|||||Ua|49
ألكس فيدال|Aleix Vidal|||||Uabd|49|اليكس فيدال
دينيس سواريز|Denís Suárez|||||Ubdgi|49
ألان سيمونسن|Allan Simonsen|||||^b|49|جائزة الكرة الذهبية الأوروبية
أداما عدنان تراوري|Adama Traoré|||||Ub|49
غازيكا مندييتا|Gaizka Mendieta|||||Ube|49
سيرجينو ديست|Sergiño Dest|||||boy|49|سيرجينو جياني ديست
ناهويل مولينا|Nahuel Molina|||||=Scq~|49
كريستيان روميرو|Cristian Romero|||||=Sckn~|49
مورغان دي سانتيس|Morgan De Sanctis|||||BVdnqrx|49|Morgan De Sanctis
مايكل كرون-دلي|Michael Krohn-Dehli|||||dy|49
رينات داساييف|Rinat Dasayev|||||d|49
وسام بن يدر|Wissam Ben Yedder|||||Tdx|49
غجيغوش كريتشوفياك|Grzegorz Krychowiak|||||du|49
أريتز أدوريز|Aritz Aduriz|||||Ue|49
سفيان فيغولي|Sofiane Feghouli|||||5B_e|49|سفيان فاغولي
مايسون غرينوود|Mason Greenwood|||||CXfv|49|ماسون جرينوود
كيليتشي إيهيناتشو|Kelechi Iheanacho|||||9g|49
كريغ بيلامي|Craig Bellamy|||||ghm|49
فابيان ديلف|Fabian Delph|||||Xgl|49
كو إيتاكورا|Kō Itakura|||||gy|49
بنجامين ميندي|Benjamin Mendy|DEF|74|204884|europe|=Tgvx|49|بينجامين ميندي
ويلفريد بوني|Wilfried Bony|||||8J_g|49
جيرونيمو رولي|Gerónimo Rulli|||||=Sgvy~|49
ستيوارت داونينغ|Stewart Downing|||||Xh|49
كريستيان بينتيكي|Christian Benteke|||||0h|49
برونو غيمارايش|Bruno Guimarães|||||Rimw|49|برونو كيمارايس رودريجيز مورا
كريستوفر نكونكو|Christopher Nkunku|||||Tjou|49
سكوت باركر|Scott Parker|||||Xjkm|49
أسمير بيغوفيتش|Asmir Begović|||||jlo|49
تشافي سيمونز|Xavi Simons|||||Zku|49
راندال كولو مواني|Randal Kolo Muani|||||Tknu|49|راندال كولو
شيمس كولمان|Séamus Coleman|||||l|49|سيموس كولمان
مويس كين|Moise Kean|||||Vlnu|49
أندرياس مولر|Andreas Möller|||||*-=Wnt|49
ماركو بورييلو|Marco Borriello|||||Vnoq|49|ماركو بوريللو
سيموني بيبي|Simone Pepe|||||Vnq|49
غايتانو شيريا|Gaetano Scirea|||||*=Vn|49|جياتانو سكريا
إيغور تودور|Igor Tudor|||||1n|49|ايغور تيودور
ماوريسيو إيسلا|Mauricio Isla|||||Cnv~|49|ماوريسيو إسلا
فرانشيسكو تولدو|Francesco Toldo|GK|87|4459|seriea|*Vop|49|فرانشسكو تولدو
لوكاس باكيتا|Lucas Paquetá|||||Row~|49
تشيزاري مالديني|Cesare Maldini|||||*Vo|49|سيزار مالديني
خوان ألبرتو سيكافينو|Juan Alberto Schiaffino|||||2=Voq|49
كريستيان كيفو|Cristian Chivu|||||*pqy|49
ألفارو ريكوبا|Álvaro Recoba|||||2p|49
فاسيليس توروسيديس|Vasilis Torosidis|||||q|49|Vasilis Torosidis
فالون بهرامي|Valon Behrami|||||r|49
رافينيا|Rafinha|||||*Rs|49
محمد شول|Mehmet Scholl|||||*-Ws|49
كيفن غروسكرويتس|Kevin Großkreutz|||||=BWt|49|كيفين غروسكروتز|كيفين غروسكريوتز
ريمون دومينيك|Raymond Domenech|||||Tuw|49
باسيل بولي|Basile Boli|||||*Tvx|49|باسل بولي
نيكولاس تاغليافيكو|Nicolás Tagliafico|||||=Swy~|49
ياروسلاف بلاشيل|Jaroslav Plašil|||||x|49|Jaroslav Plašil
دييغو بيناليو|Diego Benaglio|||||x|49|Diego Benaglio|دييغو بيناغلو
دوشان تاديتش|Dušan Tadić|||||Cy|49
هوغو ألميدا|Hugo Almeida|||||Yz|49
كلاوديو تافاريل|Cláudio Taffarel|||||=BR~|49|كلوديو تافاريل
ولكان دميرل|Volkan Demirel|||||C|49|Volkan Demirel|فولكان ديميريل
سيرغي ميلينكوفيتش-سافيتش|Sergej Milinković-Savić|||||H|49
ريناتو أوغوستو|Renato Augusto|||||R|49
ماريو فيرنانديز|Mário Fernandes|||||R|49
نستور غوروسيتو|Néstor Gorosito|||||S~|49|نيستور غوروسيتو
أندوني إيراولا|Andoni Iraola|||||U|49
فولفغانغ أوفيرات|Wolfgang Overath|||||=W|49
دينيز أونداف|Deniz Undav|||||W|49|دينيز ونداڤ
فرناندو مورينتس|Fernando Morientes|FWD|82|5661|ucl|*Uaehvx|48|فرناندو موريانتس
كريستوف ميتسلدر|Christoph Metzelder|||||Wat|48|Christoph Metzelder|كريستوف ميتزلدر
خوسيلو|Joselu|||||*-Uam|48
خوسيه مانويل بينتو|José Manuel Pinto|||||*Ub|48|خوسيه بينتو
كليمان لينغليه|Clément Lenglet|||||ATbcdk|48
سيماو سابروسا|Simão Sabrosa|||||AYbc|48
غابرييل ميليتو|Gabriel Milito|||||*Sb|48|جابريل ميليتو
أندوني زوبيزاريتا|Andoni Zubizarreta|GK|86|w215963.jpg|liga|*Ube|48|زوبيزاريتا
أليخاندرو بالدي|Alejandro Balde|||||Ub|48
إدملسون|Edmílson|||||*=Rbw|48
رافينيا ألكانتارا|Rafinha|||||*Rbpu|48
جيمي فلويد هاسلبانك|Jimmy Floyd Hasselbaink|||||Zcj|48
ماتيا كيجمان|Mateja Kežman|||||Ccju|48|ماتيا كيزمان
تياغو مينديز|Tiago Mendes|||||AYcjnw|48
إنزو ماريسكا|Enzo Maresca|||||Vdn|48
لويس دي لا فيوينت|Luis de la Fuente|||||Ud|48|لويس د لا فوينت
كارلوس باكا|Carlos Bacca|FWD|84|207664|uel|3do|48
خوسيه غايا|José Luis Gayà|||||Ue|48|خوسيه لويس جايا
أوليغ سالينكو|Oleg Salenko|||||e|48
أرييل أورتيغا|Ariel Ortega|||||CSe|48
نيكولا زيغيتش|Nikola Žigić|||||e|48
إدواردو فارغاس|Eduardo Vargas|||||elr~|48
فيل نيفيل|Phil Neville|||||*Xfl|48
كارل بوبورسكي|Karel Poborský|||||Af|48
ياب ستام|Jaap Stam|DEF|88|5740|seriea|*Zfoy|48
دارون غيبسون|Darron Gibson|||||fl|48|دارين غيبسون
مارسيل زابيتسر|Marcel Sabitzer|||||fst|48|مارسيل سابيتسر
أنتوني|Antony dos Santos|||||Rfy|48
بينجامين سيسكو|Benjamin Šeško|||||f|48
ديفيد جيمس|David James|GK|76|185|epl|Xgh|48
شون رايت فيليبس|Shaun Wright-Phillips|||||Xgj|48
مارك غيهي|Marc Guéhi|||||Xgj|48|مارك جويهى
جو ألين|Joe Allen|||||h|48
مامادو ساكو|Mamadou Sakho|||||Thu|48
نابي كيتا|Naby Keïta|||||*h|48
يوسي بنايون|Yossi Benayoun|||||hijy|48|يوسي بن عيون
لوكاس ليفا|Lucas Leiva|||||Rh|48
ماتيو فلاميني|Mathieu Flamini|||||Tiov|48|ماثيو فلاميني
نيكولاس بيبي|Nicolas Pépé|||||8_i|48
سيدريك سواريس|Cédric Soares|||||-Yip|48|سيدريك سواريز
فولارين بالوغون|Folarin Balogun|||||ix|48
مارتن زوبيميندي|Martín Zubimendi|||||-=Ui|48
روبيرتو دي ماتيو|Roberto Di Matteo|||||Vj|48
بريان لاودروب|Brian Laudrup|||||*-josy|48|براين لاودروب
ماركو أميليا|Marco Amelia|||||=Vjoq|48|ماركو إيمليا
إدواردو كارفاليو|Eduardo Carvalho|||||-AYj|48
مالو غوستو|Malo Gusto|||||Tjw|48
دافينسون سانشيز|Dávinson Sánchez|||||3k|48
موسى ديمبيلي|Mousa Dembélé|||||0k|48
نيكولا فلاشيتش|Nikola Vlašić|||||1l|48
دومينيك كالفيرت ليوين|Dominic Calvert-Lewin|||||Xl|48
تيم كرول|Tim Krul|||||Zmy|48
فلوران توفان|Florian Thauvin|||||=Tmv|48
يون دال توماسون|Jon Dahl Tomasson|||||*mo|48|جون دال توماسون
مارك فيدوكا|Mark Viduka|||||m|48
سيموني بيروتا|Simone Perrotta|||||=Vnq|48
أولوف ميلبيرغ|Olof Mellberg|||||n|48|أولف ميلبرغ|أولوف ملبيرغ
جامبييرو بونيبيرتي|Giampiero Boniperti|||||Vn|48|جيامبيرو بونيبرتي
جيامباولو باتسيني|Giampaolo Pazzini|||||Vop|48|جيامباولو بازينى
ديان سافيتشيفيتش|Dejan Savićević|||||*o|48|جائزة الكرة الذهبية الأوروبية|ديجان سافسيسافيتش
ماسيمو أودو|Massimo Oddo|||||*=Vors|48
سيباستيان هالير|Sébastien Haller|||||8_ty|48
ألكسندر فراي|Alexander Frei|||||t|48|أليكساندر فري
سباستيان كيل|Sebastian Kehl|||||Wt|48|سبستيان كاهيل
فالدو فيليو|Valdo|||||ARu~|48
لوريك تسانا|Lorik Cana|||||Buv|48|لوريك كانا
باوليتا|Pauleta|||||Yu|48
غريغوري فان دير فيل|Gregory van der Wiel|||||CZuy|48
عبيدي بيليه|Abedi Pele|||||*/_vw|48
شويا ناكاجيما|Shoya Nakajima|||||z|48
نونو غوميش|Nuno Gomes|||||AY|48
اديلسون|Edílson|||||=AR|48|اديلسون فيريرا
ميلوس ديجينيك|Miloš Degenek|||||H|48
دودو سيارينسي|Dudu Cearense|||||R~|48|دودو سيريانسي
جالمينيا|Djalminha|||||R~|48|دجالمبنها
روجيريو سيني|Rogério Ceni|||||=R|48
إكسيكييل بالاسيوس|Exequiel Palacios|||||=S~|48|اسيكييل بالاسيوس
كريستوف كرامر|Christoph Kramer|||||=W|48
برايان كلوف|Brian Clough|||||X|48|برايان كلاف
رودريغو مورينو|Rodrigo|||||AUae|47
ميشيل سالغادو|Míchel Salgado|||||*Ua|47|ميشيل سلجادو
سيرخيو كاناليس|Sergio Canales Madrazo|||||Uae|47
دييجو لوبيز|Diego López|GK|77|146748|liga|*Uado|47|دييغو لوبيز رودريغز
سانتياغو كانيزاريس|Santiago Cañizares|||||*Uae|47
أندري لونين|Andriy Lunin|||||*a|47
هانس كرانكل|Hans Krankl|||||b|47|جائزة الكرة الذهبية الأوروبية
أدريانو كوريا|Adriano Correia Claro|||||*Rbd~|47|كلارو أدريانو
فيتور بايا|Vítor Baía|||||*Ybz|47
كارلوس ريكساش|Carles Rexach|||||Ub|47
مارتين برايثوايت|Martin Braithwaite|||||b|47
نوليتو|Nolito|||||AUbdg|47
دومينيك ليفاكوفيتش|Dominik Livaković|||||1Cb|47
أنخيل كوريا|Ángel Correa|||||=Sc~|47
ميراندا|Miranda|DEF|84|168609|uel|Rcp~|47
يفهين كونوبليانكا|Yevhen Konoplyanka|||||d|47
سوسو|Suso|||||Udho|47
سيموني زازا|Simone Zaza|||||Ven|47
مارسيلينهو ماريوكا|Marcelinho Carioca|||||IRe|47
خواكين سانشيز|Joaquín|||||Ue|47|خواكين
كارلوس سولير|Carlos Soler|||||Ueu|47
بول آينس|Paul Ince|||||Xfhp|47|بول انس
رون روبرت تسيلر|Ron-Robert Zieler|||||=Wf|47|رون روبرت زيلر
أماد ديالو|Amad Diallo|||||8f|47|أماد تراوري|اماد تراور
مات بازبي|Matt Busby|||||gh|47|مات بزبى
ويلي كاباييرو|Willy Caballero|||||*Sgj|47
ناثانييل كلاين|Nathaniel Clyne|||||Xh|47|ناثانيال كلاين
ماثيو أبسون|Matthew Upson|||||Xi|47
كيم شلستروم|Kim Källström|||||iw|47|Kim Källström
ماتيو قندوزي|Mattéo Guendouzi|||||CTiv|47|ماتيو جندوزى|ماتيو إلياس كينزو قندوزي أولي
أليكس رودريغو دياس دا كوستا|Alex Rodrigo Dias da Costa|||||Rjou~|47|أليكس|أليكس دا كوستا
دمبا با|Demba Ba|||||7jm|47
إدوارد ميندي|Édouard Mendy|GK|85|234642|africa|*7_j|47
لويك ريمي|Loïc Rémy|||||Tjmvw|47
مويسيس كايسيدو|Moisés Caicedo|||||j|47
ميخايلو مودريك|Mykhailo Mudryk|||||jk|47
ألف رامسي|Alf Ramsey|||||Xk|47
جيوفاني لو سيلسو|Giovani Lo Celso|||||Sku~|47
بينوت أسو إكوتو|Benoît Assou-Ekotto|||||+k|47
دينييار بيلياليتدينوف|Diniyar Bilyaletdinov|||||l|47
آيدن ماكغيدي|Aiden McGeady|||||l|47
جبريل سيديبي|Djibril Sidibé|||||=Tlx|47
كريس وود|Chris Wood|||||m|47
حسن صالحميدزيتش|Hasan Salihamidžić|||||*ns|47
ماركو بياتسا|Marko Pjaca|||||1n|47
تشيزاري برانديلي|Cesare Prandelli|||||*Vn|47|سيزار برينديللي
كلاوديو جينتيلي|Claudio Gentile|||||=Vn|47|كلوديو جينتيلى|كلاوديو جينتيل
فيديريكو بالزاريتي|Federico Balzaretti|||||Vnq|47
كوادو أسامواه|Kwadwo Asamoah|||||/np|47|كوادوو أسامواه
كنان يلدز|Kenan Yıldız|||||n|47
جوزيه ألتافيني|José Altafini|||||*=RVnor|47
ماريك يانكولوفسكي|Marek Jankulovski|||||*or|47
يوراي كوتسكا|Juraj Kucka|||||o|47|يوراى كوتشكا
أليسيو رومانيولي|Alessio Romagnoli|||||Voq|47
غونسالو راموس|Gonçalo Ramos|||||*AYou|47
غيلمار رينالدي|Gilmar Rinaldi|||||=Rp|47
جواو ماريو|João Mário|||||-AYp|47
فابيو سيمبليسيو|Fábio Simplício|||||Rq|47
أنتونيو كارلوس زاغو|Antônio Carlos Zago|||||Rq~|47|أنطونيو كارلوس زاجو
هيرفينغ لوزانو|Hirving Lozano|||||r|47
روي ماكاي|Roy Makaay|||||Zs|47
ويلي سانيول|Willy Sagnol|||||*Tsx|47|ويليام ويلي سانيول
ماركو بانتيليتش|Marko Pantelić|||||uy|47
أندرياس كوبكه|Andreas Köpke|||||-=Wv|47
سيدني غوفو|Sidney Govou|||||Tw|47
ماكسي بيريرا|Maxi Pereira|||||2Az~|47
خوان فرناندو كينتيرو|Juan Fernando Quintero|||||3z|47
روبين أموريم|Ruben Amorim|||||AY|47
تياجو نيفيز|Thiago Neves|||||HR|47|تياقو نيفيز
ماتشادو روجر ماركيز|Roger Machado|||||R|47
إيمرسون لياو|Émerson Leão|||||=R|47
باولو سيلاس|Paulo Silas|||||R~|47
خورخي بوروتشاغا|Jorge Burruchaga|||||=S|47
شتيفان كيسلينغ|Stefan Kießling|||||W|47|اشتيفان كيسلينغ|ستيفان كيسلينغ
هيلموت ران|Helmut Rahn|||||=W|47
توميسلاف ارتشيغ|Tomislav Erceg|||||1|47
توميسلاف ماريتش|Tomislav Marić|||||1|47
إيفان كلاسنيتش|Ivan Klasnić|||||1|47|Ivan Klasnić
خوسيه ناسازي|José Nasazzi|||||2=~|47
غونتر نيتزر|Günter Netzer|||||-=Wa|46|جائزة الكرة الذهبية الأوروبية
أسير إيارامندي|Asier Illarramendi|MID|72|190584|ucl|*Ua|46|آسير إياراميندي
داني باريخو|Dani Parejo|||||Uae|46|دانييل باريخو
خيسي رودريجيز|Jesé Rodríguez|FWD|68|202515|ucl|*Uau|46
فيرناندو ريدوندو|Fernando Redondo|||||*Sao~|46
مالكوم|Malcom|||||HRb|46
باولينو ألكانتارا|Paulino Alcántara|||||Ub|46
لودوفيك جيولي|Ludovic Giuly|||||*Tbquwx|46|لودوفيتش جولي
جيرارد دولوفيو|Gerard Deulofeu|||||Ubdl|46
جوليانو بيليتي|Juliano Belletti|||||*=Rbj|46
كريستيان رودريغيز|Cristian Rodríguez|||||2Acuz~|46
روبين لو نورماند|Robin Le Normand|||||-Uc|46
فابريسيو كولوتشيني|Fabricio Coloccini|||||Scmo|46
ستيفان سافيتش|Stefan Savić|||||cg|46
مواسير رودريغيز سانتوس|Moacir Rodrigues Santos|||||Rcd|46
بالتازار ماريا دي مورايس|Baltazar|||||Rcz~|46
كريستيان بولسن|Christian Poulsen|||||dhny|46|كريستيان بولسين
سيباستيان سكيلاتشي|Sébastien Squillaci|||||Tdiwx|46
يوسف النصيري|Youssef En-Nesyri|FWD|80|235410|uel|4CJd|46
بيتو|Beto|||||Ydz|46
عدنان يانوزاي|Adnan Januzaj|||||0dft|46|عدنان جانوزاج
كاسبر دولبرغ|Kasper Dolberg|||||dy|46
فاليري كاربن|Valeri Karpin|||||e|46
إنزو بيريز|Enzo Nicolás Pérez|||||ASe|46
جون كارو|John Carew|||||eqw|46
خوان بيرنات|Juan Bernat|||||AUesu|46
دانكن إدواردز|Duncan Edwards|||||Xf|46
أنديرس ليندكارد|Anders Lindegaard|||||f|46|أندرس لندجرد|انديرس ليندجارد
فابيو بيريرا داسيلفا|Fabio|||||Rf|46
أليخاندرو غارناتشو|Alejandro Garnacho|||||Sfj~|46
مورغان شنيدرلين|Morgan Schneiderlin|||||Tfl|46
ويلفريد زاها|Wilfried Zaha|||||8BXfw|46
فريديريكو رودريغيز سانتوس|Fred|||||CRf|46
كالفين فيليبس|Kalvin Phillips|||||*Xg|46
أندرياس إيساكسون|Andreas Isaksson|||||gn|46
عمر مرموش|Omar Marmoush|||||PQgk|46|عُمَر خَالِد مَرْمُوش
بوب بيزلي|Bob Paisley|||||h|46|بوب بيسلي
سباستيان كواتيس|Sebastián Coates|||||2h~|46
محمد النني|Mohamed Elneny|||||MQi|46|محمد ناصر السيد النني
إيان رايت|Ian Wright|||||Xi|46
غابرييل ماغالهايس|Gabriel Magalhães|||||Ri|46|جابريل دوس سانتوس ماجالهايس
يوهان دجورو|Johan Djourou|||||i|46|نيكولاس بيندتنر
آرون رامسديل|Aaron Ramsdale|||||Xim|46|ارون رامسدال
جاي بوثرويد|Jay Bothroyd|||||Xi|46
جوزيه بوسينجوا|José Bosingwa|DEF|76|2769|ucl|*Yjz|46|خوزيه بوسينغوا
سيرجي ريبروف|Serhii Rebrov|||||Ck|46
بيير-إيميل هويبيرغ|Pierre-Emile Højbjerg|||||ksv|46
دارين بينت|Darren Bent|||||Xk|46
مايكل داوسون|Michael Dawson|||||Xk|46
بن دافيس|Ben Davies|||||k|46
غاري سبيد|Gary Speed|||||lm|46
نيكيتسا ييلافيتش|Nikica Jelavić|||||1l|46|نيكيسي ييلافيتش
دافي كلاسن|Davy Klaassen|||||Zlpy|46
كيفن ميرالاس|Kevin Mirallas|||||0l|46
توماس هسلر|Thomas Häßler|||||-=Wnqt|46
أليساندرو ألتوبيلي|Alessandro Altobelli|||||=Vnp|46|ألساندرو ألتوبيلي|أليساندرو ألتوبيللي
دومينيكو بيراردي|Domenico Berardi|||||-Vn|46|دومينيك بيراردى
ستيفن أبياه|Stephen Appiah|||||/Cn|46|ستفن أبيا
سيباستيان جيوفينكو|Sebastian Giovinco|||||HVn|46|سيباستيان غيوفينتشو
ماركو تارديلي|Marco Tardelli|||||*=Vnp|46|ماركو تارديللي
تيموثي ويا|Timothy Weah|||||nuv|46
مارتشيلو سالاس|Marcelo Salas|||||n|46
أنتونيو كابريني|Antonio Cabrini|||||*=Vn|46
فرانسيسكو كونسيساو|Francisco Conceição|||||Ynyz|46
تاي تايوو|Taye Taiwo|||||9ov|46
مارسيو أموروسو|Márcio Amoroso|||||Rot~|46|اموروزو
ماريو يبيس|Mario Yepes|||||3ou~|46
مباي نيانغ|Mbaye Niang|||||7o|46
ألبيرتو زاكيروني|Alberto Zaccheroni|||||Vo|46|ألبرتو زاكاروني
إنزو بيرزوت|Enzo Bearzot|||||Vp|46|إنزو برزوت
مهدي طارمي|Mehdi Taremi|||||pz|46
ميلان شكرينيار|Milan Škriniar|||||Cpu|46
والتر غارغانو|Walter Gargano|||||2pr~|46
هوغو كامبانيارو|Hugo Campagnaro|||||Spr|46
ألدايير|Aldair|||||=ARq~|46
فنسنت كانديلا|Vincent Candela|||||-=Tq|46
تونينيو سيريسو|Toninho Cerezo|||||Rq|46
دونيايل مالين|Donyell Malen|||||Zqt|46
جوان سيلفيرا دوس سانتوس|Juan|||||Rq~|46|جوان دوس سانتوس
بوغدان لوبونت|Bogdan Lobonț|||||qy|46
فابيو جونيور|Fábio Júnior|||||Rq|46|فابيو جونيور بيريرا
بليريم جمايلي|Blerim Džemaili|||||Br|46
شتيفان إيفنبرغ|Stefan Effenberg|||||*Ws|46|ستيفان إيفينبيرغ|شتيفان إفينبيرغ
أنتونيو روكافينا|Antonio Rukavina|||||t|46
إيريك دورم|Erik Durm|||||=Wt|46
سيغفريد هيلت|Sigfried Held|||||Wt|46
باولو سيزار فونسيكا دو ناسيمينتو|Tinga|||||Rt|46
وارن زائير إيمري|Warren Zaïre-Emery|||||*Tu|46
إسماعيلا سار|Ismaïla Sarr|||||7_v|46|اسماعليا سار
كارلوس موزير|Carlos Mozer|||||ARv|46
فابيو سانتوس|Fábio Santos|||||Rx|46
بيني ماكارثي|Benni McCarthy|||||*yz|46|بينيدكت ماكارثي|بينيديكيت ماكارثي
فيم يانسن|Wim Jansen|||||*Zy|46|ويم يانسن
توفيلو كوبيلاس|Teófilo Cubillas|||||z~|46
لويساو|Luisão|||||AR~|46
واشنطن سيركويرا|Washington Stecanela Cerqueira|||||CR|46
سالم الدوسري|Salem Al-Dawsari|||||H|46
ماغنو ألفيس|Magno Alves|||||JR|46
بسمارك باريتو فاريا|Bismarck Barreto Faria|||||R|46
مارسيو رودريغيز|Márcio Rodrigues|||||R|46
جيلمار دوس سانتوس نيفيس|Gilmar|||||=R|46
توستاو|Tostão|||||=R|46
ريكاردو لوكاس|Dodô|||||R|46
رونالداو|Ronaldo Rodrigues de Jesus|||||=R|46|رونالدو رودريجيز
ألبرتو أكوستا|Alberto Acosta|||||S~|46
ماركوس سينا|Marcos Senna|||||-U|46
جيرارد مورينو|Gerard Moreno|||||U|46
أوليفر نوفيل|Oliver Neuville|||||W|46|أوليفر نيوفل|اوليفر نويفل
أوفه ران|Uwe Rahn|||||W|46
تيم فيزه|Tim Wiese|||||W|46|تيم فايسه|تيم فيسه
جاك تشارلتون|Jack Charlton|||||=X|46
ميغيل فيلوسو|Miguel Veloso|||||Y|46
بيرت فان مارفيك|Bert van Marwijk|||||Z|46|برت فان مارفايك
لورينزو ستالينز|Lorenzo Staelens|||||0|46
ميلان باديلي|Milan Badelj|||||1|46
سيباستيان أبريو|Sebastián Abreu|||||2~|46
خوسيه أندرادي|José Leandro Andrade|||||2=~|46
كريستيان ستواني|Cristhian Stuani|||||2|46
هرنان غافيريا|Hernán Gaviria|||||3|46
لسعد النويوي|Lassad Nouioui|||||6|46|أسعد النويوي
ماريانو دياز|Mariano Díaz|FWD|66|221639|ucl,liga|*adw|45
أنطونيو أدان|Antonio Adán|GK|70|178086|uel|Uac|45|أنتونيو آدان
ريكاردو زامورا|Ricardo Zamora|||||Uab|45|ريكاردو زامورا مارتينيز
بودو إليغنر|Bodo Illgner|||||*=Wa|45|بودو إلينغر
يان ديوماندي|Yan Diomandi|||||8a|45
منير الحدادي|Munir El Haddadi|||||*4Ubde|45|منير الحدادي محمد
جوان غارسيا|Joan Garcia|||||=Ub|45
أوريول روميو|Oriol Romeu|||||*Ubej|45
بيدرو بورو|Pedro Porro|||||=Ubgk|45
راؤول غارسيا|Raúl García|||||Uc|45
راده بوغدانوفيتش|Rade Bogdanović|||||c|45
أليكس باينا|Álex Baena|||||-=Uc|45
ألكس غريمالدو|Álex Grimaldo|||||-=AUc|45|اليكس جريمالدو
أنتونيو بويرتا|Antonio Puerta|||||Ud|45|انطونيو بويرتا
فدريكو فازيو|Federico Fazio|||||Sdkq|45
ستيفن إنزونزي|Steven Nzonzi|MID|80|187936|uel|=BTdq|45|ستيفن نزونزي
ريكاردو كوستا|Ricardo Costa|||||*Yez|45
ماثيو رايان|Mathew Ryan|||||eiq|45
محمد توبال|Mehmet Topal|||||BCe|45|Mehmet Topal
توم هيتون|Tom Heaton|||||Xf|45
ميكائيل سلفستر|Mikaël Silvestre|||||*Tfip|45|ميكائيل سيلفيستر
زوران توشيتش|Zoran Tošić|||||f|45|زوران توسيتش
إريك بايي|Eric Bailly|DEF|68|225508|uel|8_fv|45|إريك بايلي|إريك بيرتراند بايلي
راسموس هويلوند|Rasmus Højlund|||||fr|45
مايكل كين|Michael Keane|||||Xfl|45
جاك بوتلاند|Jack Butland|||||Xf|45
عبد القادر خوسانوف|Abdukodir Khusanov|||||g|45
أنطوان سيمنيو|Antoine Semenyo|||||/g|45|انتوين سيمينيو
بيتر غولاتشي|Péter Gulácsi|||||h|45|بيتر جالوتشى
إيمانويل إيبويه|Emmanuel Eboué|DEF|72|134783|africa|8Bi|45|إيمانويل إيبوي
كيران تيرني|Kieran Tierney|||||i|45
جويل كامبل|Joel Campbell|||||i|45
مروان الشماخ|Marouane Chamakh|||||4i|45|الشماخ
جوراين تيمبير|Jurriën Timber|||||Ziy|45|چورين تيمبير
بييرو هينكابي|Piero Hincapié|||||i|45
ريكاردو كالافيوري|Riccardo Calafiori|||||Viq|45
كالوم هودسون أودوي|Callum Hudson-Odoi|||||*Xj|45
بيدرو نيتو|Pedro Neto|||||Yj|45
جيمي غريفز|Jimmy Greaves|||||=Xjkot|45|جيمس بيتر غريفز
فرانك لوبوف|Frank Leboeuf|||||-=Tjv|45
إيمرسون بالميري|Emerson Palmieri|||||*-Vjqvw|45
داميين داف|Damien Duff|||||jm|45|داميان داف
كريستيان أتسو|Christian Atsu|||||/jlmz|45|كريستيان أتسو تواسام
نيكولاس جاكسون|Nicolas Jackson|||||7_js|45
ويليام تروست-إيكونغ|William Troost-Ekong|||||9k|45
محمد قدوس|Mohammed Kudus|||||/ky|45
جنك توسون|Cenk Tosun|||||CWl|45|Cenk Tosun
أشلي وليمز|Ashley Williams|||||l|45|اشلى ويليامز
نيك بوب|Nick Pope|||||Xm|45
فيليب كوستيتش|Filip Kostić|||||Cn|45
جون تشارلز|John Charles|||||nq|45
أنجيلو أوجبونا|Angelo Ogbonna|DEF|74|183855|seriea|Vn|45
إيمانويلي جياكيريني|Emanuele Giaccherini|||||Vnr|45
مريخ دميرال|Merih Demiral|||||n|45|ميريه ديميرال
نيلس ليدهولم|Nils Liedholm|||||o|45
كريستيان زاباتا|Cristián Zapata|||||3o|45
والتر زينغا|Walter Zenga|||||Vp|45|زنجا|فالتر زينغا
سيرجيو كونسيساو|Sérgio Conceição|||||Ypz|45
أليساندرو باستوني|Alessandro Bastoni|||||-Vp|45
إيفان كوردوبا|Iván Córdoba|||||*3p~|45
ألفارو بيريرا|Álvaro Pereira|||||2pz~|45
هكتور مورينو|Héctor Moreno|||||q|45|هيكتور مورينو
تين يدفاي|Tin Jedvaj|||||1q|45|تين جيدفاج
أندريه فرانك زامبو أنغيسا|André-Frank Zambo Anguissa|||||+rv|45
زفيزدان ميسيموفيتش|Zvjezdan Misimović|||||Bs|45
هانس-يورغ بوت|Hans-Jörg Butt|||||AWs|45|هانز يورج|هانز يورج بوت
مازينيو أوليفيرا|Mazinho Oliveira|||||Rs|45
إسماعيل صيباري|Ismael Saibari|||||4s|45
نيكو شلوتربيك|Nico Schlotterbeck|||||Wt|45|نيكو ستشلوتيربيك
نيد زيليتش|Ned Zelic|||||t|45
رومان بوركي|Roman Bürki|||||t|45
نيفين سوبوتيتش|Neven Subotić|||||t|45
سفين بيندر|Sven Bender|||||Wt|45|زفن بيندر|سفن بندر
كايتو ناكامورا|Keito Nakamura|||||w|45|كيتو ناكامورا
جون فان لون|John van Loen|||||Zy|45
هايدن فوكس|Hayden Foxe|||||y|45
هني ماير|Henny Meijer|||||Zy|45
سلفستر فاريلا|Silvestre Varela|||||Yz|45|سيلفيستر فاريلا
إديو مارانغون|Edu Marangon|||||Rz|45
كوستاس كاتسورانيس|Kostas Katsouranis|||||-A|45|Kostas Katsouranis
بافل هورفاث|Pavel Horváth|||||B|45
بريان ستين نيلسن|Brian Steen Nielsen|||||C|45
عصام الحضري|Essam El-Hadary|GK|93|188033|africa:88,egypt|!DEFLPQ_|45|عصام الدين كمال توفيق الحضري
خوليو سيزار بالديفيسو|Julio César Baldivieso|||||I|45
الهمبرليتو بورخيس|Humberlito Borges|||||R|45
جواو باولو|João Paulo|||||R|45
دونيزيتي أوليفيرا|Donizete Oliveira|||||R|45
ألكسندر لوبيس|Alexandre Lopes|||||R|45
ريكاردو ألكسندر دوس سانتوس|Ricardo Alexandre dos Santos|||||R|45
باولو جاملي|Paulo Jamelli|||||R|45|بول جاميلي
أوسياس|Oséas Reis dos Santos|||||R|45
جواو كارلوس دوس سانتوس|João Carlos dos Santos|||||R~|45
إديو مانغا|Edu Manga|||||R|45
أديلسون باتيستا|Adilson Batista|||||R|45
ليوبولدو لوكي|Leopoldo Luque|||||=S|45
ديفيد بيسكونتي|David Bisconti|||||S|45
فرانكو أرماني|Franco Armani|||||=S~|45
إينياكي وليمز|Iñaki Williams|||||/U|45|اينياكى ويليامز
غراتسيانو بيلي|Graziano Pellè|||||V|45
جيرالد أسامواه|Gerald Asamoah|||||W|45
ويليام كارفاليو|William Carvalho|||||-Y|45|وليام كارفالهو
يوريس ماتيسين|Joris Mathijsen|||||Z|45
هانز غيلهاوس|Hans Gillhaus|||||*Z|45
بيتر ايجي هوستيرا|Pieter Huistra|||||Z|45|بيتر عائلةلتو
أنتي بوديمير|Ante Budimir|||||1|45
أوغنين فوكوييفيتش|Ognjen Vukojević|||||1|45|Ognjen Vukojević|أوغنين فوكوفيتش
إفير بالاسيوس|Ever Palacios|||||3|45
رومان سايس|Romain Saïss|||||4|45
وهبي خزري|Wahbi Khazri|||||6|45
مومودو موتاير|Momodu Mutairu|||||9|45|مونتيديو ياماجاتا
ويلفريد نديدي|Wilfred Ndidi|MID|82|226790|africa|9|45
دين هاوسن|Dean Huijsen|||||Uanq|44
بريدراغ مياتوفيتش|Predrag Mijatović|||||*ae|44|جائزة الكرة الذهبية الأوروبية
خوسيه أنتونيو كاماتشو|José Antonio Camacho|||||Ua|44
خافي غارسيا|Javi García|||||AUag|44
ميتشل|Míchel|||||Ua|44|ميتشيل
خيسوس فاييخو|Jesús Vallejo|||||*Ua|44
إينيغو مارتينيز|Iñigo Martínez|||||IUb|44|إنيغو مارتينيز|إنييجو مارتينيز
بودوين زيندن|Boudewijn Zenden|||||Zbhjv|44
رونالد دي بور|Ronald de Boer|||||*Zby|44|رونالد ديبور
مارتين مونتويا|Martín Montoya|||||*Ubep|44
لاديسلاو كوبالا|László Kubala|||||HUb|44|كوبالا
إيساك كوينكا|Isaac Cuenca|||||Uby|44
خيسيوس أنطونيو ديلا كروز|Antonio de la Cruz|||||Ub|44
ماكسويل أندرادي|Maxwell|||||*Rbpuy|44|ماكسويل أندراده
مارتن بتروف|Martin Petrov|||||cg|44
دييغو ريباس|Diego Ribas da Cunha|||||CRcnz~|44|ريفاس دييجو
كونور غالاغير|Conor Gallagher|||||Xcjk|44
نيكولاس غونزاليس|Nicolás González|||||Scn~|44|نيكولاس جونزاليز
ألكس تيليس|Alex Telles|||||BIRdfpz|44|اليكس تيليس
غونزالو مونتييل|Gonzalo Montiel|||||=Sd~|44
بابو غوميز|Papu Gómez|||||=Sd~|44|اليخاندرو جوميز
توماس ديلاني|Thomas Delaney|||||dt|44
غونسالو غيديس|Gonçalo Guedes|||||AYeu|44
نيلسون فالديز|Nelson Valdez|||||et|44
إلياكيم مانغالا|Eliaquim Mangala|||||Teglz|44
أنتوني ريفيلير|Anthony Réveillère|||||Terw|44
براين روبسون|Bryan Robson|||||Xf|44
دين هندرسون|Dean Henderson|||||Xf|44
جوسيبي روسي|Giuseppe Rossi|||||Vfm|44
مارتن دوبرافكا|Martin Dúbravka|||||fkm|44
روبي فاولر|Robbie Fowler|||||Xgh|44
ألبيرت رييرا|Albert Riera|||||BUgh|44
إيلانو|Elano|||||BRg~|44|إيلانو بلومر
جوليون ليسكوت|Joleon Lescott|||||Xgl|44
مورغان روجرز|Morgan Rogers|||||Xgj|44|مورجان روجيرس
جون بارنس|John Barnes|||||Xhm|44
براد فريدل|Brad Friedel|||||Bhkm|44
فابيو بوريني|Fabio Borini|||||Vhjoq|44
جيريمي فريمبونغ|Jeremie Frimpong|||||Zh|44
إزري كونسا|Ezri Konsa|||||Xi|44
تامي أبراهام|Tammy Abraham|||||*Xjoq|44
فيكايو توموري|Fikayo Tomori|||||Xjo|44|فيكتور تومورى|توموري
ريان برتراند|Ryan Bertrand|||||*Xj|44|ريان برتران
ميتشل فورم|Michel Vorm|||||Zk|44
آيوزي بيريز|Ayoze Pérez|||||-Um|44
ميراندينيا|Francisco Ernandi Lima da Silva|||||Rm|44
أنتونيو نوتشيرينو|Antonio Nocerino|||||Vno|44|أنتوني نوسيرينو
روبرت كوفاتش|Robert Kovač|||||1nst|44
تيون كووبميينيرز|Teun Koopmeiners|||||Zn|44
باولو دي كانيو|Paolo Di Canio|||||Vnor|44
لويس مونتي|Luis Monti|||||=SVn|44
فيليبي ميلو|Felipe Melo|MID|78|135475|seriea|BRnp|44
إلييرو إليا|Eljero Elia|||||Zny|44
أنجلو بيروتزي|Angelo Peruzzi|||||*=Vnpq|44|أنجيلو بيروزي|انجلو بيروتسي
ماتيا بيرين|Mattia Perin|||||Vn|44
كريستيان زاكاردو|Cristian Zaccardo|||||=Vo|44|كرستيان زاكاردو|كرستيان زكاردو
برايان كريستانتي|Bryan Cristante|||||-AVoq|44
لويز أدريانو|Luiz Adriano|||||Ro|44|لويس أدريانو
جياكومو بونافينتورا|Giacomo Bonaventura|||||Vo|44
فريدي جوارين|Fredy Guarín|||||3pz|44
جيانلوكا باليوكا|Gianluca Pagliuca|||||Vp|44
آدم لياييتش|Adem Ljajić|||||pq|44
ماتياس فيسينو|Matías Vecino|||||2p|44
خوان جيسوس|Juan Jesus|||||Rpqr|44
كيفن ستروتمان|Kevin Strootman|||||Zqv|44
فكتور إيباربو|Víctor Ibarbo|||||3q|44|فيكتور ايباربو
إليف إلماس|Eljif Elmas|||||Cr|44|الچيف الماس
ألكس ميريت|Alex Meret|||||-Vr|44|اليكس ميريت
بيتو|Joubert Araújo Martins|||||Rr~|44
كلاوس آوغنتالر|Klaus Augenthaler|||||=Ws|44|كلاوس أوغنتيالر
جان ماري فاف|Jean-Marie Pfaff|||||0s|44|جان ماري بفاف|جين ماري بفاف
هارالد شوماخر|Toni Schumacher|||||-CWst|44
دانييل برانيتش|Danijel Pranjić|||||1s|44|Danijel Pranjić
زفن أولرايش|Sven Ulreich|||||*Ws|44|سفين أولريتش
سيباستيان رودي|Sebastian Rudy|||||Ws|44
ميخائيل رومنيغه|Michael Rummenigge|||||Wst|44|مايكل رومنيجه
تيم بوروفسكي|Tim Borowski|||||Ws|44|Tim Borowski|تيم بوروويسكي
إيمري مور|Emre Mor|||||BCt|44
دانيلو بيريرا|Danilo Pereira|||||-JYuz|44
كريستيان كوريا ديونيزيو|Christian Corrêa Dionisio|||||BRu~|44
جان تيغانا|Jean Tigana|||||-Tvw|44|جائزة الكرة الذهبية الأوروبية|جين تيغانا
لوتشو غونزاليز|Lucho González|||||Svz|44
جيورج ميكوتادزي|Georges Mikautadze|||||wy|44|چورچ ميكوتادزى
فاغنر لوف|Vágner Love|||||Rx~|44|كأس أمريكا الجنوبية 2007
كولبين سيغبورسون|Kolbeinn Sigþórsson|||||By|44
إدسون ألفاريز|Edson Álvarez|||||Cy|44|اديسون الفاريز
أليساندرو أندرادي دي أوليفيرا|Alessandro Cambalhota|||||Rz|44
يونس بلهندة|Younès Belhanda|||||4B|44|يونس بيلهاندا
كارلوس كاميني|Carlos Kameni|||||+C_|44
فرانسيسكو فارايو|Francisco Varallo|||||S~|44
رامون ميدينا بيللو|Ramón Medina Bello|||||S~|44
يورغن غرابوفيسكي|Jürgen Grabowski|||||-=W|44
إيدر|Éder|||||-Y|44
أبل هرناندز|Abel Hernández|||||2~|44
هكتور كاسترو|Héctor Castro|||||2=~|44|هيكتور كاسترو
بيدرو روكا|Pedro Rocha|||||2~|44
كارل توكو إيكامبي|Karl Toko Ekambi|||||+_|44|كارل توكو اكامبى
جيريمي نجيتاب|Geremi|||||*+_ajm|43|جيرمي
جوليو بابتيستا|Júlio Baptista|||||Radiq~|43|جوليو باتيستا|خوليو بابتيستا
لوكا زيدان|Luca Zidane|||||*5a|43
زي روبرتو|Zé Roberto|||||*Ras~|43
ستيف ماكمانامان|Steve McManaman|||||*Xagh|43|ستيف ماكمانمان
ألين خليلوفيتش|Alen Halilović|||||1bo|43
يوردي كرويف|Jordi Cruyff|||||Zbfy|43
جيريمي ماتيو|Jérémy Mathieu|DEF|77|112316|liga|*Tbe|43|جيريمي ماثيو
هكتور سكاروني|Héctor Scarone|||||2=bp~|43|هيكتور سكارونى
مانيش|Maniche|||||*AYcjpz|43
توماش أويفالوشي|Tomáš Ujfaluši|||||Bc|43
جاكسون مارتينيز|Jackson Martínez|||||3cz|43
خوان أغوستين موسو|Juan Musso|||||Sc~|43
جوناثان ديفيد|Jonathan David|||||cn|43
ماركوس أكونيا|Marcos Acuña|||||=Sd~|43
ديديه زوكورا|Didier Zokora|||||8dk|43
غايل كاكوتا|Gaël Kakuta|||||Tdj|43
بيوتر تروخوفسكي|Piotr Trochowski|||||Wds|43|Piotr Trochowski|بيوتر تروشوفسكي
غابرييل ميركادو|Gabriel Mercado|||||Sd|43
أكسيل|Axel Rodrigues de Arruda|||||Rd|43
هارفي إليوت|Harvey Elliott|||||Xeh|43
جيورجي مامارداشفيلي|Giorgi Mamardashvili|||||eh|43
دافيد ألبيلدا|David Albelda|||||Ue|43|ديفيد ألبيلدا
خوسيه إنريكي|José Enrique|||||Uehm|43
بورخا إيغليسياس|Borja Iglesias|||||=Ue|43
آلان سميث|Alan Smith|||||Xfm|43
سيني لامنس|Senne Lammens|||||0f|43
ميكاه ريتشاردز|Micah Richards|||||Xg|43
ريتشارد دان|Richard Dunne|||||gl|43
سكوت كارسون|Scott Carson|||||*Xgh|43
مارتن أونيل|Martin O Neill|||||*g|43
ديدريك بوياتا|Dedryck Boyata|||||0g|43
إليوت أندرسون|Elliot Anderson|||||Xgm|43
راي كليمينس|Ray Clemence|||||*Xhk|43
مارتين كيلي|Martin Kelly|||||Xh|43
ستيف فينان|Steve Finnan|||||*h|43
ريكي لامبرت|Rickie Lambert|||||Xh|43
ألكس مانينغر|Alex Manninger|||||hin|43|اليكس مانينجر|ألكسندر مانينغر
الحجي ضيوف|El Hadji Diouf|||||7h|43
بات غينغز|Pat Jennings|||||ikl|43|بات جينينغز
بارك تشو يونغ|Park Chu-young|||||ix|43|باك تشو يونج
روبرت هوث|Robert Huth|||||Wj|43|روبرت هوت
روبن لوفتوس-تشيك|Ruben Loftus-Cheek|||||Xjo|43
تيموي باكايوكو|Tiemoué Bakayoko|MID|69|219809|europe|Tjorx|43
عبد الرحمن بابا|Baba Rahman|||||/j|43|عبدالرحمن بابا
روبرت سانشيز|Robert Sánchez|||||Uj|43
خوان فويث|Juan Foyth|||||=Sk|43
جيمس ماديسون|James Maddison|||||Xk|43
ليدلي كينغ|Ledley King|||||Xk|43
بول روبنسون|Paul Robinson|||||Xk|43
ديان كولوسيفسكي|Dejan Kulusevski|||||kn|43|ديچان كولوسيڤسكى
ساندرو تونالي|Sandro Tonali|||||Vkmo|43
برنارد دوارتي|Bernard|||||Rl|43
فكتور أنيتشيبي|Victor Anichebe|||||9l|43|فيكتور انيتشيبى
إسلام سليماني|Islam Slimani|||||5C_mwx|43
ماتيو بيسينا|Matteo Pessina|||||-Vo|43
دانييلي بونيرا|Daniele Bonera|||||*Vo|43|دانييل بونيرا
كيتا بالدي دياو|Keita Balde|||||7_px|43
لويجي دي بياجو|Luigi Di Biagio|||||Vpq|43
فيديريكو ديماركو|Federico Dimarco|||||Vp|43
لورينزو بيليغريني|Lorenzo Pellegrini|||||Vq|43
جوناتان دي غوزمان|Jonathan de Guzmán|||||Zr|43
كيم مين جاي|Kim Min-jae|||||Crs|43
كريستيان ماجيو|Christian Maggio|||||Vr|43|كريستيان مادجو
إيدسون برايفهايد|Edson Braafheid|||||Zs|43
سباستيان روده|Sebastian Rode|||||Wst|43|سيباستيان رود
هاكان ياكين|Hakan Yakın|||||Bu|43|Hakan Yakin
ألان جيراس|Alain Giresse|||||-Tv|43|جائزة الكرة الذهبية الأوروبية
نيكولاس نكولو|Nicolas Nkoulou|||||+_vwx|43
بافيتيمبي غوميز|Bafétimbi Gomis|||||BHTvw|43
نايف أكرد|Nayef Aguerd|||||4v|43
كونستانتينوس ميتروغلو|Kostas Mitroglou|||||ABv|43
جيرالد باسي|Gérald Passi|||||Tx|43
برونو مارتينز إيندي|Bruno Martins Indi|||||Zz|43
ارجيل فوقس|Argel Fuchs|||||ARz|43|أرجيل فاكس
ديوغو كوستا|Diogo Costa|||||Yz|43
برونو كورتيز|Bruno Cortez|||||AR|43
جوزيه فونتي|José Fonte|||||-AY|43|جوزيه فونته
رونييليتون دوس سانتوس|Roniéliton Pereira Santos|||||HR|43
غيرسون|Gérson|||||=R|43
زيتو|Zito|||||=R|43
فنسنت إنياما|Vincent Enyeama|||||!9_|43|فينسنت انياما|فانسون إنياما
دييغو يورينتي|Diego Llorente|||||Uaq|42
أوسكار روجيري|Oscar Ruggeri|||||=Sa~|42
كيكو كاسيا|Kiko Casilla|||||*Ua|42
سيرخيو ريغيلون|Sergio Reguilón|||||Uacdfk|42
كريستوف دوغاري|Christophe Dugarry|||||-=Tbov|42
خوان بابلو سورين|Juan Pablo Sorín|||||*Sbnu|42
لويس غارسيا|Luis García|||||*Ubch|42
سيلفينيو|Sylvinho|||||*Rbgi|42|سيلفينهو
فرانسيسكو ترينكاو|Francisco Trincão|||||Yb|42
كيني|Quini|||||Ub|42|كويني
كريستيان تيو|Cristian Tello|||||Ubz|42
كيكي سيتين|Quique Setién|||||Uc|42
هكتور هيريرا|Héctor Herrera|||||cz|42
سانتياغو أرياس|Santiago Arias|||||3c|42
أليسيو تشيرتشي|Alessio Cerci|||||Vcoq|42|اليسيو تشيرشي
لي كانغ إن|Lee Kang-in|||||*ceu|42|كانج ين لى
أندريس بالوب|Andrés Palop|||||-Ude|42
فريدريك كانوتيه|Frédéric Kanouté|FWD|83|552|uel|Tdkw|42|فريديريك كانوتيه|فريدي كانوتي
مانويل فيرنانديز|Manuel Fernandes|||||AYel|42
دينيس إيروين|Denis Irwin|||||*f|42
نيكي بات|Nicky Butt|||||*Xfm|42
مامي بيرام ديوف|Mame Biram Diouf|||||7f|42|مامي بيرام ضيوف|ماميه بيرام ضيوف
ألطاي بايندير|Altay Bayındır|||||Cf|42|التاى بايندير
جوشوا زيركزي|Joshua Zirkzee|||||*Zfs|42
نيكو أوريلي|Nico O Reilly|||||Xg|42
مارك فيفيان فويه|Marc-Vivien Foé|||||+_gw|42
دوجلاس لويز سواريس|Douglas Luiz|||||Rgn|42
تياني ريندرز|Tijjani Reijnders|||||Zgo|42|تيچانى ريچنديرس
كريستيان تسيغه|Christian Ziege|||||-Whkos|42|كريستيان زيغيه
دومينيك سولانكي|Dominic Solanke|||||Xhjk|42
هيغو إيكيتيكي|Hugo Ekitike|||||Thu|42
أولا أينا|Ola Aina|||||9j|42
سيلستين بابايارو|Celestine Babayaro|||||9jm|42
هوريليو غوميش|Heurelho Gomes|||||Rk|42|هوريليو جوميز
هاري وينكس|Harry Winks|||||Xk|42
ستيفي بيريمان|Steve Perryman|||||Xk|42
فريزر فورستر|Fraser Forster|||||Xkm|42
سيرج أورييه|Serge Aurier|||||8B_ku|42
دان بورن|Dan Burn|||||Xm|42
شيخ تيوتي|Cheick Tioté|||||8_m|42
زدينيك غريغيرا|Zdeněk Grygera|||||ny|42
ماريو ليمينا|Mario Lemina|||||Bnv|42
فرانكو كاوزيو|Franco Causio|||||=Vnp|42|فرانكو كاوسو
جانبييرو كومبي|Gianpiero Combi|||||=Vn|42
أليساندرو ماتري|Alessandro Matri|||||Vno|42
رايموندو أورسي|Raimundo Orsi|||||=SVn|42
دينو باجو|Dino Baggio|||||Vnp|42|دينو باجيو
دومينيكو كريشيتو|Domenico Criscito|||||Vn|42|دومينيك كريتشيتو|ميمو كريشيتو
روبيرتو بيريرا|Roberto Pereyra|||||Sn|42
داريو شيميتش|Dario Šimić|||||*1opx|42
أوربي إيمانويلسون|Urby Emanuelson|||||Zoqy|42
ألكس سايليمايكرس|Alexis Saelemaekers|||||0oq|42|اليكسس سايليمايكرس
دييغو لاكسالت|Diego Laxalt|||||2op|42
بابلو أرميرو|Pablo Armero|||||3or|42
ديفيد سوازو|David Suazo|||||Ap|42
جيسون موريو|Jeison Murillo|||||3p|42
هانز جورج شوارزينبيك|Georg Schwarzenbeck|||||*-=Ws|42
غونزالو كاسترو|Gonzalo Castro|||||Wt|42
باسكال غروس|Pascal Groß|||||Wt|42
عز الدين أوناحي|Azzedine Ounahi|||||4v|42
جان ماكون|Jean Makoun|||||+w|42
أدريين سيلفا|Adrien Silva|||||-Yx|42
كيفن فولاند|Kevin Volland|||||Wx|42
أندري أويير|André Ooijer|||||Zy|42
جويل فيلتمان|Joël Veltman|||||Zy|42
هايكو فيسترمان|Heiko Westermann|||||Wy|42|Heiko Westermann|هيكو ويسترمان
نونو إسبيريتو سانتو|Nuno Espírito Santo|||||*Yz|42|نون اسبيريتو سانتو
روبن نيفيز|Rúben Neves|||||Yz|42
ميكلوش فيهير|Miklós Fehér|||||Az|42
فيليبي أندرسون|Felipe Anderson|||||Rz|42
أوسمار دونيزيتي كانديدو|Osmar Donizete Cândido|||||AR|42
محمود تريزيجيه|Trézéguet|||||!DQ|42|محمود حسن
أشيل إيمانا|Achille Emaná|||||+H|42
دينيلسون دي أوليفيرا أراوجو|Denílson de Oliveira|||||=IR~|42|دينلسون
عبد الجليل هدة|Abdeljalil Hadda|||||4J|42|عبد الجليل حدا|كماجو
ألديمير مينديز|Ademir de Menezes|||||R~|42
ماركوس باولو ألفيس|Marcos Paulo|||||R~|42
سيرجيو فازكيز|Sergio Vázquez|||||S~|42
غوستافو زاباتا|Gustavo Zapata|||||S~|42
شيخو كوياتيه|Cheikhou Kouyaté|||||7_|42
دونالد-أوليفيه سييه|Donald-Olivier Sié|||||!8_|42
ميشيل بنسيه|Michel Pensée|||||+_|42
أمانسيو أمارو|Amancio Amaro|||||*-Ua|41|أمانسيو أمارو فاريلا
ألفارو كاريراس|Álvaro Fernández|||||AUafj|41
جييرمو فاريلا|Guillermo Varela|||||2af|41
موسى واغيه|Moussa Wagué|||||7b|41
أنتوني راماييتس|Antoni Ramallets|||||Ub|41
جان-كلير توديبو|Jean-Clair Todibo|||||ATb|41|جان كلاير توديبو
يوركاس سيتاريديس|Giourkas Seitaridis|||||-cz|41
روبن باراخا|Rubén Baraja|||||Uce|41
خوسيه سوزا|José Sosa|||||CScors|41|روبيرتو سوزا
كيفن غاميرو|Kevin Gameiro|||||Tcdeu|41
أوبالدو فيلول|Ubaldo Fillol|||||=Sc|41
إدواردو سالفيو|Eduardo Salvio|||||ASc|41
دانييل فاس|Daniel Wass|||||Ace|41|دانييل واس
جوليانو سيميوني|Giuliano Simeone|||||Sc|41
ستيفان مبيا|Stéphane Mbia|||||+dv|41|ستيفاني مبيا
دييغو بيروتي|Diego Perotti|||||CSdq|41
يوسف فوفانا|Youssouf Fofana|||||Tdox|41|ياوسوف فوفانا
فرانسيس كوكلين|Francis Coquelin|||||Tei|41
هوغو فيانا|Hugo Viana|||||Yem|41
فابيو أوريليو|Fábio Aurélio|||||Reh|41
محمد سيسوكو|Mohamed Sissoko|||||ehnu|41
دوني فان دي بيك|Donny van de Beek|MID|71|221363|europe|Zfly|41
بريان مبويمو|Bryan Mbeumo|||||+f|41|بريان مبيومو
ديتمار هامان|Dietmar Hamann|||||*Wghms|41
ميكل سان خوسيه|Mikel San José|||||Uh|41
جونجو شيلفي|Jonjo Shelvey|||||Xhm|41
غرايم سونيس|Graeme Souness|||||*hk|41|غرايام سونيس
فلاديمير شميتسر|Vladimír Šmicer|||||*h|41|فلاديمير سميتشر
كوستاس تسيميكاس|Kostas Tsimikas|||||hq|41|كونستانتينوس تسيميكاس
ألو ديارا|Alou Diarra|||||Thsvw|41
ماركوس بابل|Markus Babbel|||||-Whs|41
كورتيس جونز|Curtis Jones|||||Xhp|41
ألان بول|Alan Ball Jr.|||||=Xil|41
فيتو مانوني|Vito Mannone|||||Vix|41|نيكولاس بيندتنر
كالوم تشامبيرس|Calum Chambers|||||Xi|41
غلين هودل|Glenn Hoddle|||||Xjkx|41
دافيدي زاباكوستا|Davide Zappacosta|||||Vjq|41
بيرتراند تراوري|Bertrand Traoré|||||jwy|41
جواو بيدرو|João Pedro|||||Rj|41
فلاد كيريكيش|Vlad Chiricheș|||||kr|41
دافيد جينولا|David Ginola|||||Tklmu|41
فاوستينو اسبريا|Faustino Asprilla|||||3m|41
داريل يانمات|Daryl Janmaat|||||Zm|41
دانييلي روغاني|Daniele Rugani|||||Vny|41
جانلوكا بيسوتو|Gianluca Pessotto|||||*Vno|41
صامويل تشوكويزي|Samuel Chukwueze|||||9o|41
فرانسيسكو أتشيربي|Francesco Acerbi|||||-Vop|41
غابرييل باربوسا|Gabriel Barbosa|||||ARp|41
إيدير مارتينس|Éder|||||Vp|41
ريكاردو ألفاريز غابرييل|Ricky Álvarez|||||Sp|41|ريكاردو جابرييل ألفاريز
رافائيل تولوي|Rafael Tolói|||||-RVq|41|رافايل تولوى
جوردان فيريتو|Jordan Veretout|||||Tqvw|41
ماريانو أندوخار|Mariano Andújar|||||Sr|41|ماريانو أندويار
دافيد نيريس|David Neres|||||ARry~|41
دوفان زاباتا|Duván Zapata|||||3r|41
برناردو فيرنانديز دا سيلفا|Bernardo Fernandes da Silva|||||Rs|41
توم شتاركه|Tom Starke|||||*Ws|41
يوسوفا موكوكو|Youssoufa Moukoko|||||Wt|41
ديفيد أودونكور|David Odonkor|||||Wt|41|David Odonkor
راي|Raí|||||=Ru|41|راي دي اوليفير
تيلو كيهرير|Thilo Kehrer|||||Wuxy|41
دويي تشاليتا تسار|Duje Ćaleta-Car|||||1vw|41
سيدريك باكامبو|Cédric Bakambu|||||Bv|41
أنتوني لوبيز|Anthony Lopes|||||-Yw|41|أنتوني لوبيس
بنيامين هنريكس|Benjamin Henrichs|||||Wx|41
نيكولاس لوديرو|Nicolás Lodeiro|||||2y~|41
فييرينيا|Vieirinha|||||-Yz|41|فييرينها
أندريه كاريو|André Carrillo|||||AH|41|أندريه كاريلو|تم
نور الدين أمرابط|Nordin Amrabat|||||4BI|41|نوردين أمرابط
بليني|Hilderaldo Bellini|||||=R|41
تيتا|Tita|||||R~|41
جيرمان بيزيلا|Germán Pezzella|||||=S~|41
سيرجيو غويكوتشيا|Sergio Goycochea|||||S~|41|سيرجيو غويكوشيا
يريمي بينو|Yéremy Pino|||||=U|41
أنجيلو سكيافيو|Angelo Schiavio|||||=V|41
هانز بيتر بريغل|Hans-Peter Briegel|||||-W|41
ماكس مورلوك|Max Morlock|||||=W|41
بيرند هولسنباين|Bernd Hölzenbein|||||=W|41|برند هولزينبين|برند هولسنباين
هورست كوبل|Horst Köppel|||||-W|41
أوبدوليو فاريلا|Obdulio Varela|||||2=~|41
سيسينيو|Cicinho|||||Raq|40
إيفان هيليغيرا|Iván Helguera|||||*Uaeq|40
جوناتان دوس سانتوس|Jonathan dos Santos|||||*b|40|جوناثان دوس سانتوس
أودو لاتيك|Udo Lattek|||||Wbst|40|يودو لاتيك
ماكسي لوبيز|Maxi López|||||*SVbo|40
خوان كارلوس فاليرون|Juan Carlos Valerón|||||Uc|40
كارلوس غامارا|Carlos Gamarra|||||Acp|40
كوزمين كونترا|Cosmin Contra|||||co|40|Cosmin Contra
أدريان لوبيز|Adrián López Álvarez|||||Ucz|40|أدريان لوبيز ألفاريز
غريغوري كوبيه|Grégory Coupet|||||Tcuw|40
لوسيانو فييتو|Luciano Vietto|||||Scd|40
تياغو ألمادا|Thiago Almada|||||=Sc|40
جيفري كوندوغبيا|Geoffrey Kondogbia|||||Tcdepvx|40|جيوفرى كوندوبيا
كريستيان أنسالدي|Cristian Ansaldi|||||Scp|40
جيسلون مارتينز|Gelson Martins|||||Ycx|40
لوكاس أوكامبوس|Lucas Ocampos|||||Sdovxy|40
رومان ياريمتشيوك|Roman Yaremchuk|||||Aew|40
أندرياس بيريرا|Andreas Pereira|||||Ref|40
غيدو رودريغيز|Guido Rodríguez|||||=Se~|40
راينر بونهوف|Rainer Bonhof|||||-=We|40
جوني ريب|Johnny Rep|||||*Zey|40|نيكولاس جوني ريب
كلاوديو لوبيز|Claudio López|||||Se|40|كلوديو لوبيز
زلاتكو زاهوفيتش|Zlatko Zahović|||||Aez|40
جواو بيريرا|João Pereira|||||AYe|40
سام جونستون|Sam Johnstone|||||Xf|40
مانويل أوغارتي|Manuel Ugarte|||||2fu|40|مانويل اوجارت
داني درينكووتر|Danny Drinkwater|||||Xfj|40
أوديون إيغالو|Odion Ighalo|||||9Hf|40
ديفيد بيتزارو|David Pizarro|||||gpq~|40
جون توشاك|John Toshack|||||*h|40
روجر هنت|Roger Hunt|||||=Xh|40
غابرييل باليتا|Gabriel Paletta|||||Vho|40
إينسلي مايتلاند نيلز|Ainsley Maitland-Niles|||||Xilqw|40|اينسلى مايتلاند نيلس
إسماعيل بن ناصر|Ismaël Bennacer|||||5_iov|40
إيميل سميث رووي|Emile Smith Rowe|||||Xi|40
أكسيل ديساسي|Axel Disasi|||||Tjx|40
جاك كورك|Jack Cork|||||Xj|40
تريفوه تشالوباه|Trevoh Chalobah|||||Xj|40
ميروسلاف ستوخ|Miroslav Stoch|||||Cj|40|ميروسلاف ستوتش
نبيل بن طالب|Nabil Bentaleb|||||5km|40
الان ليلان|Allan|||||Rlr~|40
إيفان توني|Ivan Toney|||||Xm|40
جان ألان بومسونغ|Jean-Alain Boumsong|||||Tmnw|40|جين الآن بومسونج
باتريك فان آنهولت|Patrick van Aanholt|||||BZm|40
ريمي كابيا|Rémy Cabella|||||Tmv|40
فيديريكو فرنانديز|Federico Fernández|||||Smr|40
أوغوتشي أونييوو|Oguchi Onyewu|||||mo|40|أوجشتي أونيو
ألفريدو فوني|Alfredo Foni|||||=Vn|40
بييترو رافا|Pietro Rava|||||=Vn|40
شتيفان رويتر|Stefan Reuter|||||*-=Wnst|40
تشيرو فيرارا|Ciro Ferrara|||||*Vnr|40|كيرو فيرارا
بابلو دانييل أوزفالدو|Dani Osvaldo|||||Vnpqz|40
روبيرتو بيتيغا|Roberto Bettega|||||Vn|40
أماوري|Amauri|||||Vnr|40|كارفالهو دى اوليفيرا اماورى|كارفاليو أماوري
ستيفانو بيولي|Stefano Pioli|||||*Vn|40
زكي شيليك|Zeki Çelik|||||nq|40
دافيد كالابريا|Davide Calabria|||||Vo|40
تاريبو وست|Taribo West|||||9op|40
سانتياغو خيمينيز|Santiago Giménez|||||oz|40|سانتياجو جيمينيز
ماتياس فرنانديز|Matías Fernández|||||o~|40|ماتياس فيرنانديز
رولاندو|Rolando|||||Yprvz|40
إنزو شيفو|Enzo Scifo|||||0px|40|إنزو سكيفو
فكتور أوبينا|Victor Obinna|||||9p|40|فيكتور اوبينا|فيكتور نسوفور أوبينا
ماتيو بوليتانو|Matteo Politano|||||Vpqr|40
برونو كونتي|Bruno Conti|||||=Vq|40
توماس بيرثولد|Thomas Berthold|||||=Wqs|40
جنكيز أوندر|Cengiz Ünder|||||Cqv|40
خوان كاميلو زونيغا|Juan Camilo Zúñiga|||||3r|40
لياندير ديندونكير|Leander Dendoncker|||||0r|40
دييغو كونتينتو|Diego Contento|||||*Ws|40
سردار طاشجي|Serdar Taşçı|||||Ws|40|سيردار تاشى|سردار تاشي
ألكسندر نوبل|Alexander Nübel|||||Wsx|40
هورست هروبيش|Horst Hrubesch|||||*-Wt|40|هورست هروبش|هورست هروبيسش
أدريان راموس|Adrián Ramos|||||3t|40
يوناس هوفمان|Jonas Hofmann|||||Wt|40|جوناس هوفمان
محمود داهود|Mahmoud Dahoud|||||Wt|40|محمود داوود
يوليان فايغل|Julian Weigl|||||AWt|40|جوليان فايجل
ميكائيل لاندرو|Mickaël Landreau|||||Tu|40|ميكائيل لاندريو
لايفن كورزاوا|Layvin Kurzawa|||||Tux|40
ماتفي سافونوف|Matvey Safonov|||||*u|40
لويس فيرنانديز|Luis Fernandez|||||-Tu|40
أليو سيسيه|Aliou Cissé|||||7u|40
بيرنارد لاكومب|Bernard Lacombe|||||-Tw|40
نيلمار|Nilmar|||||Rw|40
خوسيه البرتو كوستا|José Costa|||||Yz|40
إدوارد أنتونيوس كويمبرا|Edu Coimbra|||||CR|40
أحمد المحمدي|Ahmed Elmohamady|||||NQ_|40
جانكارلو أنتونيوني|Giancarlo Antognoni|||||=V|40|جيانكارلو أنتونيوني
شتيفان كونتس|Stefan Kuntz|||||-W|40|ستيفان كونتز|ستيفان كونتس
ويلي فان دي كركوف|Willy van de Kerkhof|||||*Z|40
إنريكي باليستيروس|Enrique Ballestrero|||||2=~|40
بيدرو بيتروني|Pedro Petrone|||||2=~|40
محمدو ديارا|Mahamadou Diarra|||||awx|39|المسلم مامادو ديارا|مامادو ديارا
أولي شتيليكه|Uli Stielike|||||-Wa|39|اولي ستيلكه
رويستون درينثي|Royston Drenthe|||||Zal|39
خوان اسنايدر|Juan Esnáider|||||Sacnz|39
نيكو غونزاليس|Nicolás González Iglesias|||||Ubegmz|39
أوسكار مينجويزا|Óscar Mingueza|||||Ub|39
جيفرين سواريز|Jeffrén Suárez|||||*Ub|39
زولتان تشيبور|Zoltán Czibor|||||bq|39
سيرجيو غارسيا|Sergio García de la Fuente|||||-Ub|39
كوستينيا|Costinha|||||*Ycxz|39
مارك بوبيل|Marc Pubill|||||=Uc|39
غابرييل باوليستا|Gabriel Paulista|||||Rcei|39
خواكين كوريا|Joaquín Correa|||||Sdpv~|39|التوكو|توكو
كوينسي برومس|Quincy Promes|||||Zdy|39
ميغيل لايون|Miguel Layún|||||dz|39
دانييل بيرتوني|Daniel Bertoni|||||=Sdr|39
سيرخيو ريكو|Sergio Rico|GK|75|206652|uel|Udu|39
مازينيو|Mazinho|||||=Re~|39|مازينهو
ميغيل مونتيرو|Miguel Monteiro|||||AYe|39
دييغو ألفيس|Diego Alves|||||Re|39|دييغو ألفيس كارييرا
تيمو هيلدبراند|Timo Hildebrand|||||We|39
أندري كانتشيلسكيس|Andrei Kanchelskis|||||Hfgl|39
أنثوني إيلانغا|Anthony Elanga|||||fm|39
فرايزر كامبل|Fraizer Campbell|||||Xfk|39|فريزر كامبل
أنجيلينو|Angeliño|||||BUgq|39
جاك رودويل|Jack Rodwell|||||Xgl|39
تريفور فرانسيس|Trevor Francis|||||*Xg|39
آدم جونسون|Adam Johnson|||||Xg|39
ماتيوس نونيز|Matheus Nunes|||||Yg|39
غوردون ميلن|Gordon Milne|||||Xh|39
كارل-هاينتس ريدله|Karl-Heinz Riedle|||||*=Wht|39
ستيفن وارنوك|Stephen Warnock|||||Xh|39
جيرمين بينانت|Jermaine Pennant|||||hi|39|جيرمان بينانت
دوني|Doni|||||Rhq~|39
داني إنغز|Danny Ings|||||Xh|39
أرماند تراوري|Armand Traoré|||||7in|39
جاكوب كيويور|Jakub Kiwior|||||iz|39|چاكوب پيوتر كيويور
أرماندو بروخا|Armando Broja|||||jl|39
ليس فيرديناند|Les Ferdinand|||||Xkm|39
توم هودلستون|Tom Huddlestone|||||Xk|39
مارتن بيترس|Martin Peters|||||=Xk|39
أندروس تاونسيند|Andros Townsend|||||Xklm|39
ميكي فـان دي فان|Micky van de Ven|||||Zk|39
ديكسي دين|Dixie Dean|||||Xl|39
روبن أولسن|Robin Olsen|||||lq|39
بابيس سيسيه|Papiss Cissé|||||7m|39|بابيس سيسي
كالوم ويلسون|Callum Wilson|||||Xm|39
نيك فولتماده|Nick Woltemade|||||Wmn|39
كورت هامرين|Kurt Hamrin|||||*nor|39
تارشيزيو بورغنيتش|Tarcisio Burgnich|||||*-Vnpr|39|تارسيزيو بورغنيتش
غليسون بريمر|Bremer|||||Rn|39|جليسون بريمير سيلڤا ناسيمينتو
ألين بوكشيتش|Alen Bokšić|||||*1nv|39
دومينيك أديياه|Dominic Adiyiah|||||/o|39
ستراهينيا بافلوفيتش|Strahinja Pavlović|||||ox|39|ستراهينچا پاڤلوڤيك
فولفيو كولوفاتي|Fulvio Collovati|||||=Vopq|39
غابرييلي أوريالي|Gabriele Oriali|||||=Vp|39|غابرييل أوريالي
أرون وينتر|Aron Winter|||||-Zpy|39
خوليو ريكاردو كروز|Julio Ricardo Cruz|||||Sp|39|خوليو كروز
ريني كرهين|Rene Krhin|||||*p|39
فرانشيسكو غراتسياني|Francesco Graziani|||||=Vq|39|فرانسيسكو غرازياني
ماريو روي|Mário Rui|||||AYqr|39
مارتن دي رون|Marten de Roon|||||Zq|39
صامويل كوفور|Samuel Kuffour|||||*/qsy|39
ميتشو|Miguel Pérez Cuesta|||||Ur|39
أولاف تون|Olaf Thon|||||=Ws|39|اولاف ثون
ألكسندر بافلوفيتش|Aleksandar Pavlović|||||Ws|39
ملادن بيتريتش|Mladen Petrić|||||1t|39|Mladen Petrić
فريدي بوبيتش|Fredi Bobic|||||-Wt|39
ويليام باتشو|Willian Pacho|||||*u|39
كلاوس ألوفس|Klaus Allofs|||||-Wv|39
سيدريك كاراسو|Cédric Carrasso|||||BTv|39
إيمي جاكيه|Aimé Jacquet|||||Tw|39
فريدي أدو|Freddy Adu|||||Ax|39
ديمي دي زيو|Demy de Zeeuw|||||Zy|39|Demy de Zeeuw
بيت كايزر|Piet Keizer|||||*Zy|39|بيت كيزر
ماريو جاردل|Mário Jardel|||||BRz|39
باولو بينتو|Paulo Bento|||||AY|39
بيير فان هويدونك|Pierre van Hooijdonk|||||ACZ|39
فريد موندراغون|Faryd Mondragón|||||3B|39
موسى سو|Moussa Sow|||||7C|39
زيزينيو|Zizinho|||||R~|39|زي زينهو
أوتمار فالتر|Ottmar Walter|||||=W|39
هربرت فيمر|Herbert Wimmer|||||-=W|39
مانفريد كالتز|Manfred Kaltz|||||*-W|39
هانس شيفر|Hans Schäfer|||||=W|39
مارتين سيلفا|Martín Silva|||||2~|39
سانتوس إريارتي|Santos Iriarte|||||2=|39
عيسى ماندي|Aïssa Mandi|||||5_|39
فرانكو ماستانتونو|Franco Mastantuono|||||Sa|38
روبن دي لاريد|Rubén|||||-Ua|38|روبن دي لا رد|روبن دي لا ريد
مانويل سانشيز هونتيويلو|Manuel Sanchís Hontiyuelo|||||*Ua|38
ميغيل مونيوز|Miguel Muñoz|||||*Ua|38|ميغيل مونوز
روبيرت يارني|Robert Jarni|||||1an|38|روبرت يارني
سانتياغو سولاري|Santiago Solari|||||*Sacp|38
جوناثان وودجيت|Jonathan Woodgate|DEF|68|50641|ucl:66,epl|Xakm|38
بورخا مايورال|Borja Mayoral|||||*Uaq|38
فكتور مونيوز|Víctor Muñoz|||||=Uah|38
ساندرو راميريز|Sandro Ramírez|||||*Ubdl|38
أندرو فونتاس|Andreu Fontàs|||||*Ub|38|أندريو فونتاس
إينياكي بينيا|Iñaki Peña|||||BUb|38|ايناكى پينا
روميريتو|Julio César Romero|||||b~|38
غورغي بوبسكو|Gheorghe Popescu|||||Bbk|38
فرناندو كوتو|Fernando Couto|||||Ybz|38
ماوريسيو بيليغرينو|Mauricio Pellegrino|||||Sbeh|38
محمد زيدان|Mohamed Zidan|FWD|84|u-mohamed-zidan.jpg|egypt|KQ_bt|38|محمد عبد الله زيدان
خوان غوتيريز مورينو|Juanito|||||-Uc|38|خوانيتو
نيكولاس غايتان|Nicolás Gaitán|||||ASc|38
أوغوستو فيرنانديز|Augusto Fernández|||||Sc|38
رينان لودي|Renan Lodi|||||HRcv|38
تشالار سوينجو|Çağlar Söyüncü|||||Cc|38|شالار سوينجو
ماركو دي فايو|Marco Di Vaio|||||Venx|38
نوبي ستايلس|Nobby Stiles|||||*=Xf|38
فيف أندرسون|Viv Anderson|||||*Xfi|38
أكسيل توانزيبي|Axel Tuanzebe|||||fr|38
فانيا ميلنكوفيتش سافيتش|Vanja Milinković-Savić|||||fr|38|ڤانچا ميلينكوڤيك ساڤيك
جيمس ترافورد|James Trafford|||||Xg|38
جيسون ديناير|Jason Denayer|||||0Bgw|38
أيوب بوعدي|Ayyoub Bouaddi|||||4g|38
سيرجيو غوميز مارتن|Sergio Gómez|||||*Ugt|38
ميلوس كيركيز|Milos Kerkez|||||ho|38
جاريل كوانساه|Jarell Quansah|||||Xh|38
آلن هانسن|Alan Hansen|||||*h|38
باتريك بيرغر|Patrik Berger|||||ht|38
تايوو أيونيي|Taiwo Awoniyi|||||9h|38
ريجوبير سونج|Rigobert Song|DEF|85|1638|africa|+B_h|38|ريغوبرت سونغ
مارك غونزاليس|Mark González|||||h~|38
كونور كودي|Conor Coady|||||Xhl|38
كارل جينكنسون|Carl Jenkinson|||||Xi|38
ستيف سيدويل|Steve Sidwell|||||ij|38
إيثان نوانيري|Ethan Nwaneri|||||Xitv|38
كارلو كوديتشيني|Carlo Cudicini|||||Vjko|38
هنريكه هيلاريو|Henrique Hilário|||||Yjz|38|هنريك هيلاريو
باتريك بامفورد|Patrick Bamford|||||Xj|38
لويس هولتبي|Lewis Holtby|||||Wk|38
كيرون داير|Kieron Dyer|||||Xm|38
ييترو فيليمز|Jetro Willems|||||Zm|38
بيترو فييرجوود|Pietro Vierchowod|||||*=Vnoq|38
جيوفاني فيراري|Giovanni Ferrari|||||=Vnp|38
باولو سوزا|Paulo Sousa|||||*AYnpt|38|باولو مانويل كارفالهو دي سوزا
فيليتشي بوريل|Felice Borel|||||=Vnr|38
هيلموت هالر|Helmut Haller|||||Wn|38
بييترو أناستازي|Pietro Anastasi|||||-Vnp|38
روبيرتو دي زيربي|Roberto De Zerbi|||||Vor|38
ماورو تاسوتي|Mauro Tassotti|||||*Vo|38
فيكاش دوراسو|Vikash Dhorasoo|||||Touw|38
جوزيبي فافالي|Giuseppe Favalli|||||*Vop|38|جوسيبي فافالي
جيوفاني إلبر|Giovane Élber|||||*Rosw|38|إلبر جيوفاني|جيوفاني ايلبير
روكي جونيور|Roque Júnior|||||*=Ro|38
داركو بانكيف|Darko Pančev|||||*p|38|جائزة الكرة الذهبية الأوروبية
أندريا رانوكيا|Andrea Ranocchia|||||Vp|38|أندريا رانوتشيا
أنجليو بالومبو|Angelo Palombo|||||Vp|38
ترايانوس ديلاس|Traianos Dellas|||||-q|38
كوستاس مانولاس|Kostas Manolas|||||qr|38
جيانلوكا مانشيني|Gianluca Mancini|||||Vq|38
رود كرول|Ruud Krol|||||*Zry|38|جائزة الكرة الذهبية الأوروبية
جياكومو راسبادوري|Giacomo Raspadori|||||-Vr|38
إميل كوستادينوف|Emil Kostadinov|||||Csz|38|Емил Костадинов
ماريو باسلر|Mario Basler|||||-Ws|38
بونا سار|Bouna Sarr|||||7_sv|38
رامي بن سبعيني|Ramy Bensebaini|||||5_t|38
فكتور إيكبيبا|Victor Ikpeba|||||9J_tx|38|فيكتور ايكبيبا
كريستوف جاليه|Christophe Jallet|||||Tuw|38
إيليا زبرني|Illya Zabarnyi|||||*u|38
برنارد لاما|Bernard Lama|||||-=Tu|38
رايس مبولحي|Raïs M Bolhi|||||5_v|38|رايس وهاب مبولحى|مبلوحي رايسي
أمين غويري|Amine Gouiri|||||5vw|38|أمين فريد غويري
تيرينس كونغولو|Terence Kongolo|||||Zx|38
بريان بروبي|Brian Brobbey|||||Zy|38
ياسين إبراهيمي|Yacine Brahimi|||||5_z|38|ياسين براهيمي
رافا سيلفا|Rafa Silva|||||-AY|38
ميشيل برودوم|Michel Preud homme|||||0A|38|ميشيل برودهوم|ميكل برود هومي
بيتيت|Petit|||||AY|38
جيريماين لنز|Jeremain Lens|||||CZ|38
إيمانويل إمينيكي|Emmanuel Emenike|||||9C_|38
جون أوتاكا|John Utaka|||||9FM|38
كلودوالدو|Clodoaldo|||||=R|38
ماورو سيلفا|Mauro Silva|||||=R~|38
ماركوس روبرتو|Marcos|||||=R~|38
جورج كوهن|George Cohen|||||=X|38
بوبكر باري|Boubacar Barry|||||8_|38
كيكي سانشيز فلوريس|Quique Sánchez Flores|||||Uae|37|سانشيز فلوريس|كيكي فلوريس
كارلوس سانتيانا|Santillana|||||Ua|37
سيرجي سامبر|Sergi Samper|||||*Ub|37
مارك كاسادو|Marc Casadó|||||Ub|37
لويس ألبرتو روميرو|Luis Alberto|||||Ubdh|37
ميغيل أنخل نادال|Miguel Ángel Nadal|||||*Ub|37
فيرناندو نافارو|Fernando Navarro|||||-Ubd|37
ألبرت فيرير|Albert Ferrer|||||*Ubj|37
هينريكي أدريانو بوس|Henrique|||||Rbr|37
مايكل رايزيغير|Michael Reiziger|||||*Zboy|37
إيمانويل أمونيكي|Emmanuel Amunike|||||!9E_b|37|إيمانويل أمونيك
يسبر غرونكيار|Jesper Grønkjær|||||cjy|37
مات دوهيرتي|Matt Doherty|||||ck|37|مات دوكيرتى
جويل روبلز|Joel Robles|||||Ucl|37
ميغيل أنخيل مويا|Miguel Ángel Moyá|||||Uce|37
موسى ديمبيلي||||||Tcw|37
تانغي نيانزو|Tanguy Nianzou|||||Tdsu|37|تانجوى كواسى
نيمانيا غوديلي|Nemanja Gudelj|||||dy|37
خيسوس كورونا|Jesús Manuel Corona|||||dz|37|خيسوس مانويل كورونا
كليبرسون|José Kléberson|MID|66|23409|epl|=Rf~|37|خوسيه كليبرسون
ستيوارت بيرس|Stuart Pearce|||||Xgm|37
فيليبي كايسيدو|Felipe Caicedo|||||gp|37
ليام ديلاب|Liam Delap|||||Xgj|37
ماركو جروييتش|Marko Grujić|||||hz|37
براد جونز|Brad Jones|||||Ih|37|برادلي جونز
إيمانويل فريمبونج|Emmanuel Frimpong|||||/i|37
إيدي نيكيتاه|Eddie Nketiah|||||Xi|37|ادى نكيتياه
كينيدي|Kenedy|||||Rjm|37
تيري فينابلز|Terry Venables|||||Xjk|37|تيرينس فريدريك فينابلز
ماركو فان غينكل|Marco van Ginkel|||||Zjo|37
ماكسونس لاكروا|Maxence Lacroix|||||Tj|37|ماكسينس لاكرويكس
جيرمان جيناس|Jermaine Jenas|||||Xkm|37
تانغي ندومبيلي|Tanguy Ndombele|||||BTkrw|37
إتيان كابو|Étienne Capoue|||||Tk|37
ستيفن بيرجوين|Steven Bergwijn|||||JZky|37
جواو بالينيا|João Palhinha|||||AYks|37|چواو پالهينها
رادو دراجوشين|Radu Drăgușin|||||kn|37
راميرو فونيس موري|Ramiro Funes Mori|||||ISl|37
ليون أوسمان|Leon Osman|||||Xl|37
شولا أميوبي|Shola Ameobi|||||9m|37
فورنون أنيتا|Vurnon Anita|||||Zmy|37
شانسيل مبيمبا|Chancel Mbemba|||||mvz|37
سييم دي جونغ|Siem de Jong|||||Zmy|37
مالك ثياو|Malick Thiaw|||||Wmo|37
جويلينتون|Joelinton|||||Rm|37
باولو مونتيرو|Paolo Montero|||||2n|37
مارك أوليانو|Mark Iuliano|||||Vn|37|مارك يوليانو
ماركو ستوراري|Marco Storari|||||*Vnoqr|37
روبيرتو بونينسيغنا|Roberto Boninsegna|||||Vnp|37
ساندي أوليسيه|Sunday Oliseh|||||9_nty|37
فابريزيو رافانيلي|Fabrizio Ravanelli|||||*Vnv|37
بيير كالولو|Pierre Kalulu|||||Tno|37
لويس أوبيندا|Loïs Openda|||||0nw|37
سيرجينهو|Serginho|||||*Ro~|37
إنريكو ألبرتوزي|Enrico Albertosi|||||-Vo|37|إنريكو ألبرتوسي
تشيبريان تاتاروشانو|Ciprian Tătărușanu|||||ow|37
كارل هاينز شنيلينغر|Karl-Heinz Schnellinger|||||*Woq|37|جائزة الكرة الذهبية الأوروبية
جوزيبي سينيوري|Giuseppe Signori|||||Vp|37
سيباستيان فري|Sébastien Frey|||||Tp|37|سيبستيان فراي
ماركو دلفيكيو|Marco Delvecchio|||||Vpq|37|ماركو ديلفيكيو
سباستيان دايسلر|Sebastian Deisler|||||Ws|37
مكسيمليان بيير|Maximilian Beier|||||Wt|37
إبراهيم مباي|Ibrahim Mbaye|||||*7_u|37
ماريوس تريسور|Marius Trésor|||||Tv|37
بامبا ديانغ|Bamba Dieng|||||7_v|37
مانويل أموروز|Manuel Amoros|||||*-Tvwx|37
ليساندرو لوبيز|Lisandro López|||||Swz|37
نالدو|Naldo|||||Rx~|37
دادو برشو|Dado Pršo|||||1x|37
دييغو بيريز|Diego Pérez|||||2x~|37
ساني كايتا|Sani Kaita|||||9x|37
داني بلايند|Danny Blind|||||*Zy|37
برانكو|Branco|||||=Rz~|37
رفيق حليش|Rafik Halliche|||||5A_|37|حليش
ريتشارد كينغسون|Richard Kingson|||||/B|37
ماكس ماير|Max Meyer|||||CW|37
بيير ويبو|Pierre Webó|||||+C|37
لويس نيتو|Luís Neto|||||CY|37
جوزيه ماسيا|Pepe|||||=R|37
ماورو راموس|Mauro Ramos|||||=R~|37
سيرخيو باتيستا|Sergio Batista|||||=S|37
أميريكو غاليغو|Américo Gallego|||||=S|37
لويس غالفان|Luis Galván|||||=S|37
دانيال فيفيان|Daniel Vivian|||||-U|37
هورست إيكيل|Horst Eckel|||||=W|37
هانس فان بروكيلين|Hans van Breukelen|||||*-Z|37
إروين كومان|Erwin Koeman|||||-Z|37
بابلو دورادو|Pablo Dorado|||||2=|37
أوسكار ميغويز|Óscar Míguez|||||2=~|37|أوسكار ميغيز
أوديلون كوسونو|Odilon Kossounou|||||8_|37
توماس نكونو|Thomas N Kono|||||!+_|37
ماريو هيرموسو|Mario Hermoso Canseco|||||Uacq|36
إيفان كامبو|Iván Campo|||||*Uae|36
بورخا فاليرو|Borja Valero|||||Uap|36
دوجلاس بيريرا|Douglas|DEF|64|193429|liga|*ARb|36
فيتور روكي|Vitor Roque|||||Rb|36
عبد الصمد الزلزولي|Abde Ezzalzouli|||||4b|36
باتريك أندرسون|Patrik Andersson|||||*bs|36
خوان أنطونيو بيتزي|Juan Antonio Pizzi|||||Ubez|36
دانييل أرانزوبيا|Dani Aranzubia|||||Uc|36
إميليانو إنسوا|Emiliano Insúa|||||BSch|36|ايمليانو انسوا
ليو فرانكو|Leo Franco|||||BSc|36
أرونا كونيه|Arouna Koné|||||8dl|36|أرونا كوني
باولو هنريكي غانسو|Paulo Henrique Ganso|||||Rd|36|باولو إنريكي غانسو|باولو هنركي
روماريك|Romaric|||||8d|36|كوفي ندري روماريك
أرنو غروينيفيلد|Arnaut Danjuma|||||Zekl|36
رابح ماجر|Rabah Madjer|||||*5_ez|36|رابح مصطفى ماجر
صامويل كاستييخو|Samu Castillejo|||||Ueo|36
هوغو غيامون|Hugo Guillamón|||||Ue|36
كريستيانو لوكاريلي|Cristiano Lucarelli|||||Ver|36
كيلي غونزاليس|Kily González|||||Sep|36
فيسنتي رودريغيز|Vicente Rodríguez|||||Ue|36|فيسينتي رودريغيز
بابلو هيرنانديز|Pablo Hernández Domínguez|||||Ue|36
أنطونيو باراغان|Antonio Barragán|||||Ueh|36
بيتر بيردسلي|Peter Beardsley|||||Xfghlm|36
ريتشي دي لايت|Ritchie De Laet|||||0f|36
انجيلو هنريكيز|Ángelo Henríquez|||||f~|36
جوشوا كينغ|Joshua King|||||Cfl|36
ألكسندر بوتنر|Alexander Büttner|||||Zfy|36|اليكساندر بوتنر
فاكوندو بيليستري|Facundo Pellistri|||||2f|36
روميو لافيا|Roméo Lavia|||||0gj|36
سيكو فوفانا|Seko Fofana|||||8I_gz|36
توسين أدارابيويو|Tosin Adarabioyo|||||Xgjk|36
فاليري بويينوف|Valeri Bojinov|||||gn|36|فاليري بوينوف
يان كرومكامب|Jan Kromkamp|||||Zh|36|جان كرومكامب
إيملين هيوز|Emlyn Hughes|||||*Xh|36
أبيل كزافيي|Abel Xavier|||||ABYhlq|36
أوزان كاباك|Ozan Kabak|||||Bh|36
كيفين كيليهير|Caoimhín Kelleher|||||*h|36
جوزيف ويلوك|Joe Willock|||||Xim|36
جيفري بروما|Jeffrey Bruma|||||Zj|36
بييرلويجي كازيراغي|Pierluigi Casiraghi|||||Vjn|36|بيارلويجي كاسيراجي
بيلي جيلمور|Billy Gilmour|||||*jr|36
كارني تشوكويميكا|Carney Chukwuemeka|||||Xjt|36
ليفي كولويل|Levi Colwill|||||Xj|36
إيان ماتسين|Ian Maatsen|||||Zjt|36
بينوا بادياشيلي|Benoît Badiashile|||||Tjrx|36|بينويت بادياشيل
سباستيان باسونج|Sébastien Bassong|||||+km|36
ريتو زيغلر|Reto Ziegler|||||Ckn|36
كريس وادل|Chris Waddle|||||Xkmv|36
إيف بيسوما|Yves Bissouma|||||ky|36
جد سبينس|Djed Spence|||||Xkp|36|دچيد سپينس
باب ماتار سار|Pape Matar Sarr|||||7_kn|36
لوكا فوسكوفيتش|Luka Vušković|||||1k|36
أندرو جونسون|Andrew Johnson|||||Xl|36
نونو فالينتي|Nuno Valente|||||*Ylz|36
دان غوسلينغ|Dan Gosling|||||Xlm|36
أمادو مفوم اونانا|Amadou Onana|||||0l|36
جيمس تاركوفسكي|James Tarkowski|||||Xl|36
دافيدي سانتون|Davide Santon|||||*Vmpq|36|دافيد سانتون
آلان سان مكسيمان|Allan Saint-Maximin|||||CTmx|36|الان ساينت ماكسيمين
ستيفانو ستورارو|Stefano Sturaro|||||Vn|36
لويجي أليماندي|Luigi Allemandi|||||=Vnpq|36
زيليكو كالاتش|Zeljko Kalac|||||*o|36
لورينزو بوفون|Lorenzo Buffon|||||Vop|36
إيريك غيريتس|Eric Gerets|||||*0o|36|إريك غيريتس
جويل أوبي|Joel Obi|||||9p|36
دافيد فراتيسي|Davide Frattesi|||||Vp|36|ديڤيد فراتيسى
هانسي مولر|Hansi Müller|||||-Wp|36
ميشيل باستوس|Michel Bastos|||||Rqw|36
كليمان غرينييه|Clément Grenier|||||Tqw|36|كليمينت جرينيير
كريستيان فيلهلمسون|Christian Wilhelmsson|||||Hq|36|كريستيان فيلهامسون|كريستيان ويلهامسون
نيمانيا رادونيتش|Nemanja Radonjić|||||Aqv|36
نيريو روكو|Nereo Rocco|||||Vr|36
نوا لانج|Noa Lang|||||BZry|36
مارتن يول|Martin Jol|||||Zs|36
عبدو ديالو|Abdou Diallo|||||7_tux|36
يوسف سابالي|Youssouf Sabaly|||||7u|36
موسى ديابي|Moussa Diaby|||||JTu|36
سول بامبا|Sol Bamba|||||8u|36|سليمان بامبا
غيوم هوارو|Guillaume Hoarau|||||Tu|36|جوليوم هوارو|غيلوم وارو
غائيل جيفيت|Gaël Givet|||||Tvx|36
كونتين تيمبير|Quinten Timber|||||Zv|36|كوينتين تيمبير
جون مينساه|John Mensah|||||/w|36|جون منساه
كريبان دياتا|Krepin Diatta|||||7_x|36|كريپين دياتا
نبيل درار|Nabil Dirar|||||4Cx|36
سيمون ادينجرا|Simon Adingra|||||8_xy|36
ستيفان روفيير|Stéphane Ruffier|||||Tx|36
أري هان|Arie Haan|||||*Zy|36
ريتشيدلي بازور|Riechedly Bazoer|||||Zy|36
ساندر بوشكر|Sander Boschker|||||Zy|36|ساندريه بوشكر
ريكاردو بيريرا|Ricardo Pereira|||||Yz|36
ستيفن ديفور|Steven Defour|||||0z|36|ستيفين ديفور
خورخي فوسيلي|Jorge Fucile|||||2z|36
ليدسون|Liédson|||||Yz|36
فرناندو ميرا|Fernando Meira|||||ABY|36|فرناندو خوزيه مييرا
دودي لوكيباكيو|Dodi Lukebakio|||||0A|36
ماكس كروزه|Max Kruse|||||CW|36
حسام حسن|Hossam Hassan|FWD|92|u-hossam-hassan.jpg|africa:84,egypt|!DEKLQ_|36
أحمد حجازي|Ahmed Hegazi|DEF|84|210648|africa:79,egypt|DFJQ|36
فرجاني ساسي|Ferjani Sassi|||||6EI|36|الفرجاني ساسي
كريم الأحمدي|Karim El Ahmadi|||||4J|36
آرثر فريدنريتش|Arthur Friedenreich|||||R~|36
كاسيو راموس|Cássio Bramitos|||||R~|36
ريكاردو بوتشيني|Ricardo Bochini|||||=S|36|ريكاردو بوجينى|إيل بوتشا
رينيه هاوسمان|René Houseman|||||=S|36
نيري ألبرتو بومبيدو|Nery Pumpido|||||=S|36
خوسيه لويس براون|José Luis Brown|||||=S|36
ألكس ريميرو|Alejandro Remiro|||||-U|36|اليكس ريميرو
سيموني باروني|Simone Barone|||||=V|36
بيريغرينو أنسيلمو|Peregrino Anselmo|||||2=|36
ألفارو غيستيدو|Álvaro Gestido|||||2=|36
لورينزو فيرنانديز|Lorenzo Fernández|||||2=~|36
فريدي رينكيون|Freddy Rincón|||||3ar|35
ألفونسو بيريز|Alfonso Pérez|||||JUabv|35
إيتور كارانكا|Aitor Karanka|||||*Ua|35
توماس غرافيسن|Thomas Gravesen|||||al|35
خوسيه سانتاماريا|José Santamaría|||||*2Ua|35
إغناسيو زوكو|Ignacio Zoco|||||*-Ua|35
شادي رياض|Chadi Riad|||||4b|35
مارك غويو|Marc Guiu Paz|||||Ubj|35
إيمرسون رويال|Emerson Royal|||||Rbko|35
ألبرتو لوكي|Albert Luque|||||Ubmy|35
ابيلاردو فرنانديز|Abelardo Fernández|||||Ub|35
سوني أندرسون|Sonny Anderson|||||Rbvwx|35|سوني انديرسون
روبيرتو ديناميتي|Roberto Dinamite|||||Rb|35
سيرجيو أسينخو|Sergio Asenjo|||||Uc|35
جوناثان كاسترو أوتو|Jonathan Castro Otto|||||Uc|35
كوينتون فورتشن|Quinton Fortune|||||cfk|35
ماريو سواريز ماتا|Mario Suárez|||||Uce|35
ماتياس ألميدا|Matías Almeyda|||||Sdp|35
مكسيم_غونالونز|Maxime Gonalons|||||Tdqw|35|ماكسيم جونالونز
فيرناندو فرانسيسكو ريجيس|Fernando Reges|||||BRdgz|35
جوناس غونسالفيس أوليفيرا|Jonas|||||ARe|35|جوناس أوليفيرا
عمر صادق|Sadiq Umar|||||9eq|35
ألي سيسوكو|Aly Cissokho|||||Tehwz|35
راي ويلكينز|Ray Wilkins|||||Xfjou|35|رايموند كولن ويلكينز
هنينغ بيرغ|Henning Berg|||||*f|35
داني سيمبسون|Danny Simpson|||||fm|35
بيبي|Bebé|||||AYf|35
ديفيد بلات|David Platt|||||Xfin|35
ستيفن آيرلند|Stephen Ireland|||||gm|35
ريكو لويس|Rico Lewis|||||*Xg|35
ألكس غارسيا|Aleix García|||||Ug|35|اليكس جارسيا
إليمان ندياي|Iliman Ndiaye|||||7_glv|35
جيمي ريدناب|Jamie Redknapp|||||Xhk|35
شارل إيتاندج|Charles Itandje|||||+h|35
مارتن كيون|Martin Keown|||||Xil|35
ديفيد بينتلي|David Bentley|||||Xik|35
بن وايت|Ben White|||||Xi|35
روس ترنبول|Ross Turnbull|||||*Xj|35|روس تيرنبول
كارلتون كول|Carlton Cole|||||Xj|35
بيتر بونيتي|Peter Bonetti|||||=Xj|35
ماريو ستانيتش|Mario Stanić|||||1Aj|35
فرانكو دي سانتو|Franco Di Santo|||||Sj|35
مالانغ سار|Malang Sarr|||||Tjxz|35
مامادو سار|Mamadou Sarr|||||7_jw|35
سيمون ديفيز|Simon Davies|||||kl|35
أحمد حسام ميدو|Mido|FWD|76|u-mido.jpg|africa|EQ_kqvy|35|ديدو|احمد حسام حسين عبد الحميد
باسكال تشيمبوندا|Pascal Chimbonda|||||Tk|35
فنسنت يانسن|Vincent Janssen|||||CZk|35|فينسنت يانسن
دي أندري يدلن|DeAndre Yedlin|||||Bkm|35|دي أندري يدلين
دانييل أموكاتشي|Daniel Amokachi|||||9_l|35
ديفيد روزينال|David Rozehnal|||||mu|35|David Rozehnal|دافيد روزيهنال
ستيفان غيفارش|Stéphane Guivarc h|||||=Tm|35|ستيفان جويفارك
عمار ديديتش|Amar Dedić|||||Amv|35
أنجيلو دي ليفيو|Angelo Di Livio|||||*Vnq|35
مانولو غابياديني|Manolo Gabbiadini|||||Vnr|35
كيرفين تورام|Khéphren Thuram|||||Tnx|35|خيفرين ثورام ولين
أندريا بولي|Andrea Poli|||||Vop|35
جمال مصباح|Djamel Mesbah|||||5o|35
سالفاتوري بوكيتي|Salvatore Bocchetti|||||Vo|35|سالفاتوري بوتشيتي
داميانو توماسي|Damiano Tommasi|||||Vpq|35
جوزيبي باريزي|Giuseppe Baresi|||||Vp|35|جوسيبي باريزي
أوكان بوروك|Okan Buruk|||||Bp|35
شعباني نوندا|Shabani Nonda|||||Bqx|35
ريك كارسدورب|Rick Karsdorp|||||Zq|35
أليوشا أسانوفيتش|Aljoša Asanović|||||1r|35
توماس هيلمر|Thomas Helmer|||||-Wst|35
ماغنيس أكليوش|Maghnes Akliouche|||||Tux|35
مارسيلو غالاردو|Marcelo Gallardo|||||Sux|35
أمين حارث|Amine Harit|||||4v|35|أمين حاريت
كارلهاينز فورستر|Karlheinz Förster|||||-Wv|35
محمد ساليسو|Mohammed Salisu|||||/x|35
ماركو بيزوت|Marco Bizot|||||Zy|35
خورخي إدواردو سانشيز|Jorge Sánchez Ramos|||||yz|35
بورنا سوسا|Borna Sosa|||||1y|35
ويم كيفت|Wim Kieft|||||*-Zy|35
فينيدي جورج|Finidi George|||||*9_y|35
ماريو بولاتي|Mario Bolatti|||||Sz|35
كليبر لوبه بينهيرو|Kléber Laube Pinheiro|||||Rz|35
كريم آق تورك أوغلي|Kerem Aktürkoğlu|||||ABC|35|محمد كرم آق تورك أوغلي
رومان نويشتتر|Roman Neustädter|||||CW|35
إيفرتون سواريس|Everton Sousa Soares|||||R~|35
خوسيه آنخل إريبار|José Ángel Iribar|||||-U|35|خوسيه انجل اريبار
هاينس فلوه|Heinz Flohe|||||=W|35|هاينز فلوهه
بيرنهارد كولمان|Bernhard Cullmann|||||-=W|35
ألفارو غونزاليز|Álvaro Rafael González|||||2~|35
روكي ماسبولي|Roque Máspoli|||||2=|35
عدلان قديورة|Adlène Guedioura|||||5_|35
ستيفن كيشي|Stephen Keshi|||||9_|35
سيرخيو إسكوديرو|Sergio Escudero|DEF|72|192679|uel|d|35
فيسنتي إيبورا|Vicente Iborra|FWD|74|189560|uel|d|35
بيري|Pirri|||||*Ua|34
رافائيل مارتن فازكويز|Rafael Martín Vázquez|||||Uav|34
فران غارسيا|Fran García|||||*Ua|34
دانييل باتشيكو|Dani Pacheco|||||Ubch|34
سيرجي بارخوان|Sergi Barjuan|||||Ubc|34
فرانشيسكو كوكو|Francesco Coco|||||Vbop|34
مارك مونييسا|Marc Muniesa|||||*Ub|34|مارك مونيسا
إيلاش موريبا|Ilaix Moriba|||||be|34
سامو أوموروديون|Samu Aghehowa|||||Ucz|34
جواو فييرا بينتو|João Vieira Pinto|||||AYc|34
لوبوسلاف بينيف|Lyuboslav Penev|||||ce|34
جونينيو باوليستا|Juninho Paulista|||||=Rc|34
فيكتور ماتشين بيريز|Vitolo|||||Ucd|34|فيتولو
هيدفيغز مادورو|Hedwiges Maduro|||||Zdey|34
ماركو روغ|Marko Rog|||||1dr|34
بينوا تريموليناس|Benoît Trémoulinas|||||Td|34
مانويل خيمينيز خيمينيز|Manuel Jiménez Jiménez|||||Ud|34
أندرياس هنكل|Andreas Hinkel|||||Wd|34|اندرياس هينكل
روجير بيرن|Roger Byrne|||||Xf|34|روجر بيرن
كيران ريتشاردسون|Kieran Richardson|||||Xf|34
بيل فولكيس|Bill Foulkes|||||*Xf|34
روني يونسن|Ronny Johnsen|||||*fm|34
حنبعل المجبري|Hannibal Mejbri|||||6f|34
كولن بل|Colin Bell|||||Xg|34
إيميل مبينزا|Émile Mpenza|||||0g|34
ستيفان أورتيغا|Stefan Ortega|||||*Wg|34
أسامة السعيدي|Oussama Assaidi|||||4h|34
دييغو كافاليري|Diego Cavalieri|||||Rh|34
إيان كالاهان|Ian Callaghan|||||*=Xh|34
لازار ماركوفيتش|Lazar Marković|||||ACh|34
لاورين|Lauren|||||+_i|34
يايا سانوغو|Yaya Sanogo|||||Tiy|34
كوبا أكبوم|Chuba Akpom|||||Xiy|34
خاريد بورغيتي|Jared Borgetti|||||Jj|34|ثعلب الصحراء
ناثانيل شالوبه|Nathaniel Chalobah|||||Xjr|34|ناثانيل نياكى شالوبة
دييغو موريرا|Diego Moreira|||||0AYjo|34
لوك يونغ|Luke Young|||||Xk|34
إي يونغ بيو|Lee Young-pyo|||||Hkt|34|يونغ بيو لي
بوبي زامورا|Bobby Zamora|||||Xk|34
ريان ماسون|Ryan Mason|||||Xk|34
عادل تاعرابت|Adel Taarabt|||||4Ako|34
بنجامين ستامبولي|Benjamin Stambouli|||||Tku|34
ماتيو فيراري|Matteo Ferrari|||||Vlpq|34
لاسينا تراوري|Lacina Traoré|||||8_lx|34
مابو يانغا مبيوا|Mapou Yanga-Mbiwa|||||Tmqw|34
ماتياس فرنانديز باردو|Matias Fernandez-Pardo|||||0m|34
ماتز سيلس|Matz Sels|||||0m|34
ألدو سيرينا|Aldo Serena|||||Vnop|34
باولو دي تشيليي|Paolo De Ceglie|||||Vnv|34
جورجي أندرادي|Jorge Andrade|||||Ynz|34|جورجي أندراده
جوفاني غالي|Giovanni Galli|||||*=Vor|34|جيوفاني غالي
ماتيا ديسترو|Mattia Destro|||||Vopq|34
رادي كرونيتش|Rade Krunić|||||Co|34
روبيرتو روزاتو|Roberto Rosato|||||*-Vo|34|روبرتو روساتو
ماوريسيو بينيا|Mauricio Pinilla|||||p~|34
صبري لموشي|Sabri Lamouchi|||||Tpvwx|34
هابيل بالبو|Abel Balbo|||||Sq|34
إرالدو مونزيليو|Eraldo Monzeglio|||||=Vq|34|إرالدو موزيليو
إنريكو غوايتا|Enrique Guaita|||||=SVq~|34
آلين بوغوسيان|Alain Boghossian|||||=Trv|34
ينز يريميز|Jens Jeremies|||||*Ws|34
يان ووترس|Jan Wouters|||||-Zsy|34
فولفغانغ دريملر|Wolfgang Dremmler|||||Ws|34
بول لامبيرت|Paul Lambert|||||*t|34
هانز تيلكوفسكي|Hans Tilkowski|||||Wt|34
أوتو أدو|Otto Addo|||||/t|34
ماريوس وولف|Marius Wolf|||||Wt|34
عبد العزيز برادة|Abdelaziz Barrada|||||4uv|34|عبدالعزيز برادة
الحسن بليا|Alassane Pléa|||||Tw|34|الاسان پلاى
سعيد بن رحمة|Saïd Benrahma|||||5w|34
فرانسوا كلير|François Clerc|||||Tw|34|François Clerc|فرانسوا كليرك
ميراليم سوليماني|Miralem Sulejmani|||||Ay|34
دني لاندزات|Denny Landzaat|||||Zy|34
ويسلي سونك|Wesley Sonck|||||0y|34
أوتافيو إدميلسون دا سيلفا مونتيرو|Otávio|||||IRYz|34|أوتافيو
نيلسون أوليفيرا|Nélson Oliveira|||||AY|34
جون ميشيل سيري|Jean Seri|||||8B_|34
رمضان صبحي|Ramadan Sobhi|||||!DGQ|34|اللاعب رمضان صبحى
محمد أبو تريكة|Mohamed Aboutrika|MID|96|169764|africa:88,egypt|!DQ_|34|أبو تريكة|أبوتريكة
زوزيمو|Zózimo|||||=R|34
هيركوليز بريتو رواز|Brito|||||=R|34
فيليكس مييلي فينيراندو|Félix|||||=R|34|فيليكس ميلي فينيراندو
فاجنر كونسيرفا ليموس|Fagner|||||R~|34
ألبرتو تارانتيني|Alberto Tarantini|||||=S|34
روبرتو تشيرو|Roberto Cherro|||||S~|34
خوسيه لويس كوجوفو|José Luis Cuciuffo|||||=S|34
توني توريك|Toni Turek|||||=W|34
ماركو بوده|Marco Bode|||||-W|34
هورست ديتر هوتغيس|Horst-Dieter Höttges|||||-=W|34|هورست دييتر هوتجز
جيمي أرمفيلد|Jimmy Armfield|||||=X|34
نورمان هنتر|Norman Hunter|||||=X|34|نورمان هنت
ويم فان هانيغيم|Willem van Hanegem|||||*Z|34
أندريس سكوتي|Andrés Scotti|||||2~|34
سانتوس أورديناران|Santos Urdinarán|||||2=~|34
رشيدي يقيني|Rashidi Yekini|||||9_|34|رشيدي ياكيني
سافيو|Sávio|||||*Ra|33
سيزار سانشيز|César Sánchez|||||*Uaek|33
لويس ديل سول|Luis del Sol|||||*-Uanq|33|لويس ديل سول كاسكاخاريس
خيسوس ماريا بيريدا|Jesús María Pereda|||||-Uabd|33
أوزيبيو ساكريستان|Eusebio Sacristán|||||*Ubc|33
غابري غارسيا|Gabri García|||||*Uby|33
إيفان دي لا بينا|Iván de la Peña|||||Ubv|33
فران ميريدا|Fran Mérida|||||Ubci|33
جوناثان سوريانو|Jonathan Soriano|||||HUb|33
خافيير مانكيو|Javier Manquillo|||||Uchmv|33|خافيير مانكوييو
جيرمان بورغوس|Germán Burgos|||||Sc|33
ديرسو|Dirceu|||||Rcr|33
إيغناسيو كاماتشو|Ignacio Camacho|||||Uc|33
مارسيلو زالايتا|Marcelo Zalayeta|||||2dnr|33
ألكس روانو ديلغادو|Alexis Ruano Delgado|||||Ude|33|اليكسيس روانو ديلجادو
فرانكو فازكيز|Franco Vázquez|||||Vd|33
دييغو كارلوس سانتوس سيلفا|Diego Carlos|||||CRd|33
جوكيلين أنغلوما|Jocelyn Angloma|||||*Tepuv|33
ريكاردو أوليفيرا|Ricardo Oliveira|||||*Reo~|33
ستيفانو فيوري|Stefano Fiore|||||Ve|33
بابلو بياتي|Pablo Piatti|||||Se|33
أيمن عبد النور|Aymen Abdennour|||||6evx|33|أيمن عبدالنور
إريك دجيمبا-دجيمبا|Éric Djemba-Djemba|||||+_f|33
غابرييل أوبيرتان|Gabriel Obertan|||||Tfm|33
تيموثي فوسو منساه|Timothy Fosu-Mensah|||||Zf|33
ستيف كوبل|Steve Coppell|||||Xf|33
تال بن حاييم|Tal Ben Haim|||||gj|33|تال بين هاييم
ديكسون إيتوهو|Dickson Etuhu|||||9g|33
سيلفان ديستان|Sylvain Distin|||||Tglmu|33
سكوت سينكلير|Scott Sinclair|||||Xgj|33
آيكه إيمل|Eike Immel|||||-Wgt|33|ايك ايمل
فيليب ديغن|Philipp Degen|||||ht|33|Philipp Degen
يان مولبي|Jan Mølby|||||hy|33
داني ميرفي|Danny Murphy|||||Xhk|33
نبيل الزهر|Nabil El Zhar|||||4h|33|نبيل الزاهر
ستيفين كولكر|Steven Caulker|||||CXhk|33
فيل نيل|Phil Neal|||||*Xh|33
روني ويلان|Ronnie Whelan|||||*h|33
لويس بوا مورتي|Luís Boa Morte|||||Yi|33
كينيث أوميرو|Kenneth Omeruo|||||9_j|33
جيمي بينو جيتنز|Jamie Gittens|||||Xjt|33
يونس قابول|Younes Kaboul|||||Tk|33
غيلبرتو|Gilberto da Silva Melo|||||Rkp~|33|جلبرتو دا سيلفا ميلو
نور الدين نايبت|Noureddine Naybet|DEF|80|w137899.jpg|africa|!4k|33|نور الدين النيبت|نور الدين نيبت
يوري بيرتشيتشي|Yuri Berchiche|||||Uku|33|يورى برشيش
غولييلمو فيكاريو|Guglielmo Vicario|||||Vkn|33|جوجليلمو ڤيكاريو
نيكولا بيرتي|Nicola Berti|||||Vkp|33
كلينتون نجيه|Clinton Njie|||||+_kvw|33|كلينتون نجى
منير الحمداوي|Mounir El Hamdaoui|||||4ky|33
جون رودي|John Ruddy|||||Xlm|33
توبياس ليندروث|Tobias Linderoth|||||Bl|33
جيمس ترويسي|James Troisi|||||Jmn|33|جايمس ترويسي
عبد الله فاييه|Abdoulaye Faye|||||7m|33|عبدالله فاييه
هارفي بارنيس|Harvey Barnes|||||Xm|33
تشارلز نزوغبيا|Charles N Zogbia|||||Tm|33
فالينتينو لازارو|Valentino Lazaro|||||Amp|33
فيديريكو غاتي|Federico Gatti|||||Vn|33
دانييل فونسيكا|Daniel Fonseca|||||2nqr~|33
كريستيانو زانيتي|Cristiano Zanetti|||||Vnpq|33
لويجي بيرتوليني|Luigi Bertolini|||||=Vn|33
أومبيرتو كاليغاريس|Umberto Caligaris|||||=Vn|33
كريستيان بروكي|Cristian Brocchi|||||*Vop|33
بييرينو براتي|Pierino Prati|||||*-Voq|33|بيرينو براتي
أماريلدو|Amarildo Tavares da Silveira|||||=Roq|33
لوكا أنتونيلي|Luca Antonelli|||||Vo|33
فلورين رادوتشويو|Florin Răducioiu|||||*ox|33
ماتيو موساشيو|Mateo Musacchio|||||So|33
خوان بابلو كاريزو|Juan Pablo Carrizo|||||Sp|33
هربرت بروهاسكا|Herbert Prohaska|||||pq|33
يان مفيلا|Yann M Vila|||||Tp|33
أميديو أماداي|Amedeo Amadei|||||Vpqr|33
ماورو بلوجي|Mauro Bellugi|||||Vpr|33
أتيليو فيراريس|Attilio Ferraris|||||=Vq|33
جيرسون أسيفيدو|Gerson Santos Putin|||||Rqv|33
خوان إيتوربي|Juan Manuel Iturbe|||||qz|33
فوزي غلام|Faouzi Ghoulam|||||5r|33
كارستن يانكر|Carsten Jancker|||||*Ws|33
تورستن فينك|Thorsten Fink|||||*Ws|33
توماس شترونتس|Thomas Strunz|||||-Ws|33
جوي فيرمان|Joey Veerman|||||Zt|33
ستيفان تشابوسات|Stéphane Chapuisat|||||*t|33
مانويل فريدريش|Manuel Friedrich|||||Wt|33
كارلوس بيانكي|Carlos Bianchi|||||Su|33
دومينيك روشيتو|Dominique Rocheteau|||||-Tu|33
مولود إردينج|Mevlüt Erdinç|||||CTu|33
أرناو تيناس|Arnau Francisco Tenas Bazan|||||*Uu|33
نوربيرتو ألونسو|Norberto Alonso|||||=Sv|33
ماكسويل كورنيه|Maxwel Cornet|||||8w|33
موسى نياخات|Moussa Niakhaté|||||7_w|33|موسا نياخات
عبد القادر كيتا|Abdul Kader Keïta|||||8Bw|33|عبدالقادر كيتا
نامباليس ميندي|Nampalys Mendy|||||7T_x|33
ميشيل هيدالغو|Michel Hidalgo|||||Tx|33
موسيس سيمون|Moses Simon|||||9y|33
رود غيلز|Ruud Geels|||||*Zy|33
تيم دي كلير|Tim de Cler|||||Zy|33|Tim de Cler
هيلتون أرودا|Helton|||||Rz~|33
دييغو رييس|Diego Reyes|||||Cz|33
بروما|Bruma|||||ABCY|33
إليسيو|Eliseu|||||-AY|33
تاليسكا|Talisca|||||ACIR|33|أندرسون تاليسكا
غاري رودريغيس|Garry Mendes Rodrigues|||||BCJ|33|جارى مينديز رودريجيز
أوريليان شيدجو|Aurélien Chedjou|||||+B|33|أورليان تشيدجو
أحمد حسن|Ahmed Hassan|MID|90|168898|egypt|!DEFQ_|33
محمد الشناوي|Mohamed El-Shenawy|GK|88|228182|egypt|!DQ|33
صالح خالد الشهري|Saleh Al-Shehri|||||HJ|33
إفيرالدو|Everaldo|||||=R|33
مارسيلينو مارتينيز|Marcelino Martínez|||||-U|33
أدري فان تيغيلين|Adri van Tiggelen|||||-Z|33
سيباستيان إغورين|Sebastián Eguren|||||2~|33|سيباستيان ايجورين
إيغيديو أريفالو ريوس|Egidio Arévalo Rios|||||2~|33
يوسف المساكني|Youssef Msakni|||||!6|33
بولايي ديا|Boulaye Dia|||||7_|33|بولاى ديا
براون إيديي|Brown Ideye|||||9_|33
رافائيل غورديلو|Rafael Gordillo|||||Ua|32
فرانسيسكو بويو|Francisco Buyo|||||Uad|32
جوسيب ساميتيير|Josep Samitier|||||Uab|32|خوزيه سميتيير
جوليان فوبير|Julien Faubert|||||Ta|32
إفراين خواريز|Efraín Juárez|||||ab|32
لويس ميلا|Luis Milla|||||Uabe|32
لوكاس سيلفا|Lucas Silva|||||Rav|32
رافا مير|Rafa Mir|||||Ubde|32
سانتياغو أزكويرو|Santiago Ezquerro|||||*Ubc|32
أوليغر|Oleguer Presas|||||*Uby|32
فكتور مونيوز|Víctor Muñoz|||||Ub|32|فيكتور مونيوز|فيكتور منيوز
ألبرتو بوتيا|Alberto Botía|||||HUbd|32
أوليفر توريس|Óliver Torres|MID|70|208777|ucl|Ucz|32
فلاديمير يوغوفيتش|Vladimir Jugović|||||*cnpx|32
ماتياس كرانفايتر|Matías Kranevitter|||||Scd|32
إيغور دوبروفولسكي|Igor Dobrovolski|||||*cv|32
خوسيه تشاموت|José Chamot|||||*Sco|32
فلوران سيناما بونغول|Florent Sinama Pongolle|||||Tch|32|فلورينت سيناما بونجول
مكسيمليان ووبر|Maximilian Wöber|||||dy|32|ماكسيميليان ووبر
بريان جيل|Bryan Gil|||||Udek|32
ستيفان شفارتش|Stefan Schwarz|||||Aei|32
كريستيان موسكيرا|Cristhian Mosquera|||||Uei|32
ميغيل أنخل أنغولو|Miguel Ángel Angulo|||||Ue|32|انغولو|ميجيل أنخيل أنغولو
فابيان أوريانا|Fabián Orellana|||||e~|32|فابيان أوريلانا
ريان شوكروس|Ryan Shawcross|||||Xf|32
نورمان وايتسايد|Norman Whiteside|||||fl|32
كارلوس باليبا|Carlos Baleba|||||+f|32
حاتم الطرابلسي|Hatem Trabelsi|||||6H_gy|32
دون ريفي|Don Revie|||||Xg|32
سافيو|Savinho|||||Rgk|32
جون فلاناجان|Jon Flanagan|||||Xh|32
نيك بارمبي|Nick Barmby|||||Xhkl|32
أندري سانتوس|André Santos|||||CRi|32
إميليانو فيفيانو|Emiliano Viviano|||||Vip|32
جاي ديميل|Guy Demel|||||8it|32
مايلز لويس سكيلي|Myles Lewis-Skelly|||||Xi|32
غوس بويت|Gus Poyet|||||2jk~|32
مبارك بوصوفة|Mbark Boussoufa|||||4jy|32
كايل ووكر-بيترز|Kyle Walker-Peters|||||Xk|32
جاك ليفرمور|Jake Livermore|||||Xk|32
ماتيس تيل|Mathys Tel|||||Tks|32
حبيب بييه|Habib Beye|||||7mv|32
محمد ديامي|Mohamed Diamé|||||7m|32
ساندرو سالفادوري|Sandro Salvadore|||||-Vno|32
ماتيا كالدارا|Mattia Caldara|||||Vno|32
فابريتسيو ميكولي|Fabrizio Miccoli|||||AVno|32|فابريزيو ميكولي
ماركو موتا|Marco Motta|||||Vnq|32
جينو كولاوسي|Gino Colaussi|||||=Vn|32
فيرجينيو روزيتا|Virginio Rosetta|||||=Vn|32
مورينو توريشيللي|Moreno Torricelli|||||*Vn|32
أليسيو تاكيناردي|Alessio Tacchinardi|||||*Vn|32
نيكولا ليغروتالي|Nicola Legrottaglie|||||Vno|32
مانسيني|Mancini|||||Ropq~|32
أنجلو أنكويليتي|Angelo Anquilletti|||||*-Vo|32
ألبريغو إيفاني|Alberico Evani|||||*Vo|32
فودي بالو توريه|Fodé Ballo-Touré|||||7_ox|32|فود بالو تور
فيم يونك|Wim Jonk|||||Zpy|32
كيرلون|Kerlon Moura Souza|||||Rpy|32
ماريو كورسو|Mario Corso|||||*Vp|32
أنجلو دومنغيني|Angelo Domenghini|||||*-Vpq|32|أنجيلو دومينغي
سفير تايدر|Saphir Taïder|||||5p|32
باولو سيرجيو|Paulo Sérgio|||||*=Rqs|32
لياندرو كوفري|Leandro Cufré|||||Sqx|32
لياندرو كاستان|Leandro Castán|||||Rq|32
جوزيبي جانيني|Giuseppe Giannini|||||Vqr|32|جوسيبي جيانيني
ميل سفيلار|Mile Svilar|||||0Aq|32
أنتي تشوريتش|Ante Ćorić|||||1q|32
رابيو أفولابي|Rabiu Afolabi|||||9rx|32
ألساندرو غامبيريني|Alessandro Gamberini|||||Vr|32|أليساندرو غامبيريني
دييغو ديمه|Diego Demme|||||Wr|32|دييجو دييم
اليساندرو بونجيورنو|Alessandro Buongiorno|||||Vr|32
رافاييل كابرال|Rafael Cabral|||||Rr|32
نيلس بيترسن|Nils Petersen|||||Ws|32
سورين لربي|Søren Lerby|||||*sxy|32
بيرند فورستر|Bernd Förster|||||-Ws|32
ديتر هونِس|Dieter Hoeneß|||||Ws|32|دايتر هونيب|ديتر هونيس
كريستيان فورنز|Christian Wörns|||||Wtu|32
لوكاس بيرالدو|Lucas Beraldo|||||*Ru|32
جويل باتس|Joël Bats|||||-Tu|32
بونافينتور كالو|Bonaventure Kalou|||||8u|32
بول لوجوين|Paul Le Guen|||||Tu|32
هكتور يازالدي|Héctor Yazalde|||||Sv|32|هيكتور يازالدى
بيرنارد جينغيني|Bernard Genghini|||||-Tvx|32
جوناثان كلاوس|Jonathan Clauss|||||Tv|32
ألفارو غونزاليز سوبيرون|Álvaro González Soberón|||||IUv|32
جيمي برياند|Jimmy Briand|||||Tw|32|جيمي براياند
كيني تيتي|Kenny Tete|||||Zwy|32
باتريك مولر|Patrick Müller|||||wx|32|Patrick Müller
كريستيانو ماركيز غوميز|Cris|||||BRw~|32|كريس
ويلفريد سينغو|Wilfried Singo|||||8_x|32
باتريك باتيستون|Patrick Battiston|||||-Tx|32
مارسيو روبرتو دوس سانتوس|Márcio Roberto dos Santos|||||=Ry~|32
لوسيانو نارسينغ|Luciano Narsingh|||||Zy|32
أندريه ألميدا|André Almeida|||||AY|32
كولن كاظم ريتشاردز|Colin Kâzım-Richards|||||BC|32|Colin Kazim-Richards|كاظم كاظم
ألكس دي سوزا|Alex de Souza|||||CR~|32|اليكساندرو دى سوزا
جوسوي|Josué Anunciado de Oliveira|||||R~|32
ريكاردينيو|Ricardinho|||||=R|32
خورخي أولغين|Jorge Olguín|||||=S|32
ريكاردو جوستي|Ricardo Giusti|||||=S|32
يوهان ميكو|Johan Micoud|||||-T|32|يوهان ميكود
بيرنارد ديتز|Bernard Dietz|||||-W|32
فيرنر ليبريش|Werner Liebrich|||||=W|32
فيرنر كوهلمير|Werner Kohlmeyer|||||=W|32
ماوريسيو فكتورينو|Mauricio Victorino|||||2~|32|ماوريسيو فيكتورينو
ماكس غراديل|Max Gradel|||||8_|32
أوغينيي أونازي|Ogenyi Onazi|||||9_|32
فابريس أوندوا|Fabrice Ondoa|||||+_|32
تشيندو|Chendo|||||*Ua|31
رافائيل الكورتا|Rafael Alkorta|||||Ua|31
راؤول برافو|Raúl Bravo|||||*Ua|31
بابلو غابرييل غارسيا|Pablo Gabriel García|||||2aco|31
ألفارو دومينغيز سوتو|Álvaro Domínguez|||||Uac|31
راؤول دي توماس|Raúl de Tomás|||||AUa|31
رينيير جيسوس|Reinier|||||Rat|31|راينير خيسوس كارفالهو
ونستون بوغارد|Winston Bogarde|||||*Zbjoy|31
خوسيه ماري باكيرو|José Mari Bakero|||||*Ub|31|خوسيه مارى بيكرو
غويليرمو أمور|Guillermo Amor|||||*Ub|31
دييغو كابيل|Diego Capel|||||Ubd|31
ألبرت خوركيرا|Albert Jorquera|||||*Ub|31
ستانيزلاو باسورا|Estanislau Basora|||||Ub|31
ياغو فالكي|Iago Falque|||||Ubknq|31
لويس كوبيلا|Luis Cubilla|||||2b|31
أنتونيو لوبيز|Antonio López|||||Uc|31
بابلو إيبانيز|Pablo Ibáñez|||||Uc|31
أندوني غويكيوتكسيا|Andoni Goikoetxea|||||Uc|31
ماريانو بيرنيا|Mariano Pernía|||||Uc|31|ماريانو برينيا
فيليبي|Felipe Augusto de Almeida Monteiro|||||Rcz|31
روني لوبيس|Marcos Lopes|||||Ydgx|31|ماركوس لوبوس
دانييل سانتشيز أيالا|Daniel Ayala|||||Udh|31
دودا|Duda|||||Yd|31
نيكولاس باريخا|Nicolás Pareja|||||Sd|31
جوليين إسكوديه|Julien Escudé|||||Tdy|31|جوليان اسكودي
يونس موسى|Yunus Musah|||||Xeo|31
أميديو كاربوني|Amedeo Carboni|||||Veq|31
زكريا بقالي|Zakaria Bakkali|||||0e|31
فرانك أرنسن|Frank Arnesen|||||*ey|31|فرانك أرنسين
إدواردو سيزار غاسبار|Edu|||||Rei~|31
أنجيل غوميز|Angel Gomes|||||Xfv|31
يسبر أولسن|Jesper Olsen|||||fy|31
غاري باليستر|Gary Pallister|||||Xf|31
بيلي ميريديث|Billy Meredith|||||fg|31
جيمس جارنر|James Garner|||||Xfl|31|چيمس جارنير
ميك مكارثي|Mick McCarthy|||||gw|31
ريتشارد رايت|Richard Wright|||||Xgil|31
ساليف دياو|Salif Diao|||||7hx|31
أندريا دوسينا|Andrea Dossena|||||Vhr|31
ريو نجوموها|Rio Ngumoha|||||Xh|31
كوينسي أووسو-أبيي|Quincy Owusu-Abeyie|||||/iy|31
توني وودكوك|Tony Woodcock|||||*Xi|31
ليام برادي|Liam Brady|||||inp|31
دنيس وايز|Dennis Wise|||||Xj|31
مينيرو|Mineiro|||||Rj~|31
توني كاسكارينو|Tony Cascarino|||||jv|31
ستيد مالبرانك|Steed Malbranque|||||Tkw|31
راي ويلسون|Ray Wilson|||||=Xl|31
أوليفر داكورت|Olivier Dacourt|||||Tlpq|31
أندي فان در مايده|Andy van der Meyde|||||Zlpy|31
سيغوندو كاستيو|Segundo Castillo De Barberan|||||Hl|31|سيغوندو كاستيلو
مهدي عبيد|Mehdi Abeid|||||5_m|31
تينو ليفرامينتو|Tino Livramento|||||Xm|31
هنري سايفيت|Henri Saivet|||||7m|31|هينري سايفيت
رافاييلي بالادينو|Raffaele Palladino|||||Vn|31
روميو بينيتي|Romeo Benetti|||||Vnopq|31
أنطونيو ميرانتي|Antonio Mirante|||||Vnoq|31
تومازو روكي|Tommaso Rocchi|||||Vnp|31|توماسو روكي
أندريا بيرتولاتشي|Andrea Bertolacci|||||Voq|31
هاشم مستور|Hachim Mastour|||||4o|31
أوميت داوالا|Ümit Davala|||||BWop|31|أوميت دافالا
مارتن لاورسن|Martin Laursen|||||*o|31
كلاوديو بورجي|Claudio Borghi|||||=So|31|كلوديو بورجى
ماركو دوناديل|Marco Donadel|||||Vor|31
راوول بيلانوفا|Raoul Bellanova|||||Vop|31|راول بيلانوڤا
ألفريد دونكان|Alfred Duncan|||||/p|31
عنتر يحيى|Antar Yahia|||||5Ip|31|عنتر يحي
ريكاردو فيري|Riccardo Ferri|||||Vp|31
فامبيتا|Vampeta|||||=Rpu~|31
جير دا كوستا|Jair da Costa|||||*=Rpq|31
إرنيستو ماتشيروني|Ernesto Mascheroni|||||2=Vp|31
آميديو بيافاتي|Amedeo Biavati|||||=Vq|31
روبيرتو بروتسو|Roberto Pruzzo|||||Vq|31|روبرتو بروزو
دميتري ألينيتشيف|Dmitri Alenichev|||||*qz|31
نائل العيناوي|Neil El Aynaoui|||||4q|31
سعود عبدالحميد|Saud Abdulhamid|||||HJq|31
توماس لينكه|Thomas Linke|||||*Ws|31
ميكائيل كويزانس|Michaël Cuisance|||||*Tsv|31|ميكائيل كويسانسى
لينارت كارل|Lennart Karl|||||Ws|31
ماثيو أمواه|Matthew Amoah|||||/t|31
فرانك ميل|Frank Mill|||||=Wt|31
ستيف غوهوري|Steve Gohouri|||||8u|31|ستيف لاهوري غوهوري
إيفون لو رو|Yvon Le Roux|||||-Tuvx|31
أندرسون لويز دي كارفاليو|Nenê|||||Rux|31
جيروم روتن|Jérôme Rothen|||||Tux|31
كريم زياني|Karim Ziani|||||5v|31|زياني|Karim ziani
ديديه سيكس|Didier Six|||||-BTv|31
ميغيل لوبيس|Miguel Lopes|||||Ywz|31
جيركو ليكو|Jerko Leko|||||1x|31|Jerko Leko
بنجامين موكاندجو|Benjamin Moukandjo|||||+_x|31
إسماعيل جاكوبس|Ismail Jakobs|||||7W_x|31|ايسمايل چاكوبس
برونو بيلوني|Bruno Bellone|||||-Tx|31
هينك تيمر|Henk Timmer|||||Zy|31|Henk Timmer
تيجاني بابانجيدا|Tijani Babangida|||||9Jy|31
إيونغ إنوه|Eyong Enoh|||||+y|31|إيونغ تاكانغ إينوه
فيرناندو غوميش|Fernando Gomes|||||*Yz|31|فيرناندو مينديش سواريش غوميش
خورخي كوستا|Jorge Costa|||||*Yz|31|جورجى كوستا|خورخي باولو كوستا ألميدا
ويلي بولي|Willy Boly|||||8_z|31
روجيليو فونيس موري|Rogelio Funes Mori|||||AS|31
ثروت جيتن|Servet Çetin|||||BC|31|Servet Çetin|ثروت تشيتين
أحمد فتحي|Ahmed Fathy|DEF|89|175608|africa:78,egypt|!DFGQ_|31
خالد بوطيب|Khalid Boutaïb|||||4E|31
عمر جابر|Omar Gaber|||||EGQ|31|Omar gaber|عمر محمود جابر
إيمانويل مايوكا|Emmanuel Mayuka|||||E_|31
عبد الرزاق حمد الله|Abderrazak Hamdallah|||||4HIJ|31
يوسف العربي|Youssef El-Arabi|||||4H|31
عبد المؤمن جابو|Abdelmoumene Djabou|||||5I|31|عبدالمؤمن جابو|مومن جابو
ديدييه يا كونان|Didier Ya Konan|||||8J|31|ديدييه او كونان|ديدييه كونان يا
روبيرت دي بينو دي سوزا|Robert de Pinho de Souza|||||JR|31
أورلاندو بيسانيا دي كارفايو|Orlando Peçanha|||||=R|31|أورلاندو بيكانها
ريكاردو لافولبي|Ricardo La Volpe|||||=S|31
خوليو اولرتيكوكييا|Julio Olarticoechea|||||=S|31
عمر لاروسا|Omar Larrosa|||||=S|31
روبن غالفان|Rubén Galván|||||=S|31
مكسيم_بوسيس|Maxime Bossis|||||-T|31|ماكسيم بوسيس
ألفريد بفاف|Alfred Pfaff|||||=W|31
أحمد رضا التكناوتي|Ahmed Reda Tagnaouti|||||!4|31|أحمد رضى التكناوتي
الحاج مالك ضيوف|El Hadji Malick Diouf|||||7_|31
ألفريد غوميس|Alfred Gomis|||||7_|31
إبراهيم سنجاري|Ibrahim Sangaré|||||8_|31
عثمان ديوماندي|Ousmane Diomande|||||8_|31
أوستن إيجيدي|Austin Ejide|||||9_|31
هكتور ريال|Héctor Rial|||||*Uav|30|هيكتور ريال
خوسيه إيميليو أمافيسكا|José Emilio Amavisca|||||*Ua|30
ألبرت سيلاديس|Albert Celades|||||*Uab|30
إسماعيل أورزايز|Ismael Urzaiz|||||Uay|30
خوسيه مانويل خورادو|José Manuel Jurado|||||Uac|30
خاسينتو كينكوسيس|Jacinto Quincoces|||||Ua|30
سيرجي غوميز|Sergi Gómez|||||Ubd|30
فيليب كريستانفال|Philippe Christanval|||||Tbvx|30
كارليس بيريز|Carles Pérez|||||Ubq|30|كارلز بيريز
لوبو كراسكو|Lobo Carrasco|||||Ub|30|فرانسيسكو خوسيه كراسكو
جيرارد لوبيز|Gerard López|||||Ubex|30
إجناسي ميكيل|Ignasi Miquel|||||Ubi|30
توماس كرستيانسين|Thomas Christiansen|||||Ub|30
احمد مجدي علي|Hamza Abdelkarim|||||DQb|30|حمزه عبد الكريم
فرناندو أوليفيلا|Ferran Olivella|||||-Ub|30
أنخيل خافيير أريزميندي|Ángel Javier Arizmendi|||||Uce|30
روبن ميكائيل|Rúben Micael|||||Ycz|30|روبين ميكائيل
بيزي|Pizzi|||||AYc|30|بيتزي
خيسوس غاميز|Jesús Gámez|||||Ucm|30
نيكوس ماتشلاس|Nikos Machlas|||||dy|30
ماريوس ستانكيفيشيوس|Marius Stankevičius|||||de|30
ماركو أندريولي|Marco Andreolli|||||Vdpq|30|ماركو اندرولى
ايلي دوميترسكو|Ilie Dumitrescu|||||dk|30
كريم رقيق|Karim Rekik|||||Zdgv|30
ميودراغ بيلوديديتشي|Miodrag Belodedici|||||*e|30
غوران فلاوفيتش|Goran Vlaović|||||1e|30
كورو توريس|Curro Torres|||||Ue|30
أدريان إيلي|Adrian Ilie|||||Be|30
أسيير دل هورنو|Asier del Horno|||||Uej|30
إغناسيو ماريا غونزاليز|Ignacio María González|||||2emx|30|ايجناسيو جونزاليس
أليخاندرو دومينغيز|Alejandro Domínguez|||||Se|30
جورج غراهام|George Graham|||||fij|30
جو جوردان|Joe Jordan|||||fo|30|جوى جوردان
يسبر بلومكفيست|Jesper Blomqvist|||||*flo|30|Jesper Blomqvist
جون سيفبويك|John Sivebæk|||||-fx|30
عمر العبدلاوي|Omar Elabdellaoui|||||Bg|30
نيال كوين|Niall Quinn|||||gi|30
بابلو ماري|Pablo Marí|||||HUgi|30
Claudio Echeverri|Claudio Echeverri|||||ASg|30
برنار ديوميد|Bernard Diomède|||||=Th|30
كارل مجاني|Carl Medjani|||||5hx|30
ناصر بارازيت|Nacer Barazite|||||Zix|30|ناصر بارازيتي
لي ديكسون|Lee Dixon|||||Xi|30
أنديرش ليمبار|Anders Limpar|||||il|30
بول مارينر|Paul Mariner|||||Xi|30
فابيو فييرا|Fábio Vieira|||||Yiz|30
فيفيان وودوارد|Vivian Woodward|||||Xjk|30
بدرو منديز|Pedro Mendes|||||*Ykz|30
بييرلويجي جوليني|Pierluigi Gollini|||||Vkqr|30
دارين اندرتون|Darren Anderton|||||Xk|30
بيل نيكلسون|Bill Nicholson|||||Xk|30
عمر نياسي|Oumar Niasse|||||7l|30
دونكان فيرغسون|Duncan Ferguson|||||lm|30
أنور الغازي|Anwar El Ghazi|||||Zly|30
فيليب ألبرت|Philippe Albert|||||0m|30
كوني دي وينتر|Koni De Winter|||||0no|30
ستيفانو تاكوني|Stefano Tacconi|||||*Vnp|30
ماسيمو بونيني|Massimo Bonini|||||*n|30
بييترو سيرانتوني|Pietro Serantoni|||||=Vnpq|30
جون لوكومي|Jhon Lucumí|||||3n|30|جون چانير لوكومى
ريتشموند بواكييه|Richmond Boakye|||||/n|30
ماركو سيموني|Marco Simone|||||*Voux|30
غابرييل فاسكونسيلوس فيريرا|Gabriel|||||Ror|30
دودوه|José Rodolfo Pires Ribeiro|||||Rpq|30
مكدونالد ماريغا|McDonald Mariga|||||*p|30
إيفانو بوردون|Ivano Bordon|||||=Vp|30
أليخاندرو سكوبيلي|Alejandro Scopelli|||||ASVpq~|30
بييترو فيراريس|Pietro Ferraris|||||=Vpr|30
جانكارلو دي سيستي|Giancarlo De Sisti|||||-Vq|30|جيانكارلو دي سيستي
أمادو دياوارا|Amadou Diawara|||||qr|30
حسان يبدة|Hassan Yebda|||||5Ar|30|حسن يبدة
أنطونيو يوليانو|Antonio Juliano|||||-Vr|30|انتونيو يوليانو|أنتونيو جوليانو
ريمون أومان|Raimond Aumann|||||=Ws|30
فابيو سيلفا|Fábio Silva|||||Ytz|30
لوتار إيميريش|Lothar Emmerich|||||Wt|30
موديستي مبامي|Modeste Mbami|||||+Juv|30
رينالدو دا كروز أوليفيرا|Reinaldo|||||JRu|30
باكاري كونيه|Bakari Koné|||||8Jv|30|باكاري كوني
بينوا بيدريتي|Benoît Pedretti|||||Tvw|30
نذير بلحاج|Nadir Belhadj|||||5w|30
عبد القادر غزال|Abdelkader Ghezzal|||||5w|30|عبدالقادر غزال
جايرو رايديفالد|Jaïro Riedewald|||||Zy|30
سوك هيون جوك|Suk Hyun-jun|||||yz|30
جون فان إت شخيب|John van  t Schip|||||-Zy|30
إسماعيل العيساتي|Ismaïl Aissati|||||4y|30
دانييل فيرنانديز|Daniel Fernandes|||||Yz|30
إدغاراس يانكاوسكاس|Edgaras Jankauskas|||||*Az|30
عبد المجيد وارث|Abdul Majeed Waris|||||/z|30|عبدالمجيد وارث
جوناتان أوريتافيسكايا|Jonathan Urretaviscaya|||||2A|30
بادو نديياي|Badou Ndiaye|||||7B|30|بابا اليون نديياى
ميلان راباييتش|Milan Rapaić|||||1C|30
رامي ربيعة|Ramy Rabia|||||!DQ|30
بدر بانون|Badr Banoun|||||!4D|30
إمام عاشور|Emam Ashour|MID|84|261742|egypt|!DEQ|30|إمام عاشور متولي عبد الغني
جونيور أغوغو|Junior Agogo|||||/E|30|مانويل أغوغو|مانويل جونيور أغوغو
عبد الإله العمري|Abdulelah Al-Amri|||||IJ|30|عبدالاله العمرى
برينس تاغو|Prince Tagoe|||||/J|30|البرنس تاغو|برنس تاغو
أفونسو ألفيس|Afonso Alves|||||R~|30
كارلوس بيوسيلي|Carlos Peucelle|||||S~|30
خوسيه سانفيليبو|José Sanfilippo|||||S~|30
أولريش راميه|Ulrich Ramé|||||-T|30
سيرجيو بيرتوني|Sergio Bertoni|||||=V|30
ديتر آيلتس|Dieter Eilts|||||-W|30
شوبرت غامبيتا|Schubert Gambetta|||||2=~|30
أيمن المثلوثي|Aymen Mathlouthi|||||!6|30
راضي الجعايدي|Radhi Jaïdi|||||6_|30
ديلي أيينوغبا|Dele Aiyenugba|||||!9|30
سامي أدجي|Sammy Adjei|||||!/|30
هاريسون أفول|Harrison Afful|||||!/|30
ستيفانو سورينتينو|Stefano Sorrentino|GK|72|49031|seriea||30
ميغيل بارديزا|Miguel Pardeza|||||Ua|29
خوسيه لويس كامينيرو|José Luis Caminero|||||Uac|29
خافيير بالبوا|Javier Balboa|||||Aa|29
موتيو أديبوجو|Mutiu Adepoju|||||9J_a|29
لوري كننغهام|Laurie Cunningham|||||Xafv|29
غويو بينيتو|Goyo Benito|||||Ua|29|جريجوريو بينيتو|غريغوريو بينيتو روبيو
خوسيه مانويل أوتشوتورينا|José Manuel Ochotorena|||||Uae|29
سيزار ألفاريز|César Rodríguez Álvarez|||||Ub|29
مارك كروساس|Marc Crosas|||||Ubw|29
جوسيب فوستي|Josep Maria Fusté|||||-Ub|29
كيكو|Kiko|||||Uc|29
إزاسيو كاليخا|Isacio Calleja|||||-Uc|29
سانتياغو دينيا|Santi Denia|||||Uc|29
إنريكي كولار|Enrique Collar|||||Uce|29|إنريكي كولار مونتيروبيو
آرثر فيرميرين|Arthur Vermeeren|||||0c|29
إديلاردو رودريغيز|Adelardo Rodríguez|||||Uc|29
كاتا دياز|Cata Díaz|||||Sc|29
ديميس نيكولايديس|Demis Nikolaidis|||||-Wc|29
روبرتو خيمينيز غاغو|Roberto Jiménez Gago|||||AUc|29|روبيرتو خيمينيز غاغو
خافيير إروريتا|Javier Irureta|||||Uc|29
العربي بن مبارك|Larbi Benbarek|||||Tcv|29|العربي أو مبارك
غيدو بيزارو|Guido Pizarro|||||Sd|29|جويدو بيزارو
ريناتو|Renato Dirnei Florêncio|||||Rd~|29
إيفان يوريتش|Ivan Jurić|||||1d|29
ألدو دوتشر|Aldo Duscher|||||Sd|29
أوديسياس فلاكوديموس|Odysseas Vlachodimos|||||Adm|29
ألبرت سامبي لوكونغا|Albert Sambi Lokonga|||||0di|29
فاس ويلكيس|Faas Wilkes|||||Zep|29
فكتور أريستيزابال|Víctor Aristizábal|||||3e~|29|فيكتور اريستيزابال
إميليانو موريتي|Emiliano Moretti|||||Ven|29|إيميليانو موريتي
جيم لايتون|Jim Leighton|||||fi|29
داني غوثري|Danny Guthrie|||||Xfhm|29
تومي تايلور|Tommy Taylor|||||Xf|29
آيدن_هيفن|Ayden Heaven|||||Xfi|29
ألكس ستيبني|Alex Stepney|||||*Xfj|29|اليكس ستيبنى
جوستين فاشانو|Justin Fashanu|||||Xgm|29
بيتر ريد|Peter Reid|||||Xgl|29
داريوس فازيل|Darius Vassell|||||Xg|29
ساندر ويسترفيلد|Sander Westerveld|||||Zhl|29|ساندريه ويسترفيلد
بول كونشيسكي|Paul Konchesky|||||Xhk|29
ديفيد نغوغ|David Ngog|||||Thu|29
راي كينيدي|Ray Kennedy|||||*Xhi|29
تيري مكديرموت|Terry McDermott|||||*Xhm|29
دانييلي باديلي|Daniele Padelli|||||Vhp|29
ريمي غارد|Rémi Garde|||||Tiw|29
بابي دجيلوبودجي|Papy Djilobodji|||||7j|29|بابيس ميسون دجيلوبودجي
غرام لو سو|Graeme Le Saux|||||Xj|29
إد دي غوي|Ed de Goey|||||Zj|29
ماريو ميلشيوت|Mario Melchiot|||||Zjy|29|Mario Melchiot
كريس سوتون|Chris Sutton|||||Xj|29
ميلنكو أسيموفيتش|Milenko Aćimović|||||Jk|29
تيمو تاينيو|Teemu Tainio|||||ky|29
جورج-كيفين نكودو|Georges-Kévin Nkoudou|||||+Tkvx|29
واين روتلديج|Wayne Routledge|||||Xkm|29
ساندرو رانييري|Sandro Raniere|||||Rk|29|ساندرو
جيمس بيتي|James Beattie|||||Xl|29
نايجل مارتين|Nigel Martyn|||||Xl|29
فاكوندو فيرايرا|Facundo Ferreyra|||||ASm|29
ماركو ماركيوني|Marco Marchionni|||||Vn|29|ماركو مارتشيوني
أوليفير كابو|Olivier Kapo|||||Tnx|29
ماتيا كاساني|Mattia Cassani|||||Vn|29
فابيو بيكيا|Fabio Pecchia|||||Vnr|29
جوناثان زيبينا|Jonathan Zebina|||||Tnq|29|جونتهان زابينا
كريستيان مولينارو|Cristian Molinaro|||||Vn|29
أليساندرو بيرينديلي|Alessandro Birindelli|||||Vn|29
أوغو لوكاتيللي|Ugo Locatelli|||||=Vnp|29
نيفيو سكالا|Nevio Scala|||||*Vopq|29
جوناثان بيابياني|Jonathan Biabiany|||||Top|29
روبين سوسا|Rubén Sosa|||||2pt|29
كرياك سفورزا|Ciriaco Sforza|||||*ps|29
بنيامين طاهروفيتش|Benjamin Tahirović|||||qy|29
ليوناردو باليردي|Leonardo Balerdi|||||Sqtv|29
سيرجيو أوليفيرا|Sérgio Oliveira|||||BYqz|29
أنس صلاح الدين|Anass Salah-Eddine|||||4Zqy|29
خوسيه أنجيل فالديز|José Ángel Valdés|||||Uqz|29
ميكيلي أندريولو|Michele Andreolo|||||2=Vr|29|ميكيلى اندرولو
جيوزيبي كافانا|Giuseppe Cavanna|||||=Vr|29
مارفن دوتش|Marvin Ducksch|||||Wt|29
باتريك أووموييلا|Patrick Owomoyela|||||Wt|29
سيني مايولو|Senny Mayulu|||||*Tu|29
ريكاردو غوميش|Ricardo Gomes|||||ARu~|29|ريكاردو غوميز
بيغوي لوييندولا|Peguy Luyindula|||||Tuvw|29
رود فاني|Rod Fanni|||||Tv|29
جيريمي موريل|Jérémy Morel|||||vw|29
مورغان أمالفيتانو|Morgan Amalfitano|||||Tv|29
ويلسون أوروما|Wilson Oruma|||||9v|29
سيزار ديلغادو|César Delgado|||||Sw|29
رشيد غزال|Rachid Ghezzal|||||5wx|29
ماريو كولونا|Mário Coluna|||||*AYw|29
لامين غاساما|Lamine Gassama|||||7w|29
هنري بيديمو|Henri Bedimo|||||+w|29
نيقولا بوكريفاتش|Nikola Pokrivač|||||1x|29|نيكولا بوكريفاتش
فيليبور فاسوفيتش|Velibor Vasović|||||*y|29
زكريا لبيض|Zakaria Labyad|||||4y|29|زكرياء لبيض
بيت شريفرز|Piet Schrijvers|||||Zy|29
سيرغي يوران|Sergei Yuran|||||Az|29
كويم|Quim|||||AY|29
ريتشارد ريوس|Richard Ríos|||||3AJ|29
المهدي كارسيلا|Mehdi Carcela-González|||||04A|29
جون دوران|Jhon Durán|||||3ACI|29
تانجو جولاك|Tanju Çolak|||||BC|29|تانجو كولاك
أوتشي أوكيتشوكوو|Uche Okechukwu|||||9C_|29
فلافيو أمادو|Flávio Amado|FWD|88|u-flavio-amado.jpg|egypt|!D|29
أشرف داري|Achraf Dari|||||!4D|29
فخر الدين بن يوسف|Fakhreddine Ben Youssef|||||6FGK|29
عبد الله المعيوف|Abdullah Al-Mayouf|||||HJ|29|عبدالله المعيوف
عمر هوساوي|Omar Hawsawi|||||IJ|29
ويلسون دا سيلفا بياتسا|Wilson da Silva Piazza|||||=R|29
جونيلسون دا سوزا|Jenílson Ângelo de Souza|||||=R|29
كوتينيو|Coutinho|||||=R|29
مواسير باربوزا|Moacir Barbosa|||||R~|29
أدولفو زوميلزو|Adolfo Zumelzú|||||S~|29
أنخيل لابرونا|Ángel Amadeo labruna|||||S~|29
أغوستين ماركيسن|Agustín Marchesín|||||S~|29
أوسكار ألبرتو أورتيز|Oscar Ortiz|||||=S|29
هكتور انريكي|Héctor Enrique|||||=S|29|هيكتور انريكى
ماريو إيفاريستو|Mario Evaristo|||||S~|29
مانويل فيريرا|Manuel Ferreira|||||S~|29
ألدو أوليفييري|Aldo Olivieri|||||=V|29
فولفانغ رولف|Wolfgang Rolff|||||*W|29
يوهانز لور|Hannes Löhr|||||-W|29|يوهانز لوهر
ديتر هرتصوغ|Dieter Herzog|||||=W|29|ديتر هيرتسوج
أوسكار كوردوبا|Óscar Córdoba|||||3~|29
أحمد فرس|Ahmed Faras|||||4_|29|أحمد فراس
فامارا ديدهيو|Famara Diedhiou|||||7_|29
إيفي أمبروس|Efe Ambrose|||||9_|29
أمبرويس أيونغو|Ambroise Oyongo|||||+_|29
كريستيان باسوغوغ|Christian Bassogog|||||+_|29
خوانيتو|Juanito|||||Uac|28|خوان جوميز جونزاليس
ريكاردو غاليغو|Ricardo Gallego|||||Ua|28
ريكاردو روكا|Ricardo Rocha|||||=Ra|28
فلافيو كونسيساو|Flávio Conceição|||||*BRat~|28
بيدرو مونيتيس|Pedro Munitis|||||*Ua|28
فرانسيسكو بافون|Francisco Pavón|||||*Ua|28
كارلوس ديوغو|Carlos Diogo|||||2a|28
روبن يانيز|Rubén Yáñez|||||*Ua|28
ميغيل غوتيريز|Miguel Gutiérrez|||||Uar|28
أوسكار غارسيا|Óscar García Junyent|||||Ube|28
هوغو سوتيل|Hugo Sotil|||||b~|28|هوغو أليخاندرو سوتيل يرين
ميغويلي|Migueli|||||Ub|28
سالفادور سادورني|Salvador Sadurní|||||-Ub|28
خوسيه رامون أليكزانكو|José Ramón Alexanko|||||*Ub|28
خافيير أوروتيكويتشيا|Javier Urruticoechea|||||Ub|28
خوان مانويل أسينسي|Juan Manuel Asensi|||||Ub|28
أرييل إيباغازا|Ariel Ibagaza|||||Sc|28
جوشوا غيلافوغي|Josuha Guilavogui|||||Tc|28
دييغو ألونسو|Diego Alonso|||||2ce|28
مانيو ديل مورال|Manuel del Moral|||||Ucd|28
خوسيه فرانسيسكو مولينا|José Francisco Molina|||||Uce|28
خواكين بيرو|Joaquín Peiró|||||*Ucpq|28
لويس إيسلاس|Luis Islas|||||=Sc~|28
صموئيل لينو|Samuel Lino|||||Rce|28|سامويل لينو
ميستا|Mista|||||Uce|28
تيموثي كولودزيتشاك|Timothée Kolodziejczak|||||Tdw|28
عبد الله كونكو|Abdoulay Konko|||||Tdn|28|عبدالله كونكو
خوسيه كامبانيا|José Campaña|||||Udz|28
فيولا|Viola|||||=Re|28
برناردو كورادي|Bernardo Corradi|||||Vegp|28
ألبيرتو كوستا|Alberto Costa|||||Se|28|ألبيرتو فاكوندو كوستا
فكتور رويز|Víctor Ruiz|||||Uer|28|فيكتور رويز
توم لورنس|Tom Lawrence|||||fl|28
تونى دون|Tony Dunne|||||*f|28
فرانك ستابليتون|Frank Stapleton|||||fiy|28
دينيس فويلت|Dennis Viollet|||||Xf|28
زكي فرايرس|Zeki Fryers|||||fk|28
برين كيد|Brian Kidd|||||*Xfgil|28
داني ميلز|Danny Mills|||||Xg|28
جمال عبدون|Djamel Abdoun|||||5g|28
ستيوارت تايلور|Stuart Taylor|||||Xgi|28
فرنسيس لي|Francis Lee|||||Xg|28|فرانسيس لى
عيسى كابوري|Issa Kaboré|||||Ag|28|ايسا كابور
أويفيند ليونهاردسين|Øyvind Leonhardsen|||||hk|28
كريس كيركلاند|Chris Kirkland|||||Xh|28
جوي جونز|Joey Jones|||||*hj|28
ديفيد نوغينت|David Nugent|||||Xh|28
ايغور بيسكان|Igor Bišćan|||||*1h|28
ريان بريوستر|Rhian Brewster|||||*Xh|28
جيف ريني أديلايد|Jeff Reine-Adélaïde|||||Tiw|28|چيف رين اديلايد
رامي شعبان|Rami Shaaban|||||Ei|28
جون ينسن|John Jensen|||||-i|28
نونو تافاريس|Nuno Tavares|||||AYi|28|نونو تايڤاريس
طومي دوكيرتي|Tommy Docherty|||||ij|28|تومى دوكيرتى|طوماس هندرسون دوكيرتي
إمرسون توما|Emerson Thome|||||ARj|28
بيتر أوسغود|Peter Osgood|||||Xj|28
سيري دي|Serey Dié|||||8_j|28
كيرنان ديوسبري هال|Kiernan Dewsbury-Hall|||||Xjl|28
ستيفن كار|Stephen Carr|||||km|28
تيموتي أتوبا|Timothée Atouba|||||+_ky|28|تيموثي أتوبا
برونو أوفيني|Bruno Uvini|||||Rkr|28
فيليبي ماتيوني|Felipe Mattioni|||||Rlo|28
بيتر ويث|Peter Withe|||||*Xm|28
لي بوير|Lee Bowyer|||||Xm|28
لويد كيلي|Lloyd Kelly|||||Xmn|28
جاكي ميلبورن|Jackie Milburn|||||Xm|28
إيمانويل ريفيير|Emmanuel Rivière|||||Tmx|28
ماريو فارلين|Mario Varglien|||||=Vn|28
جيانلوكا لابادولا|Gianluca Lapadula|||||Vnr|28
فيديريكو بيلوسو|Federico Peluso|||||Vn|28
ماتياس سلفستر|Matías Silvestre|||||Sop|28|ماتياس سيلفيسترى
فرانكو تانكريدي|Franco Tancredi|||||Voq|28
توماس هيلفيغ|Thomas Helveg|||||*op|28
روربيتو موسي|Roberto Mussi|||||*Vo|28
فرناندو دي نابولي|Fernando De Napoli|||||*Vor|28|فيرناندو دي نابولي
بيير وومي|Pierre Womé|||||+_pq|28
ماريو بيرتيني|Mario Bertini|||||Vp|28
هارالد نيلسن|Harald Nielsen|||||pr|28
محمد كالون|Mohamed Kallon|||||HJpx|28
فرانكو سلفادجي|Franco Selvaggi|||||=Vpq|28
أتيليو ديماريا|Attilio Demaría|||||=SVp|28
أريستيدي غوارنيري|Aristide Guarneri|||||*-Vpr|28|أريستايد غوارنيري
أرماندو كاستيلاتزي|Armando Castellazzi|||||=Vp|28
جامبييرو ماريني|Gianpiero Marini|||||=Vp|28
يوناس ثيرن|Jonas Thern|||||Aqr|28
أوزيبيو دي فرانسيسكو|Eusebio Di Francesco|||||Vq|28|اوزيبيو دى فرانشيسكو
إرفين زوكانوفيتش|Ervin Zukanović|||||qr|28
ريناتو غاوتشو|Renato Gaúcho|||||Rq~|28
فابيو ليفيراني|Fabio Liverani|||||Vr|28
كارل ماي|Karl Mai|||||=Ws|28
روديغر أبرامتسيك|Rüdiger Abramczik|||||BWt|28
فليمينغ بوفلسن|Flemming Povlsen|||||-t|28|فليمينغ بوفلسون
لارس ريكن|Lars Ricken|||||*Wt|28
لوكاس شوفالييه|Lucas Chevalier|||||*Tu|28
دانييل برافو|Daniel Bravo|||||-Tuvwx|28
سياكا تييني|Siaka Tiéné|||||8_u|28|ساباكا تينيه|سياكا تيين
فؤاد قادير|Foued Kadir|||||5v|28|فؤاد قادر
سليمان دياوارا|Souleymane Diawara|||||7v|28
مامادو نيانغ|Mamadou Niang Babacar Ndiaye|||||7Cv|28
فاليري جيرماين|Valère Germain|||||Tvx|28
باولو سيزار كاجو|Paulo César Caju|||||=Rv|28
ياسين بنزية|Yassine Benzia|||||5w|28
لقمان هارونا|Lukman Haruna|||||9x|28
باسكال فيندونو|Pascal Feindouno|||||Ix|28
إلدرسون إتشيجيلي|Elderson Echiéjilé|||||9_x|28
يوسف آيت بن ناصر|Youssef Aït Bennasser|||||4x|28
إيفان كافاليرو|Ivan Cavaleiro|||||AYx|28
بريان روي|Bryan Roy|||||Zy|28
جون بوسمان|John Bosman|||||-Zy|28
ستييبان توماس|Stjepan Tomas|||||1BC|28
إدير دي اسيس|Éder Aleixo|||||CR|28|إدير|إيدير أليكسو دي أسيس
مبوانا ساماتا|Mbwana Samatta|||||!C|28
علي معلول|Ali Maâloul|||||!6D|28
محمود كهربا|Mahmoud Kahraba|FWD|80|219740|africa:72,egypt|!DEJNQ|28|محمود كهربا نيني|محمود عبد المنعم سليمان
عمرو وردة|Amr Warda|||||DLQ|28
عبد الله السعيد|Abdallah El Said|MID|88|197300|egypt|!DEFGQ|28|عبدالله السعيد
علي جبر|Ali Gabr|||||!EFGLQ|28
دييغو رولان|Diego Rolán|||||2G|28
مروان دا كوستا|Manuel da Costa|||||4J|28|مانويل دا كوستا
أندرسون بولغا|Ânderson Polga|||||=R|28
كارلوس جوزيه كاستشيلو|Castilho|||||=R|28|كارلوس خوسيه كاستيو
هكتور بالي|Héctor Baley|||||=S|28|هيكتور بالى
خوسيه مانويل مورينو|José Manuel Moreno|||||S~|28
نيستور كلوسن|Néstor Clausen|||||=S|28
ليونيل شاربونييه|Lionel Charbonnier|||||=T|28
سيفيرينو ريخا|Severino Reija|||||-U|28
جاكومو بولغاريلي|Giacomo Bulgarelli|||||-V|28|جياكومو بولغاريلي
رون فلاورز|Ron Flowers|||||=X|28
أنخيل رومانو|Ángel Romano|||||2~|28
لاديسلاو مازوركيفيتش|Ladislao Mazurkiewicz|||||2~|28
فكتور رودريغيز أندراديه|Víctor Rodríguez Andrade|||||2=~|28|فيكتور رودريجيز اندراديه
بغداد بونجاح|Baghdad Bounedjah|||||5_|28
كريم حقي|Karim Haggui|||||6_|28|كريم حڨي
سيلفان غبوهوو|Sylvain Gbohouo|||||!8_|28
إيكيتشوكوو أوتشي|Ikechukwu Uche|||||9_|28
جورج ماندجيك|Georges Mandjeck|||||+_|28
كولينز فاي|Collins Fai|||||+_|28
ديان بيتكوفيتش|Dejan Petković|||||Jad|27|ديچان پيتكوڤيك
خافيير بورتيو|Javier García Portillo|||||*Ua|27
ميغيل أنخيل غونزاليس|Miguel Ángel González Suárez|||||Ua|27
ماركوس ألونسو إيماز|Marquitos|||||*Ua|27
لويس ريغيرو|Luis Regueiro|||||Ua|27
خوليو ألبرتو مورينو|Julio Alberto|||||Ubc|27
روبرتو فيرنانديز|Robert Fernández|||||Ube|27
غاي أسولين|Gai Assulin|||||bg|27
أدريان برنابي|Adrián Bernabé|||||Ubg|27
بيريكو ألونسو|Periko Alonso|||||Ub|27
فيليسيانو ريفيلا|Feliciano Rivilla|||||-Uc|27
لويس أمارانتو بيريا|Luis Amaranto Perea|||||3c|27
لوسيانو غاليتي|Luciano Galletti|||||Scr|27
غويليرمي سيكويرا|Guilherme Siqueira|||||ARcep|27
أليمايو|Alemão|||||Rcr~|27
رافاييل سانتوس بوري|Rafael Santos Borré|||||3c|27
داريو سيلفا|Darío Silva|||||2d|27
توم دي مول|Tom De Mul|||||0dy|27
ماريانو فيريرا فيليو|Mariano Ferreira Filho|||||BRd|27
ألفارو فرنانديز|Álvaro Fernández|||||Udx|27
فاسيليوس تسارتاس|Vasilis Tsiartas|||||-d|27
دانييل كاريسو|Daniel Carriço|||||Yd|27|دانييل كاريكو
سيباستيان كورشيا|Sébastien Corchia|||||ATd|27
ساليف كيتا|Salif Keïta|||||ev|27
فابيان إستويانوف|Fabián Estoyanoff|||||2Ie|27
برونو زوكوليني|Bruno Zuculini|||||Seg|27
ماركو كانيرا|Marco Caneira|||||AYep|27
مارك بوسنيتش|Mark Bosnich|||||fj|27
أرنولد موهرن|Arnold Mühren|||||*-Zfy|27
نيل ويب|Neil Webb|||||Xf|27
ديون دبلن|Dion Dublin|||||Xf|27
مايكل تارنات|Michael Tarnat|||||*Wgs|27
مايكل جونسون|Michael Johnson|||||Xgl|27
بول بوسفيلت|Paul Bosvelt|||||Zg|27
مارتون فولوب|Márton Fülöp|||||gk|27
عثمان دابو|Ousmane Dabo|||||Tgpx|27
جيورجى كينكلادز|Georgi Kinkladze|||||gy|27
فارا وليمز|Fara Williams|||||Xhl|27|فارا ويليامز
مارك لورنسون|Mark Lawrenson|||||*Xh|27|مارك لاورينسون
فيل تومبسون|Phil Thompson|||||*Xh|27
سامي لي|Sammy Lee|||||*Xh|27
دينيسي سوندرز|Dean Saunders|||||ABh|27
جيري بيرن|Gerry Byrne|||||=Xh|27
كيني سانسوم|Kenny Sansom|||||Xilm|27
تيد دريك|Ted Drake|||||Xi|27
إسحاق هايدن|Isaac Hayden|||||Xim|27
بول ميرسون|Paul Merson|||||Xi|27
ستيڤ بولد|Steve Bould|||||Xi|27
ستان مورتنسن|Stan Mortensen|||||Xi|27
لويس هال|Lewis Hall|||||Xjm|27
ألان مولري|Alan Mullery|||||Xk|27
ريكاردو فيا|Ricardo Villa|||||=Sk|27
ديستيني أودوجي|Destiny Udogie|||||Vk|27
ماتيوس فرنانديز|Mateus Fernandes|||||Yk|27
جاراد برانثويت|Jarrad Branthwaite|||||Xl|27|چاراد برانثوايت
ديفيد باتي|David Batty|||||Xm|27
نيكوس دابيزاس|Nikos Dabizas|||||-m|27
ماتيو بريغي|Matteo Brighi|||||Vnq|27
فابيان كاريني|Fabián Carini|||||2np|27
داريو نيزيفيتش|Dario Knežević|||||1n|27|Dario Knežević
جانكارلو برشلينو|Giancarlo Bercellino|||||-Vn|27|جيانكارلو برسيلينو
روبيرتو أنزولين|Roberto Anzolin|||||Vn|27
آندريه كروز|André Cruz|||||Ror~|27
دينو ساني|Dino Sani|||||*=Ro|27
هربرت كيلبن|Herbert Kilpin|||||op|27|هيربرت كيلبن
فلافيو روما|Flavio Roma|||||Vox|27
إبراهيم با|Ibrahim Ba|||||Tov|27
أنطونيو فالنتين أنجليلو|Antonio Valentín Angelillo|||||SVopq~|27
حسين خرجة|Houssine Kharja|||||4pqu|27
إسحاق بلفضيل|Ishak Belfodil|||||5pw|27|عشق بالفضيل
جانر إركين|Caner Erkin|||||BCp|27|كانر إيركين
كارلوس أوقستو|Carlos Augusto|||||Rp|27|كارلوس اوجوستو زوپولاتو نيڤيس
ازيكويل سشيلوتو|Ezequiel Schelotto|||||Vp|27
خليلو فاديغا|Khalilou Fadiga|||||7p|27
جيريمي بريتشيت|Jérémie Bréchet|||||Tpw|27
ستيفانو أوكاكا|Stefano Okaka|||||Vq|27
جياكومو لوسي|Giacomo Losi|||||Vq|27
جيرمان دينيس|Germán Denis|||||Sr|27
عمر القادوري|Omar El Kaddouri|||||4r|27
جياندومينيكو ميستو|Giandomenico Mesto|||||Vr|27|جياندومينيك ميستو
أندرياس غورليتز|Andreas Görlitz|||||Ws|27
يوب كابيلمان|Jupp Kapellmann|||||*=Ws|27
برونو لاباديا|Bruno Labbadia|||||Ws|27
راينهارت ليبودا|Reinhard Libuda|||||Wt|27
أنطوني موديست|Anthony Modeste|||||!DTt|27|انطونى
ميكا غوتس|Mika Godts|||||0uy|27
جان بيير آدامز|Jean-Pierre Adams|||||Tu|27|جان بيير ادمز
عبد الله مييته|Abdoulaye Méïté|||||8v|27|عبدالله مييته
فيدران رونجي|Vedran Runje|||||1v|27|Vedran Runje
فيرنانداو|Fernandão|||||Rv|27|فرنانداو|فيرناندو داكوستا
إريك ديفلاندر|Éric Deflandre|||||0w|27
يفون دويس|Yvon Douis|||||Tx|27
ويم سوربيير|Wim Suurbier|||||*Zxy|27
جان لو إيتوري|Jean-Luc Ettori|||||Tx|27
جوي ديدوليكا|Joey Didulica|||||1y|27
ستيفن فيتوريا|Steven Vitória|||||Az|27|ستيڤين ڤيتوريا
نبيل غيلاس|Nabil Ghilas|||||5z|27
جوزيه أغواس|José Águas|||||*AY|27|خوسيه اجواس
مانويل بينتو|Manuel Bento|||||AY|27
مصطفى محمد|Mostafa Mohamed|||||BEQ|27
يحيى عطية الله|Yahia Attiyat Allah|||||!4D|27|عطية الله|يحيى عطية الله الإدريسي
عمرو زكي|Amr Zaki|FWD|86|169770|africa:80,egypt|EMNQ_|27|عمرو حسن زكى
ياسر إبراهيم|Yasser Ibrahim|||||!EOQ|27
طارق حامد|Tarek Hamed|MID|85|222134|africa:78,egypt|EJOQ|27
أنفيلوجينو غواريزي|Anfilogino Guarisi|||||=RV|27
زيتتي|Zetti|||||=R|27
فرايشا|Friaça|||||R~|27
مارسيل بوردون|Marcelo Bordon|||||R~|27
أدولفو بيديرنيرا|Adolfo Pedernera|||||S~|27
فيرناندو باتيرنوستر|Fernando Paternoster|||||S~|27
دانييل كيلر|Daniel Killer|||||=S|27
كارلوس لابيترا|Carlos Lapetra|||||-U|27
فولفغانغ كليف|Wolfgang Kleff|||||-=W|27
فريتس لاباند|Fritz Laband|||||=W|27
هربرت إرهارت|Herbert Erhard|||||=W|27
جوزيف بوسيبال|Josef Posipal|||||=W|27
ريكارد هيرمان|Richard Herrmann|||||=W|27
بيرنهارد كلودت|Bernhard Klodt|||||=W|27
بيري فان أريل|Berry van Aerle|||||*-Z|27
خوان كاستيلو|Juan Guillermo Castillo|||||2~|27
خوليو بيريز|Julio Pérez|||||2=|27
أوزيبيو تيخيرا|Eusebio Tejera|||||2=|27
فرانسيلودو سانتوس|Francileudo Santos|||||6_|27|فرانسلويدو سانتوس|فرانسويلدو دوس سانتوس
جان دانيال أكبا أكبرو|Jean-Daniel Akpa Akpro|||||8_|27
جيريمي بوجا|Jérémie Boga|||||8_|27
عثمان فييرا|Ousmane Viera|||||8_|27
بيتر روفاي|Peter Rufai|||||9_|27
ويلفريد أغبونافباري|Wilfred Agbonavbare|||||9_|27
أوغوستين إيغوافون|Augustine Eguavoen|||||9_|27
أزوبيكي إيغويكوي|Azubuike Egwuekwe|||||9_|27
مايكل نغادو نغادجوي|Michael Ngadeu-Ngadjui|||||+_|27
جاك سونغو|Jacques Songo o|||||+_|27
دافيد سوريا|David Soria|||||Uad|26
لوسيان مولر|Lucien Muller|||||Tab|26
لويس مولوني|Luis Molowny|||||*Ua|26
رامون غروسو|Ramón Grosso|||||*Uac|26
مانويل فيلاسكيز|Manuel Velázquez|||||*Ua|26
دانييل أوباري|Daniel Opare|||||/az|26
إيستفان نيرس|István Nyers|||||Tbpq|26
غاليغو|Gallego|||||-Ubd|26
فابيو روتشيمباك|Fábio Rochemback|||||Rb|26
خوان خوسيه نوغيس|Juan José Nogués|||||Ub|26
خوان سيجارا|Joan Segarra|||||Ub|26
جوسيب مارتينيز|Josep Martínez|||||Ubp|26
روبن أوليفيرا|Rubén Olivera|||||2cn|26
زي كاسترو|Zé Castro|||||Yc|26
أدولفو فالنسيا|Adolfo Valencia|||||3cs|26
ريكاردو لوبيز فيليبي|Ricardo|||||Ucf|26
خوسيه غاراتي|José Eulogio Gárate|||||Uc|26
خافي نافارو|Javi Navarro|||||Ude|26
أوناي نونيز|Unai Núñez|||||Ue|26
فرناندو مورينا|Fernando Morena|||||2e~|26
فورو|Voro|||||Ue|26
خوان فرانسيسكو غارسيا|Juanfran|||||Uey|26|خوان فران
ماريو ريغييرو|Mario Regueiro|||||2e|26|ماريو ريغيرو
أنتونيو بوتشاديس|Antonio Puchades|||||Ue|26
جوناثان غرينينغ|Jonathan Greening|||||*Xf|26
غاري بايلي|Gary Bailey|||||Xf|26
نايجل كلوف|Nigel Clough|||||Xgh|26
غيرت دي فليغر|Geert De Vlieger|||||0g|26
جيمي تراوري|Djimi Traoré|||||*hvx|26
ألان كينيدي|Alan Kennedy|||||*Xhm|26
فائق بلقيه|Faiq Bolkiah|||||ij|26
نيلسون فيفاس|Nelson Vivas|||||Sip|26
نيجيل وينتيربورن|Nigel Winterburn|||||Xi|26
ري بارلور|Ray Parlour|||||Xi|26
كليف باستين|Cliff Bastin|||||Xi|26
جورج إيستام|George Eastham|||||=Xim|26
فروده غرودوس|Frode Grodås|||||jk|26
شتيفن فرويند|Steffen Freund|||||*-Wkt|26
تيم شيروود|Tim Sherwood|||||Xk|26
بين غودفري|Ben Godfrey|||||Xl|26
غاري ستيفنز|Gary Stevens|||||Xl|26
غافن مكان|Gavin McCann|||||Xl|26
هنري أونيكورو|Henry Onyekuru|||||9Bl|26
جيوليانو سارتى|Giuliano Sarti|||||*Vnp|26
فرانتشيسكو موريني|Francesco Morini|||||Vn|26
كارلو تشيريزولي|Carlo Ceresoli|||||=Vnp|26
ماريو جينتا|Mario Genta|||||=Vn|26
إرنستو كاستانو|Ernesto Castano|||||-Vn|26|إرنيستو كاستانو
لويجي راديشي|Luigi Radice|||||*Vo|26
سيموني فيردي|Simone Verdi|||||Vor|26
ماكس تونيتو|Max Tonetto|||||Voq|26
جيوفاني لوديتي|Giovanni Lodetti|||||*-Vo|26|جوفانى لوديتى
فرانشيسكو انتونيولي|Francesco Antonioli|||||Voq|26
بييترو أركاري|Pietro Arcari|||||=or|26
سيباستيانو روسي|Sebastiano Rossi|||||*Vo|26|سيباستينو روسي
ياسين عدلي|Yacine Adli|||||Tou|26
كريستيان كوامي|Christian Kouamé|||||8_p|26|كريستيان كوام
زومانا كامارا|Zoumana Camara|||||Tpuv|26
هورست زايمانياك|Horst Szymaniak|||||*Wp|26
إيغور شاليموف|Igor Shalimov|||||pr|26
إيفان بيليتزولي|Ivan Pelizzoli|||||Vq|26
فيتورينو أنتونيس|Vitorino Antunes|||||Yq|26
صالح أوتشان|Salih Uçan|||||Cq|26
رودريغو مورا|Rodrigo Mora|||||Yqz|26
غويدو ماسيتي|Guido Masetti|||||=Vq|26
سيباستيانو نيلا|Sebastiano Nela|||||Vqr|26
ماركو كاسيتي|Marco Cassetti|||||Vq|26
جوسيب رادوشيفيتش|Josip Radošević|||||1r|26
هانس بفلوغلر|Hans Pflügler|||||=Ws|26
كارل ديل هاي|Karl Del Haye|||||-Ws|26
يورغ هاينريخ|Jörg Heinrich|||||*Wt|26
هينريش كوياتكوسكي|Heinz Kwiatkowski|||||=Wt|26
كيس كيست|Kees Kist|||||Zu|26
غابرييل كالديرون|Gabriel Calderón|||||Su|26|الارجنتيني كالديرون
كاميل أبيلي|Camille Abily|||||Tuw|26
ماثيو بودمر|Mathieu Bodmer|||||Tuw|26
لويز فيليبي|Luiz Felipe Ramos Marchi|||||JVv|26
صابر خليفة|Saber Khelifa|||||6v|26
إدورادو بريزو|Eduardo Berizzo|||||Sv|26
جان جاك مارسيل|Jean-Jacques Marcel|||||Tv|26
جان مارك فيريري|Jean-Marc Ferreri|||||*-Tv|26
جوزيف-ديزيريه جوب|Joseph-Désiré Job|||||+J_w|26|جوزيف جوب
إيدرسون هونوراتو كامبوس|Ederson Honorato Campos|||||Rw|26|إديرسون|إديرسون هونوراتو كامبوس
روبيرتو كاباناس|Roberto Cabañas|||||w~|26
كينيث فيرمير|Kenneth Vermeer|||||Zy|26
ريكاردو فان ريهاين|Ricardo van Rhijn|||||Zy|26
ستيفان ديمول|Stéphane Demol|||||0z|26|ستيفان أوغست إرنست ديمول
دومينيغوس|Domingos Paciência|||||Yz|26
شيدوزي أوازيم|Chidozie Awaziem|||||9z|26
تيرون إيبوهي|Tyronne Ebuehi|||||9A|26
غاستون تاومنت|Gaston Taument|||||AZ|26
مبو مبينزا|Mbo Mpenza|||||0B|26
جوليانو دي باولا|Giuliano|||||CIR|26|جوليانو فيكتور دي باولا
محمد هاني|Mohamed Hany|||||!DQ|26
محمد عبد الشافي|Mohamed Abdel-Shafy|DEF|85|212088|africa:76,egypt|ENQ_|26|محمد عبدالشافى
رزاق أوموتويوسي|Razak Omotoyossi|||||9EI|26|رزاق أوموتويوزي
صلاح الدين بصير|Salaheddine Bassir|||||4H|26
حمدي فتحي|Hamdi Fathi|||||!NQ|26
زي ماريا|Zé Maria|||||=R|26
فابيو|Fábio|||||R~|26
خوسيه دانييل فالنسيا|José Daniel Valencia|||||=S|26
أوسكار كاري|Oscar Garré|||||=S|26
خوان إيفاريستو|Juan Evaristo|||||S~|26
مارسيلو تروبياني|Marcelo Trobbiani|||||=S|26
بيدرو باسكولي|Pedro Pasculli|||||=S|26
فيليب بيرغيرو|Philippe Bergerôo|||||-T|26
جوزيبي دوسينا|Giuseppe Dossena|||||=V|26
هيلموت كريمرز|Helmut Kremers|||||=W|26
ديتمار ياكوبس|Ditmar Jakobs|||||*W|26
كريس وودز|Chris Woods|||||*X|26
دينيس أودوي|Denis Odoi|||||/0|26
وليام مارتينيز|William Martínez|||||2=~|26
اندريس مزالي|Andrés Mazali|||||2~|26
ميغيل كابوتشيني|Miguel Capuccini|||||2=|26
ماتياس غونزاليز|Matías González|||||2=|26
دومينغو تيخيرا|Domingo Tejera|||||2=~|26
إنابيل باز|Aníbal Paz|||||2=~|26
صيام بن يوسف|Syam Ben Youssef|||||!6|26
ساليو سيس|Saliou Ciss|||||7_|26
غودفري أوبوابونا|Godfrey Oboabona|||||9_|26
لويس غارسيا فيرنانديز|Luis García Fernández|||||Ua|25
خوان أنتونيو سنيور|Juan Antonio Señor|||||Ua|25
إنزو زيدان|Enzo Zidane|||||Uan|25|إنزو فرنانديز
باهينيو|Pahiño|||||Ua|25
فكتور سانشيز|Víctor Sánchez|||||*Ua|25|فيكتور سانشيز
خوسيه رودريغيز مارتينيز|José Rodríguez Martínez|||||BUa|25
ألبيرتو بوينو|Alberto Bueno|||||Uaz|25
روبين سوبرينو|Rubén Sobrino|||||Uaeg|25
أنطونيو ماسيدا|Antonio Maceda|||||Ua|25
خوسيه أراكيستاين|José Araquistáin|||||*Ua|25
هينينج ينسن|Henning Jensen|||||ay|25|هينينج جنسن
لويس كاريراس|Lluís Carreras|||||Ubc|25
خيسوس غاراي|Jesús Garay|||||Ub|25
كيريسون|Keirrison|||||ARb|25
جيوفاني سيلفا دي أوليفيرا|Giovanni Silva de Oliveira|||||HRb~|25
ميغيل رينا|Miguel Reina|||||Ubc|25
روبرتو بونانو|Roberto Bonano|||||Sb|25
مارتي فينتولرا|Martí Ventolrà|||||Ubd|25
كونراد دي لا فيوينت|Konrad de la Fuente|||||bv|25
أبيل ريسينو|Abel Resino|||||Uc|25
بيير كوندي|Pierre Kunde|||||+c|25
خوسيه ماري|José Mari|||||Ucdo|25
خوان كارلوس أغيليرا|Carlos Aguilera|||||Uc|25
ميركو فوتافا|Miroslav Votava|||||-Wct|25
سلفادور باييستا|Salva Ballesta|||||Ucde|25
خافيير شيفانتون|Ernesto Javier Chevantón|||||2dx|25
خوسيمار|Josimar|||||Rd~|25
طارق أوليدة|Tarik Oulida|||||*Zdy|25|طارق اوليدا
لوكا تشيغاريني|Luca Cigarini|||||Vdr|25|لوكا كيغاريني
ألان روتش|Alain Roche|||||Teuv|25
فريدي فيسيلي|Frédéric Veseli|||||fg|25
صموئيل ماكلروي|Sammy McIlroy|||||fg|25
جون كونيلي|John Connelly|||||=Xf|25
مايك سمربي|Mike Summerbee|||||Xg|25
تريفور سنكلير|Trevor Sinclair|||||Xg|25
ميكائيل فرونتزيك|Michael Frontzeck|||||Wg|25
خوسيمي|Josemi|||||*Uh|25
سيمي اجاي|Semi Ajayi|||||9i|25
ألان سميث|Alan Smith|||||Xi|25
توني دوريغو|Tony Dorigo|||||Xj|25
حسام غالي|Hossam Ghaly|MID|88|u-hossam-ghaly.jpg|africa:79,egypt|!DIQ_k|25|حسام السيد غالي
جون كولينز|John Collins|||||lx|25
لورينت روبرت|Laurent Robert|||||ATmu|25|لورين روبير
أمدي فايي|Amdy Faye|||||7mx|25
لامين دياتا|Lamine Diatta|||||7mvw|25
بازومانا توريه|Bazoumana Touré|||||8m|25
غولييلمو ستينداردو|Guglielmo Stendardo|||||Vnr|25|غوغليلمو ستينداردو
لوتشيديو سنتيمنتي|Lucidio Sentimenti|||||Vn|25
جانكارلو ماروكي|Giancarlo Marocchi|||||Vn|25
ريناتو أولمي|Renato Olmi|||||=Vnp|25
بييرو باسيناتي|Pietro Pasinati|||||=Vo|25
ويلي أوباميانغ|Willy Aubameyang|||||ot|25
فاليريو فيوري|Valerio Fiori|||||*Vo|25
نامدي أودمادي|Nnamdi Oduamadi|||||9o|25|اودومادي
ألدو مالديرا|Aldo Maldera|||||Voq|25
فالنتين كاربوني|Valentín Carboni|||||Spv~|25
أومبرتو ماسكيو|Humberto Maschio|||||SVp~|25
فولفيو برنارديني|Fulvio Bernardini|||||Vpq|25|فولڤيو بيرناردينى
أرماندو بيتشي|Armando Picchi|||||*Vp|25
ليدو فييري|Lido Vieri|||||-Vp|25
بينيتو لورينزي|Benito Lorenzi|||||Vp|25
أندريا كارنيفالي|Andrea Carnevale|||||Vqr|25
ريكاردو فاتي|Ricardo Faty|||||7q|25
سيموني سكوفيت|Simone Scuffet|||||Vr|25
آدم وناس|Adam Ounas|||||5_r|25|آدم أوناس|آدم الوناس
إرالدو بيتشي|Eraldo Pecci|||||Vr|25
ماوريسيو بينيدا|Mauricio Pineda|||||Sr|25
لوكا بوتشي|Luca Bucci|||||Vr|25
هيربيرت تسيمرمان|Herbert Zimmermann|||||-Ws|25|هيربيرت زيمرمان
ألكسندر تسيكلر|Alexander Zickler|||||*Ws|25|الكساندريه تسيكلر
يان شلاودراف|Jan Schlaudraff|||||Ws|25
نوربرت إيدر|Norbert Eder|||||Ws|25|نوربرت ألبان إيدر
توم بيشوف|Tom Bischof|||||Ws|25
ساشا بوي|Sacha Boey|||||BTs|25|ساتشا بوى
هايكو هيرليتش|Heiko Herrlich|||||*Wt|25
ليوناردو دي ديوس سانتوس|Dedê|||||Rt|25
موري دياو|Mory Diaw|||||7_u|25
بارثلميو أوغبيتشي|Bartholomew Ogbeche|||||9u|25
سونيا بومباستور|Sonia Bompastor|||||Tuw|25
ميلان بيشيفاتش|Milan Biševac|||||uw|25
جيرار جانفيون|Gérard Janvion|||||Tu|25
أبل براغا|Abel Braga|||||Ru|25
فابيان مونزون|Luciano Fabián Monzón|||||Sw|25
إيمانويل مامانا|Emanuel Mammana|||||Sw|25
بابي شيخ ديوب|Pape Cheikh Diop|||||7w|25
مهدي زفان|Mehdi Zeffane|||||5_w|25
هوغو ايبارا|Hugo Ibarra|||||Sxz|25
خوسيه عمر باستوريزا|José Pastoriza|||||Sx|25
توني سيلفا|Tony Sylva|||||7x|25
هيلدر كوستا|Hélder Costa|||||Ax|25|هيلدير كوستا
جيل فان دام|Jelle Van Damme|||||0y|25
ستانلي مينزو|Stanley Menzo|||||Zy|25
ماركوس ليوناردو|Marcos Leonardo|||||AHRy|25
ماورو روزاليس|Mauro Rosales|||||Sy|25
فيرناندو تشالانا|Fernando Chalana|||||AY|25
أولا جون|Ola John|||||AZ|25
جوناثان رودريغيز|Jonathan Rodríguez|||||2A|25
داني نونكيو|Dany Nounkeu|||||+B|25
مروان محسن|Marwan Mohsen|FWD|70|211453|africa:64,egypt|!DFQ|25|الدون مروان|الظاهرة مروان
محمود حمدي الونش|Mahmoud Hamdy|||||EQ|25|محمود حمدى
هتان باهبري|Hattan Bahebri|||||HJ|25
محمد نور|Mohammed Noor|||||IJ|25
رزاك بيمبونغ|Razak Pimpong|||||/K|25
داريو|Dadá Maravilha|||||=R|25
إيفالدو ألفيز دي سانتا روزا|Edvaldo Alves de Santa Rosa|||||=R|25
جوناس إدواردو أمريكو|Jonas Eduardo Américo|||||=R|25
نيوتن دي سوردي|Nílton de Sordi|||||=R|25
ميغيل أوفييدو|Miguel Oviedo|||||=S|25
خوسيه بازوالدو|José Basualdo|||||S~|25
خوان بوتاسو|Juan Botasso|||||S~|25
روبن بانيانيني|Rubén Pagnanini|||||=S|25
ماريو بيتزيولو|Mario Pizziolo|||||=V|25
كاسبار ميميرنغ|Caspar Memering|||||-W|25
باول ميبوس|Paul Mebus|||||=W|25
أوليفر ريك|Oliver Reck|||||-W|25
أولي شتاين|Uli Stein|||||*W|25
أولريش بيسينجير|Ulrich Biesinger|||||=W|25
إيميليو ريكوبا|Emilio Recoba|||||2=~|25
كارلوس بورجوس|Carlos Borges|||||2~|25
روبين موران|Rubén Morán|||||2=|25
زويلو سالدومبيدي|Zoilo Saldombide|||||2=~|25
أنتونيو ألزامندي|Antonio Alzamendi|||||2~|25
محمد التيمومي|Mohamed Timoumi|||||!4|25
مهدي النفطي|Mehdi Nafti|||||6_|25
عبد الله سيك|Abdoulaye Seck|||||7_|25
يهفان ضيوف|Yehvann Diouf|||||7_|25
ماريو خيلا|Mario Gila|||||Uao|24
باتشين|Pachín|||||*Ua|24
ريكي|Riki|||||Uac|24
خوان أغويرو|Juan Bautista Agüero|||||*ad|24
سيرخيو سانتشيز أورتيغا|Sergio Sánchez Ortega|||||Uad|24|سيرجيو سانتشيز أورتيغا
ألبانو بيزاري|Albano Bizzarri|||||*Sa|24
ماركوس ألونسو بينيا|Marcos Alonso Peña|||||Uabc|24|ماركوس الونسو بينا
مانويل سانشيز مارتينيز|Manuel Sanchís Martínez|||||*Uab|24
بيدرو كنتريراس|Pedro Contreras|||||*Ua|24
خوليو سيزار بريتوس|Julio César Britos|||||2=a|24
فليكس سيسوماغا|Félix Sesúmaga|||||Ub|24
سيرجي كانوس|Sergi Canós|||||Ubeh|24
جيوفاني ديبيرسون ماوريسيو|Geovanni Deiberson Maurício|||||ARbg|24
ستيف أركيبالد|Steve Archibald|||||bk|24
روبرتو لوبيز إيفارتي|Roberto López Ufarte|||||Uc|24
ليفينيا|Leivinha|||||Rc|24
خوسيه لويس كابون|José Luis Capón|||||Uc|24|چوس لويس كاپون
هيريبيرتو هيريرا|Heriberto Herrera|||||Uc|24
خورخي أوتيرو|Jorge Otero|||||Uce|24
إلياس|Elias|||||Rc|24
إيميليانو فيلازكيز|Emiliano Velázquez|||||2c|24
باولو أسونساو|Paulo Assunção|||||Rcz|24|باولو أسونكاو
خوان أرزا|Juan Arza|||||Ud|24|چوان ارزا
فرانسيسكو خوسيه كامارازا|Francisco José Camarasa|||||Ue|24
دورلان بابون|Dorlan Pabón|||||3e|24
جيانيلي إيمبولا|Giannelli Imbula|||||Tevz|24
فرناندو كاسيراس|Fernando Cáceres|||||Se~|24
مايك فيلان|Mike Phelan|||||Xf|24
جيم براون|Jim Brown|||||fk|24
إيفور بروديس|Ivor Broadis|||||Xgm|24
جمال بلماضي|Djamel Belmadi|||||5Jguv|24
رونالد واتريوس|Ronald Waterreus|||||Zg|24|رونالد واتيريوس
نيكلاس ينسن|Niclas Jensen|||||gt|24
محمد آبو|Mohammed Abu|||||/g|24
تيم فلاورز|Tim Flowers|||||Xg|24
ستيف هايواي|Steve Heighway|||||*h|24|ستيڤ هيجواى
توماس سميث|Tommy Smith|||||*Xh|24
داميان بليسيس|Damien Plessis|||||Thw|24
ستيف نيكول|Steve Nicol|||||*h|24
كيفن شيدي|Kevin Sheedy|||||hlm|24
جو ميرسر|Joe Mercer|||||Xil|24
أنيتا أسانتي|Anita Asante|||||Xij|24
جوزفين هينينغ|Josephine Henning|||||Wiuw|24
عمر ريكيك|Omar Rekik|||||6i|24
ديف بيسانت|Dave Beasant|||||Xjkm|24
روي بنتلي|Roy Bentley|||||Xjm|24
Marco Palestra|Marco Palestra|||||Vj|24
موريس نورمان|Maurice Norman|||||Xk|24
ستيف هودج|Steve Hodge|||||Xk|24
إيان والكر|Ian Walker|||||Xk|24
جيورجيوس جيورجياديس|Giorgos Georgiadis|||||-m|24
روب لي|Rob Lee|||||Xm|24
سيرجيو بريو|Sergio Brio|||||*Vn|24
بييترو باولو فيرديس|Pietro Paolo Virdis|||||*Vno|24|فريديس
لويجي دي أغوستيني|Luigi De Agostini|||||Vnp|24
فابيان أونيل|Fabián O Neill|||||2n|24
جوزيبي فورينو|Giuseppe Furino|||||Vn|24
أنتونيلو كوتشوريدو|Antonello Cuccureddu|||||Vn|24|انتونيلو كوكوريدو
خوليو سيزار دا سلفا|Júlio César|||||*Rnt|24
تياغو ديجالو|Tiago Djaló|||||Ynz|24|تياجو دچالو
اتيليو لومباردو|Attilio Lombardo|||||*Vn|24
جيوفاني ستروبا|Giovanni Stroppa|||||Vo|24
أنجليو سورماني|Angelo Sormani|||||*Voqr|24
فابيو كودتشيني|Fabio Cudicini|||||*Voq|24|فابيو كوديتيشينى
مارك هاتيلي|Mark Hateley|||||Xox|24
فرانشيسكو مورييرو|Francesco Moriero|||||Vopqr|24
كارلو أنوفاتزي|Carlo Annovazzi|||||Vo|24
برونو كيزو|Bruno Chizzo|||||=Vo|24
پيدرو مانفريدينى|Pedro Manfredini|||||Spq~|24
أتيليو جيوفاني|Attilio Giovannini|||||Vp|24
غابي مودنغاي|Gaby Mudingayi|||||0p|24
سالفاتوري باني|Salvatore Bagni|||||Vpr|24
ساندرو بوبو|Sandro Puppo|||||pq|24
بريان سرقسطة|Bryan Zaragoza|||||Uqs|24
هيرفوي ميليتش|Hrvoje Milić|||||1r|24|هرڤوچ ميليك
جوزيبي سافولدي|Giuseppe Savoldi|||||Vr|24|جيوسيپ ساڤولدى
لوتشانو كاستيليني|Luciano Castellini|||||Vr|24
برونو جيوردانو|Bruno Giordano|||||Vr|24
هانس باير|Hans Bauer|||||=Ws|24
مانفريد بورغسمولر|Manfred Burgsmüller|||||Wt|24
كليمينت شانتوم|Clément Chantôme|||||Tu|24
بيرنار ميندي|Bernard Mendy|||||Tu|24
هومبيرتو كويلهو|Humberto Coelho|||||AYu|24
ويليام عياش|William Ayache|||||Tuv|24
جويل كامارغو|Joel Camargo|||||=Ru|24
دانييل زيريب|Daniel Xuereb|||||Tuvw|24|دانييل زويريب
جان كيفن أوغستين|Jean-Kévin Augustin|||||Tux|24
فيليب فيركرويس|Philippe Vercruysse|||||HITv|24
بريس دجا دجيدجي|Brice Dja Djédjé|||||8v|24|بريس دچا دچيدچ
فرانك ساوزى|Franck Sauzée|||||*Tvx|24
فريدريك بيكيون|Frédéric Piquionne|||||Twx|24
فرناندو مارسال|Fernando Marçal|||||ARw|24
إدغار سالي|Edgar Salli|||||+_x|24
ألبير روست|Albert Rust|||||-Tx|24|البرت روست
سليمان كامارا|Souleymane Camara|||||7x|24
روب ويتشجه|Rob Witschge|||||JZy|24|روب ويتستشج
فرناندو بيلوسكي|Fernando Belluschi|||||Sz|24|فرناندو بيلوتشي
ديرلى|Derlei|||||*ARz|24
أرتور جورج|Artur Jorge|||||AYz|24
جواو دومينيغوس بينتو|João Domingos Pinto|||||*Yz|24|خواو دومينيغوس بينتو
روي جورجي|Rui Jorge|||||Yz|24
خورخي بيرموديز|Jorge Bermúdez|||||3A|24
تاكيس فيساس|Takis Fyssas|||||-A|24
روي خورداو|Rui Jordão|||||AY|24
فاتح عقيل|Fatih Akyel|||||BC|24
إمره عاشق|Emre Aşık|||||BC|24|Emre Aşık|إيمري أسيك
أحمد سيد زيزو|Zizo|||||DEQ|24
شريف إكرامي|Sherif Ekramy|GK|78|u-sherif-ekramy.jpg|africa:70,egypt|!DQ|24
إبراهيم آيو|Rahim Ayew|||||/E|24|رحيم ايو|عبد الرحيم ايو
حمدي النقاز|Hamdi Nagguez|DEF|72|u-hamdi-nagguez.jpg|egypt|6E|24
علي لاجامي|Ali Lajami|||||HI|24
غوستافو كوييار|Gustavo Cuéllar|||||3H|24|جوستافو كيولار
عبد الإله المالكي|Abdulellah Al-Malki|||||HJ|24|عبدالاله المالكى
سامسون سياسيا|Samson Siasia|||||9H_|24
بيتي مارتينيز|Pity Martínez|||||IS|24|جونزالو نيكولاس مارتينيز
كريم حافظ|Karim Hafez|DEF|66|224198|africa|!Q|24
ماركو أنطونيو|Marco Antônio|||||=R|24
روبيرتو ميراندا|Roberto Miranda|||||=R|24
باور|Bauer|||||R~|24
جاير دا روسا بنتو|Jair da Rosa Pinto|||||R~|24
هكتور زيلادا|Héctor Zelada|||||=S|24|هيكتور زيلادا
سيرجيو عمر ألميرون|Sergio Omar Almirón|||||=S|24
هيرمينيو ماسانتونيو|Herminio Masantonio|||||S~|24
رامون موتيس|Ramón Muttis|||||S~|24
كارلوس دانيال تابيا|Carlos Daniel Tapia|||||=S|24
تيري تيسو|Thierry Tusseau|||||-T|24
رشيد مخلوفي|Rachid Mekhloufi|||||5T|24
بول جورجيس نتيب|Paul-Georges Ntep|||||+T|24
ماريو بيرازولو|Mario Perazzolo|||||=V|24
نوربيرت نيغبور|Norbert Nigbur|||||=W|24
غونتر هرمان|Günter Hermann|||||=W|24
بول شتاينر|Paul Steiner|||||=W|24
رينوس إسرائيل|Rinus Israël|||||*Z|24
خوان كارلوس كالفو|Juan Carlos Calvo|||||2=|24
أنجيل ميلونيو|Ángel Melogno|||||2=|24
بابلو فورلان|Pablo Forlán|||||2~|24
كارلوس أغيليرا|Carlos Aguilera|||||2~|24
خوان كارلوس غونزاليز|Juan Carlos González|||||2=|24
كارلوس ريولفو|Carlos Riolfo|||||2=|24
يحيى جبران|Yahya Jabrane|||||!4|24
أندي ديلور|Andy Delort|||||5_|24
زياد الجزيري|Ziad Jaziri|||||6_|24
جوهر المناري|Jawhar Mnari|||||6_|24
علي بومنيجل|Ali Boumnijel|||||6_|24
عادل الشاذلي|Adel Chedli|||||6_|24
سايوبا ماندي|Sayouba Mandé|||||8_|24
إسماعيل ديوماند|Ismaël Diomandé|||||8_|24
جوون أوشانيوا|Juwon Oshaniwa|||||9_|24
سليمانو حميدو|Hamidou|||||+_|24
دافيد أغانزو|David Aganzo|||||*Ua|23
إيفاريستو دي ماسيدو|Evaristo de Macedo|||||Rab|23
خوان هيلاريو ماريرو|Juan Marrero Pérez|||||Uabe|23
ماريانو غارسيا ريمون|Mariano García Remón|||||Ua|23
ميكيل لاسا|Mikel Lasa|||||Ua|23
ميكويل سولير|Miquel Soler|||||Uabcd|23
غونزالو روبين بيرغيسيو|Gonzalo Bergessio|||||ASa|23
فرانك باغناك|Macky Bagnack|||||+b|23
ديلفي جيلي|Delfí Geli|||||Ubc|23
بيدرو ماريا أرتولا|Pedro María Artola|||||Ub|23
أولوجيو مارتينيز|Eulogio Martínez|||||Ubc|23
درو فرنانديز|Pedro Fernández Sarmiento|||||*Ubu|23
خوسيه فيسنتي سانشيز|José Vicente Sánchez|||||Ub|23
روبن روتشينا|Rubén Rochina|||||Ube|23|روبن روشينا
باتريك سوفو|Patrick Suffo|||||+H_b|23
كايو هنريكي|Caio Henrique|||||Rcxy|23|كايو هينريكو اوليڤيرا سيلڤا
إدواردو غونزاليز فالينيو|Eduardo González Valiño|||||Uc|23
لويس بيريرا|Luís Pereira|||||Rc|23
دوناتو|Donato Gama da Silveira|||||Uc|23|ابويلو د الان
رامون دي لا فوينتي ليال|Ramón de la Fuente Leal|||||Uc|23
ألفريدو روخاس|Alfredo Rojas|||||Sc|23
خافيير بينولا|Javier Pinola|||||Sc|23
بابلو بينغوتشيا|Pablo Bengoechea|||||2d~|23
أكور آدامز|Akor Adams|||||9d|23
إنريكي فرنانديز|Enrique Romero|||||Ue|23
غييرمو غوروستيثا|Guillermo Gorostiza|||||Ue|23
سيلفستر إيجوا|Silvestre Igoa|||||Ue|23
إغناسيو إيزاغويري|Ignacio Eizaguirre|||||Ue|23
جون آستون|John Aston, Sr.|||||Xf|23
مايكل بول|Michael Ball|||||Xgl|23
ماوريسيو غاودينو|Maurizio Gaudino|||||Wg|23
تايلور هاروود|Taylor Harwood-Bellis|||||Xg|23|تايلور هارود بيليس
ستان كوليمور|Stan Collymore|||||Xh|23
مارك رايت|Mark Wright|||||Xh|23
ألان كورت|Alan A Court|||||Xh|23
تيتي كامارا|Titi Camara|||||Jhv|23
روني روزنتال|Ronny Rosenthal|||||hk|23
ستيفي مافيديدي|Stephy Mavididi|||||Xin|23
دون هو|Don Howe|||||Xi|23
كيفن كامبل|Kevin Campbell|||||Xil|23
أليسيدس|Alcides Araújo Alves|||||ARj|23|السيديس اراوچو الڤيس
بيير عيسى|Pierre Issa|||||jv|23
أوماري هاتشينسون|Omari Hutchinson|||||Xjo|23
أنتوني غاردنر|Anthony Gardner|||||Xkl|23
لوتشيانو سبينوزي|Luciano Spinosi|||||Vnoq|23
زوران ميركوفيتش|Zoran Mirković|||||Cn|23
ميكيلي دي غريغوريو|Michele Di Gregorio|||||Vnp|23
أنطونيو تشيمينتي|Antonio Chimenti|||||Vnq|23
جوزيبي غالديريسي|Giuseppe Galderisi|||||Vno|23
ليونيلو مانفريدونيا|Lionello Manfredonia|||||Vnq|23
برونو مورا|Bruno Mora|||||*Vno|23
ماسيمو كاريرا|Massimo Carrera|||||*Vnr|23
جينو كابيللو|Gino Cappello|||||Vo|23
رومانو فوليي|Romano Fogli|||||*Vo|23
جيورجيو غيزي|Giorgio Ghezzi|||||*Vop|23
جينو بيفاتيلي|Gino Pivatelli|||||*Vor|23
جانلويجي لنتيني|Gianluigi Lentini|||||*Vo|23|جيانلويجى لينتينى
لويس فان هيجي|Louis Van Hege|||||0o|23
أوتافيو بيانكي|Ottavio Bianchi|||||Vor|23
سيريل دومورو|Cyril Domoraud|||||8opvx|23
دييغو فوزر|Diego Fuser|||||Voq|23
لودو كيوك|Ludo Coeck|||||0p|23
باولو أورلاندوني|Paolo Orlandoni|||||*Vp|23
انيبال فروسى|Annibale Frossi|||||Vp|23
زي إلياس|Zé Elias|||||Rp|23
زي ماريا|Zé Maria|||||Rp~|23|چوس مارسيلو فيريرا
ماريانو غونزاليز|Mariano González|||||Spz|23
ألدو دوناتي|Aldo Donati|||||=Vpq|23
غايتانو داغوستينو|Gaetano D Agostino|||||Vq|23
جوسيبي مورو|Giuseppe Moro|||||Vq|23
بيرتراند كراسون|Bertrand Crasson|||||0r|23
خيسوس داتولو|Jesús Dátolo|||||Sr|23
وليد شديرة|Walid Cheddira|||||4r|23
فرانز روث|Franz Roth|||||*Ws|23
كوني تورستينسون|Conny Torstensson|||||*s|23
فالتر يونغهانز|Walter Junghans|||||-Ws|23
ماركوس فيولنر|Markus Feulner|||||Wst|23
زولتان فارغا|Zoltán Varga|||||ty|23
كوراي غونتر|Koray Günter|||||BWt|23
هارالد كونوبكا|Harald Konopka|||||Wt|23
دومينيك باراتيلي|Dominique Baratelli|||||Tu|23
فرناندو كروز|Fernando Cruz|||||*AYu|23|فيرناندو كروز
باتريس لوكو|Patrice Loko|||||Tuw|23
جان دجوركاييف|Jean Djorkaeff|||||Tuvw|23
ميشيل بيبار|Michel Bibard|||||Tu|23
منير عبادي|Mounir Obbadi|||||4ux|23
إريك دي ميكو|Éric Di Meco|||||*Tvx|23
مارسيلينهو پارايبا|Marcelinho Paraíba|||||Rv|23
ميشيل دي وولف|Michel De Wolf|||||0v|23
كانغا أكالي|Kanga Akalé|||||8v|23
ستيف مارليت|Steve Marlet|||||Tvw|23
بيرنارد كازوني|Bernard Casoni|||||*Tv|23|برنار كازوني|بيرنار كازوني
فرانسوا أومام-بييك|François Omam-Biyik|||||+_v|23
أندريه ليرون|André Lerond|||||Tw|23|اندريه ليروند
عزيز بودربالة|Aziz Bouderbala|||||4w|23
جان جاك غوسو|Jean-Jacques Gosso|||||8x|23
جان بوتي|Jean Petit|||||Tx|23
خوان سيمون|Juan Simón|||||Sx|23
جوزيه توريه|José Touré|||||Tx|23
سياك سفارت|Sjaak Swart|||||*Zy|23|سچاك سوارت
فيم أندرييسين|Wim Anderiesen|||||Zy|23
هينك غروت|Henk Groot|||||Zy|23
تومو سوكوتا|Tomo Šokota|||||1Az|23
والتر كازاغراندي|Walter Casagrande|||||*Rz|23
ميكل أغو|Mikel Agu|||||9z|23
تيريم موفي|Terem Moffi|||||9z|23
لوكاس فيريسيمو|Lucas Veríssimo|||||AR|23
جورجي ريبيرو|Jorge Ribeiro|||||AY|23|جورج ريبيرو|خورخي ريبيرو
كارلوس مارتينز|Carlos Jorge Neto Martins|||||AY|23
أولريتش فان غوبل|Ulrich van Gobbel|||||BZ|23
كارلوس كويستا|Carlos Cuesta|||||3B|23
إلفير بوليتش|Elvir Bolić|||||BC|23|الڤير بوليك
إيدو دراسينا|Edu Dracena|||||CR|23
أيمن أشرف|Ayman Ashraf|||||!DOQ|23
هاني رمزي|Hany Ramzy|DEF|91|u-hany-ramzy.jpg|africa:82,egypt|DQ_|23|هاني جودة رمزي
شيكابالا|Shikabala|MID|87|170828|africa:78:FWD,egypt|EFQ_|23|الاباتشي|شيكا
إبراهيم عادل|Ibrahim Adel|||||!GQ|23
إريتش بير|Erich Beer|||||JW|23
ألكس سيلفا|Alex Silva|||||R~|23|اليكس سيلفا
أوريكو|Oreco|||||=R|23
جير مارينيو دي أوليفيرا|Jair Marinho|||||=R|23
ناتاليو بيرينيتي|Natalio Perinetti|||||S~|23
جورجو فيريني|Giorgio Ferrini|||||-V|23
هولغر هيرونيموس|Holger Hieronymus|||||*W|23
كوندويلو بيريز|Conduelo Píriz|||||2=|23
يوسف عطال|Youcef Atal|||||5_|23
جمال مناد|Djamel Menad|||||5_|23
أنيس بدري|Anice Badri|||||!6|23
رياض البوعزيزي|Riadh Bouazizi|||||6_|23
شيغوزي أغبيم|Chigozie Agbim|||||9_|23
أوتشي أوكافور|Uche Okafor|||||9_|23
جاك زوا|Jacques Zoua|||||+_|23|زوا
أنتونيو بيتانكورت|Antonio Betancort|||||*Ua|22
سيمون ليكوي|Simón Lecue|||||Uae|22
فيسنتي ميرا|Vicente Miera|||||*Ua|22|ڤيسينت ميرا
خوان ألونسو|Juan Alonso|||||*Ua|22
هيبوليتو رينكون|Hipólito Rincón|||||Ua|22
ميغيل تينديلو|Miguel Tendillo|||||Uae|22
خوسيه ماريا زاراغا|José María Zárraga|||||*Ua|22|چوس ماريا زاراجا
سيرياكو إراستي|Ciriaco Errasti|||||Ua|22
تياغو بيتارش|Thiago Pitarch|||||Uac|22
ويلفريد كابتوم|Wilfrid Kaptoum|||||+b|22
رامون زابالو|Ramón Zabalo|||||Ub|22
سيغفريد غراسيا|Sígfrid Gràcia|||||Ub|22
توماس رينونيس|Tomás Reñones Crego|||||Ubc|22
أنتونيو أولمو|Antonio Olmo|||||Ub|22
فرانسيسكو بيريز روفيتي|Francisco Rufete|||||Ube|22|فرنسيسكو بيريز|فرانشيسكو روفيتي
سبستيان ريهب|Rodrigo Riep|||||Sbl|22
رامون ماريا كالديري|Ramón Calderé|||||Ub|22
رامون هيريديا|Ramón Heredia|||||Scu|22
خوان فيلاسكو|Juan Velasco Damas|||||Ucd|22|چوان ڤيلاسكو داماس
مارتين ماركوليتا|Martín Marculeta|||||Uc|22
سيلفيو بيريرا|Sílvio Manuel Pereira|||||AYc|22
نيكولاس أوليفيرا|Nicolás Olivera|||||2de|22
ماركاو|Marcão|||||BRd|22|ماركوس دو ناسيمينتو تيكسيرا
فرانسيسكو لوبيز|Francisco López Alfaro|||||Ud|22
غييرمو غونزاليز ديل ريو غارسيا|Campanal I|||||Ud|22
فكتور إسباراغو|Víctor Espárrago|||||2d|22|فيكتور اسباراجو
أليخو فليز|Alejo Véliz|||||Sdk|22
محمدو دابو|Mouhamadou Dabo|||||Tdw|22
والدو ماتشادو|Waldo Machado|||||Re|22
بيرناندينو بيريز|Bernardino Pérez Elizarán|||||Ue|22
خافيير فارينوس|Javier Farinós|||||Uep|22|چاڤير فارينوس
إدموندو سواريز|Edmundo Suárez|||||Ue|22
لي شارب|Lee Sharpe|||||Xf|22
بول باركر|Paul Parker|||||Xfj|22
ديريك كيفان|Derek Kevan|||||Xgj|22
مارلوس مورينو|Marlos Moreno|||||3g|22
عبد الرزاق|Abdul Razak|||||8g|22|عبدالرزاق
كليف ألين|Clive Allen|||||Xgijk|22
ستيف مكماهون|Steve McMahon|||||Xghl|22
تشارلي بوتشان|Charlie Buchan|||||Xi|22
جيري بيتون|Gerry Peyton|||||jl|22
وليام فولك|William Foulke|||||Xj|22
تينو أنجورين|Tino Anjorin|||||*Xj|22
بابلو باز|Pablo Paz|||||Sl|22
برايان لابون|Brian Labone|||||Xl|22
تريفور ستيفن|Trevor Steven|||||Xlv|22
ميكايل مادار|Mickaël Madar|||||Tlux|22
سيلفيو ماريتش|Silvio Marić|||||1mz|22
أندرياس أندرسون|Andreas Andersson|||||mo|22|Andreas Andersson
ريكاردو كارابيليزي|Riccardo Carapellese|||||Vno|22|ريكاردو كارابيليس
فابيو ميريتي|Fabio Miretti|||||Vn|22
مانويلي بلازي|Manuele Blasi|||||Vnqr|22|مانويلي بلاسي
ميتشيلي بازينزا|Michele Pazienza|||||Vnr|22
روبرتو ترايسيلا|Roberto Tricella|||||Vnp|22
باولو باريزون|Paolo Barison|||||*Voqr|22
ماريو ماغنوزي|Mario Magnozzi|||||Vo|22
ماتياس كارداتشيو|Mathías Cardaccio|||||2o|22
فيليبو غالي|Filippo Galli|||||*Vo|22
ماسيمو مكاروني|Massimo Maccarone|||||Vo|22|ماسيمو ماكاروني
ألدو بوفي|Aldo Boffi|||||Vo|22
أوميرو توجنون|Omero Tognon|||||Vo|22
إيفانو بلاسون|Ivano Blason|||||Vp|22
إيجيستو باندولفيني|Egisto Pandolfini|||||Vpq|22
إبراهيما مباي|Ibrahima Mbaye|||||7_p|22
ليساندرو إيزيكيل لوبيز|Lisandro Ezequiel López|||||Sp|22
ماورو إسبوزيتو|Mauro Esposito|||||Vq|22
ويسلي فرانسا|Wesley França|||||Rq|22
أرتور مورايس|Artur Moraes|||||ARq|22
باولو كونتي|Paolo Conti|||||Vq|22
ماركوس أسونساو|Marcos Assunção|||||Rq|22
جياني غيغو|Gianni Guigou|||||2q|22
جوسيبي كاساري|Giuseppe Casari|||||Vr|22
كلاوديو سالا|Claudio Sala|||||Vr|22|كلوديو سالا
جيوسيپ بالدو|Giuseppe Baldo|||||Vr|22
كلاوديو حسين|Claudio Husaín|||||Sr|22|كلوديو حسين
عبد الإله صابر|Abdelilah Saber|||||4r|22|عبدالإله صابر
شتيفان كلوس|Stefan Klos|||||*Wt|22|ستيفان كلؤس
مايكل زورك|Michael Zorc|||||*Wt|22
مانفريد بينز|Manfred Binz|||||Wt|22
إيورثون|Ewerthon|||||Rt|22
كارلوس بوينو|Carlos Bueno|||||2u|22
صالح عصاد|Salah Assad|||||5u|22|صلاح أسد|صلاح عصاد
مارسيل أرتيليزا|Marcel Artelesa|||||Tvx|22
فرانسوا براتشي|François Bracci|||||Tv|22|فرانسوا براكي
جوزيف أنطوان بيل|Joseph-Antoine Bell|GK|83|u-joseph-antoine-bell.jpg|africa|!+M_v|22
جورج بيريتا|Georges Bereta|||||Tv|22|جورجيس بيريتا
سيلفان ندياي|Sylvain N Diaye|||||7vx|22
سالومون أولمبي|Salomon Olembé|||||+_v|22
لورينت بونارت|Laurent Bonnart|||||Tvx|22
ماتيوس دوريا|Dória|||||Rv|22
لوكاس برناردي|Lucas Bernardi|||||Svx|22
إريك كارير|Eric Carrière|||||Tw|22|إريك كاريير
كريستيان دالجير|Christian Dalger|||||Tx|22
نيك فيرغيفر|Nick Viergever|||||Zy|22|نيك فيرجيفير
والتر مويس|Walter Meeuws|||||0y|22
عبد الله با|Abdoulaye Ba|||||7Cz|22|عبداللاييه با
ألبرتو فيستا|Alberto Festa|||||Yz|22
أورلاندو سا|Orlando Sá|||||Yz|22
دوريفا|Doriva|||||Rz|22
أندريه أندريه|André André|||||JYz|22
جوزيف دي سوزا|Josef de Souza|||||CRz|22
دينيز غول|Deniz Gül|||||Bz|22
ماركو زورو|Marco Zoro|||||8A|22
أنتونيو سيمويس|António Simões|||||*AY|22
هايم ريڤيڤو|Haim Revivo|||||BC|22
مارسيلو ساراتشي|Marcelo Saracchi|||||2B|22
عبد الله إرجان|Abdullah Ercan|||||BC|22|عبدالله إرجان
دييغو روسي|Diego Rossi|||||2C|22
محمد شوقي|Mohamed Shawky|MID|84|u-mohamed-shawky.jpg|africa:75,egypt|DKMOQ_|22
سعد سمير|Saad Samir|DEF|74|218430|egypt|!DKMQ|22
حسن شحاتة|Hassan Shehata|FWD|93|w734006.jpg|egypt|EQ|22|المعلم
عبد الرحمن فوزي|Abdelrahman Fawzy|||||EKQ|22|عبدالرحمن فوزى
أحمد الدوخي|Ahmed Dokhi|||||HIJ|22|أحمد الدوخي الدوسري
خالد عزيز|Khaled Aziz|||||HI|22
سعود كريري|Saud Kariri|||||HJ|22
بينتو|Bento|||||IR|22
محمد علي عقيد|Mohamed Akid|||||6I|22
أحمد العكايشي|Ahmed Akaïchi|||||6J|22|أحمد عكايشي
جونسالفس|Marcelo Gonçalves Costa Lopes|||||R~|22
ألتير غوميز دي فيغويريدو|Altair|||||=R|22
أكاسيو كورديرو باريتو|Acácio Cordeiro Barreto|||||R~|22
دانيلو ألفيم|Danilo Alvim|||||R~|22
خوسيه غيلهرمي بالدوكي|José Guilherme Baldocchi|||||=R|22
نيكو مارتينيز|Neco|||||R~|22
ماورو غالفايو|Mauro Galvão|||||R~|22
أوقستو دا كوستا|Augusto da Costa|||||R~|22|اوجستو دا كوستا
إدموندو بياجيو|Edmundo Piaggio|||||S~|22
إيليسيو مورينيو|Eliseo Mouriño|||||S~|22
ليوناردو أسترادا|Leonardo Astrada|||||S~|22
إرفين كريمرز|Erwin Kremers|||||-W|22
كارل هينز ميتزنير|Karl-Heinz Metzner|||||=W|22
هاينز كوبسش|Heinz Kubsch|||||=W|22
رون سبرنغيت|Ron Springett|||||=X|22
إيرنيستو فيدال|Ernesto Vidal|||||2=|22
خوان بورغينيو|Juan Burgueño|||||2=|22
پيدرو اريسپ|Pedro Arispe|||||2~|22
ايسابيلينو جرادين|Isabelino Gradín|||||2~|22
لويس ريخو|Luis Rijo|||||2=|22
كارلوس روميرو|Carlos Romero|||||2=|22
عبد المجيد الظلمي|Abdelmajid Dolmy|||||4_|22|عبدالمجيد الظلمي
يوسف سفري|Youssef Safri|||||!4|22
جمال السلامي|Jamal Sellami|||||!4|22
عبد المجيد لمريس|Abdelmajid Lamriss|||||!4|22
طه ياسين الخنيسي|Taha Yassine Khenissi|||||!6|22
روبن غابرييل|Reuben Gabriel|||||9_|22
كريستانتوس أوزوينيي|Ejike Uzoenyi|||||9_|22
ألويسيوس أغو|Alloysius Agu|||||9_|22
بن أروها|Benedict Iroha|||||9_|22
سيباستيان سياني|Sébastien Siani|||||+_|22
إيمانويل كونديه|Emmanuel Kundé|||||+_|22|ايمانويل كوندى|إيمانويل جيروم كونديه
بانانا يايا|Banana Yaya|||||!+|22
رايموند كالا|Raymond Kalla|||||+_|22
طلال القرقوري|Talal El Karkouri|||||!4u|21
عماد متعب|Emad Moteab|FWD|87|175609|egypt|!DJQ_|21
محمد عبد الوهاب|Mohamed Abdelwahab|||||DNQ_|21|محمد عبدالوهاب|محمد عبد الوهاب السيد
مهند لاشين|Mohanad Lasheen|||||!FQ|21
أحمد شوبير|Ahmed Shobair|GK|87|u-ahmed-shobair.jpg|egypt|!DQ|20|شوبير
محمد ناجي جدو|Gedo|||||!DLQ_|20|جدو|محمد ناجى
وليد أزارو|Walid Azaro|||||4D|20
صلاح الدين سعيد|Saladin Said|||||DP|20
حسني عبد ربه|Hosny Abd Rabo|MID|87|u-hosny-abd-rabo.jpg|africa:80,egypt|FIJQ_|20|حسني عبدربه
نبيل عماد|Nabil Emad|||||GQ|20
عادل السليمي|Adel Sellimi|||||!6|20
تيوفيل أبيغا|Théophile Abega|||||!+_|20
كريستيان بينافينتي|Cristian Benavente|||||Ga|19
توني سيلفا|Toni Silva|||||Lh|19
وسام أبو علي|Wessam Abou Ali|||||!D|19
محمد بركات|Mohamed Barakat|MID|89|u-mohamed-barakat.jpg|egypt|!DFQ_|19
محمود الخطيب|Mahmoud El Khatib|FWD|97|w981909.jpg|egypt|!DQ_|19
وائل جمعة|Wael Gomaa|DEF|93|169755|africa:84,egypt|!DQ_|19|وائل جمعة كامل الحوتي
رينفورد كالابا|Rainford Kalaba|||||!E_|19
أحمد الشناوي|Ahmed El Shenawy|||||!EGKQ|19
حمزة المثلوثي|Hamza Mathlouthi|||||6E|19|حمزة المثلولي
أشرف بن شرقي|Achraf Bencharki|||||!4EH|19
أمين الشرميطي|Amine Chermiti|||||!6J|19
لحسن وداني|Lahcen Ouadani|||||!4|19
يوسف بلايلي|Youcef Belaïli|||||!5_|19
خليل شمام|Khalil Chemmam|||||!6|19
عمار الجمل|Ammar Jemal|||||!6|19
معز بن شريفية|Moez Ben Cherifia|||||!6|19
بليز كواسي|Blaise Kouassi|||||!8|19
روجيه أساليه|Roger Assalé|||||!8_|19
وليم أوكبارا|William Okpara|||||!9|19|ويليام اوكبارا
مصطفى كامل منصور|Mustafa Mansour|||||DQ|18|مصطفى منصور
إبراهيم حسن|Ibrahim Hassan|DEF|88|u-ibrahim-hassan.jpg|egypt|!DEKQ|18
جمال عبد الحميد|Gamal Abdel-Hamid|FWD|88|u-gamal-abdel-hamid.jpg|egypt|!DEQ_|18|جمال عبدالحميد
مجدي عبد الغني|Magdi Abdelghani|||||!DMQ_|18|مجدى عبدالغنى
سيباستياو جيلبرتو|Sebastião Gilberto|||||!D|18
محمد أبو جبل|Mohamed Abou Gabal|GK|76|w16727288.jpg|egypt|ENQ|18
جورج أوو|George Owu|||||/K|18
مهدي سليمان|El-Mahdy Soliman|||||MNOQ|18
لحسن أبرامي|Lahcen Abrami|||||!4|18
صلاح الدين حميد|Salahdine Hmied|||||!4|18
شكري الواعر|Chokri El Ouaer|||||!6|18
مجدي تراوي|Mejdi Traoui|||||!6|18
محمد علي بن رمضان|Mohamed Ali Ben Romdhane|||||!6|18
أونيكاتشي أوكونكو|Onyekachi Okonkwo|||||!9|18
صالح جمعة|Saleh Gomaa|||||DNQ|17
عمرو السولية|Amr El Solia|MID|76|w4748582.jpg|africa|!DFQ|17
طاهر أبو زيد|Taher Abouzeid|||||!DQ_|17|طاهر أبوزيد
جونيور أجاي|Junior Ajayi|||||!9DO|17
أليو ديانغ|Aliou Dieng|||||!D|17
عادل عبد الرحمن|Adel Abdelrahman|||||DQ|17|عادل عبدالرحمن
محمود الجوهري|Mahmoud El-Gohary|||||DQ_|17
مختار التتش|Mahmoud Mokhtar El-Tetsh|||||DQ|17|محمود مختار التتش|مختار التيتش
إسماعيل يوسف|Ismail Youssef|||||!EQ|17
سيف الدين الجزيري|Seifeddine Jaziri|||||6EM|17
محمد كوفي|Mohamed Koffi|||||EK|17
محمد حمص|Homos|||||FPQ|17
ستويتشو ملادينوف|Stoycho Mladenov|||||LN|17
حسين الشحات|Hussein El Shahat|||||!Q|17
صالح لرباس|Salah Larbès|||||!5|17
علي بن شيخ|Ali Bencheikh|||||!5|17
فضيل مغارية|Fodil Megharia|||||!5_|17
أسامة الدراجي|Oussama Darragi|||||!6|17
أمين الرباطي|Amin Erbati|||||4Dv|16
باتريس كارتيرون|Patrice Carteron|||||DETw|16|باتريك كارتيرون
وجيه الكاشف|Wagih El-Kashef|||||DQ|16|وجيه حافظ الكاشف
أحمد صلاح حسني|Ahmed Salah Hosny|||||DQ|16
دومينيك دا سيلفا|Dominique Da Silva|||||!DE|16
ثابت البطل|Thabet El-Batal|GK|89|u-thabet-el-batal.jpg|egypt|!DQ_|16
سيد معوض|Sayed Moawad|DEF|85|u-sayed-moawad.jpg|egypt|!DFQ_|16
إسماعيل رأفت|Ismail Rafat|||||EQ|16
محمد بخاتي|Mohammed Bakhati|||||EQ|16
محمد لطيف|Mohamed Latif|||||EQ|16|كابتن لطيف
حازم إمام|Hazem Emam|MID|89|u-hazem-emam.jpg|egypt|EQ_|16
أحمد الكاس|Ahmed El-Kass|||||!ELQ|16
عبد القادر البرازي|Abdelkader El Brazi|||||4F|16|عبدالقادر البرازي
جون اوويري|John Owoeri|||||9F|16
كينجسلى اوبيكو|Kingsley Obiekwu|||||9K|16
كريم عبد الرزاق|Karim Abdul Razak|||||/M_|16
عبد الظاهر السقا|Abdel-Zaher El-Saqua|DEF|83|u-abdel-zaher-el-saqqa.jpg|egypt|NQ_|16|عبدالظاهر السقا
حبيب محمد|Habib Mohamed|||||/O|16
علي غزال|Ali Ghazal|||||OPQ|16
عبد الرزاق خيري|Abderrazak Khairi|||||!4|16
فاضل جلال|Fadel Jilal|||||!4|16
رضوان الفالحي|Radhouène Felhi|||||!6|16|رادهوين فيلهى
غريغوار مبيدا|Grégoire M Bida|||||!+_|16
إفرام مبوم|Ephrem M Bom|||||!+_|16
دانيال كواي|Daniel Quaye|||||!/|16
موسى صايب|Moussa Saïb|||||!5I_ekx|15
حسين ياسر|Hussein Yasser|||||DEQfg|15|حسين ياسر المحمدى|حسين ياسرالمحمدى
عزيز فهمي|Aziz Fahmy|||||DQ|15
هاني لبيب محمود|Labib Mahmoud|||||DQ|15
علاء ميهوب|Alaa Mayhoub|||||!DQ_|15
كامل مسعود|Kamel Masoud|||||DQ|15
ربيع ياسين|Rabie Yassin|||||!DQ_|15
أسامة عرابي|Osama Orabi|||||!DQ|15
فيليكس أبواغي|Felix Aboagye|||||/DE|15
علي شافي|Ali Shafi|||||EQ|15
هشام يكن|Hesham Yakan|||||!EQ|15
محمد أمين عودية|Mohamed Amine Aoudia|||||5E|15
أحمد حليم|Ahmed Halim Ibrahim|||||EQ|15
علي الكف|Ali El-Kaf|||||EQ|15|علي السعيد
مصطفى طه|Mostafa Taha|||||EQ|15
حسن الفار|Hassan El-Far|||||EQ|15
أشرف قاسم|Ashraf Kasem|||||!EHQ_|15
طارق سليمان|Tarek Soliman|||||KQ|15
محمد حسن|Mohammed Hassan|||||KQ|15
فيليكس كاتونغو|Felix Katongo|||||L_|15
حسن راغب|Hassan Ragab|||||LQ|15
ياقوت الصوري|Yacout El-Soury|||||LQ|15
محمد دياب العطار|Ad-Diba|||||LQ_|15|الديبة
خالد فوهامي|Khalid Fouhami|||||!4|15
عبد اللطيف نصير|Abdelatif Noussir|||||!4|15
يوسف رابح|Youssef Rabeh|||||!4|15
سراج الدين الشيحي|Sirajeddine Chihi|||||!6|15
طارق ثابت|Tarek Thabet|||||!6|15
حسان القابسي|Hassen Gabsi|||||!6|15
شمس الدين الذوادي|Chamseddine Dhaouadi|||||!6|15
أوبينا نوانيري|Obinna Nwaneri|||||!9|15
ياسر رضوان|Radwan Yasser|||||DQ_|14
حسام عاشور|Hossam Ashour|MID|80|u-hossam-ashour.jpg|egypt|!DQ|14
بوشعيب المباركي|Bouchaib El Moubarki|||||4D|14
نادر السيد|Nader El-Sayed|||||!DEKLNQ_|14
مجدي طلبة|Magdy Tolba|||||!DEFQ|14
ياسر حمد|Yaser Hamed|||||EK|14
أحمد رمزي|Ahmed Ramzy|||||EQ|14
محمود فتح الله|Mahmoud Fathalla|||||EQ_|14
مصطفى فتحي|Mostafa Fathi|||||!EQ|14
محمد الشيبي|Mohamed Chibi|||||!4G|14
صلاح محسن|Salah Mohsen|||||!NQ|14
عمرو طارق|Amro Tarek|||||NQ|14
محمد شريف|Mohamed Sherif|||||!PQ|14|محمد شريف محمد
إسماعيل الحداد|Ismail Haddad|||||!4|14
مصطفى الشاذلي|Mustapha Chadili|||||!4|14
عبد المجيد بويبوض|Abdelmajid Bouyboud|||||!4|14
فوزي الرويسي|Faouzi Rouissi|||||!6|14
الهادي بالرخيصة|Hédi Berkhissa|||||!6|14
وليد الهيشري|Walid Hichri|||||!6|14
خالد القربي|Khaled Korbi|||||!6|14
رينيه ندجيا|René N Djeya|||||!+_|14
جان مونغا أونغوان|Jean Manga-Onguéné|||||!+|14
إبراهيم سعيد|Ibrahim Said|||||DEFLQ_l|13
محمود أبو السعود|Mahmoud Abou El-Saoud|||||!DMQ_|13
شهاب الدين أحمد|Shehab El-Din Ahmed|||||!DQ|13
أيمن شوقي|Ayman Shawky|||||!DEQ|13
محمد عمارة|Mohamed Emara|||||DKQ_|13
سمير كمونة|Samir Kamouna|||||DKLMQ_|13
السيد حمدي|Al-Sayed Hamdy|||||!DQ_|13
وسام العابدي|Wisam El Abdy|||||6E|13
عمر جمال|Omar Gamal|||||EFMQ_|13
أيمن طاهر|Ayman Taher|||||EQ|13
عبد الحليم علي|Abdel Halim Ali|||||!EQ_|13|عبدالحليم علي
طارق الجرموني|Tarik El Jarmouni|||||4E|13
محمد صبحي|Mohamed Sobhy|||||FOQ_|13
يونس الحسين الشيباني|Younes Al Shibani|||||FJ|13
وليد الكرتي|Walid El Karti|||||!4G|13
عبد المالك زياية|Abdelmalek Ziaya|||||!5J|13
عبد العزيز توفيق|Abdelaziz Tawfik|||||KNOQ|13
طاهر محمد طاهر|Taher Mohamed|||||!MQ|13
علي فتحي|Ali Fathy|||||MQ|13
جمال أيت بن إيدر|Jamel Aït Ben Idir|||||!4|13
محي الدين مفتاح|Mahieddine Meftah|||||!5_|13
محمد علي اليعقوبي|Mohamed Ali Yacoubi|||||!6|13
صابر بن فرج|Saber Ben Frej|||||!6|13
فرانك كوم|Franck Kom|||||!+|13
موسى ناري|Moussa Narry|||||!/|13
عبد الستار صبري|Abdel Sattar Sabry|||||AMNQ_|12|عبدالستار صبري
رمزي صالح|Ramzi Saleh|||||DJO|12
خالد بيبو|Khaled El-Amin|||||!DFKQ|12
محمد مجدي قفشه|Mohamed Magdy Afsha|||||!DQ|12
صالح سليم|Saleh Selim|MID|93|w2918972.jpg|egypt|DQ_|12
هادي خشبة|Hady Khashaba|||||DQ_|12
محمد فضل|Mohamed Fadl|||||DFKLMOQ_|12
شادي محمد|Shady Mohamed|DEF|87|u-shady-mohamed.jpg|egypt|!DFLQ_|12
أحمد السيد|Ahmed El-Sayed|||||!DQ|12
ميمي الشربيني|Mimi El-Sherbini|||||DQ_|12|محمد عبد اللطيف الشربيني
إبراهيم صلاح|Ibrahim Salah|||||EOQ|12
محمد إبراهيم|Mohamed Ibrahim|||||EQ|12
عبد الواحد السيد|Abdelwahed El-Sayed|GK|85|u-abdel-wahed-el-sayed.jpg|egypt|EQ_|12|عبدالواحد السيد
طارق السيد|Tarek El-Sayed|||||EQ_|12
أيمن عبد العزيز|Ayman Abdelaziz|||||EQ|12|أيمن عبدالعزيز
توفيق عبد الله|Tewfik Abdullah|||||EQ|12|توفيق عبدالله
محمد عبد المنصف|Mohamed Abdel Monsef|||||ELNQ_|12|محمد عبدالمنصف
محمد عواد|Mohamed Awad|||||EFKQ|12
محمد تراوري|Mohamed Traoré|||||FH|12
معتصم سالم|Moatasem Salem|||||FOQ_|12
أحمد سعيد|Ahmed Said|||||FOPQ|12|أحمد سيد
يوسف محمد|Yusuf Mohamed|||||!9H|12
فابريس أونداما|Fabrice Ondama|||||!J|12
حسام حسن|Hossam Hassan|||||KLOQ|12
أكرم توفيق|Akram Tawfik|||||!NQ|12
كمال زعيم|Kamel Zaiem|||||6N|12
عبد الإله فهمي|Abdelilah Fahmi|||||!4|12
أيوب العملود|Ayoub El Amloud|||||!4|12|ايوب ال املود
حسن بنعبيشة|Hassan Benabicha|||||!4|12
زكرياء عبوب|Zakaria Aboub|||||!4|12
سعد بقير|Saad Bguir|||||!6|12
محمد علي نفخة|Mohamed Ali Nafkha|||||!6|12
محمد علي المحجوبي|Mohamed Ali Mahjoubi|||||!6|12
رامي الجريدي|Rami Jridi|||||!6|12
سولومون أسانتي|Solomon Asante|||||!/|12
مالك جابر|Malik Jabir|||||!/|12
نونو سانتوس|Nuno Santos|||||!Yz|11
عمر فايد|Omar Fayed|||||CMQ|11
حسين حجازي|Hussein Hegazi|||||DEQ|11
ياسر ريان|Yasser Rayyan|||||DNQ_|11
حسن مصطفى|Hassan Mostafa|||||!DELPQ_|11
المعتز بالله إينو|Moataz Eno|||||DEQ_|11|المعتزبالله إينو|معتز إينو
أمير سعيود|Amir Sayoud|||||5DF|11
عمرو جمال|Amr Gamal|FWD|68|w16526511.jpg|egypt|DQ|11
أحمد حمدي|Ahmed Hamdy|||||DEQ|11
أحمد سمير فرج|Ahmed Samir Farag|||||DEFQ|11
هاني سعيد|Hany Saïd|||||DEFKOQ_|11
طارق السعيد|Tarek El-Said|||||DEQ|11
محمد رمضان|Mohamed Ramadan|||||DQ|11
علي لطفي|Aly Lotfi|||||!DQ|11
محمد عظيمة|Mohamed Azima|||||DQ|11
رأفت عطية|Raafat Attia|||||EQ_|11
حسام عبد المنعم|Hossam Abdelmoneim|||||EJKLQ|11|حسام عبدالمنعم
محمد أوناجم|Mohamed Onajem|||||!4E|11
أحمد عيد عبد الملك|Ahmed Eid Abdel Malek|||||EQ_|11|أحمد عيد عبدالملك
شريف أشرف|Sherif Ashraf|||||EQ|11
باهر المحمدي|Baher El Mohamady|DEF|70|u-baher-el-mohamady.jpg|egypt|FQ|11
حمزة الجمل|Hamza El-Gamal|||||FQ|11
إيهاب المباركي|Iheb Mbarki|||||!6P|11
أحمد شعبان|Ahmed Shaaban|||||Q_|11
سيف غزال|Saïf Ghezal|||||!6|11
سامح الدربالي|Sameh Derbali|||||!6|11
تكيريسوا جويل|Tchiressoua Guel|||||!8v|10
مصطفى عبده|Moustafa Abdou|||||!DQ_|10
رفعت الفناجيلي|Rifaat El-Fanagily|||||DQ_|10
كريم نيدفيد|Karim Walid|||||!DQ|10|كريم وليد
طه إسماعيل|Taha Ismail|||||DQ_|10
مؤمن زكريا|Moamen Zakaria|||||DEKNQ|10
سيد عبد الحفيظ|Sayed Abdel Hafeez|||||!DQ|10|سيد عبدالحفيظ
جمال حمزة|Gamal Hamza|||||DEQ|10
فيصل البدري|Faisal Al Badri|||||DH|10
سامي الشيشيني|Sami El-Sheshini|||||!EQ_|10
عمرو فهيم|Amr Fahim|||||EFNQ_|10
عبد الله سيسيه|Abdoulaye Cissé|||||EK|10
محمد سمير قطب|Samir Qotb|||||EQ_|10
حنفي بسطان|Hanafy Bastan|||||EQ_|10
عبد الحميد بسيوني|Abdul Hamid Bassiouny|||||EFQ|10|عبدالحميد بسيوني
مارك مبوا|Marc Mboua|||||+EJLO|10
إبراهيم يوسف|Ibrahim Youssef|||||!EQ|10
حمادة إمام|Hamada Emam|||||EQ|10
أحمد رفعت|Ahmed Refaat|||||EKLNQ|10|أحمد السيد رفعت أحمد
علي أبو جريشة|Ali Abo Greisha|||||!FQ|10
إيريك تراوري|Eric Traoré|||||FGN|10
مصطفى كريم|Mustafa Karim|||||FL|10
محمود متولي|Mahmoud Metwalli|||||!FQ|10|Mahmoud Metwaly
عبد السلام بن جلون|Abdessalam Benjelloun|||||4F|10|بن جلوان|عبدالسلام بن جلون
ندوبويسى اجبو|Ndubuisi Egbo|||||9K|10
أوميد أوكري|Oumed Oukri|||||LNO|10
سمير صبري|Samir Sabry|||||NQ_|10
شوقي غريب|Shawky Gharib|||||Q_|10
أنس الأصباحي|Anas Al Asbahi|||||!4|10
صلاح الدين السعيدي|Salaheddine Saidi|||||!4|10
عمر النجاري|Omar Nejjary|||||!4|10
عبد الحكيم سرار|Abdelhakim Serrar|||||!5_|10
حكيم مدان|Hakim Medane|||||!5|10
عنتر عصماني|Antar Osmani|||||!5_|10
أوبوكو نتي|Opoku Nti|||||!/_|10
محمود علاء|Mahmoud Alaa|DEF|80|211448|egypt|EPQ|10
أحمد الشيخ|Ahmed El Sheikh|MID|73|u-ahmed-el-sheikh.jpg|egypt|D|10
محمد يوسف|Mohamed Youssef|||||DNQ_|9
عادل هيكل|Adel Hekal|||||DQ_|9|محمد أحمد عادل هيكل
أحمد عبد المنعم|Ahmed Abdelmonem|||||DKQ|9|أحمد عبدالمنعم
حسام البدري|Hossam El Badry|||||DQ|9
أنيس بوجلبان|Anis Boujelbene|||||!6D|9|أنيس أبوجلبان
سيد فهمي أباظة|Sayed Abaza|||||DEQ|9
محمد حمدي شرف|Mohamed Hamdy Sharaf|||||!DMQ|9
وليد صلاح الدين|Walid Salah El-Din|||||DJLQ|9
مصطفى عفروتو|Mostafa Afroto|||||DFLOQ|9
صبري رحيل|Sabri Raheel|||||DEQ|9
علي ماهر|Ali Maher|||||DNQ|9
علي الحسني|Ali El-Hassani|||||DEQ|9
حمادة صدقي|Hamada Sedki|||||DOQ|9
أسامة نبيه|Osama Nabih|||||!EQ_|9
طارق يحيى|Tarek Yehia|||||!EQ_|9
طارق مصطفى|Tarek Mostafa|||||!EFQ_|9
علاء الحامولي|Alaa El-Hamouly|||||EQ_|9
محمود جنش|Mahmoud Genish|||||EQ|9
بشير التابعي|Besheer El-Tabei|||||EOQ|9
فاروق جعفر|Farouk Gaafar|||||!EQ|9
أحمد صلاح علوان|Ahmad Salah Alwan|||||EJ|9
مدحت عبد الهادي|Medhat Abdel-Hady|||||!EQ_|9|مدحت عبدالهادي
يامن بن زكري|Yamen Ben Zekry|||||6E|9|يامن بن ذكرى
باسم مرسي|Basem Morsi|FWD|76|u-basem-morsy.jpg|egypt|EOQ|9
أيمن يونس|Ayman Younes|||||!EQ|9
محمد صلاح|Mohammed Salah|||||!EQ|9
بشير عبد الصمد|Bashir Abdel Samad|||||FQ|9|بشير عبدالصمد
إيهاب جلال|Ehab Galal|||||FK|9
محمد محسن أبو جريشة|Mohamed Abougrisha|||||FQ|9
فوزي جمال|Fawzi Gamal|||||FQ|9
محمد الجباس|Mohamed El-Gabbas|||||!GKPQ|9
موسى نداو|Moussa Ndao|||||!7H|9
سعيدو سيمبوري|Saïdou Simporé|||||KL|9
أحمد جمعة|Ahmed Gomaa|||||KQ|9
مسعد نور|Mussad Nur|||||KQ|9
إبراهيم المصري|Ibrahim El-Masry|||||KQ|9
أحمد مجدي|Ahmed Magdi|||||OQ|9
غودوين أترام|Godwin Attram|||||/O|9
عبد العظيم خضروف|Abdeladim Khadrouf|||||!4|9
أيمن الحسوني|Ayman El Hassouni|||||!4|9
سفيان يونس|Sofiane Younès|||||!5|9
يانيك ندجينغ|Yannick N Djeng|||||!+|9
إيمانويل أوسي كوفور|Emmanuel Osei Kuffour|||||!/|9
إسماعيل أدو|Ishmael Addo|||||!/|9
مايكل نيكويس|Michaël Niçoise|||||Ku|8
محمد نجيب|Mohamed Nagieb|DEF|82|203772|egypt|!DQ|8
وليد سليمان|Walid Soliman|||||!DNQ|8
عماد النحاس|Emad El-Nahhas|DEF|84|w4115784.jpg|egypt|!DFIQ|8
أحمد أبو مسلم|Ahmed Abou Moslem|||||DFOQ|8
أحمد نبيل|Ahmed Nabil "Manga"|||||DOQ|8
أحمد شديد قناوي|Ahmad Shedid Qinawi|||||!DKQ|8
أمير عبد الحميد|Amir Abdelhamid|||||DKOPQ|8|أمير عبدالحميد
ديدير اوتوكور|Didier Otokoré|||||8D_|8
أحمد عادل عبد المنعم|Ahmed Adel Abd El-Moneam|GK|70|u-ahmed-adel.jpg|egypt|DQ|8|أحمد عادل عبدالمنعم
زكى عثمان|Zaki Osman|||||DQ|8
حسين السيد|Hussein Sayed|MID|71|228197|egypt|DQ|8
مختار مختار|Mokhtar Mokhtar|||||DQ|8
إكرامي الشحات|Ekramy El-Shahat|GK|90|w5350564.jpg|egypt|!DQ|8|اكرامي
فتحي مبروك|Fathi Mabrouk|||||DQ|8
ماهر همام|Maher Hammam|||||DQ|8
محمد فاروق|Mohamed Farouk|||||DLOQ|8
اياد صلاح|Eyad salah|||||9DFM|8
وليد صلاح عبد اللطيف|Walid Salah Abdel Latif|||||EFQ_|8|وليد صلاح عبداللطيف
عادل المأمور|Adel El Maamour|||||!EQ|8
محمد أبو العلا|Mohamed Aboul Ela|||||ENQ|8|محمد أبوالعلا
أحمد علي كامل|Ahmed Ali Kamel|FWD|72|u-ahmed-ali.jpg|egypt|EFHNPQ|8
كريم الحسن|Karim Alhassan|||||/E|8
نور الدالي|Nour El-Dali|||||EQ_|8
محمود عبد العزيز|Mahmoud Abdel Azez|||||EFOQ|8
أيمن منصور|Ayman Mansour|||||!EQ|8
أمير عزمي مجاهد|Amir Azmy|||||EQ|8
ألكسيس إينام مندومو|Alexis Enam|||||+EJ|8|ألكسيس إينام ماندومو
عبد السلام حمدي|Abdelsalam Hamdy|||||EQ|8|عبدالسلام حمدي
عبد الكريم صقر|Abd El-Karim Sakr|||||EQ|8|عبدالكريم صقر
نبيل محمد على نصير|Nabil Nosair|||||EQ|8|نبيل نصير
محمد اليماني|Mohamed El Yamani|||||EFLQ|8
عصام بهيج|Essam Baheeg|||||EQ_|8
محمد عصام الدين|Mohamed Essam|||||FPQ|8
محمد صلاح أبو جريشة|Mohamed Salah Abo Greisha|||||FQ|8
أسامة خليل|Ossama Khalil|||||FQ|8
جويتيكس أسامواه فريمبورغ|Joetex Asamoah Frimpong|||||!/I|8
إبراهيم عبد الرزاق|Ibrahim Abdul Razak|||||/JL|8
ريتشارد كيسى بواتينج|Richard Kissi Boateng|||||!/J|8
عصام عبد العظيم|Essam Abdel-Azim|||||KLQ|8
جيود أنيكي|Jude Aneke|||||9K|8
رضا الرياحي|Reda Ereyahi|||||!4|8
عبد السلام بوسري|Abdeslam Bousri|||||!5|8
عمر بطروني|Omar Betrouni|||||!5|8
ناصر بويش|Naçer Bouiche|||||!5_|8
وجدي بوعزي|Wajdi Bouazzi|||||!6|8
الشيخ كومارا|Cheick Comara|||||!8|8
جوليوس أوبيدو|Julius Ubido|||||!9|8
امانويل كوم|Emmanuel Koum|||||!+x|7
مظهر عبد الرحمن|Mazhar Abdel Rahman|||||EKMQx|7
محمد حمدي زكي|Mohamed Hamdy Zaky|||||DLOQ|7
عمرو سماكة|Amr Samaka|||||DQ|7
محمد التابعى|El-Sayed El-Dhizui|||||DKQ|7|الضظوى|السيد الضظوي
أحمد عادل|Ahmad Adel|||||DLQ|7
أحمد عبد الظاهر|Ahmed Abd El-Zaher|||||!DNQ|7|أحمد عبدالظاهر
ماركو أوريليو دي أوليفيرا|Marco Aurélio de Oliveira|||||DR|7
كامل طه|Kamil Taha|||||DQ|7
محمد فاروق|Mohamed Farouk|||||DMPQ|7
باسم علي|Basem Ali|||||DMQ|7
محمد عبد الجليل|Mohamed Abdel-Galil|||||DEQ|7|محمد عبدالجليل
مسعد عوض|Mossad Awad|||||DQ|7
هاني العجيزي|Hany El-Agazy|||||DLOQ|7
هشام محمد|Hesham Mohamed|||||DOQ|7
محمد عبد الله|Mohamed Abdullah|||||DEFLOQ|7|محمد عبدالله
حازم محمد إمام|Hazem Mohamed Emam|||||EQ|7|محمد حازم امام
هيثم فاروق|Haytham Farouk|||||EFKQ|7
أحمد توفيق|Ahmed Tawfik|||||!EQ|7
خالد الغندور|Khaled El-Ghandour|||||!EQ|7
كريم ذكري|Karim Zekri|||||EKQ|7
علي محسن المريسي|Ali Mohsen|||||EQ|7
محمد عبد الواحد|Mohamed Abdel Wahed|||||EFMPQ|7|محمد عبدالواحد
أحمد عبد الرؤوف|Ahmed Abdel-Raouf|||||EQ|7|أحمد عبدالرؤوف
أحمد مجدي|Ahmed Magdy|||||EGKPQ|7
أحمد حسن مكي|Ahmed Hassan Mekky|||||EQ|7
حلمي زامورا|Mohammed Hassan Helmy|||||EQ|7|محمد حسن حلمى
ميدو جابر|Mohamed Gaber|||||EQ|7
كمال قاسي سعيد|Kamel Kaci-Saïd|||||!5E|7
ايمانويل كوارشى|Emmanuel Quarshie|||||!/E|7
حسين السيد|Hussein El-Sayed|||||!EQ|7
أحمد مصطفى|Ahmed Mostafa|||||EQ|7|أبو الأشبال
محمد كمونة|Mohamed Kamouna|||||EQ|7
يحيى إمام|Yehia Emam|||||EQ|7
كليتشي أوسونوا|Kelechi Osunwa|||||9F|7
محمد السليتي|Mohamed Selliti|||||6F|7|محمد سيليتى
إيمانويل باناهيني|Emmanuel Banahene|||||/FL|7
أحمد مصطفى|Ahmed Mostafa|||||FOQ|7
عصام محمود|Essam Mahmoud|||||LNPQ|7
صلاح عاشور|Salah Ashour|||||NQ|7
أحمد صبحي|Ahmed Sobhi|||||NQ|7
محمود وحيد|Mahmoud Wahid|||||!NQ|7
أسامة جلال|Osama Galal|||||!NQ|7
مصطفى عشاب|Mustapha Achab|||||!4|7|موستافا اتشاب
تشارلز لاى|Charles Léa|||||!+|7
جاريبا ابوكارى|Gariba Abukari|||||!/|7
إدسون سيلفا|Edson Rolando Silva Sousa|||||EYk|6
شريف عبد الفضيل|Sherif Abdel-Fadil|||||!DFQ|6|شريف عبدالفضيل
أحمد صديق|Ahmad Sedik|||||!DFLQ|6
أحمد علي|Ahmed Ali|||||DLQ|6
أحمد شكري|Ahmed Shoukry|||||DOQ|6
علاء إبراهيم|Alaa Ibrahim|||||DKOQ|6
رياض شوقي|Riad Shawki|||||DQ|6
محمد رزق|Mohamed Rizk|||||DMQ|6|اللاعب محمد رزق
كريم بامبو|Karim Bambo|||||DEFQ|6
محمد جودة|Mohamed Gouda|||||DJKQ|6
رامي عادل|Ramy Adel|||||DKLMOQ|6
محمود أبو الدهب|Mahmoud Aboul-Dahab|||||DKQ|6
جون أنطوي|John Antwi|||||/DF|6
رافاييل كاستيلو|Rafael Arlex Castillo|||||3D|6|رافايل ارليكس كاستيلو
إسلام الشاطر|Islam El-Shater|||||!DEFJQ|6
عاشور الأدهم|Mohamed Ashour El-Adham|||||DEKLQ|6
محمود توبة|Mahmoud Tobah|||||DKNQ|6
صانداى كيبويك|Sunday Chibuike|||||9D|6
صلاح سليمان|Salah Soliman|||||ENQ|6
نور السيد|Nour El Sayed|||||ENQ|6
علاء علي|Alaa Ali|||||EKOPQ|6
عمرو عادل|Amr Adel|||||ELPQ|6
محمد عنتر|Mohamed Antar|||||EGQ|6
محمد شعبان|Mohamed Shaaban|||||EMNQ|6
أشرف يوسف|Youssef Ashraf|||||!EQ|6
أحمد سمير|Ahmed Samir|||||EQ|6
إرنيست بابا آركو|Ernest Papa Arko|||||/EO|6
جميل عثمان|Gamil Osman|||||EQ|6
محمود أبو رجيلة|Mahmoud Abou-Regaila|||||EQ|6
يوسف أوباما|Youssef Obama|||||!ELPQ|6
محمد صبري|Mohamed Sabry|||||!ELQ|6
علي احمد سيد|Ali Ahmed Sayed|||||EFQ|6|ابو علاء
إسلام جمال|Islam Gamal|||||EFQ|6
ميمي درويش|Mimi Darwish|||||FQ|6
صلاح أمين|Salah Amin|||||FOQ|6
شوقي السعيد|Shawky El Said|||||FQ|6
أحمد عاطف|Ahmed Atef|||||!GMQ|6
إيهاب المصري|Ihab El-Masry|||||KMOQ|6
شريف البيلي|Sherif El Baily|||||KMQ|6|شيريف ال بايلى
الهاني سليمان|El Hany Soliman|||||LQ|6
عبد الله الصاوي|Abdullah El-Sawy|||||MQ|6
أحمد مصطفى|Ahmed Mostafa|||||NPQ|6|اهميد موستافا
مليك زرقان|Malik Zorgane|||||!5|6
جونيور لوكوسا|Junior Lokosa|||||!9|6
ديفيد تاياكاسى|David Tyavkase|||||!9|6
`,
};
