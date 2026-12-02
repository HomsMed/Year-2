(function(){
var __errs=[];function __lerr(e){__errs.push(String(e&&e.stack||e));try{console.error("legacy:",e)}catch(x){}}
window.LG={errs:__errs,go:function(c){
if(c[0]==="show")show(c[1]);
else if(c[0]==="ex")exOpen(c[1]);
else if(c[0]==="pts")ptsOpen(c[1]);
else if(c[0]==="notes"){if(!window.NA){window.NA=NOTES.slice();window.MA=MAPS.slice()}
NOTES.length=0;MAPS.length=0;
NA.filter(function(n){return c[1]?/^النسج/.test(n[0]):!/^النسج/.test(n[0])}).forEach(function(n){NOTES.push(n)});
MA.filter(function(m){return c[1]?m[1]==="النسج":m[1]!=="النسج"}).forEach(function(m){MAPS.push(m)});
nTab=c[2];show("notes")}}};

try{var BASE=`العضلة الجبهية القذالية|Musculus occipitofrontalis|Occipitofrontalis muscle
العضلة الدويرية العينية|Musculus orbicularis oculi|Orbicularis oculi muscle
العضلة الوجنية الكبيرة|Musculus zygomaticus major|Zygomaticus major muscle
العضلة المبوقة|Musculus buccinator|Buccinator muscle
العضلة الضحكية|Musculus risorius|Risorius muscle
العضلة الذقنية|Musculus mentalis|Mentalis muscle
شريان سباتي باطن|Arteria carotis interna|Internal carotid artery
شريان سباتي ظاهر|Arteria carotis externa|External carotid artery
شريان عيني|Arteria ophthalmica|Ophthalmic artery
عصب مثلث التوائم|Nervus trigeminus|Trigeminal nerve
غدة نكفية|Glandula parotidea|Parotid gland
سفاق|Aponeurosis|Epicranial aponeurosis
العظم الجبهي|Os frontale|Frontal bone
العظم الوتدي|Os sphenoidale|Sphenoid bone
العظم الغربالي|Os ethmoidale|Ethmoid bone
العظم القذالي|Os occipitale|Occipital bone
العظم الصدغي|Os temporale|Temporal bone
العظم الجداري|Os parietale|Parietal bone
عظم الفك السفلي|Mandibula|Mandible
العظم الوجني|Os zygomaticum|Zygomatic bone
العظم الحنكي|Os palatinum|Palatine bone
العظم الدمعي|Os lacrimale|Lacrimal bone
العظم الأنفي|Os nasale|Nasal bone
الحاجز الأنفي|Septum nasi|Nasal septum
العرف الجبهي|Crista frontalis|Frontal crest
الدرز الإكليلي|Sutura coronalis|Coronal suture
الدرز السهمي|Sutura sagittalis|Sagittal suture
الدرز اللامي|Sutura lambdoidea|Lambdoid suture
الحفرة القحفية الأمامية|Fossa cranii anterior|Anterior cranial fossa
صفيحة مصفوية|Lamina cribrosa|Cribriform plate
الجيب الفكي|Sinus maxillaris|Maxillary sinus
الناتئ الإبري|Processus styloideus|Styloid process
الناتئ الخشائي|Processus mastoideus|Mastoid process
الناتئ المنقاري|Processus coronoideus|Coronoid process
الناتئ اللقمي|Processus condylaris|Condylar process
الثلمة الفكية السفلية|Incisura mandibulae|Mandibular notch
العصب الوجهي|Nervus facialis|Facial nerve
العصب البصري|Nervus opticus|Optic nerve
العصب المبهم|Nervus vagus|Vagus nerve
الغدة الدرقية|Glandula thyroidea|Thyroid gland
العضلة القترائية|Musculus sternocleidomastoideus|Sternocleidomastoid muscle
العضلة شبه المنحرفة|Musculus trapezius|Trapezius muscle
الوريد الوداجي الباطن|Vena jugularis interna|Internal jugular vein
الغمد السباتي|Vagina carotica|Carotid sheath
الشريان الفقري|Arteria vertebralis|Vertebral artery
العظم اللامي|Os hyoideum|Hyoid bone
العضلة مغضنة الحاجب|Musculus corrugator supercilii|Corrugator supercilii muscle
العضلة الناشلة|Musculus procerus|Procerus muscle
العضلة الأنفية|Musculus nasalis|Nasalis muscle
العضلة الخافضة للوترة|Musculus depressor septi nasi|Depressor septi nasi muscle
العضلة الأذنية الأمامية|Musculus auricularis anterior|Anterior auricular muscle
العضلة الأذنية الخلفية|Musculus auricularis posterior|Posterior auricular muscle
العضلة الأذنية العلوية|Musculus auricularis superior|Superior auricular muscle
العضلة رافعة الشفة العلوية وجناح الأنف|Musculus levator labii superioris alaeque nasi|Levator labii superioris alaeque nasi muscle
العضلة رافعة الشفة العلوية|Musculus levator labii superioris|Levator labii superioris muscle
العضلة رافعة الصوار|Musculus levator anguli oris|Levator anguli oris muscle
العضلة الوجنية الصغيرة|Musculus zygomaticus minor|Zygomaticus minor muscle
العضلة الدويرية الفموية|Musculus orbicularis oris|Orbicularis oris muscle
العضلة خافضة الصوار|Musculus depressor anguli oris|Depressor anguli oris muscle
العضلة خافضة الشفة السفلية|Musculus depressor labii inferioris|Depressor labii inferioris muscle
شريان فوق بكري|Arteria supratrochlearis|Supratrochlear artery
شريان فوق حجاجي|Arteria supraorbitalis|Supraorbital artery
عصب أذني كبير|Nervus auricularis magnus|Great auricular nerve
نسيج ضام|Tela connectiva|Connective tissue
سمحاق عظمي|Periosteum|Periosteum
عصب وجني صدغي|Nervus zygomaticotemporalis|Zygomaticotemporal nerve
العصب الأذني الصدغي|Nervus auriculotemporalis|Auriculotemporal nerve
العصب القذالي الصغير|Nervus occipitalis minor|Lesser occipital nerve
العصب القذالي الكبير|Nervus occipitalis major|Greater occipital nerve
القرين الأنفي السفلي|Concha nasalis inferior|Inferior nasal concha
صدفة جبهية|Squama frontalis|Frontal squama
حافة فوق الحجاج|Margo supraorbitalis|Supraorbital margin
ثلمة فوق الحجاج|Incisura supraorbitalis|Supraorbital notch
القوس الحاجبية|Arcus superciliaris|Superciliary arch
ثلم الجيب السهمي العلوي|Sulcus sinus sagittalis superioris|Groove for superior sagittal sinus
الانطباعات الإصبعية|Impressiones digitatae|Digitate impressions
الحفرة البكرية|Fovea trochlearis|Trochlear fovea
حفرة الغدة الدمعية|Fossa glandulae lacrimalis|Lacrimal fossa
الثلمة الغربالية|Incisura ethmoidalis|Ethmoidal notch
الجيبان الجبهيان|Sinus frontales|Frontal sinuses
نفقان غربالیان|Canales ethmoidales|Ethmoidal canals
الشوكة الأنفية|Spina nasalis|Nasal spine
الناتئ الجبهي للفكي|Processus frontalis maxillae|Frontal process of maxilla
صفيحة عمودية|Lamina perpendicularis|Perpendicular plate
التيه الغربالي|Labyrinthus ethmoidalis|Ethmoidal labyrinth
ألياف العصب الشمي|Fila olfactoria|Olfactory nerve fibers
البصلة الشمية|Bulbus olfactorius|Olfactory bulb
غضروف الوتيرة الأنفية|Cartilago septi nasi|Nasal septal cartilage
خلايا غربالية|Cellulae ethmoidales|Ethmoidal cells
قرين أنفي علوي|Concha nasalis superior|Superior nasal concha
قرين أنفي متوسط|Concha nasalis media|Middle nasal concha
صماخ أنفي أوسط|Meatus nasi medius|Middle nasal meatus
الفرجة الهلالية|Hiatus semilunaris|Semilunar hiatus
الفقاعة الغربالية|Bulla ethmoidalis|Ethmoidal bulla
جسم العظم الوتدي|Corpus ossis sphenoidalis|Body of sphenoid bone
جناحان صغيران|Alae minores|Lesser wings
جناحان كبيران|Alae majores|Greater wings
ناتئان جناحيان|Processus pterygoidei|Pterygoid processes
الجيب الوتدي|Sinus sphenoidalis|Sphenoidal sinus
تلم المصالبة|Sulcus chiasmatis|Chiasmatic sulcus
النفقان البصريان|Canales optici|Optic canals
الحفرة النخامية|Fossa hypophysialis|Hypophysial fossa
الغدة النخامية|Glandula pituitaria|Pituitary gland
المنقار الوتدي|Rostrum sphenoidale|Sphenoidal rostrum
الثلم السباتي|Sulcus caroticus|Carotid sulcus
الجيب الكهفي|Sinus cavernosus|Cavernous sinus
الشق الحجاجي العلوي|Fissura orbitalis superior|Superior orbital fissure
الشريان السحائي الأوسط|Arteria meningea media|Middle meningeal artery
العصب الفكي العلوي|Nervus maxillaris|Maxillary nerve
الحفرة الجناحية الحنكية|Fossa pterygopalatina|Pterygopalatine fossa
العصب محرك العين|Nervus oculomotorius|Oculomotor nerve
العصب العيني|Nervus ophthalmicus|Ophthalmic nerve
العصب البكري|Nervus trochlearis|Trochlear nerve
العصب مبعد العين|Nervus abducens|Abducent nerve
الشق الحجاجي السفلي|Fissura orbitalis inferior|Inferior orbital fissure
العضلة الجناحية الإنسية|Musculus pterygoideus medialis|Medial pterygoid muscle
العضلة الجناحية الوحشية|Musculus pterygoideus lateralis|Lateral pterygoid muscle
الشص الجناحي|Hamulus pterygoideus|Pterygoid hamulus
العضلة موترة شراع الحنك|Musculus tensor veli palatini|Tensor veli palatini muscle
القسم الصخري للعظم الصدغي|Pars petrosa ossis temporalis|Petrous part of temporal bone
الشريان القاعدي|Arteria basilaris|Basilar artery
عاصرة البلعوم العلوية|Musculus constrictor pharyngis superior|Superior pharyngeal constrictor muscle
الناتئ الوداجي|Processus jugularis|Jugular process
الخط القفوي العلوي|Linea nuchalis superior|Superior nuchal line
اللقمة القذالية|Condylus occipitalis|Occipital condyle
النفق تحت اللساني|Canalis nervi hypoglossi|Hypoglossal canal
الحدبة الجدارية|Eminentia parietalis|Parietal eminence
صماخ السمع الخارجي|Meatus acusticus externus|External acoustic meatus
العصب الصخري الكبير|Nervus petrosus major|Greater petrosal nerve
صماخ السمع الباطن|Meatus acusticus internus|Internal acoustic meatus
العصب الدهليزي القوقعي|Nervus vestibulocochlearis|Vestibulocochlear nerve
الحفرة الوداجية|Fossa jugularis|Jugular fossa
العضلة الإبرية اللامية|Musculus stylohyoideus|Stylohyoid muscle
العضلة الإبرية البلعومية|Musculus stylopharyngeus|Stylopharyngeus muscle
العضلة الإبرية اللسانية|Musculus styloglossus|Styloglossus muscle
الثقبة الإبرية الخشائية|Foramen stylomastoideum|Stylomastoid foramen
النفق السباتي|Canalis caroticus|Carotid canal
الثقبة تحت الحجاجية|Foramen infraorbitale|Infraorbital foramen
الحفرة النابية|Fossa canina|Canine fossa
الشريان الفكي|Arteria maxillaris|Maxillary artery
الثقبة الذقنية|Foramen mentale|Mental foramen
النفق الفكي|Canalis mandibulae|Mandibular canal
الخط المائل|Linea obliqua|Oblique line
العضلة الذقنية اللامية|Musculus geniohyoideus|Geniohyoid muscle
العضلة الماضغة|Musculus masseter|Masseter muscle
اللسين|Lingula mandibulae|Lingula of mandible
مفصل صدغي فكي|Articulatio temporomandibularis|Temporomandibular joint
قرص مفصلي|Discus articularis|Articular disc
المحفظة المفصلية|Capsula articularis|Articular capsule
شق كلازر|Fissura petrotympanica|Petrotympanic fissure
شريان صدغي سطحي|Arteria temporalis superficialis|Superficial temporal artery
الغدة تحت الفك السفلي|Glandula submandibularis|Submandibular gland
الغدة تحت اللسان|Glandula sublingualis|Sublingual gland
قناة الغدة النكفية|Ductus parotideus|Parotid duct
الوريد الوجهي|Vena facialis|Facial vein
الوريد الوداجي الظاهر|Vena jugularis externa|External jugular vein
العصب البلعومي اللساني|Nervus glossopharyngeus|Glossopharyngeal nerve
الجذع الودي|Truncus sympathicus|Sympathetic trunk
العصب الحنجري العلوي|Nervus laryngeus superior|Superior laryngeal nerve
الشريان الدرقي العلوي|Arteria thyroidea superior|Superior thyroid artery
اللوزة الحنكية|Tonsilla palatina|Palatine tonsil
الشريان الزاوي|Arteria angularis|Angular artery
الشريان القذالي|Arteria occipitalis|Occipital artery
العصب الحنجري الراجع|Nervus laryngeus recurrens|Recurrent laryngeal nerve
الحلقة الشريانية|Circulus arteriosus cerebri|Cerebral arterial circle (Circle of Willis)
الحديبة البلعومية|Tuberculum pharyngeum|Pharyngeal tubercle
الرفاية البلعومية|Raphe pharyngis|Pharyngeal raphe
حافتان لاميتان|Margo lambdoideus|Lambdoidal borders
حافتان خشائيتان|Margo mastoideus|Mastoid borders
القسم الخشائي للعظم الصدغي|Pars mastoidea ossis temporalis|Mastoid part of temporal bone
صدفة القذالي|Squama occipitalis|Squamous part of occipital bone
الناشزة القذالية الخارجية|Protuberantia occipitalis externa|External occipital protuberance
البارزة الصليبية|Eminentia cruciformis|Cruciform eminence
العرف القذالي الداخلي|Crista occipitalis interna|Internal occipital crest
الحفرة القحفية الخلفية|Fossa cranii posterior|Posterior cranial fossa
النفق اللقمي|Canalis condylaris|Condylar canal
الخط الصدغي العلوي|Linea temporalis superior|Superior temporal line
الخط الصدغي السفلي|Linea temporalis inferior|Inferior temporal line
قسم صدفي|Pars squamosa|Squamous part
قسم خشائي|Pars mastoidea|Mastoid part
قسم صخري|Pars petrosa|Petrous part
الناتئ الوجني|Processus zygomaticus|Zygomatic process
الحفرة تحت الفك السفلي|Fossa submandibularis|Submandibular fossa
تلم الجيب السيني|Sulcus sinus sigmoidei|Groove for sigmoid sinus
تلم الجيب المستعرض|Sulcus sinus transversi|Groove for transverse sinus
غار الخشاء|Antrum mastoideum|Mastoid antrum
الشق الصخري الصدفي|Fissura petrosquamosa|Petrosquamous fissure
البارزة المقوسة|Eminentia arcuata|Arcuate eminence
انطباع ثلاثي التوائم|Impressio trigeminalis|Trigeminal impression
العضلة الشوكية نصف الرأسية|Musculus semispinalis capitis|Semispinalis capitis muscle
الثلمة الوداجية|Incisura jugularis|Jugular notch
الرباط الإبري اللامي|Ligamentum stylohyoideum|Stylohyoid ligament
ناتئ جبهي|Processus frontalis|Frontal process
ناتئ حنكي|Processus palatinus|Palatine process
ناتئ سنخي|Processus alveolaris|Alveolar process
التلم تحت الحجاجي|Sulcus infraorbitalis|Infraorbital sulcus
الثلمة الأنفية للفكي|Incisura nasalis maxillae|Nasal notch of maxilla
الفرجة الفكية|Hiatus maxillaris|Maxillary hiatus
حدبة الفكي العلوي|Tuber maxillae|Maxillary tuberosity
نفق قاطعي|Canalis incisivus|Incisive canal
الحفرة القاطعية|Fossa incisiva|Incisive fossa
قوس سنخية علوية|Arcus alveolaris maxillae|Maxillary alveolar arch
رباط السن|Ligamentum periodontale|Periodontal ligament
حفرة كيس الدمع|Fossa sacci lacrimalis|Fossa for lacrimal sac
الحفرة الصدغية|Fossa temporalis|Temporal fossa
مفصل زلالي|Articulatio synovialis|Synovial joint
الناشزة الذقنية|Protuberantia mentalis|Mental protuberance
الضاحكة الأولى|Dens premolaris primus|First premolar tooth
الشوكة الذقنية|Spina mentalis|Mental spine
الخط الضرسي اللامي|Linea mylohyoidea|Mylohyoid line
الحفرة تحت اللسانية|Fossa sublingualis|Sublingual fossa
فرع الفكي السفلي|Ramus mandibulae|Ramus of mandible
الأحدوبات الماضغة|Tuberositas masseterica|Masseteric tuberosity
الرباط الوتدي الفكي السفلي|Ligamentum sphenomandibulare|Sphenomandibular ligament
النقرة الجناحية|Fovea pterygoidea|Pterygoid fovea
قرنان كبيران|Cornua majora|Greater horns
قرنان صغيران|Cornua minora|Lesser horns
عضلة ضرسية لامية|Musculus mylohyoideus|Mylohyoid muscle
عضلة لامية لسانية|Musculus hyoglossus|Hyoglossus muscle
عضلة قصية لامية|Musculus sternohyoideus|Sternohyoid muscle
عضلة كتفية لامية|Musculus omohyoideus|Omohyoid muscle
غشاء درقي لامي|Membrana thyrohyoidea|Thyrohyoid membrane
مفصل غضروفي|Junctura cartilaginea|Cartilaginous joint
طبقة ليفية غضروفية|Stratum fibrocartilagineum|Fibrocartilaginous layer
حديبة مفصلية|Tuberculum articulare|Articular tubercle
لقمة الفكي السفلي|Caput mandibulae|Head of mandible
الرباط الجانبي الوحشي|Ligamentum laterale|Lateral ligament
الرباط الجانبي الإنسي|Ligamentum mediale|Medial ligament
الرباط الأمامي|Ligamentum anterius|Anterior ligament
الرباط الخلفي|Ligamentum posterius|Posterior ligament
الرباط الإبري الفكي السفلي|Ligamentum stylomandibulare|Stylomandibular ligament
شريان أذني خلفي|Arteria auricularis posterior|Posterior auricular artery
الدرز غير المتدرج|Sutura plana|Plain suture
الدرز المسنن|Sutura serrata|Serrate suture
القوس فوق الحجاجية|Arcus supraorbitalis|Supraorbital arch
حواف جوف الحجاج|Margo orbitalis|Orbital margin
الرباط الجفني الأنسي|Ligamentum palpebrale mediale|Medial palpebral ligament
الرفاء الجفني الوحشي|Raphe palpebralis lateralis|Lateral palpebral raphe
الكيس الدمعي|Saccus lacrimalis|Lacrimal sac
الثلمة الأنفية|Incisura nasalis|Nasal notch
جناح الأنف|Ala nasi|Ala of nose
القاطع المركزي|Dens incisivus medialis|Central incisor
الغشاء المخاطي للشفتين|Tunica mucosa labiorum|Labial mucosa
لفافة الغدة النكفية|Fascia parotidea|Parotid fascia
العضلات حول الفم|Musculi circumorales|Perioral muscles
الارتفاق الذقني|Symphysis menti|Mental symphysis
عضلات حول الأذن|Musculi periauriculares|Periauricular muscles
عضلة صدغية|Musculus temporalis|Temporalis muscle
اللفافة الصدغية|Fascia temporalis|Temporal fascia
الرحى الثانية|Dens molaris secundus|Second molar
الغشاء المخاطي|Tunica mucosa|Mucous membrane
الحليمات الذوقية|Papillae gustatoriae|Taste papillae
إفراز مصلي|Secretio serosa|Serous secretion
إفراز مخاطي|Secretio mucosa|Mucous secretion
اللفافة الرقبية العميقة|Fascia cervicalis profunda|Deep cervical fascia
منطقة المثلث السباتي|Trigonum caroticum|Carotid triangle
فروع صدغية|Rami temporales|Temporal branches
فرع وجني|Ramus zygomaticus|Zygomatic branch
فروع شدقية|Rami buccales|Buccal branches
فرع هامشي|Ramus marginalis mandibulae|Marginal mandibular branch
فرع عنقي|Ramus colli|Cervical branch
الوريد خلف الفكي السفلي|Vena retromandibularis|Retromandibular vein
عقد لمفاوية سطحية|Nodi lymphoidei superficiales|Superficial lymph nodes
الوريد الأذني الخلفي|Vena auricularis posterior|Posterior auricular vein
عقد لمفاوية عميقة|Nodi lymphoidei profundi|Deep lymph nodes
العصب الصخري الصغير|Nervus petrosus minor|Lesser petrosal nerve
الحليمة تحت اللسانية|Caruncula sublingualis|Sublingual caruncle
لفافة سطحية|Fascia superficialis|Superficial fascia
العضلة الصدرية|Musculus pectoralis|Pectoralis muscle
الفرع الرقبي للعصب الوجهي|Ramus colli nervi facialis|Cervical branch of facial nerve
الطبقة المغمدة|Lamina investiens|Investing layer
اللفافة أمام الفقار|Fascia prevertebralis|Prevertebral fascia
المثلث الخلفي للعنق|Trigonum cervicale posterius|Posterior triangle of neck
الضلع الأولى|Costa prima|First rib
الغمد الإبطي|Vagina axillaris|Axillary sheath
اللفافة أمام الرغامى|Fascia pretrachealis|Pretracheal fascia
جارات الدرق|Glandulae parathyroideae|Parathyroid glands
الغضروف الدرقي|Cartilago thyroidea|Thyroid cartilage
قوس الأبهر|Arcus aortae|Aortic arch
عضلات فوق اللامي|Musculi suprahyoidei|Suprahyoid muscles
عضلة ذات البطنين|Musculus digastricus|Digastric muscle
عضلات تحت اللامي|Musculi infrahyoidei|Infrahyoid muscles
العضلة القصية الدرقية|Musculus sternothyroideus|Sternothyroid muscle
العضلة الدرقية اللامية|Musculus thyrohyoideus|Thyrohyoid muscle
المستقيمة الرأسية الأمامية|Musculus rectus capitis anterior|Rectus capitis anterior muscle
المستقيمة الرأسية الجانبية|Musculus rectus capitis lateralis|Rectus capitis lateralis muscle
الطويلة الرأسية|Musculus longus capitis|Longus capitis muscle
الطويلة العنقية|Musculus longus colli|Longus colli muscle
الأخمعية الأمامية|Musculus scalenus anterior|Anterior scalene muscle
الأخمعية الوسطى|Musculus scalenus medius|Middle scalene muscle
الأخمعية الخلفية|Musculus scalenus posterior|Posterior scalene muscle
عضلات خلف الفقار|Musculi suboccipitales|Suboccipital muscles
الترقوة|Clavicula|Clavicle
العصب اللاحق|Nervus accessorius|Accessory nerve
شوكة الكتف|Spina scapulae|Spine of scapula
العصب الرقبي|Nervus cervicalis|Cervical nerve
الحزام الكتفي|Cingulum membri superioris|Shoulder girdle
العمود الفقري|Columna vertebralis|Vertebral column
الوتر الوسطاني|Tendo intermedius|Intermediate tendon
العصب تحت اللساني|Nervus hypoglossus|Hypoglossal nerve
الضفيرة العضدية|Plexus brachialis|Brachial plexus
الناتئ المعترض|Processus transversus|Transverse process
الرباط القذالي|Ligamentum nuchae|Nuchal ligament
العضلة الطحالية الرأسية|Musculus splenius capitis|Splenius capitis muscle
العضلة الطحالية العنقية|Musculus splenius cervicis|Splenius cervicis muscle
نصف الشوكية العنقية|Musculus semispinalis cervicis|Semispinalis cervicis muscle
الشريان تحت الترقوة|Arteria subclavia|Subclavian artery
الجذع العضدي الرأسي|Truncus brachiocephalicus|Brachiocephalic trunk
الشريان السباتي الأصلي الأيسر|Arteria carotis communis sinistra|Left common carotid artery
مفصل قصي ترقي|Articulatio sternoclavicularis|Sternoclavicular joint
الجيب السباتي|Sinus caroticus|Carotid sinus
الجسم السباتي|Glomus caroticum|Carotid body
العصب الحنجري الظاهر|Nervus laryngeus externus|External laryngeal nerve
العضلة الحلقية الدرقية|Musculus cricothyroideus|Cricothyroid muscle
معصرة البلعوم الوسطى|Musculus constrictor pharyngis medius|Middle pharyngeal constrictor muscle
الشريان الحنكي الصاعد|Arteria palatina ascendens|Ascending palatine artery
الشريان تحت الذقني|Arteria submentalis|Submental artery
الشريان الشفوي السفلي|Arteria labialis inferior|Inferior labial artery
الشريان الشفوي العلوي|Arteria labialis superior|Superior labial artery
الشريان الأنفي الوحشي|Arteria nasalis lateralis|Lateral nasal artery
الشريان البلعومي الصاعد|Arteria pharyngea ascendens|Ascending pharyngeal artery
الشريان الطبلي الأمامي|Arteria tympanica anterior|Anterior tympanic artery
الشريان السنخي السفلي|Arteria alveolaris inferior|Inferior alveolar artery
الشريان الشدقي|Arteria buccalis|Buccal artery
الشريان الماضغي|Arteria masseterica|Masseteric artery
الشريان تحت الحجاجي|Arteria infraorbitalis|Infraorbital artery
الشريان الحنكي النازل|Arteria palatina descendens|Descending palatine artery
الشريان الوتدي الحنكي|Arteria sphenopalatina|Sphenopalatine artery
الجذع الضلعي الرقبي|Truncus costocervicalis|Costocervical trunk
الشريان الرقبي العميق|Arteria cervicalis profunda|Deep cervical artery
الشريان الرقبي المعترض|Arteria transversa colli|Transverse cervical artery
الشريان فوق الكتف|Arteria suprascapularis|Suprascapular artery
الشريان الإبطي|Arteria axillaris|Axillary artery
الوريد الصدغي السطحي|Vena temporalis superficialis|Superficial temporal vein
الوريد الفكي|Vena maxillaris|Maxillary vein
الوريد القذالي|Vena occipitalis|Occipital vein
الوريد الوداجي الأمامي|Vena jugularis anterior|Anterior jugular vein
الوريد الزاوي|Vena angularis|Angular vein
الوريد فوق البكري|Vena supratrochlearis|Supratrochlear vein
الوريد فوق الحجاج|Vena supraorbitalis|Supraorbital vein
وريد عيني|Vena ophthalmica|Ophthalmic vein
الضفيرة الوريدية الجناحية|Plexus venosus pterygoideus|Pterygoid venous plexus
المثلث الخطر|Trigonum faciei periculosum|Danger triangle of face
الثقبة الوداجية|Foramen jugulare|Jugular foramen
الجيب السيني|Sinus sigmoideus|Sigmoid sinus
الوريد العضدي الرأسي|Vena brachiocephalica|Brachiocephalic vein
الوريد اللساني|Vena lingualis|Lingual vein
الوريد الدرقي العلوي|Vena thyroidea superior|Superior thyroid vein
الوريد الدرقي السفلي|Vena thyroidea inferior|Inferior thyroid vein
العقد تحت الذقنية|Nodi lymphoidei submentales|Submental lymph nodes
العقد تحت الفكي السفلي|Nodi lymphoidei submandibulares|Submandibular lymph nodes
العقد النكفية|Nodi lymphoidei parotidei|Parotid lymph nodes
العقد الخشائية|Nodi lymphoidei mastoidei|Mastoid lymph nodes
العقد القذالية|Nodi lymphoidei occipitales|Occipital lymph nodes
الجذع الوداجي الأيسر|Truncus jugularis sinister|Left jugular trunk
الجذع الوداجي الأيمن|Truncus jugularis dexter|Right jugular trunk
القناة اللمفاوية اليمنى|Ductus lymphaticus dexter|Right lymphatic duct
القحف الحشوي|Viscerocranium (Splanchnocranium)|Viscerocranium (Facial skeleton)
العضلة المائلة العينية العلوية|Musculus obliquus superior|Superior oblique muscle
العصبان الغربالان|Nervi ethmoidales|Ethmoidal nerves
العصب الغربالي الأمامي|Nervus ethmoidalis anterior|Anterior ethmoidal nerve
الناتئ الحجاجي للعظم الحنكي|Processus orbitalis ossis palatini|Orbital process of palatine bone
الردب الوتدي الغربالي|Recessus sphenoethmoidalis|Sphenoethmoidal recess
العرف الوتدي|Crista sphenoidalis|Sphenoidal crest
العرف تحت الصدغي|Crista infratemporalis|Infratemporal crest
تلم النفير البلعومي الطبلي|Sulcus tubae pharyngotympanicae|Sulcus for pharyngotympanic tube
شوكة الوتدي|Spina ossis sphenoidalis|Spine of sphenoid bone
النفق الجناحي|Canalis pterygoideus|Pterygoid canal
الحفرة الزورقية|Fossa scaphoidea|Scaphoid fossa
انطباعات لفروع الشريان السحائي الأوسط|Sulci arteriosi|Grooves for branches of middle meningeal artery
البصلة الوداجية|Bulbus venae jugularis superior|Jugular bulb
الفتحة الظاهرة للنفق السباتي|Apertura externa canalis carotici|External opening of carotid canal
نفق العصب الوجهي|Canalis nervi facialis|Facial canal
الناتئ الفكي للوجني|Processus maxillaris ossis zygomatici|Maxillary process of zygomatic bone
التلم الحنكي الكبير|Sulcus palatinus major|Greater palatine groove
عرف المحارة السفلية|Crista conchalis|Conchal crest
تلم قاطعي|Sulcus incisivus|Incisive sulcus
الجدار الإنسي للحجاج|Paries medialis orbitae|Medial wall of orbit
التلم الضرسي اللامي|Sulcus mylohyoideus|Mylohyoid groove
الخوذة السفاقية|Galea aponeurotica|Galea aponeurotica (Epicranial aponeurosis)
الحفرة القاطعية للفكي السفلي|Fossa incisiva mandibulae|Incisive fossa of mandible
النكفة وقبضة القص|Glandula parotidea et manubrium sterni|Parotid gland and manubrium sterni
النواتئ الشوكية للفقرات الرقبية|Processus spinosi vertebrarum cervicalium|Spinous processes of cervical vertebrae
الفقرة الصدرية الثالثة|Vertebra thoracica tertia|Third thoracic vertebra
الشريان السباتي الأصلي والباطن|Arteriae carotis communis et interna|Common and internal carotid arteries
الجزء الشوكي للعصب الإضافي|Pars spinalis nervi accessorii|Spinal part of accessory nerve
الفقرات الصدرية|Vertebrae thoracicae|Thoracic vertebrae
العصب الرقبي الأول|Nervus cervicalis primus|First cervical nerve
العصب الضرسي اللامي|Nervus mylohyoideus|Mylohyoid nerve
الفقرية الخلفية|Musculi dorsi profundi|Posterior vertebral muscles
العضلات جانب الفقار|Musculi colli laterales|Lateral vertebral muscles
الخط المائل للغضروف الدرقي|Linea obliqua cartilaginis thyroideae|Oblique line of thyroid cartilage
الضلع|Costa|Rib
الأعصاب الرقبية|Nervi cervicales|Cervical nerves
غمد العضلة الطحالية|Fascia splenii|Splenius fascia
الشريان تحت الترقوة الأيسر|Arteria subclavia sinistra|Left subclavian artery
المثلث السباتي والغمد السباتي|Trigonum caroticum et vagina carotica|Carotid triangle and carotid sheath
فرع بلعومي للمبهم|Ramus pharyngeus nervi vagi|Pharyngeal branch of vagus nerve
الفرع اللوزي|Ramus tonsillaris|Tonsillar branch
صيوان الأذن|Auricula|Auricle
الثلم القذالي|Sulcus occipitalis|Occipital groove
الشريان الصدري الباطن|Arteria thoracica interna|Internal thoracic artery
الشريان الوربي العلوي|Arteria intercostalis suprema|Supreme intercostal artery
شريان النفق الجناحي|Arteria canalis pterygoidei|Artery of pterygoid canal
الشريان ظهر الكتف|Arteria dorsalis scapulae|Dorsal scapular artery
الجيوب السحائية|Venae meningeae|Meningeal veins
الأوردة العينية|Venae ophthalmicae|Ophthalmic veins
الوريد الوداجي الظاهر الخلفي|Vena jugularis externa posterior|Posterior external jugular vein
الوريد الرقبي المعترض|Vena transversa colli|Transverse cervical vein
الوريد فوق الكتف|Vena suprascapularis|Suprascapular vein
وريد شفوي علوي|Vena labialis superior|Superior labial vein
وريد شفوي سفلي|Vena labialis inferior|Inferior labial vein
البصلة الوداجية العلوية|Bulbus superior venae jugularis internae|Superior bulb of internal jugular vein
البصلة الوداجية السفلية|Bulbus inferior venae jugularis internae|Inferior bulb of internal jugular vein
دسام ثنائي الشرف|Valvula venosa (Valvula bicuspidalis)|Venous valve (Bicuspid venous valve)
الوريد البلعومي|Vena pharyngea|Pharyngeal vein
العقد اللمفية الرقبية العميقة|Nodi lymphoidei cervicales profundi|Deep cervical lymph nodes
العقد حول البلعوم|Nodi lymphoidei peripharyngei|Peripharyngeal lymph nodes
العقد أمام الرغامى|Nodi lymphoidei pretracheales|Pretracheal lymph nodes
العقد أمام الحنجرة|Nodi lymphoidei prelaryngeales|Prelaryngeal lymph nodes
العقد الرقبية الأمامية|Nodi lymphoidei cervicales anteriores|Anterior cervical lymph nodes
العقد الرقبية السطحية|Nodi lymphoidei cervicales superficiales|Superficial cervical lymph nodes
الجذع اللمفي الوداجي|Truncus jugularis|Jugular lymphatic trunk`.split("\n").map(l=>l.split("|"));
}catch(__e){__lerr(__e)}
try{var LN=["العربي","اللاتيني","الإنجليزي"],DAY=864e5,IV=[0,1,2,4,7,14];
}catch(__e){__lerr(__e)}
try{var $=id=>document.getElementById(id);
}catch(__e){__lerr(__e)}
try{var S={cards:{},extra:[],f:{r:0,c:0},set:{dl:"2026-12-22",pd:0,tm:"20:00",th:matchMedia("(prefers-color-scheme:dark)").matches?"night":"day",bg:"#f3f8f9",ac:"#1f7f99"},day:{d:"",n:0},ln:""};
}catch(__e){__lerr(__e)}
try{try{const r=localStorage.getItem("sciteam_mcq_v2:legacy");if(r){const o=JSON.parse(r);S={...S,...o,set:{...S.set,...o.set}};if(!S.cards||typeof S.cards!=="object")S.cards={};if(!Array.isArray(S.extra))S.extra=[];S.f={r:0,c:0,...(S.f||{})};S.day=S.day||{d:"",n:0}}}catch(e){}
}catch(__e){__lerr(__e)}
try{var save=()=>{try{localStorage.setItem("sciteam_mcq_v2:legacy",JSON.stringify(S))}catch(e){}};
}catch(__e){__lerr(__e)}
try{var CATS=["الكل","عظام ومعالم","عضلات","أعصاب","أوعية","أخرى (غدد، أربطة، مفاصل...)"],REGS=["الكل","رأس وعنق","طرف علوي","طرف سفلي"];
}catch(__e){__lerr(__e)}
function cat(t){const l=t[1];return /^Musculus|^Musculi/.test(l)||/muscle/i.test(t[2])?2:/^Nerv|^Fila|^Ansa|^Plexus|^Truncus sympathicus/.test(l)?3:/^Arteri|^Ven|^Truncus|^Circulus|^Vagina|^Sinus (cavernosus|sigmoideus|caroticus)/.test(l)?4:/^(Glandula|Ductus|Tonsilla|Ligament|Articulatio|Discus|Capsula|Tela|Fascia|Aponeurosis|Galea|Periosteum|Nodi|Larynx|Pharynx|Trachea|Oesophagus|Bulbus|Cellulae)/.test(l)?5:1}
try{var rg=t=>+t[3]||1;
}catch(__e){__lerr(__e)}
try{var all=()=>BASE.concat(S.extra);
}catch(__e){__lerr(__e)}
try{var terms=()=>all().filter(t=>(!S.f.r||rg(t)==S.f.r)&&(!S.f.c||cat(t)==S.f.c));
}catch(__e){__lerr(__e)}
try{var key=t=>t[2].toLowerCase();
}catch(__e){__lerr(__e)}
try{var today=()=>new Date().toISOString().slice(0,10);
}catch(__e){__lerr(__e)}
try{if(S.day.d!==today()){S.day={d:today(),n:0}}
}catch(__e){__lerr(__e)}
try{var card=t=>S.cards[key(t)]||(S.cards[key(t)]={b:0,due:0,seen:0});
}catch(__e){__lerr(__e)}
try{var shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
}catch(__e){__lerr(__e)}
function daysLeft(){return Math.max(1,Math.ceil((new Date(S.set.dl+"T23:59:59")-Date.now())/DAY))}
function quota(){const un=terms().filter(t=>!card(t).seen).length;const q=S.set.pd>0?S.set.pd:Math.ceil(un/Math.max(1,daysLeft()-5));return Math.max(0,Math.min(un,q-S.day.n))}
function dueList(){const n=Date.now();return terms().filter(t=>{const c=card(t);return c.seen&&c.due<=n})}
function theme(){const s=S.set;
 document.querySelectorAll("[data-th]").forEach(b=>b.classList.toggle("on",b.dataset.th===s.th));$("cust").classList.toggle("hide",s.th!=="custom")}
function home(){const T=terms(),done=T.filter(t=>card(t).b>=4).length;
 $("sDays").textContent=daysLeft();$("sQuota").textContent=quota();$("sDue").textContent=dueList().length;$("sDone").textContent=done;
 $("pb").style.width=(T.length?done/T.length*100:0)+"%";$("pt").textContent=done+" من "+T.length+" مصطلح";$("cnt").textContent="عدد المصطلحات الحالي: "+T.length}
function show(id){["home","sess","set","hist","ex","cyc","team","notes","pts"].forEach(x=>$(x).classList.toggle("hide",x!==id));const m=window.hmode|0,ss=id==="sess";$("t1").classList.toggle("on",id==="home"||(ss&&m===0));$("t3").classList.toggle("on",id==="hist"||(ss&&m===1));$("t4").classList.toggle("on",id==="cyc"||id==="ex"||(ss&&m>=2));$("t5").classList.toggle("on",id==="team");$("t2").classList.toggle("on",id==="set");$("t6").classList.toggle("on",id==="notes");if(id==="notes")nhome();window.scrollTo(0,0);if(id==="home")home();if(id==="hist")hhome();if(id==="ex")exhome();if(id==="team")tmLoad()}
try{$("t1").onclick=()=>show("home");
}catch(__e){__lerr(__e)}try{$("t2").onclick=()=>show("set");
}catch(__e){__lerr(__e)}

try{var Q=[],last="",t0=0,cur=null,stat={};
}catch(__e){__lerr(__e)}
try{$("go").onclick=()=>{window.hmode=0;$("quit").onclick=()=>{save();show("home")};if(!terms().length){alert("ما في مصطلحات بهالقسم بعد — ضيفها من الإعدادات");return}const learn=terms().filter(t=>!card(t).seen).slice(0,quota()).map(t=>({t,learn:1,tries:0}));
 Q=shuf(dueList().map(t=>({t,tries:0})).concat(learn));stat={k:0,w:0};show("sess");next()};
}catch(__e){__lerr(__e)}
try{$("quit").onclick=()=>{save();show("home")};
}catch(__e){__lerr(__e)}
function next(){
 if(!Q.length){$("card").innerHTML='<div class="msg">خلصت جلسة اليوم ✅</div><div class="row"><span>صح وسريع</span><b>'+stat.k+'</b></div><div class="row"><span>يحتاج إعادة</span><b>'+stat.w+'</b></div>';$("left").textContent="";save();return}
 let i=Q.findIndex(x=>key(x.t)!==last);if(i<0)i=0;cur=Q.splice(i,1)[0];last=key(cur.t);
 $("left").textContent="المتبقي: "+(Q.length+1);
 const t=cur.t,el=$("card");
 if(cur.learn){el.innerHTML='<div class="tag">كلمة جديدة</div>'+t.map((v,k)=>'<div class="row"><b>'+LN[k]+'</b><span dir="auto">'+v+'</span></div>').join("")+'<button class="p" id="ok" style="width:100%;margin-top:12px">فهمتها</button>';
  $("ok").onclick=()=>{const c=card(t);c.seen=1;c.b=0;S.day.n++;Q.splice(Math.min(3,Q.length),0,{t,tries:0});save();next()};return}
 const L3=[0,1,2].filter(k=>t[k]&&String(t[k]).trim());if(L3.length<2)L3.push(...[0,2].filter(k=>!L3.includes(k)));
 const a=L3[Math.random()*L3.length|0],rest=L3.filter(x=>x!==a),b=rest[Math.random()*rest.length|0];
 const T0=terms().filter(x=>x!==t&&x[a]!==t[a]&&x[b]&&x[b]!==t[b]),ct=cat(t);
 const pool=shuf(T0.filter(x=>cat(x)===ct)).concat(shuf(T0.filter(x=>cat(x)!==ct))).map(x=>x[b]);
 const opts=shuf([t[b]].concat([...new Set(pool)].slice(0,3)));
 el.innerHTML='<div class="tag">'+"المطلوب: اختر الاسم "+LN[b]+" لهذا المصطلح ("+LN[a]+")"+'</div><div class="q" dir="auto">'+t[a]+'</div><div id="os"></div>';
 opts.forEach(o=>{const bt=document.createElement("button");bt.className="opt";bt.dir="auto";bt.textContent=o;bt.onclick=()=>ans(bt,o===t[b],opts);$("os").appendChild(bt)});
 t0=Date.now();cur.b=b}
function ans(btn,ok,opts){$("card").classList.add(ok?"glow-ok":"glow-no");
 const dt=(Date.now()-t0)/1000,t=cur.t,c=card(t);
 document.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(x.textContent===t[cur.b])x.classList.add("ok")});
 if(!ok)btn.classList.add("no");
 let g=!ok?"forgot":dt<=5?"know":dt<=10?"half":"weak";
 const msgs={forgot:"غلط — رح ترجع بعد شوي",know:"صح وسريع — ممتاز",half:"صح بس بطيء — رح تنعاد",weak:"صح بس تأخرت كتير — رح تنعاد"};
 if(g==="know"){c.b=Math.min(5,c.b+1);stat.k++}
 else{stat.w++;if(g==="forgot"){c.b=0}else if(g==="weak"){c.b=Math.max(1,c.b-1)}else{c.b=Math.max(1,c.b)}
  const pos=g==="forgot"?3+(Math.random()*3|0):g==="weak"?6+(Math.random()*3|0):10+(Math.random()*3|0);
  if(cur.tries<3)Q.splice(Math.min(pos,Q.length),0,{t,tries:cur.tries+1})}
 let d=g==="know"?IV[c.b]:g==="half"?1:0;
 d=Math.min(d,Math.max(1,daysLeft()-2));
 c.due=g==="know"?Date.now()+d*DAY:Date.now()+(g==="half"?DAY:0);
 save();
 const m=document.createElement("div");m.className="msg";m.textContent=msgs[g]+" ("+dt.toFixed(1)+" ث)";$("card").appendChild(m);
 if(!ok){const w=document.createElement("div");w.className="msg";w.style.color="var(--no)";w.textContent="الصحيح: "+t[cur.b];$("card").appendChild(w)}t.forEach((v,k)=>{const r=document.createElement("div");r.className="row";r.innerHTML="<b>"+LN[k]+"</b>";const s=document.createElement("span");s.textContent=v;r.appendChild(s);$("card").appendChild(r)});
 const n=document.createElement("button");n.className="p";n.style.cssText="width:100%;margin-top:12px";const pg=PG[key(t)];if(pg)$("card").appendChild(srcTag("📍 راجع: ملف مصطلحات الرأس والعنق – ص."+pg,ok));gate(ok,next,$("card"))}

try{$("dl").value=S.set.dl;
}catch(__e){__lerr(__e)}try{$("pd").value=S.set.pd;
}catch(__e){__lerr(__e)}try{$("tm").value=S.set.tm;
}catch(__e){__lerr(__e)}try{$("cbg").value=S.set.bg;
}catch(__e){__lerr(__e)}try{$("cac").value=S.set.ac;
}catch(__e){__lerr(__e)}
try{$("dl").onchange=e=>{S.set.dl=e.target.value||S.set.dl;save();home()};
}catch(__e){__lerr(__e)}
try{$("pd").onchange=e=>{S.set.pd=+e.target.value||0;save();home()};
}catch(__e){__lerr(__e)}
try{$("tm").onchange=e=>{S.set.tm=e.target.value;save()};
}catch(__e){__lerr(__e)}
try{$("cbg").oninput=e=>{S.set.bg=e.target.value;theme();save()};
}catch(__e){__lerr(__e)}try{$("cac").oninput=e=>{S.set.ac=e.target.value;theme();save()};
}catch(__e){__lerr(__e)}
try{document.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>{S.set.th=b.dataset.th;theme();save()});
}catch(__e){__lerr(__e)}
try{$("nt").onclick=async()=>{try{const p=await Notification.requestPermission();$("nt").textContent=p==="granted"?"الإشعارات مفعّلة ✓":"الإذن مرفوض — فعّله من إعدادات المتصفح"}catch(e){$("nt").textContent="المتصفح لا يدعم الإشعارات"}};
}catch(__e){__lerr(__e)}
try{$("addb").onclick=()=>{const rows=$("imp").value.split("\n").map(l=>l.split(/\||\t/).map(x=>x.trim())).filter(r=>r.length>=3&&r[0]&&r[2]);
 const have=new Set(all().map(key));rows.forEach(r=>{if(!have.has(key(r))){S.extra.push(r.slice(0,3).concat(+$("ir").value));have.add(key(r))}});$("imp").value="";save();home()};
}catch(__e){__lerr(__e)}
try{$("rst").onclick=()=>{if(confirm("متأكد؟ رح يتمسح كل التقدّم.")){S.cards={};S.day={d:today(),n:0};save();home()}};
}catch(__e){__lerr(__e)}

function remind(){const now=new Date(),[h,m]=S.set.tm.split(":").map(Number);
 if(S.ln!==today()&&(now.getHours()>h||(now.getHours()===h&&now.getMinutes()>=m))){S.ln=today();save();$("nbanner").classList.remove("hide");
  try{if(Notification.permission==="granted")new Notification("مصطلحات التشريح",{body:"اليوم: "+quota()+" كلمة جديدة و"+dueList().length+" للمراجعة"})}catch(e){}}}
try{[["reg",REGS,"r"],["cat",CATS,"c"]].forEach(([id,L,k])=>{const s=$(id);L.forEach((n,i)=>s.add(new Option(n,i)));s.value=S.f[k];s.onchange=()=>{S.f[k]=+s.value;save();home()}});
}catch(__e){__lerr(__e)}
try{theme();
}catch(__e){__lerr(__e)}try{home();
}catch(__e){__lerr(__e)}try{remind();
}catch(__e){__lerr(__e)}try{setInterval(remind,30000);
}catch(__e){__lerr(__e)}

try{var HIMG={"kc": ["images/img01.jpg", "images/img02.jpg"], "km": ["images/img03.jpg", "images/img04.jpg"], "vc": ["images/img05.jpg", "images/img06.jpg"], "fb": ["images/img07.jpg", "images/img08.jpg"], "gb": ["images/img09.jpg", "images/img10.jpg"], "si": ["images/img11.jpg", "images/img12.jpg"], "th": ["images/img13.jpg", "images/img14.jpg"]},HO=[["kc", "كلية – قشر الكلية"], ["km", "كلية – لب الكلية"], ["vc", "وريد أجوف"], ["fb", "نفير فالوب"], ["gb", "المرارة"], ["si", "الأمعاء الدقيقة"], ["th", "الغدة الدرقية"]],HQ=`kc|F|مقطع في قشر كلية: نسيج ظهاري ____ بسيط في الوريقة الجدارية لمحفظة بومان.|حرشفي
kc|F|مقطع في قشر كلية: نسيج ظهاري ____ بسيط في النبيبات الملففة الدانية والقاصية.|مكعب
kc|M|ما نوع الظهارة في الوريقة الجدارية لمحفظة بومان؟|حرشفية بسيطة|مكعبة بسيطة|عمودية بسيطة|عمودية بسيطة مهدبة
kc|M|ما نوع الظهارة في النبيبات الملففة الدانية والقاصية؟|مكعبة بسيطة|حرشفية بسيطة|عمودية بسيطة|حرشفية مطبقة
km|F|مقطع في لب كلية: ظهارة ____ بسيطة في القناة الجامعة.|عمودية
km|F|مقطع في لب كلية: ظهارة ____ بسيطة في عرى هنلي.|حرشفية
km|F|مقطع في لب كلية: ظهارة ____ بسيطة في القسم النازل أو الصاعد للنبيب الملفف.|مكعبة
km|M|ما نوع الظهارة في القناة الجامعة؟|عمودية بسيطة|مكعبة بسيطة|حرشفية بسيطة|عمودية بسيطة مهدبة
km|M|ما نوع الظهارة في عرى هنلي؟|حرشفية بسيطة|عمودية بسيطة|مكعبة بسيطة|مكعبة مطبقة
vc|F|مقطع في وريد أجوف: يظهر فيه نسيج ظهاري ____ بسيط.|حرشفي
vc|M|ما نوع الظهارة التي تبطّن الوريد الأجوف؟|حرشفية بسيطة|مكعبة بسيطة|عمودية بسيطة مهدبة|عمودية بسيطة غير مهدبة
vc|M|أين توجد الظهارة الحرشفية البسيطة في جدار الوريد الأجوف؟|في بطانته (الطبقة الداخلية)|في الطبقة الخارجية|في الطبقة العضلية|في الغلالة الضامة
fb|F|مقطع في نفير فالوب يظهر فيه: نسيج ظهاري ____ بسيط مهدب.|عمودي
fb|F|مقطع في نفير فالوب: ظهارة عمودية بسيطة ____.|مهدبة
fb|M|ما نوع الظهارة في نفير فالوب؟|عمودية بسيطة مهدبة|عمودية بسيطة غير مهدبة|مكعبة بسيطة|حرشفية بسيطة
fb|M|ما الفرق الأساسي بين ظهارة نفير فالوب وظهارة المرارة؟|وجود الأهداب في النفير|وجود الأهداب في المرارة|وجود طبق مخطط في النفير|وجود خلايا كأسية في المرارة
gb|F|مقطع في المرارة: ظهارة ____ بسيطة غير مهدبة.|عمودية
gb|F|مقطع في المرارة: ظهارة عمودية بسيطة ____ مهدبة.|غير
gb|M|ما نوع الظهارة في المرارة؟|عمودية بسيطة غير مهدبة|عمودية بسيطة مهدبة|مكعبة بسيطة|حرشفية بسيطة
si|F|مقطع في الأمعاء الدقيقة: نسيج ظهاري عمودي بسيط ذو ____ مخطط.|طبق
si|F|مقطع في الأمعاء الدقيقة: ظهارة عمودية بسيطة ذات طبق مخطط ونشاهد خلايا ____.|كأسية
si|M|ما الذي يميز الظهارة في الأمعاء الدقيقة؟|طبق مخطط وخلايا كأسية|أهداب وخلايا كأسية|طبق مخطط بدون خلايا كأسية|لا شيء مما سبق
th|F|مقطع في الغدة الدرقية: نسيج ظهاري ____ بسيط.|مكعب
th|F|مقطع في الغدة الدرقية: جريبات مليئة بـ ____ ونشاهد أيضًا خلايا C.|الغراء
th|M|ما نوع الظهارة المبطنة للجريبات في الغدة الدرقية؟|مكعبة بسيطة|حرشفية بسيطة|عمودية بسيطة|عمودية مهدبة`;
}catch(__e){__lerr(__e)}
try{S.h=S.h||{};
}catch(__e){__lerr(__e)}try{S.hf=S.hf||{o:"",m:""};
}catch(__e){__lerr(__e)}
try{var hq=HQ.split("\n").map((l,i)=>{const p=l.split("|");return{id:"q"+i,o:p[0],t:p[1],q:p[2],a:p[3],d:p.slice(4)}});
}catch(__e){__lerr(__e)}
try{HO.forEach(([k,n])=>hq.push({id:"i"+k,o:k,t:"I",q:"أي محضر هذا؟",a:n,d:shuf(HO.filter(x=>x[0]!==k).map(x=>x[1])).slice(0,3)}));
}catch(__e){__lerr(__e)}
try{var HM=[["","كل الأنواع"],["F","أكمل الجملة (كتابة)"],["M","اختر الإجابة الصحيحة"],["I","تعرّف على المحضر"]];
}catch(__e){__lerr(__e)}
try{var nz=s=>s.replace(/[\u064b-\u0652\u0640]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/\s+/g," ").trim().replace(/^ال/,"").replace(/ه$/,"");
}catch(__e){__lerr(__e)}
try{var hc=id=>S.h[id]||(S.h[id]={b:0,due:0,seen:0});
}catch(__e){__lerr(__e)}
try{var hl=()=>hq.filter(x=>(!S.hf.o||x.o===S.hf.o)&&(!S.hf.m||x.t===S.hf.m)&&(typeof hLecOk!=="function"||hLecOk(x)));
}catch(__e){__lerr(__e)}
try{var hQ=[],hcur=null,hlast="",ht0=0,hst={k:0,w:0};
}catch(__e){__lerr(__e)}
try{HO.forEach(([k,n])=>$("ho").add(new Option(n,k)));
}catch(__e){__lerr(__e)}try{$("ho").insertBefore(new Option("كل المحضرات",""),$("ho").firstChild);
}catch(__e){__lerr(__e)}
try{HM.forEach(([k,n])=>$("hm").add(new Option(n,k)));
}catch(__e){__lerr(__e)}
try{$("ho").value=S.hf.o;
}catch(__e){__lerr(__e)}try{$("hm").value=S.hf.m;
}catch(__e){__lerr(__e)}
try{$("ho").onchange=()=>{S.hf.o=$("ho").value;save();hhome()};
}catch(__e){__lerr(__e)}try{$("hm").onchange=()=>{S.hf.m=$("hm").value;save();hhome()};
}catch(__e){__lerr(__e)}
function hhome(){const L=hl(),n=Date.now();$("hs").textContent=L.length+" سؤال · محفوظ: "+L.filter(x=>hc(x.id).b>=4).length+" · للمراجعة: "+L.filter(x=>hc(x.id).seen&&hc(x.id).due<=n).length+" · جديد: "+L.filter(x=>!hc(x.id).seen).length}
try{$("t3").onclick=()=>show("hist");
}catch(__e){__lerr(__e)}
try{$("hgo").onclick=()=>{const L=shuf(hl().slice()),n=Date.now();if(!L.length)return;
 hQ=shuf(L.filter(x=>hc(x.id).seen&&hc(x.id).due<=n).concat(L.filter(x=>!hc(x.id).seen).slice(0,15)).map(x=>({x,tries:0})));
 hst={k:0,w:0};window.hmode=1;$("quit").onclick=()=>{save();show("hist")};show("sess");hnext()};
}catch(__e){__lerr(__e)}
function hnext(){
 if(!hQ.length){$("card").innerHTML='<div class="msg">خلصت الجلسة ✅</div><div class="row"><span>صح وسريع</span><b>'+hst.k+'</b></div><div class="row"><span>يحتاج إعادة</span><b>'+hst.w+'</b></div>';$("left").textContent="";save();return}
 let i=hQ.findIndex(e=>e.x.id!==hlast);if(i<0)i=0;hcur=hQ.splice(i,1)[0];const x=hcur.x;hlast=x.id;$("left").textContent="المتبقي: "+(hQ.length+1);
 const im=HIMG[x.o],el=$("card");
 el.innerHTML='<img src="'+im[Math.random()*im.length|0]+'" alt="" style="width:100%;border-radius:10px"><div class="tag">'+({F:"المطلوب: أكمل الجملة بكلمة واحدة",M:"المطلوب: اختر الإجابة الصحيحة",I:"المطلوب: تعرّف على المحضر من الصورة",W:"المطلوب: اكتب الكتابة الامتحانية كاملة"})[x.t]+'</div><div class="q" dir="auto">'+x.q+'</div><div id="os"></div>';
 if(x.t==="W"){const inp=document.createElement("textarea");inp.id="fi";inp.rows=3;inp.dir="auto";inp.placeholder="اكتب الجملة الامتحانية كاملة";inp.autocomplete="off";const b=document.createElement("button");b.className="p";b.style.cssText="width:100%;margin-top:8px";b.textContent="تحقق";
 const chk=()=>{const dt=(Date.now()-ht0)/1000,r=wCheck(inp.value,x.kw),ok=r.ok;inp.disabled=true;inp.className=ok?"ok":"no";b.remove();
  if(ok)return hfin(true,dt);
  const d=document.createElement("div");d.className="msg";d.style.cssText="text-align:start;font-weight:600";d.innerHTML=(r.miss.length?"ينقص جوابك: "+esc(r.miss.join("، "))+"<br><br>":"")+"الجواب النموذجي:<br>"+esc(x.a);$("os").appendChild(d);
  const y=document.createElement("button");y.className="opt";y.dir="auto";y.textContent="كانت إجابتي صحيحة (اختلاف صياغة)";y.onclick=()=>{y.remove();n2.remove();hfin(true,dt)};
  const n2=document.createElement("button");n2.className="opt";n2.dir="auto";n2.textContent="تأكيد: إجابتي خاطئة";n2.onclick=()=>{y.remove();n2.remove();hfin(false,dt)};$("os").append(y,n2)};
 b.onclick=chk;inp.onkeydown=e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey))chk()};$("os").append(inp,b)}
else if(x.t==="F"){const inp=document.createElement("input");inp.id="fi";inp.placeholder="اكتب الكلمة الناقصة";inp.autocomplete="off";const b=document.createElement("button");b.className="p";b.style.cssText="width:100%;margin-top:8px";b.textContent="تحقق";
  const chk=()=>{const dt=(Date.now()-ht0)/1000,ok=nz(inp.value)===nz(x.a);inp.disabled=true;inp.className=ok?"ok":"no";b.remove();
   if(ok)return hfin(true,dt);const d=document.createElement("div");d.className="msg";d.textContent="الإجابة الصحيحة: "+x.a;$("os").appendChild(d);
   const y=document.createElement("button");y.className="opt";y.dir="auto";y.textContent="كانت إجابتي صحيحة (اختلاف إملاء)";y.onclick=()=>{y.remove();n2.remove();hfin(true,dt)};
   const n2=document.createElement("button");n2.className="opt";n2.dir="auto";n2.textContent="تأكيد: إجابتي خاطئة";n2.onclick=()=>{y.remove();n2.remove();hfin(false,dt)};$("os").append(y,n2)};
  b.onclick=chk;inp.onkeydown=e=>{if(e.key==="Enter")chk()};$("os").append(inp,b);}
 else{shuf([x.a].concat(x.d)).forEach(o=>{const bt=document.createElement("button");bt.className="opt";bt.dir="auto";bt.textContent=o;bt.onclick=()=>{bt.classList.add("pick");const dt=(Date.now()-ht0)/1000,ok=o===x.a;document.querySelectorAll(".opt").forEach(z=>{z.disabled=true;if(z.textContent===x.a)z.classList.add("ok")});if(!ok)bt.classList.add("no");hfin(ok,dt)};$("os").appendChild(bt)})}
 ht0=Date.now()}
function hfin(ok,dt){$("card").classList.add(ok?"glow-ok":"glow-no");const x=hcur.x,c=hc(x.id),f=x.t==="F"||x.t==="W",L3=x.t==="W"?3:1,g=!ok?"forgot":dt<=(f?25:8)*L3?"know":dt<=(f?50:15)*L3?"half":"weak";c.seen=1;
 const msgs={forgot:"غلط — رح ترجع بعد شوي",know:"صح وسريع — ممتاز",half:"صح بس بطيء — رح تنعاد",weak:"صح بس تأخرت كتير — رح تنعاد"};
 if(g==="know"){c.b=Math.min(5,c.b+1);hst.k++}else{hst.w++;c.b=g==="forgot"?0:g==="weak"?Math.max(1,c.b-1):Math.max(1,c.b);
  const pos=g==="forgot"?3+(Math.random()*3|0):g==="weak"?6+(Math.random()*3|0):10+(Math.random()*3|0);if(hcur.tries<3)hQ.splice(Math.min(pos,hQ.length),0,{x,tries:hcur.tries+1})}
 const d=g==="know"?Math.min(IV[c.b],Math.max(1,daysLeft()-2)):0;c.due=Date.now()+(g==="half"?DAY:d*DAY);save();
 const m=document.createElement("div");m.className="msg";m.textContent=msgs[g]+" ("+dt.toFixed(1)+" ث)";$("card").appendChild(m);
 const n=document.createElement("button");n.className="p";n.style.cssText="width:100%;margin-top:12px";if(!ok){const w=document.createElement("div");w.className="row";w.style.cssText="display:block;color:var(--tx)";w.textContent="الشرح: "+HEXP[x.o];$("card").appendChild(w)}$("card").appendChild(srcTag("📍 راجع: "+HSRC[x.o],ok));gate(ok,hnext,$("card"))}
try{hhome();
}catch(__e){__lerr(__e)}

try{var POEM="خَلَعتُ على ملاعبها شبابي وأحلامي على خُضْرِ الرَّوابي\nولي في الغوطتين هوًى قديمٌ تغلغل في أماني العِذابِ\nأتنكرني دمشقُ وكان عهدي بها ألّا تلوحَ بالسرابِ\nأتنكرني وفي قلبي سَناها وأعرافُ العروبةِ في إهابي\nفلسطينُ الحبيبةُ .. كيف أحيا بعيداً عن سهولك والهضابِ";
}catch(__e){__lerr(__e)}
try{var ENTXT="Arabic medicine has made a major contribution to the development of pharmacy. It is logical for doctors to discover new drugs while looking for ways to treat their patients. They wrote about them in booklets about the history of the disease called al-Mujarrabat. Subsequently, good and lesser known drugs were extracted from it. Physicians have tried to use simple medicines to determine the exact effect of the entered component into the disease. Still, some doctors have prescribed and combined the medications that they themselves formulated.\nToday healthcare isn't just about doctors; nurses, physical therapists and technicians are all part of a large health care system that helps to keep people healthy. Modern medicine is characterised by surgeries, the use of radiation, microscopy, research and analysis in the detection of disease or ailment by using modern technological tools. Due to the rapid advance of technology, it is certain that medicine will continue to develop in ways we have yet to imagine.";
}catch(__e){__lerr(__e)}
try{var HEXP={kc:"قشر الكلية: الوريقة الجدارية لمحفظة بومان ظهارتها حرشفية بسيطة، والنبيبات الملففة الدانية والقاصية ظهارتها مكعبة بسيطة.",km:"لب الكلية: مكعبة بسيطة في النبيب الملفف (النازل/الصاعد)، حرشفية بسيطة في عرى هنلي، عمودية بسيطة في القناة الجامعة.",vc:"الوريد الأجوف: بطانته (الطبقة الداخلية) ظهارتها حرشفية بسيطة.",fb:"نفير فالوب: ظهارة عمودية بسيطة مهدبة، والأهداب هي ما يميّزه عن المرارة.",gb:"المرارة: ظهارة عمودية بسيطة غير مهدبة.",si:"الأمعاء الدقيقة: ظهارة عمودية بسيطة ذات طبق مخطط (زغيبات دقيقة) مع خلايا كأسية.",th:"الغدة الدرقية: ظهارة مكعبة بسيطة تبطّن الجريبات المليئة بالغراء، وتوجد خلايا C بينها."};
}catch(__e){__lerr(__e)}
try{var AQ=`nas|1|صوّر الشاعر امتزاج هواه لأمانيه العذبة في البيت:|الأول|الثاني|الثالث|الرابع|2|البيت الثاني: «تغلغل في أماني العذاب».
nas|1|عبّر الشاعر عن وفاء دمشق وإخلاصها لمن أحبها وسكن فيها في:|البيت الأول|البيت الثاني|البيت الثالث|كل ما سبق خطأ|3|البيت الثالث: «أتنكرني دمشق وكان عهدي بها ألّا تلوح بالسراب».
nas|1|خلع الشاعر على ملاعب دمشق:|أحلامه|أحزانه|شبابه|هواه|3|«خلعتُ على ملاعبها شبابي».
nas|0|قائل هذه الأبيات:|عبد الكريم الكرمي|محمود درويش|سميح القاسم|نزار قباني|1|القصيدة لعبد الكريم الكرمي (أبي سلمى).
irab|1|اسم الاستفهام «كيف» يدل على:|الظرفية الزمانية|الظرفية المكانية|الحال|غير العاقل|3|«كيف» يُسأل بها عن الحال.
irab|1|الكاف في «سهولك» ضمير متصل مبني في محل:|رفع فاعل|نصب مفعول به|جر بالإضافة|جر بحرف الجر|3|«سهول» مضاف، والكاف مضاف إليه.
irab|1|العِذاب في البيت الثاني:|نعت مجرور|بدل مجرور|مضاف إليه مجرور|كل ما سبق خطأ|1|نعت لـ«أماني» تبعه في الجر.
irab|1|جملة «تغلغل...» في البيت الثاني في محل:|رفع صفة|نصب صفة|جر صفة|جر بالإضافة|1|صفة لـ«هوى» وهو مبتدأ مؤخر مرفوع.
irab|1|إعراب «بعيداً» في البيت الخامس:|حال|مفعول معه|مفعول لأجله|مفعول فيه ظرف مكان|1|حال منصوبة من فاعل «أحيا».
irab|1|«هوًى» في البيت الثاني:|مبتدأ مؤخر|اسم مجرور|خبر مقدم|مفعول به|1|شبه الجملة «لي» خبر مقدم، و«هوى» مبتدأ مؤخر.
irab|1|«فلسطين» في البيت الخامس:|مبتدأ مرفوع|منادى مفرد علم مرفوع|خبر مقدم مرفوع|كل ما سبق خطأ|4|منادى مفرد علم مبني على الضم، والمنادى لا يكون مرفوعاً.
irab|1|«دمشق» في البيت الثالث:|فاعل مؤخر مرفوع|اسم كان مقدم|منادى مبني على الضم|خبر مقدم مرفوع|1|فاعل «تنكرني» جاء بعد المفعول به (الياء).
irab|1|«تلوح» في البيت الثالث فعل مضارع:|منصوب وعلامة نصبه حذف حرف العلة|منصوب وعلامة نصبه الفتحة|مبني على الفتحة|مجزوم وعلامة جزمه حذف حرف العلة|2|منصوب بـ«أن» وهو صحيح الآخر، فعلامة نصبه الفتحة.
irab|1|«تنكرني» فعل مضارع مرفوع وعلامة رفعه:|الضمة الظاهرة|الضمة المقدرة على الياء|ثبوت النون|كل ما سبق خطأ|1|النون للوقاية والياء مفعول به، فالضمة ظاهرة.
irab|1|«شبابي» في البيت الأول:|مضاف إليه|مفعول به|نعت|كل ما سبق خطأ|2|مفعول به لـ«خلعت».
irab|0|«كيف» في قولنا «كيف حالك؟» في محل:|رفع خبر مقدم|رفع مبتدأ|نصب حال|كل ما سبق صحيح|1|«حالك» مبتدأ مؤخر، و«كيف» خبر مقدم.
irab|0|«أيّ» في قولنا «أيَّ مكان تذهبُ إليه أصحبْك»:|مفعول فيه|مفعول به|مفعول مطلق|كل ما سبق خطأ|1|«أي» تأخذ إعراب ما تُضاف إليه، و«مكان» ظرف.
irab|1|في البيت الثاني اسم علامة الإعراب فرعية فيه:|الغوطتين|هوى|أماني|كل ما سبق صحيح|1|«الغوطتين» مثنى مجرور بالياء.
sarf|1|الفعل «خلعت» فعل ماض مبني على:|الضمة|الفتحة|السكون|حذف حرف العلة|3|اتصل بتاء الفاعل (ضمير رفع متحرك) فيُبنى على السكون.
sarf|1|مصدر الفعل «تلوّح» في البيت الثالث:|لوحاً|تلويحاً|إلاحة|تلوُّحاً|2|مصدر «فعّل» على وزن تفعيل: لوّح تلويحاً.
sarf|1|«ملاعبها» اسم مشتق نوعه:|اسم فاعل|اسم مكان|اسم مفعول|اسم آلة|2|ملاعب جمع ملعب على وزن مَفْعَل: اسم مكان.
sarf|1|«الهضاب» اسم:|جامد ذات|جامد معنى|تفضيل|جمع مؤنث سالم|1|الهضبة اسم جامد يدل على شيء محسوس.
sarf|1|«الأماني» جمع مفرده:|الآمن|الأمنية|الأمان|الأمانة|2|الأمنية ← أمانيّ.
sarf|1|«قديم» اسم مشتق نوعه:|اسم مفعول|صفة مشبهة باسم الفاعل|اسم زمان|اسم مكان|2|على وزن فعيل وتدل على صفة ثابتة.
sarf|1|«هوًى» في البيت الثاني:|مصدر سماعي|مصدر قياسي|صفة مشبهة باسم الفاعل|مبالغة اسم الفاعل|1|«هوي يهوى هوًى» مصدر سماعي لا قياسي.
sarf|0|علامة بناء فعل الأمر «اسْعَيْنَ»:|الفتحة|حذف حرف العلة|السكون|كل ما سبق خطأ|3|اتصلت به نون النسوة فبُني على السكون.
asl|0|صيغة التعجب من الفعل (زرق البحر):|ما أزرقُ البحرُ|ما أزرقَ البحرَ|ما أزرقِ البحرِ|ما أشدَّ زرقةَ البحرِ|4|الألوان لا يُتعجب منها مباشرة، فنستعمل «ما أشدّ» + المصدر.
asl|0|المخصوص بالذم في العبارة (لا حبّذا جليسُ السوء):|جليس|محذوف|السوء|ذا|1|«لا حبذا» للذم، والمخصوص «جليس».
asl|0|«ما» في قوله تعالى «وما تفعلوا من خير يعلمه الله»:|نافية عاملة عمل ليس|اسم استفهام|نافية لا عمل لها|اسم شرط جازم|4|جزمت الفعلين «تفعلوا» و«يعلمه».
asl|0|من أفعال الشروع:|عسى|كاد|طفق|أوشك|3|«طفق» للشروع؛ عسى وأوشك وكاد للرجاء والمقاربة.
asl|0|من أفعال الظن:|جعل|ألفى|عدّ|حسب|4|«حسب» من أفعال الرجحان (الظن).
asl|0|من الظروف المبنية:|قط|لدن|إذ|كل ما سبق صحيح|4|الثلاثة ظروف مبنية.
asl|0|الاستثناء في قولنا «عاد الجنود خلا المشاة»:|تام مثبت|ناقص منفي|تام منفي|كل ما سبق خطأ|1|ذُكر المستثنى منه ولم يسبقه نفي.
asl|0|في قولنا «أعجبني عمرُ عدلُه» عدلُه:|نعت مفرد|بدل اشتمال|بدل بعض من كل|بدل مطابق|2|العدل صفة معنوية لعمر لا جزء منه: بدل اشتمال.
asl|0|التمييز في قوله تعالى «أنا أكثرُ منك مالاً»:|محوّل عن فاعل|محوّل عن مبتدأ|محوّل عن مفعول به|غير محوّل|2|أصله: مالي أكثر من مالك.
asl|0|المفعول لأجله في قوله تعالى «ما أنزلنا عليك القرآن لتشقى إلا تذكرةً لمن يخشى»:|القرآن|عليك|تذكرة|يخشى|3|«تذكرة» مصدر منصوب يبيّن علة الإنزال.
asl|0|المفعول المطلق في قولنا «سرتُ سيرَ العقلاء»:|مبيّن للنوع|مبيّن للعدد|مؤكد للمعنى|كل ما سبق خطأ|1|أُضيف إلى «العقلاء» فبيّن نوع السير.
imla|1|التاء مربوطة في كلمة «الحبيبة» لأنها:|تاء التأنيث الساكنة|تاء أصلية|تاء المفردة المؤنثة|كل ما سبق صحيح|3|تاء الاسم المفرد المؤنث تُكتب مربوطة.
imla|1|الهمزة الأولية في «أحيا» همزة قطع لأنها:|في أمر الثلاثي|في مصدر الفعل الرباعي|في الماضي الرباعي|كل ما سبق خطأ|4|«أحيا» هنا مضارع للمتكلم، وهمزته للدلالة على المتكلم.
imla|1|الألف في «أحيا» ممدودة لأنها:|فوق ثلاثة أصلها ياء|ثالثة أصلها واو|زائدة|فوق ثلاثة سبقت بياء|4|الإجابة المعتمدة D (وقد تكون A): الألف الرابعة تُكتب ياء إلا إذا سبقتها ياء.
imla|0|يُكتب تنوين النصب في كلمة «بدْء»:|بدءاً|بدءً|بدئاً|كل ما سبق خطأ|4|الصواب «بدءًا»: التنوين على الهمزة ثم ألف بعدها.
err|0|اعتاد:|على الشيء|إلى الشيء|بالشيء|الشيء|4|يتعدى بنفسه: اعتاد الشيء.
err|0|فلان معصوم:|من الخطأ|عن الخطأ|بالخطأ|إلى الخطأ|1|عُصم من الخطأ.
err|0|اغتاب فلان:|إلى فلان|على فلانٍ|فلاناً|من فلانٍ|3|فعل متعدٍ بنفسه.
err|0|أسِف:|عليه|به|أسفه|له|1|أسِف عليه.
err|0|أثّر:|عليه|به|فيه|له|3|أثّر فيه.
err|0|حقق فلانٌ نجاحاً:|مبهراً|باهراً|مبهر|كل ما سبق خطأ|2|باهر من بهر؛ «مبهر» خطأ شائع.
err|0|هذا فعلٌ:|مُشين|مشون|شائن|كل ما سبق خطأ|3|شانه يشينه فهو شائن.
err|0|نقول:|ما زرته أبداً|ما زرته قطّ|لن أزوره قطّ|كل ما سبق صحيح|2|«قط» للماضي المنفي، و«أبداً» للمستقبل.
err|0|أمرٌ:|ملفت للنظر|لافت بالنظر|ملفت إلى النظر|لافت للنظر|4|لَفَتَ فهو لافت، ويتعدى باللام.`,EQ=`hi|0|When the patient says he feels sick it means that he vomited this morning.|True|False|||2|
hi|0|When the patient says he felt sick, it means he felt unwell|True|False|||1|
hi|0|When a patient describes the radiation of the pain, he points to one part of the body.|True|False|||2|
hi|0|The doctor needs to ask about a part of the body|True|False|||1|
body|0|Lungs and windpipes are parts of the respiratory system.|True|False|||1|
body|0|A physician is a doctor who practice internal medicine|True|False|||1|
body|0|A clinical doctor is a doctor who does research|True|False|||2|
body|0|A consultant is the Doctor who takes the history of patient|True|False|||2|
body|0|The specialist registrar is a fully qualified specialist|True|False|||2|
body|0|The bladder located in the abdomen|True|False|||2|
body|0|Geriatrician is a specialist in diseases of elderly patients|True|False|||1|
body|0|The left lung is divided into three lobes|True|False|||2|
pc|0|Midwives run clinics for antenatal patients|True|False|||1|
pc|0|Anorexia is a symptom which means loss of appetite|True|False|||1|
pc|0|Symptoms are also known as findings|True|False|||2|
hi|0|To examine the patient for enlarged abdominal ______ (31)|Organ|Liver|Kidney|Spleen|1|
hi|0|First feel for the ______ (32)|Organ|Liver|Spleen|Kidney|2|
hi|0|and the ______ (33) on the right side.|Bladder|Gall bladder|Kidney||2|
hi|0|Ask the patient to take a deep breath while pressing with the fingers upwards and inwards. Next feel for the right ______ (34), and then cross over to the left kidney.|Kidney|Bladder|Spleen||1|
hi|0|Still on the left side, palpate for an enlarged ______ (35); finally, moving to the lower abdomen, feel for the bladder, which is only felt when it is full.|Spleen|Kidney|||1|
pc|0|The anatomical name of the shinbone is:|Femur|Tibia|Patella|Costa|2|
pc|0|The anatomical name of the thigh bone is:|Femur|Tibia|Patella|Costa|1|
pc|0|The symptom of not being regular is:|Fatigue|Malaise|Constipation|Weight gain|3|
pc|0|The adjective from "fatigue" is:|Fatigues|Fatigue's|Fatigueless|Fatigued|4|
pc|0|When bone is broken into several pieces:|Comminuted|Impact|Open|Displace|1|
pc|0|There is a break in skin ... The type of fracture:|Open|Displace|Impact||1|
pc|0|Blindness may be caused by vitamin A ___|Increase|Deficiency|Sense|Breakdown|2|
pc|0|_____ are what the doctor finds|Signs|Symptoms|Complaints|Problems|1|
pc|0|_____ is someone who takes the place of a doctor who leaves|Locum|Appointment|||1|
pc|0|The word "refer" is combined with:|a patient|message|a minor surgery||1|
af|0|The medical term (Hemophilia) refers to:|condition|swelling|cell|germ|1|
af|0|The medical term (arthritis) refers to:|Condition|inflammation|cell||2|
af|0|The medical term (Biology) refers to:|life|male|fibre||1|
af|0|The medical term (neonate) refers to:|new|female|death|water|1|
gr|0|How ___ people do you have in your department?|much|Many|a lot of|Any of|2|
gr|0|We __ having lunch next week.|going|will gone|are|had|3|
gr|0|_____ time are you going to meet her?|which|when|where|what|4|
gr|0|_____ time have you got?|How much|Which|How many|which|1|
gr|0|She is a friend of __|you|me|your's|yours|4|
gr|0|Who ... the window?|open|opened|did open|do open|2|
gr|0|Shakira is ... a singer, but also a dancer.|not only|also|nor|or|1|
gr|0|Neither the father nor the children ... Turkish.|speak|spoke|spoken|was speaking|1|
gr|0|My favourite film ... at 9 this evening.|start|starts|will start|started|2|
gr|0|The woman __ I talked to was my manager.|which|where|who|whose|3|
gr|0|I __ a glass and cut my finger.|breaked|broke|has broken|had broken|2|
gr|0|We _____ forget to get your number before you do.|mustn't|must|have to|must to|1|
gr|0|When I got to the train station, they __ repairs on the lines.|do|were doing|was doing|have done|2|
gr|0|Every adult _ a ticket.|need|needed|needs|is needing|3|
gr|0|There isn't ..... rainfall in the summer.|Many|Much|Any|A lot of|3|
gr|0|..... the recent months, the business has gone badly.|On|In|Since|For|2|
gr|0|No one ..... to care about the unemployed.|Seems|Seem|Is seeming||1|
gr|0|I have been unwell, ..... I joined the company.|Since|For|||1|
gr|0|Identify the error: If the weather is warm, we can going swimming and camping.|weather|is|going|swimming|3|
gr|0|Identify the error: The number of foreign students are increasing.|number|foreign|are|increasing|3|
gr|0|Identify the error: Italian restaurants serve many dishes as such as pizza and pasta.|serve|many|as|such as|3|
gr|0|Identify the error: Unlike climate, weather can varies from day to day.|Unlike|weather|varies|day|3|
gr|0|Identify the error: The water boiled, can you turn it off?|boiled|can|turn|off|1|
gr|0|Identify the error: Before you telephoned, I will be watching television.|Before|telephoned|I|will be|4|
gr|0|Identify the error: My apartment building is in the left of the supermarket.|My|is|in|of|3|
gr|0|Identify the error: Aspirin is a medicine that it is used to treat headache.|is|that|it|used to|3|
gr|0|Identify the error: In hot and humid days people prefer to stay indoors.|In|days|prefer|stay|1|
tx|1|The word "extracted" in the text means:|Take out|related to|refers to|part of|1|
tx|1|Help to keep people healthy:|nurses|doctors|technicians|All of the mentioned|4|
tx|1|Medicine will continue to develop because of:|advance of diseases|advance of medication|developing of technology||3|
tx|1|"They" refers to:|doctors|Arab medicine|drugs|patients|1|
tx|1|The word "prescribed" means:|Set by a rule|Set by an order|Medicine decided by a doctor as a treatment|All of the mentioned|4|`;
}catch(__e){__lerr(__e)}
try{var XS={ar:[["","كل الأقسام"],["nas","النصوص"],["irab","النحو – الإعراب"],["sarf","النحو – الصرف والاشتقاق"],["asl","النحو – الأساليب والأدوات"],["imla","الإملاء"],["err","الأخطاء الشائعة"]],en:[["","كل الأقسام"],["hi","Health and illness"],["body","The body"],["pc","Primary care"],["af","البوادئ واللواحق"],["gr","Grammar"],["tx","Text"]]};
}catch(__e){__lerr(__e)}
try{S.xf=S.xf||{ar:"",en:""};
}catch(__e){__lerr(__e)}

try{var PG={"occipitofrontalis muscle": 3, "orbicularis oculi muscle": 3, "zygomaticus major muscle": 3, "buccinator muscle": 4, "risorius muscle": 4, "mentalis muscle": 4, "internal carotid artery": 4, "external carotid artery": 4, "ophthalmic artery": 4, "trigeminal nerve": 4, "parotid gland": 4, "epicranial aponeurosis": 15, "frontal bone": 4, "sphenoid bone": 4, "ethmoid bone": 4, "occipital bone": 5, "temporal bone": 5, "parietal bone": 5, "mandible": 5, "zygomatic bone": 5, "palatine bone": 5, "lacrimal bone": 5, "nasal bone": 5, "nasal septum": 12, "frontal crest": 5, "coronal suture": 5, "sagittal suture": 15, "lambdoid suture": 15, "anterior cranial fossa": 6, "cribriform plate": 6, "maxillary sinus": 7, "styloid process": 11, "mastoid process": 10, "coronoid process": 13, "condylar process": 13, "mandibular notch": 13, "facial nerve": 11, "optic nerve": 7, "vagus nerve": 20, "thyroid gland": 20, "sternocleidomastoid muscle": 10, "trapezius muscle": 19, "internal jugular vein": 18, "carotid sheath": 20, "vertebral artery": 24, "hyoid bone": 5, "corrugator supercilii muscle": 3, "procerus muscle": 3, "nasalis muscle": 3, "depressor septi nasi muscle": 3, "anterior auricular muscle": 3, "posterior auricular muscle": 3, "superior auricular muscle": 3, "levator labii superioris alaeque nasi muscle": 3, "levator labii superioris muscle": 3, "levator anguli oris muscle": 3, "zygomaticus minor muscle": 3, "orbicularis oris muscle": 3, "depressor anguli oris muscle": 4, "depressor labii inferioris muscle": 4, "supratrochlear artery": 4, "supraorbital artery": 4, "great auricular nerve": 4, "connective tissue": 4, "periosteum": 4, "zygomaticotemporal nerve": 4, "auriculotemporal nerve": 4, "lesser occipital nerve": 4, "greater occipital nerve": 4, "inferior nasal concha": 5, "frontal squama": 5, "supraorbital margin": 5, "supraorbital notch": 5, "superciliary arch": 5, "groove for superior sagittal sinus": 5, "digitate impressions": 6, "trochlear fovea": 6, "lacrimal fossa": 6, "ethmoidal notch": 6, "frontal sinuses": 6, "ethmoidal canals": 6, "nasal spine": 6, "frontal process of maxilla": 6, "perpendicular plate": 6, "ethmoidal labyrinth": 6, "olfactory nerve fibers": 6, "olfactory bulb": 6, "nasal septal cartilage": 6, "ethmoidal cells": 6, "superior nasal concha": 6, "middle nasal concha": 7, "middle nasal meatus": 7, "semilunar hiatus": 7, "ethmoidal bulla": 7, "body of sphenoid bone": 7, "lesser wings": 7, "greater wings": 7, "pterygoid processes": 7, "sphenoidal sinus": 7, "chiasmatic sulcus": 7, "optic canals": 7, "hypophysial fossa": 7, "pituitary gland": 7, "sphenoidal rostrum": 7, "carotid sulcus": 7, "cavernous sinus": 7, "superior orbital fissure": 7, "middle meningeal artery": 7, "maxillary nerve": 8, "pterygopalatine fossa": 8, "oculomotor nerve": 8, "ophthalmic nerve": 8, "trochlear nerve": 5, "abducent nerve": 8, "inferior orbital fissure": 8, "medial pterygoid muscle": 8, "lateral pterygoid muscle": 8, "pterygoid hamulus": 8, "tensor veli palatini muscle": 8, "petrous part of temporal bone": 8, "basilar artery": 9, "superior pharyngeal constrictor muscle": 9, "jugular process": 9, "superior nuchal line": 9, "occipital condyle": 9, "hypoglossal canal": 9, "parietal eminence": 10, "external acoustic meatus": 10, "greater petrosal nerve": 11, "internal acoustic meatus": 11, "vestibulocochlear nerve": 11, "jugular fossa": 11, "stylohyoid muscle": 11, "stylopharyngeus muscle": 11, "styloglossus muscle": 11, "stylomastoid foramen": 11, "carotid canal": 11, "infraorbital foramen": 12, "canine fossa": 12, "maxillary artery": 12, "mental foramen": 13, "mandibular canal": 13, "oblique line": 13, "geniohyoid muscle": 13, "masseter muscle": 13, "lingula of mandible": 13, "temporomandibular joint": 14, "articular disc": 14, "articular capsule": 14, "petrotympanic fissure": 14, "superficial temporal artery": 15, "submandibular gland": 18, "sublingual gland": 18, "parotid duct": 18, "facial vein": 18, "external jugular vein": 18, "glossopharyngeal nerve": 18, "sympathetic trunk": 23, "superior laryngeal nerve": 23, "superior thyroid artery": 23, "palatine tonsil": 23, "angular artery": 23, "occipital artery": 23, "recurrent laryngeal nerve": 24, "cerebral arterial circle (circle of willis)": 24, "pharyngeal tubercle": 9, "pharyngeal raphe": 9, "lambdoidal borders": 9, "mastoid borders": 9, "mastoid part of temporal bone": 9, "squamous part of occipital bone": 9, "external occipital protuberance": 9, "cruciform eminence": 9, "internal occipital crest": 9, "posterior cranial fossa": 9, "condylar canal": 9, "superior temporal line": 10, "inferior temporal line": 10, "squamous part": 9, "mastoid part": 9, "petrous part": 8, "zygomatic process": 10, "submandibular fossa": 10, "groove for sigmoid sinus": 10, "groove for transverse sinus": 10, "mastoid antrum": 10, "petrosquamous fissure": 10, "arcuate eminence": 10, "trigeminal impression": 10, "semispinalis capitis muscle": 10, "jugular notch": 11, "stylohyoid ligament": 11, "frontal process": 6, "palatine process": 11, "alveolar process": 11, "infraorbital sulcus": 11, "nasal notch of maxilla": 12, "maxillary hiatus": 12, "maxillary tuberosity": 12, "incisive canal": 12, "incisive fossa": 12, "maxillary alveolar arch": 12, "periodontal ligament": 12, "fossa for lacrimal sac": 12, "temporal fossa": 12, "synovial joint": 13, "mental protuberance": 13, "first premolar tooth": 13, "mental spine": 13, "mylohyoid line": 13, "sublingual fossa": 13, "ramus of mandible": 13, "masseteric tuberosity": 13, "sphenomandibular ligament": 8, "pterygoid fovea": 13, "greater horns": 14, "lesser horns": 14, "mylohyoid muscle": 14, "hyoglossus muscle": 14, "sternohyoid muscle": 14, "omohyoid muscle": 14, "thyrohyoid membrane": 14, "cartilaginous joint": 14, "fibrocartilaginous layer": 14, "articular tubercle": 14, "head of mandible": 14, "lateral ligament": 14, "medial ligament": 14, "anterior ligament": 15, "posterior ligament": 15, "stylomandibular ligament": 15, "posterior auricular artery": 15, "plain suture": 15, "serrate suture": 15, "supraorbital arch": 15, "orbital margin": 5, "medial palpebral ligament": 16, "lateral palpebral raphe": 16, "lacrimal sac": 12, "nasal notch": 12, "ala of nose": 16, "central incisor": 16, "labial mucosa": 16, "parotid fascia": 16, "perioral muscles": 16, "mental symphysis": 17, "periauricular muscles": 17, "temporalis muscle": 17, "temporal fascia": 17, "second molar": 17, "mucous membrane": 18, "taste papillae": 18, "serous secretion": 18, "mucous secretion": 18, "deep cervical fascia": 18, "carotid triangle": 18, "temporal branches": 18, "zygomatic branch": 18, "buccal branches": 18, "marginal mandibular branch": 18, "cervical branch": 18, "retromandibular vein": 18, "superficial lymph nodes": 18, "posterior auricular vein": 18, "deep lymph nodes": 18, "lesser petrosal nerve": 18, "sublingual caruncle": 19, "superficial fascia": 19, "pectoralis muscle": 19, "cervical branch of facial nerve": 19, "investing layer": 19, "prevertebral fascia": 19, "posterior triangle of neck": 19, "first rib": 19, "axillary sheath": 19, "pretracheal fascia": 19, "parathyroid glands": 20, "thyroid cartilage": 20, "aortic arch": 20, "suprahyoid muscles": 20, "digastric muscle": 20, "infrahyoid muscles": 20, "sternothyroid muscle": 20, "thyrohyoid muscle": 20, "rectus capitis anterior muscle": 20, "rectus capitis lateralis muscle": 20, "longus capitis muscle": 20, "longus colli muscle": 21, "anterior scalene muscle": 21, "middle scalene muscle": 21, "posterior scalene muscle": 21, "suboccipital muscles": 21, "clavicle": 21, "accessory nerve": 21, "spine of scapula": 21, "cervical nerve": 21, "shoulder girdle": 21, "vertebral column": 21, "intermediate tendon": 21, "hypoglossal nerve": 21, "brachial plexus": 22, "transverse process": 22, "nuchal ligament": 22, "splenius capitis muscle": 22, "splenius cervicis muscle": 22, "semispinalis cervicis muscle": 22, "subclavian artery": 22, "brachiocephalic trunk": 22, "left common carotid artery": 22, "sternoclavicular joint": 23, "carotid sinus": 23, "carotid body": 23, "external laryngeal nerve": 23, "cricothyroid muscle": 23, "middle pharyngeal constrictor muscle": 23, "ascending palatine artery": 23, "submental artery": 23, "inferior labial artery": 23, "superior labial artery": 23, "lateral nasal artery": 23, "ascending pharyngeal artery": 23, "anterior tympanic artery": 24, "inferior alveolar artery": 24, "buccal artery": 24, "masseteric artery": 24, "infraorbital artery": 24, "descending palatine artery": 24, "sphenopalatine artery": 24, "costocervical trunk": 24, "deep cervical artery": 24, "transverse cervical artery": 24, "suprascapular artery": 24, "axillary artery": 12, "superficial temporal vein": 25, "maxillary vein": 25, "occipital vein": 25, "anterior jugular vein": 25, "angular vein": 25, "supratrochlear vein": 25, "supraorbital vein": 25, "ophthalmic vein": 25, "pterygoid venous plexus": 25, "danger triangle of face": 25, "jugular foramen": 25, "sigmoid sinus": 10, "brachiocephalic vein": 26, "lingual vein": 26, "superior thyroid vein": 26, "inferior thyroid vein": 26, "submental lymph nodes": 26, "submandibular lymph nodes": 26, "parotid lymph nodes": 26, "mastoid lymph nodes": 26, "occipital lymph nodes": 26, "left jugular trunk": 27, "right jugular trunk": 27, "right lymphatic duct": 27, "viscerocranium (facial skeleton)": 5, "superior oblique muscle": 6, "ethmoidal nerves": 6, "anterior ethmoidal nerve": 6, "orbital process of palatine bone": 6, "sphenoethmoidal recess": 7, "sphenoidal crest": 7, "infratemporal crest": 8, "sulcus for pharyngotympanic tube": 8, "spine of sphenoid bone": 8, "pterygoid canal": 8, "scaphoid fossa": 8, "grooves for branches of middle meningeal artery": 10, "jugular bulb": 11, "external opening of carotid canal": 11, "facial canal": 11, "maxillary process of zygomatic bone": 11, "greater palatine groove": 12, "conchal crest": 12, "incisive sulcus": 12, "medial wall of orbit": 12, "mylohyoid groove": 13, "galea aponeurotica (epicranial aponeurosis)": 15, "incisive fossa of mandible": 17, "parotid gland and manubrium sterni": 19, "spinous processes of cervical vertebrae": 19, "third thoracic vertebra": 19, "common and internal carotid arteries": 20, "spinal part of accessory nerve": 21, "thoracic vertebrae": 21, "first cervical nerve": 21, "mylohyoid nerve": 21, "posterior vertebral muscles": 21, "lateral vertebral muscles": 21, "oblique line of thyroid cartilage": 22, "rib": 6, "cervical nerves": 22, "splenius fascia": 22, "left subclavian artery": 22, "carotid triangle and carotid sheath": 23, "pharyngeal branch of vagus nerve": 23, "tonsillar branch": 23, "auricle": 23, "occipital groove": 23, "internal thoracic artery": 24, "supreme intercostal artery": 24, "artery of pterygoid canal": 24, "dorsal scapular artery": 24, "meningeal veins": 25, "ophthalmic veins": 25, "posterior external jugular vein": 25, "transverse cervical vein": 25, "suprascapular vein": 25, "superior labial vein": 25, "inferior labial vein": 25, "superior bulb of internal jugular vein": 26, "inferior bulb of internal jugular vein": 26, "venous valve (bicuspid venous valve)": 26, "pharyngeal vein": 26, "deep cervical lymph nodes": 26, "peripharyngeal lymph nodes": 26, "pretracheal lymph nodes": 26, "prelaryngeal lymph nodes": 27, "anterior cervical lymph nodes": 27, "superficial cervical lymph nodes": 27, "jugular lymphatic trunk": 27},HSRC={"kc": "ملف النسج – الجلسة الأولى: محضر الكلية (ص.15–33)، الكتابة الامتحانية لقشر الكلية ص.26", "km": "ملف النسج – الجلسة الأولى: محضر الكلية (ص.15–33)، الكتابة الامتحانية للب الكلية ص.29", "vc": "ملف النسج – الجلسة الأولى: محضر الوريد الأجوف (ص.34–40)، الكتابة الامتحانية ص.39", "fb": "ملف النسج – الجلسة الأولى: محضر نفير فالوب (ص.41–52)، الكتابة الامتحانية ص.48", "gb": "ملف النسج – الجلسة الأولى: محضر المرارة (ص.53–63)، ص.60", "si": "ملف النسج – الجلسة الأولى: محضر الأمعاء الدقيقة (ص.64–72)، الكتابة الامتحانية ص.71", "th": "ملف النسج – الجلسة الأولى: محضر الغدة الدرقية (ص.73–80)، ص.80"};
}catch(__e){__lerr(__e)}
try{var ARN=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,39,40,30,16,17,18,19,20,22,25,27,21,28,31,32,33,34,35,36,37,38,41,23,24,26,29,42,43,44,45,46,47,48,49,50];
}catch(__e){__lerr(__e)}
try{var ENN=[].concat(Array.from({length:30},(_,i)=>i+1),[32,33,34,35],Array.from({length:18},(_,i)=>i+36),Array.from({length:9},(_,i)=>i+56),[66,67,68,69,70]);
}catch(__e){__lerr(__e)}
try{var apg=n=>n<5?3:n<10?4:n<14?5:n<19?6:n<24?7:n<29?8:n<34?9:n<39?10:n<44?11:n<49?12:13;
}catch(__e){__lerr(__e)}
try{var epg=n=>n<=3?3:n<=6?4:n<=9?5:n<=12?6:n<=15?7:n<=18?8:n<=21?9:n<=25?10:n<=28?11:n<=31?12:n<=35?13:n<=39?14:n<=43?15:n<=47?16:n<=50?17:n<=54?18:n<=58?19:n<=62?20:n<=65?21:n<=67?22:23;
}catch(__e){__lerr(__e)}
try{var xq=[];
}catch(__e){__lerr(__e)}try{[["ar",AQ],["en",EQ]].forEach(([k,D])=>D.trim().split("\n").forEach((l,i)=>{const p=l.split("|"),o=p.slice(3,7).filter(Boolean);xq.push({id:k+i,k,s:p[0],c:+p[1],q:p[2],o,a:o[+p[7]-1],e:p[8]||"",src:k==="ar"?"دورة اللغة العربية 2024 – السؤال Q"+ARN[i]+"، ص."+apg(ARN[i]):"دورة اللغة الإنجليزية 3 لعام 2026 – السؤال Q"+ENN[i]+"، ص."+epg(ENN[i])})}));
}catch(__e){__lerr(__e)}
try{var xl=()=>xq.filter(x=>{const v=S.xf[window.exs];return x.k===window.exs&&(!v||!v.length||(Array.isArray(v)?v:[v]).includes(x.s))});
}catch(__e){__lerr(__e)}
function exOpen(k){window.exs=k;$("exy").textContent=k==="ar"?"2024":"2026";$("exy").className="yr"+(k==="ar"?"":" y2");$("ext").textContent=k==="ar"?"اللغة العربية":"اللغة الإنجليزية 3";const s=$("exs");s.innerHTML="";XS[k].forEach(([v,n])=>s.add(new Option(n,v)));s.value=S.xf[k];show("ex")}
function exhome(){const L=xl(),n=Date.now();$("exst").textContent=L.length+" سؤال · محفوظ: "+L.filter(x=>hc(x.id).b>=4).length+" · للمراجعة: "+L.filter(x=>hc(x.id).seen&&hc(x.id).due<=n).length+" · جديد: "+L.filter(x=>!hc(x.id).seen).length}
try{$("exs").onchange=()=>{S.xf[window.exs]=$("exs").value;save();exhome()};
}catch(__e){__lerr(__e)}
try{$("t4").onclick=()=>show("cyc");
}catch(__e){__lerr(__e)}try{$("t5").onclick=()=>show("team");
}catch(__e){__lerr(__e)}
try{var xQ=[],xcur=null,xlast="",xt0=0,xst={k:0,w:0};
}catch(__e){__lerr(__e)}
try{$("exgo").onclick=()=>{const L=shuf(xl().slice()),n=Date.now();if(!L.length)return;
 xQ=shuf(L.filter(x=>hc(x.id).seen&&hc(x.id).due<=n).concat(L.filter(x=>!hc(x.id).seen).slice(0,20)).map(x=>({x,tries:0})));
 xst={k:0,w:0};window.hmode=window.exs==="ar"?2:3;$("quit").onclick=()=>{save();show("ex")};show("sess");xnext()};
}catch(__e){__lerr(__e)}
function xnext(){
 if(!xQ.length){$("card").innerHTML='<div class="msg">خلصت الجلسة ✅</div><div class="row"><span>صح وسريع</span><b>'+xst.k+'</b></div><div class="row"><span>يحتاج إعادة</span><b>'+xst.w+'</b></div>';$("left").textContent="";save();return}
 let i=xQ.findIndex(e=>e.x.id!==xlast);if(i<0)i=0;xcur=xQ.splice(i,1)[0];const x=xcur.x;xlast=x.id;$("left").textContent="المتبقي: "+(xQ.length+1);
 const el=$("card");el.innerHTML="";
 if(x.c){const cx=document.createElement("div");cx.className="row";cx.style.cssText="display:block;white-space:pre-line;font-size:14px;margin-bottom:8px";cx.dir=x.k==="en"?"ltr":"rtl";cx.textContent=x.k==="en"?ENTXT:POEM;el.appendChild(cx)}
 const q=document.createElement("div");q.className="q";q.dir="auto";q.style.fontSize="18px";q.textContent=x.q;el.appendChild(q);
 const op=x.o.some(o=>/كل ما|All of/.test(o))?x.o.slice():shuf(x.o.slice());
 op.forEach(o=>{const b=document.createElement("button");b.className="opt";b.dir="auto";b.textContent=o;b.onclick=()=>{const dt=(Date.now()-xt0)/1000,ok=o===x.a;el.querySelectorAll(".opt").forEach(z=>{z.disabled=true;if(z.textContent===x.a)z.classList.add("ok")});if(!ok)b.classList.add("no");xfin(ok,dt)};el.appendChild(b)});
 xt0=Date.now()}
function xfin(ok,dt){$("card").classList.add(ok?"glow-ok":"glow-no");const x=xcur.x,c=hc(x.id),g=!ok?"forgot":dt<=15?"know":dt<=30?"half":"weak";c.seen=1;
 const msgs={forgot:"غلط — رح ترجع بعد شوي",know:"صح وسريع — ممتاز",half:"صح بس بطيء — رح تنعاد",weak:"صح بس تأخرت كتير — رح تنعاد"};
 if(g==="know"){c.b=Math.min(5,c.b+1);xst.k++}else{xst.w++;c.b=g==="forgot"?0:g==="weak"?Math.max(1,c.b-1):Math.max(1,c.b);
  const pos=g==="forgot"?3+(Math.random()*3|0):g==="weak"?6+(Math.random()*3|0):10+(Math.random()*3|0);if(xcur.tries<3)xQ.splice(Math.min(pos,xQ.length),0,{x,tries:xcur.tries+1})}
 const d=g==="know"?Math.min(IV[c.b],Math.max(1,daysLeft()-2)):0;c.due=Date.now()+(g==="half"?DAY:d*DAY);save();
 const el=$("card"),m=document.createElement("div");m.className="msg";m.textContent=msgs[g]+" ("+dt.toFixed(1)+" ث)";el.appendChild(m);
 if(!ok){const w=document.createElement("div");w.className="row";w.style.cssText="display:block;color:var(--tx)";w.textContent="الصحيح: "+x.a+(x.e?"\nالشرح: "+x.e:"");w.style.whiteSpace="pre-line";el.appendChild(w)}
 const n=document.createElement("button");n.className="p";n.style.cssText="width:100%;margin-top:12px";gate(ok,xnext,el)}

function srcTag(t,ok){const d=document.createElement("div");d.className="src "+(ok?"sub":"hot");d.textContent=t;return d}
function gate(ok,fn,host){const n=document.createElement("button");n.className="p big";n.textContent="التالي";n.onclick=fn;
 if(ok){host.appendChild(n);return}
 n.disabled=true;const l=document.createElement("label");l.className="gate";const c=document.createElement("input");c.type="checkbox";c.onchange=()=>{n.disabled=!c.checked};l.append(c,"قرأت الشرح وفهمت سبب الخطأ");host.append(l,n)}
try{var _w=f=>function(){$("card").classList.remove("glow-ok","glow-no");return f.apply(this,arguments)};
}catch(__e){__lerr(__e)}try{next=_w(next);
}catch(__e){__lerr(__e)}try{hnext=_w(hnext);
}catch(__e){__lerr(__e)}try{xnext=_w(xnext);
}catch(__e){__lerr(__e)}
try{document.querySelectorAll(".cy").forEach(b=>b.onclick=()=>exOpen(b.dataset.k));
}catch(__e){__lerr(__e)}try{$("exb").onclick=()=>window.exs==="his_t"?nav("hist"):show("cyc");
}catch(__e){__lerr(__e)}
try{var TEAM_URL="";
}catch(__e){__lerr(__e)}try{S.tm=S.tm||null;
}catch(__e){__lerr(__e)}
function tmDraw(d,note){const el=$("tml");el.innerHTML="";const L=(d&&d.projects)||[],cl=v=>Math.max(0,Math.min(100,+v||0));
 const avg=L.length?Math.round(L.reduce((a,p)=>a+cl(p.p),0)/L.length):0,top=document.createElement("div");top.className="c";
 top.innerHTML='<div class="l">التقدّم العام</div><div class="n"></div><div class="bar"><i></i></div><div class="l"></div>';
 top.querySelector(".n").textContent=avg+"%";top.querySelector("i").style.width=avg+"%";top.querySelectorAll(".l")[1].textContent=(d&&d.updated?"آخر تحديث: "+d.updated+(note?" · ":""):"")+note;el.appendChild(top);
 L.forEach(p=>{const c=document.createElement("div");c.className="c";c.innerHTML='<div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b></b><span class="pill"></span></div><div class="l"></div><div class="bar"><i></i></div><div class="l" style="text-align:end"></div>';
  c.querySelector("b").textContent=p.t||"";c.querySelector(".pill").textContent=p.s||"";c.querySelectorAll(".l")[0].textContent=p.d||"";c.querySelector("i").style.width=cl(p.p)+"%";c.querySelectorAll(".l")[1].textContent=cl(p.p)+"%";el.appendChild(c)})}
async function tmLoad(){const u=(S.set.tu||TEAM_URL||"").trim();if(!u){tmDraw(S.tm,"لم يُضبط رابط حالة الفريق بعد (يضبطه المسؤول).");return}
 tmDraw(S.tm,"جارٍ التحديث…");try{const r=await fetch(u,{cache:"no-store"});if(!r.ok)throw 0;const d=await r.json();S.tm=d;save();tmDraw(d,"")}catch(e){tmDraw(S.tm,"لا يوجد اتصال — المعروض آخر نسخة محفوظة.")}}
try{$("tmr").onclick=tmLoad;
}catch(__e){__lerr(__e)}try{$("tu").value=S.set.tu||"";
}catch(__e){__lerr(__e)}try{$("tu").onchange=e=>{S.set.tu=e.target.value.trim();save()};
}catch(__e){__lerr(__e)}


try{var NQ={
an24:`a1|صخرة العظم الصدغي:|قمتها نحو الوحشي والخلف|فيها ثقوب لأربعة أعصاب قحفية|شكلها هرمي مخروطي|كل ما سبق صحيح|3|الصخرة هرم مخروطي قمته للأمام والإنسي، فالخيار الأول خاطئ.
a1|العظم الأكثر مساهمة في تشكيل جوف الحجاج:|العظم الدمعي|العظم الوتدي|العظم الصدغي|كل ما سبق صحيح|2|الوتدي يشكل الجدار العلوي والوحشي؛ الدمعي صغير والصدغي لا يدخل الحجاج.
a1|المعالم الأكثر مشاهدة على الوجه الداخلي للفك السفلي:|نفق الفكي السفلي|الخط الضرسي اللامي|حفرة الغدة تحت الفك السفلي|كل ما سبق صحيح|4|كلها معالم للوجه الداخلي للفك.
a1|الجنيحى:|يدعى pterion|يتشكل من ارتباط أربع عظام|يقع في الحفرة الصدغية|كل ما سبق صحيح|4|Pterion = الجبهي+الجداري+الصدغي+الوتدي ضمن الحفرة الصدغية.
a1|المفصل الصدغي الفكي السفلي:|الماضغة أكثر تثبتاً عليه|يرتكز عليه رأس واحد فقط للجناحية الوحشية|يحيط به رأسا الجناحية الإنسية|كل ما سبق|2|الجناحية الوحشية رأسان: العلوي يرتكز على المفصل/القرص والسفلي على الناتئ.
a1|أي مما يلي صحيح فيما يخص العظم الوتدي:|العرف الوتدي يتمفصل مع العرف القذالي|ينشأ من الشوكة الوتدية الرباط الوتدي الفكي السفلي|بين صفيحتي الناتئ الجناحي ينشأ النفق الجناحي|كل ما سبق صحيح|2|الرباط الوتدي الفكي السفلي ينشأ من شوكة الوتدي؛ والخيارات الأخرى غير دقيقة.
a1|من المصطلحات المستخدمة في التشريح:|Sulcus|Foramen|Tuberosity|كل ما سبق صحيح|4|ثلم، ثقبة، حدبة: كلها مصطلحات تشريحية.
a2|Scalp:|اختصار لأحرف طبقات الفروة|تتم التروية بالكامل من الشريان الصدغي السطحي|كل ما سبق صحيح|1|SCALP: Skin, Connective tissue, Aponeurosis, Loose tissue, Pericranium؛ والتروية من عدة شرايين.
a2|Epicranium:|سمحاق عظمي|خوذة سفاقية|عضلات القحف|كل ما سبق|4|Epicranium يضم العضلات والخوذة السفاقية والسمحاق.
a2|عضلات الوجه التعبيرية الأكثر ارتباطاً:|الدويرية العينية|الدويرية الفموية|الأنف|الجميع متماثل الارتباط|2|الدويرية الفموية ترتبط بأكبر عدد من عضلات الوجه.
a2|عضلة تربط العظم اللامي بالحنجرة:|درقية لامية|درقية لامية كتفية|كل ما سبق|1|الدرقية اللامية تصل اللامي بالغضروف الدرقي.
a2|القترائية:|عضلة سطحية|يمر العصب اللاحق أمامها|يعصبها العصب الحجابي|كل ما سبق|1|القترائية سطحية؛ يعصبها اللاحق (لا الحجابي) ويمر خلفها.
a2|الماضغة:|تتوضع عرضياً على الفك السفلي|تصل الفكي باللامي|تصل الوجني بالفك السفلي (نص الخيار غير ظاهر في الدورة)|كل ما سبق|3|الماضغة من الوجنية إلى زاوية الفك وفرعه ولا تصل باللامي.
a2|الغدة النكفية:|تقع أمام صيوان الأذن|تفرز عنباتها المصلية بتأثير الودية والعقدة الأذنية|لها قناة تنفتح على الفم|كل ما سبق صحيح|4|كلها صحيحة.
a3|الوريد الوداجي الظاهر:|ينتهي عادة بالوريد تحت الترقوة|ينشأ من الوريد خلف الفك السفلي|يسير بشكل سطحي وطولاني بالعنق|كل ما سبق صحيح|4|كلها صحيحة.
a3|الشريان الأذني الخلفي:|ينبثق من الحافة الخلفية للقترائية|يساير العصب المعترض في العنق|يدخل إلى الثقبة الإبرية الخشائية|كل ما سبق صحيح|3|يدخل الثقبة الإبرية الخشائية ويعطي الشريان الإبري الخشائي.
a3|الشريان الرئيسي الذي يروي جلد الوجه:|الوجهي|الصدغي السطحي|الوجهي المعترض|كل ما سبق صحيح|1|الشريان الوجهي هو الأساس في تروية جلد الوجه.
a3|Vagina carotica:|يسير طولياً في العنق|من الأمام العروة الرقبية|يحوي العصب المبهم|كل ما سبق صحيح|4|الغمد السباتي يحوي السباتي والوداجي الباطن والمبهم.
a3|Arteria lingualis:|أكبر قطراً من كل فروع السباتي الظاهر|يعطي فرعاً للغدة تحت اللسان|يسير على طول العصب اللساني|كل ما سبق|2|اللساني يعطي الشريان تحت اللساني للغدة تحت اللسان.
a4|عظم الزند:|فيه ناتئ إبري|نهايته السفلية أضخم من العلوية|أحدوبة على الوجه الخلفي|كل ما سبق|1|للزند ناتئ إبري سفلي؛ نهايته العلوية هي الأضخم.
a4|عظم الكعبرة:|Radius|له دور واسع في مفصل المرفق|الأحدوبة الكعبرية على وجهه الخلفي|كل ما سبق|1|Radius هو الكعبرة؛ دورها الأوسع بالرسغ والأحدوبة على الوجه الأمامي.
a4|من معالم عظم الكتف:|القسم الخلفي محدب قليلاً|زاويته السفلية أكثر خشونة من غيرها|زاويته الوحشية تحوي جوفاً قليل العمق|كل ما سبق صحيح|4|كلها صحيحة (الجوف الحقاني).
a4|في حركة الكب والاستلقاء:|عظم الكعبرة هو المتحرك|العظم الزندي هو الثابت|عن طريق المفصلين الزنديين الكعبريين|كل ما سبق صحيح|4|الكعبرة تدور حول الزند الثابت عبر المفصلين العلوي والسفلي.
a5|العضلة الصدرية الكبيرة:|تنشأ من الأضلاع السبعة الأولى|تعصب من الضفيرة الرقبية|ترتكز على حديبة تحت الحقانية|كل ما سبق صحيح|1|تنشأ من الأضلاع العليا، وتعصب من الضفيرة العضدية وترتكز على الميزاب بين الحديبتين.
a5|يمر بالفسحة الإبطية الوحشية:|العصب الإبطي|شريان منعطف عضدي خلفي|كلاهما صح|كلاهما خطأ|3|الفسحة الرباعية: الإبطي + المنعطف العضدي الخلفي.
a5|Deltoideus:|تأخذ أغلب ألياف العصب الإبطي|تغطي المفصل الكتفي العضدي|ترتكز على أحدوبة على جسم العضد|كل ما سبق صحيح|4|كلها صحيحة (الأحدوبة الدالية).
a5|من العضلات التي ترتبط بالأضلاع:|منشارية أمامية|صدرية صغيرة|صدرية كبيرة|كل ما سبق صحيح|4|الثلاث تنشأ من الأضلاع.
a5|العضلة مبعدة الإبهام الطويلة:|تنشأ من اللقيمة الإنسية للعضد|ارتكازها أقرب من ارتكاز باسطة الإبهام الطويلة|يقع الشريان الكعبري إلى الإنسي منها|كل ما سبق صحيح|2|تنشأ من الساعد (لا العضد)، والكعبري على جانبها الوحشي.
a5|العضلة قابضة الأصابع العميقة:|تنشأ من العضد|يعصبها العصب الكعبري|ترتكز على عظام الرسغ|تمر عبر النفق الرسغي|4|تنشأ من الزند، يعصبها الناصف والزندي، وترتكز على السلاميات القاصية.
a5|ترتكز على الحافة الإنسية للكتف:|فوق الكتف|تحت الكتف|معينيتان|كل ما سبق صحيح|3|المعينيتان ترتكزان على الحافة الإنسية.
a5|الفسحة الإبطية السفلية:|شكلها مربع|يمر منها العصب الكعبري|يحدها من الأعلى الحافة الإنسية لعظم الكتف|كل ما سبق صحيح|2|الفسحة المثلثة السفلية يمر منها الكعبري (الفسحة الثلاثية).
a5|الحفرة المرفقية:|شكلها حرف V|يمر فيها الشريان الكعبري|تغطيها محفظة المفصل|كل ما سبق صحيح|1|مثلثة على شكل V.
a5|مثلثة الرؤوس العضدية:|رؤوسها تنشأ من شوك الكتف|كل رأس يرتكز على حديبة خاصة|تعصب من الكعبري|كل ما سبق صحيح|3|يعصبها الكعبري؛ ارتكازها واحد على الزج.
a5|عضلات الوجه الأمامي للعضد:|يعصبها العضلي الجلدي|عددها 3 عضلات|العضدية هي الأساسية في قبض الساعد|كل ما سبق صحيح|4|كلها صحيحة.
a5|عضلات المسكن الأمامي للساعد:|منها الكابة المدورة|تعمل على مفصل المرفق والرسغ|كل ما سبق صحيح|3|كلها صحيحة.
a5|عضلات المسكن الخلفي العميقة للساعد:|تعمل على مفاصل الرسغ واليد|باسطات|تتحدد بها منشقة المشرحين|كل ما سبق صحيح|4|كلها صحيحة.
a5|M. Biceps Brachii:|يثقبها الناصف|ترتكز على الغشاء بين العظمين|تعمل في مفصلين|كل ما سبق صحيح|3|تعمل على المرفق والكتف.
a6|العصب الكعبري:|أغزر الأعصاب في الطرف العلوي|فرعه الأمامي هو السطحي الحسي|فرعه الخلفي هو العميق الحركي|كل ما سبق صحيح|4|كلها صحيحة.
a6|الشريان الزندي:|فرع انتهائي من الشريان العضدي|أهم شريان بتروية الساعد|يصاحب العصب الزندي|كل ما سبق صحيح|4|كلها صحيحة.
a6|الشريان العضدي:|تغطيه العضدية|يسير بشكل مائل|أهم فروعه العضدي العميق|كل ما سبق صحيح|3|أهم فروعه العضدي العميق.
a6|الشريان الإبطي:|أهم فروعه تحت الكتفي|يوجد في الحفرة الإبطية|كل ما سبق صحيح|3|كلها صحيحة.
a6|الوريد القاعدي:|ثاني وريد رئيسي سطحي للطرف العلوي|يبدأ من راحة اليد|يرافق الوريد الزندي والعضدي والإبطي|كل ما سبق|3|الوريد القاعدي يبدأ من ظهر اليد لا من راحتها.
a6|الشريان الكعبري:|يروي قسماً صغيراً من الساعد|يروي كامل اليد|يساير الراحية الطويلة|كل ما سبق صحيح|1|الزندي هو الأهم بالساعد، فالكعبري يروي قسماً صغيراً.
a6|Vena cephalica:|يسير في الجانب الكعبري للطرف العلوي|الوريد الرئيسي للطرف العلوي|يرافق الشريان الكعبري|يصب في الأوردة العضدية|1|الرأسي سطحي كعبري ويصب في الإبطي.
a6|العصب الناصف:|ينشأ من فرعين من الحبال|الأساس في تعصيب المسكن الأمامي للساعد|يرافق وتر الراحية الطويلة|كل ما سبق|4|كلها صحيحة (الثانية غير مؤكدة).
a6|العصب الزندي:|يخترق مفصل المرفق|يعصب الجانب الإنسي لليد حسياً وحركياً|يعصب عضلات المسكن الأمامي للساعد|كل ما سبق|2|يمر خلف اللقيمة الإنسية ولا يخترق المفصل.
a7|مفصل المرفق:|له غضروفين هلالين|يمر فيه الشريان الكعبري|يساهم فيه عظم العضد وعظما الساعد|كل ما سبق صحيح|3|العضد + الزند + الكعبرة.
a7|المفصل العضدي الكتفي:|مفصل كروي|تستند عليه جميع عضلات الكتف|تغطيه الصدرية الصغيرة|كل ما سبق صحيح|1|مفصل كروي.
a8|الغشاء بين العظمين في الساق:|يحوي ثقوباً في الأعلى والأسفل عادةً|يرتبط بالحافتين بين العظميتين|ينشأ أعلاه الشريان بين العظمين|كل ما سبق صحيح|2|الغشاء بين العظمين يمتد بين الحافتين بين العظميتين للظنبوب والشظية.
a8|المدور الكبير للفخذ:|يسمى greater trochanter|يتمادى مع الأحدوبة الإلوية|ترتكز عليه عدة عضلات|كل ما سبق صحيح|4|كلها صحيحة.
a8|Ilium:|قسم أمامي إنسي أملس|على حافتها العلوية عرف طويل مقوس|أكبر عظم في الزنار الحوضي|كل ما سبق صحيح|4|كلها صحيحة (العرف الحرقفي).
a8|Ischium:|له شوكة|يشارك مع العانة بتشكيل ثقبة واسعة|قسم من عظم الورك|كل ما سبق صحيح|4|كلها صحيحة (الثقبة السدادية).
a9|M. popliteae:|تدخل في مفصل الركبة|تشكل أرضية الحفرة المأبضية|يعصبها العصب الظنبوبي|كل ما سبق صحيح|4|كلها صحيحة.
a9|M. Gluteus maximus:|تنشأ من كامل الوجه الخارجي للحرقفة|ترتكز على أحدوبة الإسك|يعصبها العصب الإلوي السفلي|كل ما سبق صحيح|3|يعصبها الإلوي السفلي؛ تنشأ من جزء من الحرقفة لا كاملها.
a9|مدورات وحشية للفخذ:|سدادية داخلية|بسواس كبيرة|إلوية وسطى|كل ما سبق|4|كلها تدير الفخذ وحشياً.
a9|المربعة الأخمصية:|Quadratus plantaris|تتعصب بالشظوي العميق|تحت الجلد مباشرة|كل ما سبق صحيح|1|تعصبها الأخمصي الوحشي (لا الشظوي).
a9|الظنبوبية الأمامية:|تغطي كامل الظنبوب|تقبض ظهر القدم للأسفل|يعصبها الظنبوبي|كل ما سبق صحيح|1|الظنبوبية الأمامية من عضلات المسكن الأمامي للساق، ويمتد وترها على طول الظنبوب.
a9|M. Quadriceps femoris:|يعصبها الفخذي|أغلب رؤوسها تنشأ من عظم الفخذ|تقوم ببسط الساق على الفخذ|كل ما سبق صحيح|4|كلها صحيحة.
a9|Plantaris:|وترها طويل|عميقة|ضخمة|1|الأخمصية الرقيقة ذات وتر طويل.
a9|العضلات المقربة للفخذ:|M. Adductors|أكثر عضلة مرتكز هي المقربة الطويلة|يعصبها الفخذي|كل ما سبق|1|تعصب بالسدادي لا الفخذي.
a9|عضلات الساق العميقة:|تمر أمام قيد القابضات|تنشأ من لقمتي الظنبوب|تعمل على مفاصل الرسغ|كل ما سبق صحيح|3|تمر خلف قيد القابضات.
a10|Vena saphena magna:|يسير على الجانب الإنسي|يصب بالوريد المأبضي|كل ما سبق|1|يصعد إنسياً ويصب في الفخذي.
a10|العصب الظنبوبي:|أهم فرعي الوركي|يتوضع على العضلة المأبضية|المعصب الأكبر لعضلات القدم|كل ما سبق صحيح|4|كلها صحيحة.
a10|N. fibularis سطحي:|يعصب الشظويتين الطويلة والقصيرة|ينشأ داخل العضلة المأبضية|عصب جلدي وحشي للساق|كل ما سبق|1|يعصب الشظويتين الطويلة والقصيرة.
a10|العصب الفخذي:|من الضفيرة القطنية|يعصب المقربات|يمتد للساق|كل ما سبق|1|من القطنية؛ المقربات يعصبها السدادي.
a10|العصب الإلوي السفلي:|من داخل الحوض إلى خارجه|تحت جلد الإلية|كل ما سبق|1|يخرج تحت الكمثرية ويعصب الإلوية الكبيرة.
a11|مفصل الركبة:|له سطح أفقي|أربطته ليفية مصالبة|يحوي هلالين غضروفيين|كل ما سبق صحيح|4|كلها صحيحة.
a11|المفصل الوركي:|يشترك في تشكيله رأس الفخذ والجوف الحقي|يمر منه وتر المشطية|تغطيه العضلات المقربة|كل ما سبق|1|رأس الفخذ + الجوف الحقي.`,
bio26:`b1|كل مما يلي صحيح عن السكريات عدا:|حلمهة الفركتوز تعطي السكريات السوربيتول والمانيتول|عند أكسدة الغلوكوز في C6 يعطي حمض الغلوكوروني|الغلوكوز بشكله البيراني يتم ارتباط بين C1 و C6|غلوكوز-6-فوسفات هو استر روبيسون|3|ارتباط الحلقة البيرانية بين C1 و C5.
b1|كل ما يلي صحيح عن الأميلوبكتين عدا:|يشكل 85% من بنية النشاء|غير منحل بالماء|وزنه الجزيئي 4000000 دالتون|خارجي التوضع|3|الأميلوبكتين مليون دالتون ويشكل ~85% من النشاء.
b1|يشكل الفركتوز البنية الأولية ل:|الرافينوز|الأغار|الأنولين|الكيتين|3|الأنولين متعدد فركتوز.
b1|كل ما يلي صحيح عن الحمض الهيالوروني عدا:|شحنته الإجمالية سالبة|يدخل في السائل الزليلي|وحدته البنائية N أستيل غالاكتوز أمين + حمض الغلوكورونيك|3|وحدته N أستيل غلوكوز أمين + حمض الغلوكورونيك.
b1|كل مما يلي صحيح عن الغليكوبروتينات ما عدا:|نسبة السكر 5%|الجزء السكري هو غلوكوز أمينو غليكان|من أمثلتها كبريتات الكوندروئيتين|من السكريات غير المتجانسة|1|نسبة السكر في الغليكوبروتينات تتباين بين البروتينات ولا تقتصر على 5%.
b1|حسب قواعد أن السكر الألدهيدي الذي تشتق منه السكاكر السداسية:|D-غليسر ألدهيد|ألفا غليسر ألدهيد|بيتا غليسر ألدهيد|D غليسرول|1|D-غليسر ألدهيد أبسط ألدوز يشتق منه الألدوزات.
b1|حسب إسقاط فيشر إن D للسكر الخماسي يعتمد على OH بذرة الكربون:|2|3|4|5|3|يعتمد على آخر كربون كيرالي: C4 في الخماسي.
b1|السكر الثنائي الناتج عن ارتباط جزيئتي غلوكوز برابطة بيتا (1-4):|رافينوز|سيلوبيوز|مالتوز|تريهالوز|2|السيلوبيوز β(1-4)؛ المالتوز α(1-4).
b1|الوحدة البنيوية لكبريتات الكيراتان:|N أستيل غلوكوز أمين 6 سلفات + غالاكتوز|N أستيل غلوكوز أمين 6 سلفات + حمض غلوكوروني|N أستيل غالاكتوز أمين + حمض غلوكوروني|غلوكوز أمين + حمض غلوكوروني|1|الكيراتان: غالاكتوز لا حمض غلوكوروني.
b1|كل ما يلي عن اللاكتوز صحيح عدا:|الغالاكتوز يسهم بزمرته الأنوميرية|القدرة الإرجاعية له تعود للغالاكتوز|يحلمهه اللاكتاز وهو من أنزيمات الصف الثالث|الرابطة بيتا (4-1)|2|الغلوكوز هو من يعطي الخاصية الإرجاعية.
b2|أي من الأحماض الآتية معيارية:|سيترولين|تيروزين|هدروكسي البرولين|أورنيتين|2|التيروزين من الـ20 الأساسية؛ البقية غير معيارية.
b2|الجذر R للأسبارتات:|CH2-COOH|CH2-CH2-COOH|CH2-SH|1|الأسبارتات جذرها CH2-COOH (الغلوتامات CH2CH2COOH).
b3|يستخدم لكشف الزمرة الكربوكسيلية المطرافية الحرة:|إيدمان|سنجر|فينيل إيزوثيوسيانات|هدرازين|4|الهدرازين يكشف الطرف الكربوكسيلي؛ إيدمان وسنجر للأميني.
b3|كل ما يلي صحيح عن البنية الثانوية ما عدا:|تحوي روابط هدروجينية|قابلة للتمسخ|تحوي حلزون ألفا وصفيحة بيتا|لها فعالية حيوية|4|الفعالية الحيوية تبدأ من البنية الثالثية فما فوق.
b3|تتميز الرابطة الببتيدية بكل ما يلي عدا:|مسطحة|لها رنين بين Cis, Trans|تثبت البنية الأولية|قطبية غير مشحونة|2|الرنين فيها بين شكلين مقيّدين، والرابطة غالباً Trans.
b4|كل مما يلي صحيح عن الهيم ما عدا:|يوجد له 8 مستبدلات|يؤكسج بجزيئة أكسجين|يحوي ذرة حديد|يتوضع بين الحلزون F&E|3|الهيم يحوي ذرة حديد؛ والخيار C هو المطلوب في هذا السؤال.
b4|كل مما يلي صحيح عن الهيموغلوبين ما عدا:|ألفته للأكسجين متساوية|يتوضع الأكسجين بين ثمالة الحديد وF8|يحوي ثمالات أمينية محبة للماء متوضعة للداخل|يحوي أربع جزيئات من الهيم|1|ألفته للأكسجين تتغير (تعاونية)، ويحوي ثمالات كارهة للماء داخلاً.
b4|كل مما يلي صحيح عن الهيموغلوبين ما عدا (مكرر):|ألفته للأكسجين متساوية|يتوضع الأكسجين بين ثمالة الحديد وF8|يحوي ثمالات أمينية محبة للماء متوضعة للداخل|يحوي أربع جزيئات من الهيم|1|الجواب A (وB صحيح أيضاً خلافياً).
b4|المركب 2,3 ثنائي فوسفو الغليسرات:|في السلسلة H في الجيب بيتا|يتوضع في السلسلة ألفا|يتوضع في الجيب E في السلسلة بيتا|1|يرتبط في الجيب المركزي بين سلسلتي بيتا.
b5|يضاف الغلوكوز والغالاكتوز إلى الكولاجين عبر:|هيدروكسي الليزين|هيدروكسي البرولين|برولين|ليزين|1|الغليكزة تتم على هيدروكسي الليزين.
b5|الخاطئ عن الإيلاستين:|يزداد في البنية العظمية|أقل انتشاراً من الكولاجين|له سلسلة واحدة|ليس له بنية تكرارية ثلاثية|1|الإيلاستين يكثر في الأنسجة المرنة لا العظم.
b5|كل ما يلي صحيح عن الكولاجين عدا:|اللوسين محل Y|البرولين محل X|النمط الأول يشكل 90%|له البنية GLY-X-Y|1|المكان Y عادة هيدروكسي برولين، لا لوسين.
b5|نمط الكولاجين الداخل في الترشيح الكبيبي للكلية:|الأول|الثاني|الثالث|الرابع|4|الغشاء القاعدي: كولاجين النمط الرابع.
b6|الزمر الدموية هي:|شحوم سكرية غليسرية|شحوم فوسفورية سفينغولية|شحوم سكرية سفينغولية|3|الزمر الدموية غليكوسفينغوليبيدات.
b6|الزمرة الدموية B تحوي:|غلوكوز|غالاكتوز|N أستيل غالاكتوز أمين|N أستيل غلوكوز أمين|2|زمرة B تضيف غالاكتوز؛ A تضيف GalNAc.
b6|تسمية أوميغا لكل الحموض الدسمة عدا:|حمض الأوليئيك|حمض اللينوليئيك|حمض اللينولينك|حمض الأراكيديك|4|الأراكيديك 20:4 ω-6، لذلك هو الخيار المستثنى هنا.
b6|الخاطئ عن الشحوم الثلاثية:|معظمها غير متجانسة|تختلف عن بعضها بالحموض الدسمة|غير قطبية|نسبتها في الدهون الحيوانية أعلى من الزيوت النباتية|4|الزيوت النباتية أغنى بغير المشبعة وليست الدهون الحيوانية.
b6|توجد خاصية خاطئة حول الشحوم الثلاثية:|الشكل التخزيني للحموض الدسمة|توضع داخل سيتوبلاسما الخلايا الدهنية|استر|يمكن أن تتوضع في أغشية الخلايا|4|لا تدخل في بنية الأغشية.
b6|كل ما يلي صحيح عن فوسفاتيديل كولين عدا:|سيفالين|شحوم فوسفورية غليسرية|شحوم فوسفورية أزوتية|يشكل وحدة بنيوية للأغشية الحيوية|1|السيفالين فوسفاتيديل إيثانول أمين.
b6|تحوي بنية PAF كل ما يلي عدا:|فوسفو كولين|غليسرول|اسيل بالموقع 2|غول مشبع في الموقع 1|3|PAF يحمل أسيتيل في الموقع 2 (C صحيح أيضاً إن لم يكن خطأ إملائياً).
b6|كل خصائص بنية السيراميد خاطئة عدا:|غليسرول + حمضين دسمين|استر|يدخل ببنية السيريبروزيدات البسيطة|سفينغوزين + حمض أميني|3|السيراميد = سفينغوزين + حمض دسم (برابطة أميد) ويدخل بالسيريبروزيدات.
b6|يدخل ببنية السفينغوميلين كل ما يلي عدا:|سيراميد|غليسرول|كولين|فوسفات|2|السفينغوميلين لا يحوي غليسرول.
b6|صيغة المركب:|الثرموكسانات|اللوكوترينات|بروستاغلاندينات|3|الشكل المعطى بروستاغلاندين.
b6|أحد العبارات خاطئة عن الفالاكتوزيل سيراميد:|يكثر بالأغشية العصبية|من الشحوم البسطة|قطبي مشحون|يصطنع منه السلفاتيدات|2|الجواب الرسمي B+C: هو شحم بسيط غير مشحون.
b6|مثال عن الحموض الدسمة غير المشبعة غير الضرورية:|بالميتك أسيد|أوليئيك أسيد|ميرستيك أسيد|كالبيك أسيد|2|الأوليئيك أحادي غير مشبع ويصطنع في الجسم.
b6|المركب CER-GLU-GLU-GAL:|غلوكوزيل السيراميد|غالاكتوزيل السيراميد|غلوبوزيد|غنغليوزيد|3|الغلوبوزيد: سيراميد + عدة سكريات.
b6|أحد ما يلي صحيح عن الكوليسترول المؤستر:|يحوي رابطة مضاعفة في الحلقة A|يوجد في سيتوبلازما الخلية|يحوي سلسلة جانبية غير مشبعة|يحوي زمرة هدروكسيلية حرة|2|المؤستر تخزيني ويوجد في السيتوبلازما.
b6|أحد ما يلي خاطئ عن حمض الكينوكوليك:|من الحموض الصفراوية الثانوية|روابطها مشبعة|يحوي ثلاث زمر هدروكسيلية|يحوي على COOH|1|سؤال خلافي (A+C): الكينوكوليك أولي ويحوي زمرتين OH.
b6|حمض اللينولينك له الصيغة التالية:|18:3,9,12,15|18:2,9,12|16:0|20:4,5,8,11,14|1|ألفا لينولينيك 18:3.
b6|يشترك الليتوكوليك مع حمض الكوليك بكل ما يلي عدا:|عدد زمر الهدروكسيل|مختلفان بالقطبية|الزمر المشبعة|نفس عدد ذرات الكربون|1|الليتوكوليك فيه OH واحدة والكوليك ثلاث.
b7|كل ما يلي صحيح فيما يخص الأنزيمات عدا:|مكونة من سبع صفوف|أنزيم الغلوكوز أوكسيداز ينتمي للصف الأول|الأنزيمات الناقلة تنتمي للصف الثاني|الليباز والاستيراز من الصف الرابع|4|الليباز والاستيراز من الصف الثالث (هدرولازات).
b7|إن صف الأنزيمات الذي يعتبر جزيئات بروتينية بسيطة:|الثالث|الرابع|الخامس|السادس|1|الهدرولازات بروتينات بسيطة بلا عامل مساعد.
b7|كل ما يلي صحيح عن KM عدا:|له قيمة عددية|قيمته المنخفضة تدل على الألفة العالية|يعبر عن ألفة الأنزيم تجاه الركيزة|تركيز الركيزة التي تؤدي للسرعة العظمى|4|Km هو تركيز الركيزة عند نصف السرعة العظمى.
b7|لا تشارك أنزيمات مع نظائرها بكل ما يلي عدا:|الخواص الفيزيائية والكيميائية|بنيوية|مناعية|تحفز نفس التفاعل|4|النظائر الأنزيمية تحفز نفس التفاعل لكنها تختلف ببقية الخواص.
b8|يتصف الدنا تحت المفتول بأنه:|غني بالغوانين|غني بالتايمين|غني باليوراسيل|ينفتل نحو اليسار|4|الدنا تحت المفتول ينفتل يساراً (Z).
b8|من صفات حلزون الدنا B ما عدا:|ينفتل نحو اليسار|قطره 2 نم|مسافة الدورة 3.4 نم|يحوي ثلمين|1|B ينفتل نحو اليمين.
b8|لا يرتبط الأدنين مع الغوانين بسبب:|الشكل الفراغي|المجموعة|أ و ب|غير ذلك|3|بيورينان كبيران لا يتلاءمان فراغياً.
b8|يكمن محتوى معلومات الدنا:|طوله|كميته|ترتيب موحداته|روابطه الهدروجينية|3|المعلومة في تسلسل النكليوتيدات.
b8|منشأ تكثف الصبغيات:|الجسيم النووي|الكروماتين الفيري|الكروماتين الحقيقي|غير ذلك|1|التكثف يبدأ من النيوكليوزوم (الجسيم النووي).
b8|كل ما يلي من أنزيمات يقوم بحلمهة الروابط بين الدنا عدا:|النكليوتيداز|النكليوزيداز|الغلوكوزيداز|الجيراز|4|الجيراز طبولوجي لا يحلمه.
b8|يسهم في معرفة التسلسل دون فك لبطاقتين:|بروتينات نوعية|وجود الأخاديد|عدم وجود الأخاديد|2|الأخاديد تسمح بقراءة التسلسل دون فتح الحلزون.
b9|يكثر في أماكن القسيم المركزي والقسيمات الاطرافية:|كروماتين حقيقي|كروماتين مغاير بنيوي|كروماتين مغاير اختياري|غير ذلك|2|المغاير البنيوي في المراكز والأطراف.
b9|يترافق عادة مع إصلاح الدنا:|أستلة H3|أستلة الهستونات اللبية|إضافة الريبوزيل|متيلة الهستونات|3|ADP-ريبوزة (PARP) ترافق الإصلاح.
b9|يعاكس منظومة انتقال الدنا:|الجراثيم|الأوالي|الايدز|غير ذلك|3|الإيدز يستعمل نسخاً عكسياً (RNA→DNA).
b9|يؤمن ثباتية حلزون الدنا:|روابط الأدنين ثايمين|الروابط الفوسفو دي استرية|توازن مجموعة من القوى|غير ذلك|3|الثباتية من مجموع القوى مجتمعة.
b9|يتساوى عدد مناشئ التنسخ مع عدد كل ما يلي عدا:|الدنا بوليميراز|فقاعة التنسخ|شوكة التنسخ|الرنا بوليميراز|4|فقاعة وشوكتان لكل منشأ؛ الرنا بوليميراز لا.
b9|الأهم في عملية تنسخ الدنا وانتساخها:|النكليوتيدات|بروتينات البلمرة|فصل الطاقين|الطاقة|3|فصل الطاقين شرط لكل ما بعده.
b9|المسؤول عن تخلق مشرع الرنا:|رنا بوليميراز|دنا بوليميراز|بريماز|هيليكاز|3|البريماز يصنع المشرع الرنوي.
b9|المسؤول عن الانتقال من G2 إلى M:|CDK2|CDK3|CDK4|غير ذلك|4|CDK1 هو المسؤول.
b9|وحدة غاما مسؤولة عن اصطناع:|دنا متقدري|دنا نووي|دنا نوية|مشارع رنوية|1|بوليميراز γ يصنع دنا المتقدرات.
b10|منتجات تنسخ الجينات المرمزة لسا حقيقات النوى في الهيولى:|الرنا المرسال|الرنا الريباسي|الرنا الناقل|غير ذلك|1|الجينات المرمزة للبروتينات ينتج عن انتساخها الرنا المرسال (mRNA).
b10|من وظائف القلنسوة ما عدا:|حماية الرنا من الهيليكاز|حماية الرنا من أنزيمات الريبونكلياز الداخلية|التعرف على الدنا|الاستقرار|2|القلنسوة على النهاية ′5 تحمي الرنا وتساعد على ارتباطه بالريبوسوم.
b10|يتوضع صندوق تاتا في:|المعزاز|فقاعة التنسخ|منشأ التنسخ|معقد التنسخ|1|TATA box ضمن المعزز (promoter).
b10|إن التنسخ والاستنساخ عند الثدييات أقل من الجراثيم ب:|عشر أضعاف|خمسة أضعاف|ضعفين|متساوية|1|الجراثيم أسرع بنحو عشر مرات.
b10|من مكونات الوحيدة الكبيرة للريباسات عدا:|عدد بروتينات 50|نوعين رنا ريباسي|3 أنواع رنا ريباسي|3 مواقع تفاعل|2|الوحيدة الكبيرة 3 أنواع رنا ريباسي في حقيقات النوى.
b10|كل ما يلي صحيح عن الرنا ما عدا:|سلسلة مفردة|عدد الأدنين يساوي اليوراسيل|يحوي ريبوز|يحوي فوسفات|2|الرنا مفرد فلا تتساوى القواعد.
b10|الأهم في تنظيم التعبير الجيني هو الرنا:|الصغري|المرسال|الناقل|المكروي|4|الرنا المكروي (miRNA) منظم أساسي.`,
his26:`h1|أشيع سرطان عند أطفال تحت 10 سنوات في:|لخلايا المكونة للدم|النسيج الضام|النسيج العصبي|كل ما سبق صحيح|4|ابيضاضات وأورام عصبية وضامة كلها شائعة عند الأطفال.
h1|كل ما يلي يحوي الريباسات الحرة ماعدا:|الخلايا الجنينية|الخلايا الورمية|الكريات الحمراء الناضجة|الكريات الحمراء غير الناضجة|3|الكرية الناضجة بلا نواة ولا عضيات.
h1|توجد الشبكة السيتوبلازمية الداخلية الخشنة نامية في الخلايا الآتية ما عدا:|أروميات ليفية|عضلية|الخلايا البينية بالخصية|الخلايا المصورية المصنعة للغلوبولينات المناعية|3|البينية تصنع الستيروئيدات فتكثر الشبكة الملساء.
h1|تتلون الألياف الكولاجينية بطريقة ثلاثي الكروم باللون:|الأسود|الأزرق|الأصفر|الأخضر|4|في ثلاثي الكروم (ماسون) تتلون الألياف الكولاجينية بالأخضر (أو الأزرق حسب الصباغ المستعمل).
h1|تحتوي المتقدرات ثلاثة أجزة تنظيمية:|حلقة كريبس|ناقلات الهيدروجين والإلكترونات من السلسلة التنفسية|انظيمات الفسفرة|كل ما سبق صحيح|4|الأجزاء الثلاثة كلها مكونات المتقدرة.
h1|في مرحلة تجفيف المحضرات يتم وضع المحضرات ضمن:|مواد كحولية|الزايلين|الماء المقطر|كل ما سبق صحيح|1|التجفيف يتم بسلسلة كحولات متدرجة؛ الزايلين للتنقية.
h2|في الأقراص البينية في القلب يوجد:|موصل ملتصق|موصل ساد|موصل فجوي|جسيم رابط|1|الأقراص البينية تحوي موصلاً ملتصقاً (fascia adherens) وجسيماً رابطاً ونفوذاً.
h2|ظهارتها مطبقة مكعب:|أقنية إفراغية للغدة اللعابية|أقنية إفراغية للغدة العرقية|الخلايا الجرابية المحيطة بالجريبات في المبيض|كل ما سبق صحيح|4|الثلاثة مطبقة مكعبة.
h2|إن البشرة المخاطية هي:|الطبقة القاعدية|الطبقة الشائكة|الطبقة الحبيبية|كل ما سبق خاطئ|2|الشائكة (مخاطية مالبيغي) هي الطبقة المخاطية.|مطبقة,شائكة
h2|توجد الظهارة العمودية المهدبة البسيطة في:|قناة السيساء|المرارة|الأمعاء الدقيقة|كل ما سبق خاطئ|1|قناة السيساء ظهارتها عمودية بسيطة مهدبة؛ **المرارة** عمودية بسيطة غير مهدبة والأمعاء عمودية بسيطة ذات طبق مخطط.|عمودية,مهدبة
h2|تتغذى الظهارات من:|أوعية دموية|أوعية لمفية|سوائل نسيجية|كل ما سبق خاطئ|3|الظهارة لا وعائية وتتغذى بالانتشار من النسيج الضام.
h2|تتحول الظهارة في القصبات والمثانة إلى مطبقة حرشفية غير متقرنة نتيجة:|عوز فيتامين A|عوز فيتامين E|عوز فيتامين C|كل ما سبق صحيح|1|عوز A يسبب حؤول حرشفي (تقرّن).|حرشفية
h2|ظهارة القناة الدمعية:|حرشفية بسيطة|حرشفية مطبقة|مكعبة بسيطة|مكعبة مطبقة|2|ظهارة القناة الدمعية حرشفية مطبقة.|حرشفية,مطبقة
h2|الموصل الساد لا يحوي بين الخلايا:|بروتين شحمي|بروتين سكري|بروتين خام|كل ما سبق خطأ|2|الموصل الساد (كلوديين وأوكلودين) لا يحوي بروتيناً سكرياً بين الخلايا.
h2|توجد الظهارة المطبقة الكاذبة المهدبة في:|الرغامى|الحنجرة|الجوف الأنفي|كل ما سبق صحيح|4|الجهاز التنفسي: ظهارة كاذبة التطبق مهدبة.|كاذبة,مهدبة
h2|توجد الظهارة الحرشفية المطبقة غير القرنية في:|المري|المهبل|القرنية|كل ما سبق صحيح|4|الثلاثة حرشفية مطبقة غير متقرنة.|حرشفية,غير القرنية
h2|تعد الغدة اللعابية:|فارزة|منفرزة|مفترزة|مفرزة بالجوار|1|اللعابية غدة خارجية الإفراز (فارزة).
h2|الغدد العرقية:|انبوبية|عنبية|انبوبية عنبية|كل ما سبق خاطئ|1|العرقية غدد أنبوبية بسيطة ملتفة.
h2|الظهارة المكعبة البسيطة موجودة في:|الأقنية الصفراوية|السطح الخارجي للمبيض|الجريبات الدرقية|كل ما سبق صحيح|4|الثلاثة مكعبة بسيطة.|مكعبة,بسيطة
h3|يصل قطر الخلايا في النسيج الشحمي الأبيض إلى أكثر من:|30 ميكرومتر|50 ميكرومتر|100 ميكرومتر|130 ميكرومتر|4|الخلية الشحمية البيضاء تصل إلى 130 م.
h3|الخلايا الليفية في النسيج الضام:|معزلية الشكل بهيولى حمضية|معزلية الشكل بهيولى أساسية|نجمية الشكل بهيولى حمضية|نجمية الشكل بهيولى أساسية|1|الأرومات الليفية ذات هيولى أساسية؛ الخلايا الليفية معزلية حمضية.
h3|نسبة الكولاجين الجاف في الغضروف الزجاجي:|20%|40%|60%|90%|2|الزجاجي ~40%.
h3|يتصف الكولاجين بغناه ب:|الغلايسين|هدروكسي ليزين|برولين|كل ما سبق صحيح|4|الكولاجين غني بالغلايسين والبرولين وهدروكسي الليزين.
h3|غشاء ديسمنت:|5-10 ميكرون وكولاجين 7|5-10 ميكرون وكولاجين 8|15-20 ميكرون وكولاجين 7|15-20 ميكرون وكولاجين 8|2|ديسمنت (قرنية) من كولاجين 8 وسماكة 5–10 م.
h3|النسيج الضام المرن موجود في:|الرباط الأصفر|الأربطة الظهرية|جدار الشرايين الكبيرة مثل الأبهر|كل ما سبق صحيح|4|الثلاثة غنية بالألياف المرنة.
h3|يوجد النسيج الضام الكثيف غير المنتظم في:|السمحاق|محفظة الكبد|الأم الجافية|كل ما سبق صحيح|4|الثلاثة كثيفة غير منتظمة.
h3|أي من الخلايا توجد في النسيج النخاعي والأعضاء اللمفية:|خلايا شبكية|خلايا بدينة|أروميات ليفية|خلايا متوسطية|1|الشبكي يشكل سدى الأعضاء اللمفية.
h3|نوع السفاق المحيط بالعضلات:|نسيج ضام كثيف منتظم باتجاه واحد|نسيج ضام كثيف منتظم باتجاهين متعاكسين|نسيج ضام كثيف غير منتظم|كل ما سبق صحيح|2|السفاق عريض بطبقات متعامدة.
h3|يوجد النسيج الضام المخاطي في:|لب السن اللبنية|السائل الزليلي|كل ما سبق خاطئ|1|هلام وارتون وبالسن اللبنية.
h3|يوجد الهستامين والهيبارين والسيروتونين:|الخلايا الشبكية|الخلايا البدينة|الخلايا المتوسطية|الخلايا الحولية|2|الخلايا البدينة تحوي هذه الحبيبات.
h4|نوع الموصلات بين العظم:|موصل فضوي|موصل ساد|موصل متوسط|جسيم رابط|1|الموصل الفجوي (النفوذ) بين الخلايا العظمية.
h4|يتحول العظم الأولي إلى عظم ثانوي عند البالغين باستثناء:|المناطق القريبة من الدروز في العظام المسطحة في القحف|تجويف السن|مناطق اندغام بعض الأوتار|كل ما سبق صحيح|4|كلها مناطق تبقى أولية.
h4|طول الخلايا الغضروفية في الغضروف الزجاجي:|5-10 ميكرومتر|15-20 ميكرومتر|20-35 ميكرومتر|35-50 ميكرومتر|2|الخلايا الغضروفية 15–20 م.
h4|طريقة نمو العظم:|التراكبي|داخلي|خلالي|كل ما سبق خاطئ|1|التراكبي (توضع صفائح جديدة).
h4|الخلايا الحافية هي خلايا:|بانية للعظم|عظمية|ناقضة للعظم|غضروفية زجاجية|1|الحافية خلايا بانية هادئة على السطح.
h4|أي المفاصل التالية هي مفاصل مرتبطة:|المفصل الكعبري الزندي|المفصل الظنبوبي الشظوي|مفصل الكنفور|كل ما سبق صحيح|4|كلها مفاصل ليفية مرتبطة.
h4|الخلايا القدمية موجودة في:|الخلايا البانية للعظم|الخلايا العظمية|الخلايا الناقضة للعظم|كل ما سبق صحيح|3|الناقضة تحوي قدمية.
h5|الديسمين موجود في:|الألياف الهيكلية|الألياف الملساء|الألياف القلبية|عصبية|2|الديسمين رئيسي في الألياف الملساء.
h5|التروبونين (TnT):|يرتبط بشدة مع التروبوميوزين|يرتبط مع الكاليسيوم|يمنع ارتباط الاكتين مع الميوزين|كل ما سبق خاطئ|1|TnT يرتبط بالتروبوميوزين، وTnC بالكالسيوم وTnI يمنع.
h5|جزيء التروبونين يرتبط مع:|5 جزيئات تروبولين|7 جزيئات تروبولين|9 جزيئات تروبولين|11 جزيئات تروبولين|4|كل مركب تروبونين-تروبوميوزين يرتبط بعدد من جزيئات الأكتين على الخيط الرقيق (نحو 7).
h6|الخلايا أليفة البرتقالي في الغدة النخامية:|تفرز GH|تفرز ACTH|تفرز TSH|تفرز برولاكتين|1|الخلايا أليفة البرتقالي (الحمضيات) تفرز GH وبرولاكتين.
h6|تشكل الطبقة الكبيبية من وزن غدة الكظر:|15%|65%|10%|كل ما سبق خاطئ|1|الكبيبية ~15% والحزمية ~65%.
h6|إن الخلايا التي تدعى غاما هي:|تتلون بالأذان|تتلون بالأزوكارمن|تتلون بالفوشين الدهيد|كاره للون|4|خلايا γ في النخامة كارهة للون.
h6|داء غريف ينتج عن:|قصور الغدة الدرقية|زيادة نشاط الغدة الدرقية|قصور كشر الكظر|زيادة نشاط كشر الكظر|2|غريف = فرط الدرق.
h6|ينقص إفراز سلفات غلوكوز أمينو غليكان بتأثير:|هرمون النمو|التستوسترون|التيروكسين|الاستراديول|4|الاستراديول ينقص إفراز سلفات الغلوكوز أمينو غليكان.
h6|يفرز السوماتوستاتين بطريقة:|الإفراز المجاور|الإفراز بالجوار|الإفراز المستقل|كل ما سبق خاطئ|1|يفرز بالمجاورة (paracrine).
h6|القشرانيات السكرية تفرز من المنطقة:|الحزمية|الشبكية|الكبيبية|لب الكظر|1|الحزمية: سكرية؛ الكبيبية: معدنية؛ الشبكية: جنسية.
h6|الخلايا السلية توجد في:|الغدد اللعابية|الغدد الناتحة العرقية|الغدد الثدية|كل ما سبق صحيح|4|الخلايا الظهارية العضلية (السلة) في الثلاث.
h6|توجد جسيمات هرينغ في:|الفص الأمامي للغدة النخامية|الفص المتوسط للغدة النخامية|النخامة العصبية|كل ما سبق خاطئ|3|جسيمات هرينغ في الفص العصبي.
h7|يوجد بالطبقة الغائرة الحبيبية بالمخيخ:|ألياف طويلة لا نخاعية|ألياف قصيرة لا نخاعية|ألياف طويلة مغمدة بالنخاعين|ألياف قصيرة مغمدة بالنخاعين|2|الطبقة الحبيبية ذات ألياف قصيرة.
h7|الخلايا الدبقية التي تدعى بالعنكبوتية:|خلايا الدبق قليلة التغصنات|خلايا الدبق نجمية جبلية|خلايا الدبق نجمية ليفية|خلايا مولر|3|النجمية الليفية في المادة البيضاء.
h7|الخلايا في الطبقة الحبيبية الخارجية في المخ:|خلايا مثلثية|خلايا هرمية|خلايا نجمية|كل ما سبق خاطئ|1|الطبقة الحبيبية الخارجية II خلايا مثلثية.
h7|جسيمات نيسل:|توجد في الاستطالات والمحاوير وهيولاها حمضية|توجد في الاستطالات والمحاوير وهيولاها أساسية|توجد في الاستطالات ولا توجد في المحاوير وهيولاها حمضية|توجد في الاستطالات ولا توجد في المحاوير وهيولاها أساسية|4|نيسل (RER) في الجسم والتغصنات لا المحور وهي أساسية.
h7|الألياف الالتقائية:|تربط بين نصف الكرة المخية مع نصف الكرة المخية المناظر|تربط بين الخلايا ضمن النصف الكرة المخية الواحدة|تربط نصفي الكرة المخية مع الدماغ السفلي|كل ما سبق خاطئ|1|الالتقائية (الجسم الثفني) تصل نصفي الكرة.
h7|الخلايا الساتلة:|تحيط بأجسام العصبونات في العقد العصبية|توجد في الجهاز العصبي المركزي|كل ما سبق خاطئ|1|الساتلة في العقد المحيطية.
h7|خلايا العصبية من النوع غلجي II:|محاوير طويلة جداً|عصبونات محيطية|في القرن الأمامي للنخاع الشوكي|في شبكية العين|4|غلجي II عصبونات قصيرة المحور (بينية).
h8|الأشواك الوردية توجد في:|الخلايا العقدية|طبقة العصي|طبقة المخاريط|خلايا مولر|2|الشبكية: أقراص العصي.
h8|يوجد في الجفن غدد عرقية مثل:|مول|زايس|ميبوميان|كل ما سبق صحيح|1|غدد مول عرقية؛ زايس وميبوميان دهنية.
h8|غشاء شرابنكل يوجد في:|المشيمية|الصلبة|غشاء الطبل|كل ما سبق خاطئ|3|غشاء الطبل: الجزء المرتخي (شرابنكل).
h8|يشتق التيه الغشائي في الأذن الداخلية من:|الاديم الظاهر|الاديم المتوسط|الاديم الباطن|كل ما سبق صحيح|1|يشتق من الصفيحة السمعية (أديم ظاهر).
h8|الحصى الأنية تتشكل من:|فوسفات الكالسيوم|كبريتات الكالسيوم|كربونات الكالسيوم|كل ما سبق خاطئ|3|حبيبات كربونات الكالسيوم (otoconia).
h8|توجد قناة كولكيه colquet canal في:|الخلط الزجاجي للعين|أجهزة هافرس في العظم الكثيف|الجهاز العصبي المركزي|كل ما سبق خاطئ|1|قناة هيالوئيد/كولكيه في الجسم الزجاجي.
h8|يوجد فاتير باشيني في:|مساريقا|عضلات|اتصال الاربطة والاوتار|كل ما سبق صحيح|4|كلها مواضع للجسيمات الصفيحية.
h8|غشاء رايسنر يفصل بين:|بين القناة القوقعية والقناة الدهليزية|بين القناة القوقعية والقناة الطبلية|بين القناة الدهليزية والقناة الطبلية|كل ما سبق صحيح|1|رايسنر = الغشاء الدهليزي.
h8|جسيمات مايسنر:|مستقبلات للضغط في الأدمة العميقة|توجد في حشفة القضيب|قطرها 50 ميكرومتر|كل ما سبق خاطئ|4|مايسنر للمس في الأدمة الحليمية؛ قطرها ~100×50.
h8|تقع خلايا بوتشر في:|قريبة|كييس|عضو كورتي|انبورة|3|خلايا بوتشر (دايترس…) في عضو كورتي.
h8|غشاء بروش:|يوجد بين الصلبة والمشيمية وبتراوح سماكته 2-4|يوجد بين المشيمية والشبكية وسماكته 2-4|يوجد بين المشيمية والشبكية وسماكته 4-8|يوجد بين المشيمية والصلبة وسماكته 4-8|2|غشاء بروخ بين المشيمية والشبكية.
h8|عدد الخلايا الحسية الداخلية في القوقعة:|1500|2500|3500|4500|3|~3500 خلية داخلية.
h8|طول القناة القوقعية:|15مم|25مم|35مم|45مم|3|القوقعة 35 مم.
h8|الغدد الصملاخية:|غدد عرقية|غدد عرقية مفرزة|غدد عرقية مفرزة متحورة|غدد زهمية|3|الصملاخية عرقية مفرزة متحورة.`,
psy25:`p1|علم النفس الارتقائي يدرس:|نشأة الأمراض النفسية|الفروق الفردية|مراحل النمو المختلفة|كل ما ذكر صحيح|3|الارتقائي = النمو عبر المراحل العمرية. الأمراض النفسية للمرضي/العيادي.
p1|علم النفس الكلينيكي يدرس:|تشخيص ومعالجة الاضطرابات النفسية|الفروق الفردية|مراحل النمو المختلفة|كل ما ذكر صحيح|1|الكلينيكي = التشخيص والعلاج. الفروق للفارق.
p1|علم النفس هو العلم الذي يدرس:|الحياة النفسية|سلوك الأفراد|تفاعل الفرد مع بيئته وتكيفه|كل ما ذكر صحيح|4|كلها تعريفات لعلم النفس.
p1|من أنواع السلوك الإنساني:|فطري|شاذ|مضاد للمجتمع|كل ما ذكر صحيح|4|كلها أنواع سلوك.
p1|ما يحيط بالفرد من عوامل مادية واجتماعية هي البيئة:|الاجتماعية|النفسية|الواقعية|كل ما سبق خطأ|3|البيئة الواقعية: كما هي بالواقع (مادية+اجتماعية).
p1|الموقف هو مجموع المنبهات المعقدة المركبة التي تشكل بيئة:|سيكولوجية|نفسية|سيكولوجية مؤقتة|كل ما سبق خطأ|3|الموقف بيئة سيكولوجية مؤقتة.
p1|..... هو مجموع المنبهات المعقدة المركبة:|الموقف|السلوك|المنبهات|كل ما سبق خطأ|1|التعريف للموقف.
p1|البيئة السيكولوجية تتعلق ب:|ميوله|اهتماماته واحتياجاته|خبراته ومعتقداته|كل ما سبق صحيح|4|هي البيئة كما تبدو للفرد.
p1|تأثر البيئة النفسية ب:|نوع الفرد|سنه|ميوله|كل ما سبق|4|تتأثر بالنوع والسن والميول.
p1|من أهداف علم النفس:|ضبط السلوك والتحكم به|تفسير السلوك|التنبؤ بمآل السلوك|كل ما سبق|4|الأهداف: وصف، تفسير، تنبؤ، ضبط.
p1|نشاط يثيره منبه:|الاستجابة|السلوك|الاجابتين صح|الاجابتين خطأ|1|الاستجابة نشاط يثيره منبه.
p1|علم النفس الفارق:|يدرس مابين الأفراد من فروق|نشأة الامراض النفسية|المواقف الاجتماعية|كل ماسبق خطأ|1|الفارق = الفروق الفردية.
p1|البيئة السكولوجية:|كما تبدو للفرد|كما هي عليه في الواقع|العوامل المادية والاجتماعية|كل ما سبق صحيح|1|السيكولوجية ذاتية؛ الواقعية موضوعية.
p1|مجموع المنبهات التي يستجيب لها الفرد برمته:|المثير|الموقف|المجال|كل ما سبق خاطئ|2|الموقف.
p2|عكس قانون التدعيم:|الانطفاء|الاستتباع|المرة الواحدة|كل ما سبق خطأ|1|التدعيم يقوي الاستجابة والانطفاء يضعفها.
p2|من المعززات الثانوية:|الطعام|الألم|الاجابتين صح|الاجابتين خطأ|4|الطعام والألم أولية؛ الثانوية مثل المال والكلام.
p2|من المعززات الأولية:|الطعام|الألم|الدفء|كل ما سبق صحيح|4|الأولية فطرية: طعام، ألم، دفء.
p2|هو التغلب على التعميم:|التمييز|التعزيز|الانطفاء|كل ما سبق خطأ|1|التمييز يقابل التعميم.
p2|تكتسب أهميتها من خلال ارتباطها بالمعززات الأصلية الاساسية فتسمى:|المعززات الأولية|المعززات الثانوية|الاستجابة|كل ما سبق خطأ|2|الثانوية تكتسب قيمتها بالارتباط الشرطي.
p2|من المعززات الأولية الإيجابية:|الطعام|الماء|الاجابتين صح|الاجابتين خطأ|3|الطعام والماء تعززان إيجابياً.
p3|من الفنيات السلوكية:|التدعيم|التحصين|الإجابتان صحيحتان|الإجابتان خاطئتان|3|منها التدعيم والتحصين.
p3|الفاصل الزمني بين كل جلستين للإرشاد السلوكي:|اسبوعين|اسبوع|شهر|كل ما سبق خطأ|2|جلسة أسبوعياً.
p3|يستخدم الإرشاد المعرفي الانفعالي في علاج:|خوف|قلق|اكتئاب|كل ما سبق صح|4|أليس: القلق والاكتئاب والخوف.
p3|طاقة قوية تدفع الفرد وتحرك سلوكه:|الدافع|المثير|الاستجابة|كل ما سبق خطأ|1|الدافع طاقة داخلية محركة.
p3|تغيير الفرد سلوكه نتيجة الخبرة والممارسة:|التعزيز|التعلم|التعميم|كل ما سبق|2|التعلم = تغير ثابت في السلوك بالخبرة.
p3|من الأفكار اللاعقلانية:|من الضروري ان اكون محبوبا لدى الجميع|من الضروري ان اكون ناجحا في كل الميادين|الاجابتين صح|الاجابتين خطأ|3|أفكار أليس اللاعقلانية.
p3|ممارسة السلوك غير المرغوب لدرجة الاشباع:|الكبت|الاغراق|التعزيز|كل ما سبق خطأ|2|الإغراق (إشباع).
p3|أسلوب الإشراط التجنبي يستخدم في حالات مثل:|كف النوم|الإدمان|السلس الليلي|كل ما سبق|2|التجنبي يعالج الإدمان.
p3|رابطة تكاد تكون قوية بين المثير والاستجابة:|العادة|السلوك|التعزيز|كل ما سبق خطأ|1|العادة.
p3|من الأفكار العقلانية:|الثقة بالنفس|مواجهة الخطر بالعمل|الاستسلام للماضي هزيمة|كل ما سبق صح|4|العقلاني: ثقة ومواجهة…
p3|من مؤيدي النظرية السلوكية:|ثورندايك|واطسون|بافلوف|كل ما سبق صحيح|4|ثورندايك وواطسون وبافلوف.
p3|التقوية والتدعيم والتثبيت بالإثابة:|التعزيز|التدعيم|الانطفاء|كل ما سبق خطأ|1|التعزيز.
p4|من العوامل المؤثرة في السلوك الشاذ:|نقص الانزيمات|نقص الفيتامينات|اختلال التوازن الهرموني|كل ما سبق|4|عوامل عضوية.
p4|الشخص الذي يميل لكثرة الطعام والاختلاط يكون من النمط:|الحشوي|الجسمي|المخي|كل ما سبق خطأ|1|شيلدون: الحشوي اجتماعي، يحب الطعام.
p4|حدد فرويد الية السلوك الشاذ وفق عاملين:|النفسي|الخلقي|الاجابتين صح|الاجابتين خطأ|3|عاملان نفسي وخلقي.
p5|حسب فرويد يبدا عمر الكمون:|4|6|10|كل ما سبق خطأ|2|الكمون من 6 إلى البلوغ.
p5|من ابتكر مفهوم عقدة النقص:|ادلر|فرويد|بافلوف|كل ما سبق خطأ|1|ادلر.
p5|التقنية الاساسية التي استخدمها الناس للتخفيف من القلق الناجم عن الصراعات:|الكبت|الحذف|الابدال|كل ما سبق خطأ|1|الكبت.
p5|ابتكر مفهوم التداعي الحر:|داروين|فرويد|ادلر|كل ما سبق خطأ|2|فرويد.
p5|الذكريات التي يمكن ان يتم استرجاعها بسهولة:|اللاشعور|ماقبل الشعور|الشعور|كل ما سبق خطأ|2|ما قبل الشعور (فرويد).
p6|حالة من الحرمان أو النقص النفسي أو الاجتماعي:|الدافع|الحافز|الحاجة|كل ما سبق خطأ|3|الحاجة.
p6|من الدوافع الفطرية للفرد:|الأفعال المنعكسة|التقبل|الاجابتين صح|الاجابتين خطأ|1|المنعكسة فطرية؛ التقبل مكتسب.
p6|أقوى الحاجات عند ماسلو:|الحاجات الفيزيولوجية|تحقيق الذات|الحاجات الأمنية|كل ما سبق صحيح|1|قاعدة الهرم: الفيزيولوجية.
p6|من الدوافع المكتسبة:|الانتماء|التسلط|التملك|كل ما سبق صحيح|4|كلها مكتسبة.
p6|من الدوافع الفطرية:|الطعام|الجنس|الدفء|كل ما سبق صحيح|4|فطرية بيولوجية.
p7|مستوى ذكاء العبقري:|140 فأكثر|140 فأقل|120|كل ما سبق خطأ|1|العبقرية 140+.
p7|الذكاء يورث على شكل:|تهيؤ|قابلية|استعداد|كل ما سبق صحيح|4|يورث استعداداً.
p7|الذكاء المتبلور يتأثر كثيراً بالخبرة والتعليم حسب:|بينيه|كاتل|وكسلر|كل ما سبق خطأ|2|كاتل: السائل والمتبلور.
p7|الذكاء الذي يستخدم حركات اليدين للقدرة على حل المشكلات:|الجسمي الحركي|المكاني|الشخصي|كل ما سبق خاطئ|1|الجسمي الحركي (غاردنر).
p7|يقاس بالاختبارات التي يفترض أنها تقيس القدرة البيولوجية لاكتساب المعرفة:|الذكاء|الذكاء السائل|الذكاء المتبلور|كل ما سبق خطأ|2|السائل بيولوجي/فطري.
p7|مفهوم فرضي يشبه مفهوم المغنطة والزمن في الفيزياء:|الذكاء|الذاكرة|التعلم|كل ما سبق خطأ|1|الذكاء بناء فرضي.
p7|يقاس باختبارات التمدرس والتثقيف:|الذكاء العملي|الذكاء السائل|الذكاء المتبلور|كل ما سبق خطأ|3|المتبلور.
p7|يتوقف نمو الذكاء اللفظي عند الفرد حسب تعريف وكسلر في عمر:|الثلاثين|العشرين|الأربعين|1|وكسلر: الثلاثين.
p7|الذكاء هو القدرة على التفكير المجرد والاستمرارية به:|ترمان|سبيرمان|بينيه|كل ما سبق خطأ|1|ترمان.
p7|ابتكر بينيه اول اختبار لقياس الذكاء عام:|1900|1905|1909|كل ما سبق خطأ|2|1905.
p7|من محددات الذكاء:|العمر|الجنس|الوراثة|كل ما سبق صحيح|4|كلها محددات.
p7|الذكاء الذي يعتمد على معرفة الجوانب الداخلية للفرد:|الاجتماعي|الشخصي|المكاني|كل ما سبق خطأ|2|الشخصي (غاردنر).
p7|الذكاء الذي يتجلى في القدرة على تفهم الآخرين:|الاجتماعي|الشخصي|البيئي|كل ما سبق خطأ|1|الاجتماعي.
p8|حسب الدرسات فإن متوسط سعة الذاكرة القصيرة:|7 وحدات|3 وحدات|10 وحدات|كل ما سبق خطأ|1|ميلر: 7±2.
p8|تبقى الصورة في الذاكرة الحسية:|0.1 ل 0.2 من الثانية|0.1 ل 0.5 من الثانية|0.2 ل 0.5 من الثانية|كل ما سبق خطأ|2|0.1–0.5 ثانية.
p8|نمط بدائي للذاكرة لا يوجد فيه تنظيم للمعلومات:|الذاكرة الحسية|قصيرة الأمد|طويلة الأمد|كل ما سبق خطأ|1|الحسية.
p8|من خصائص الذاكرة قصيرة المدى:|سعتها غير محدودة|سعتها محدودة جداً|كلاهما صح|كلاهما خطأ|2|محدودة جداً.
p8|نستطيع الاحتفاظ بالمعلومات في الذاكرة قصيرة المدى ل:|30 ثانية|0.5 ثانية|1|حوالي 30 ثانية.
p8|تسمى بالذاكرة التسلسلية:|ذاكرة الأحداث|الذاكرة الحسية|ذاكرة المعاني|كل ما سبق خطأ|1|ذاكرة الأحداث.
p8|الذاكرة الأيقونية:|الحسية|الحسية البصرية|قصيرة المدى|كل ما سبق خطأ|2|بصرية.
p8|الوظائف النفسية:|التعلم|التذكر|الاثنان صح|الاثنان خطأ|3|كلاهما.
p8|المكان الذي يتم فيه اتخاذ القرارات وحل المشكلات:|الذاكرة|الادراك|ذكاء|كل ما سبق خاطئ|1|الذاكرة العاملة.
p9|من أهم أشكال اضطراب الذاكرة:|فقدان ذاكرة تدريجي|التباس الذاكرة|كلاهما صحيح|كلاهما خاطئ|3|كلاهما.
p9|من العوامل المؤثرة في النسيان:|طبيعة المادة|الدافعية للتعلم|الاجابتين صح|الاجابتين خطأ|3|كلاهما.`};
}catch(__e){__lerr(__e)}

try{Object.assign(XS,{
an24:[["","كل الأقسام"],["a1","عظام الرأس"],["a2","عضلات الرأس والعنق"],["a3","تروية وتعصيب الرأس والعنق"],["a4","عظام الطرف العلوي"],["a5","عضلات الطرف العلوي"],["a6","تروية وتعصيب الطرف العلوي"],["a7","مفاصل الطرف العلوي"],["a8","عظام الطرف السفلي"],["a9","عضلات الطرف السفلي"],["a10","تروية وتعصيب الطرف السفلي"],["a11","مفاصل الطرف السفلي"]],
bio26:[["","كل الأقسام"],["b1","السكريات"],["b2","حموض أمينية"],["b3","بروتينات"],["b4","الهيموغلوبين والميوغلوبين"],["b5","كيمياء الأنسجة"],["b6","الشحوم"],["b7","الأنزيمات"],["b8","الحموض النووية"],["b9","تعضي الدنا"],["b10","تخلق الرنا"]],
his26:[["","كل الأقسام"],["h1","مدخل إلى علم النسج"],["h2","النسيج الظهاري"],["h3","النسيج الضام"],["h4","النسيج العظمي"],["h5","النسيج العضلي"],["h6","النسيج الغدي"],["h7","النسيج العصبي"],["h8","المستقبلات"]],
psy25:[["","كل الأقسام"],["p1","علم النفس وفروعه"],["p2","التعلم الشرطي"],["p3","النظرية المعرفية"],["p4","عوامل الشذوذ"],["p5","الشخصية"],["p6","الدافعية والتعلم"],["p7","الذكاء"],["p8","الذاكرة والتعلم"],["p9","النسيان والتعلم"]]});
}catch(__e){__lerr(__e)}
try{var CO={an24:{y:"2024",t:"التشريح الوصفي 1",c:"",n:"دورة التشريح الوصفي 1 – 2024"},bio26:{y:"2026",t:"الكيمياء الحيوية والبيولوجيا الجزيئية",c:" y2",n:"دورة الكيمياء الحيوية 2026"},his26:{y:"2026",t:"علم الأنسجة العام",c:" y2",n:"دورة علم الأنسجة 2026"},psy25:{y:"2025",t:"علم النفس السلوكي",c:"",n:"دورة علم النفس 2025"},ar:{y:"2024",t:"اللغة العربية",c:"",n:""},en:{y:"2026",t:"اللغة الإنجليزية 3",c:" y2",n:""}};
}catch(__e){__lerr(__e)}
try{var SUBJ=[{n:"التشريح الوصفي",i:"🦴",c:["an24"]},{n:"الكيمياء الحيوية",i:"🧪",c:["bio26"]},{n:"علم النسج",i:"🔬",c:["his26","his25","his24"]},{n:"علم النفس",i:"🧠",c:["psy25"]},{n:"اللغة العربية",i:"📖",c:["ar"]},{n:"اللغة الإنجليزية",i:"🌐",c:["en"]}];
}catch(__e){__lerr(__e)}
try{Object.keys(NQ).forEach(k=>NQ[k].split("\n").forEach((l,i)=>{const p=l.split("|"),ok=j=>j>=4&&/^[1-4]$/.test(p[j])&&+p[j]<=j-2;let j=p.length-2;if(!ok(j))j--;const o=p.slice(2,j),sn=(XS[k].find(z=>z[0]===p[0])||[])[1]||"";xq.push({id:k+i,k,s:p[0],q:p[1],o,a:o[p[j]-1],e:p[j+1]||"",h:(p[j+2]||"").split(",").filter(Boolean),src:CO[k].n+" – "+sn+" – سؤال "+(i+1)})}));
}catch(__e){__lerr(__e)}
try{S.at=S.at||{};
}catch(__e){__lerr(__e)}
try{var esc=s=>String(s||"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
}catch(__e){__lerr(__e)}
try{var rich=(s,h)=>{let t=esc(s);(h||[]).forEach(w=>{t=t.split(esc(w)).join("<mark>"+esc(w)+"</mark>")});return t.replace(/\*\*(.+?)\*\*/g,"<mark>$1</mark>")};
}catch(__e){__lerr(__e)}
function ycl(k){var y=CO[k]&&CO[k].y;return /^20\d\d$/.test(y)?" y"+y.slice(2):(CO[k]&&CO[k].c||"")}
function cycDraw(){const h=$("cyc");h.innerHTML='<h2 class="lt">المواد والدورات</h2>';SUBJ.forEach(s=>{const d=document.createElement("div");d.innerHTML='<div class="sh"><span>'+s.i+'</span><b>'+s.n+'</b></div>';s.c.forEach(k=>{const n=xq.filter(x=>x.k===k).length,b=document.createElement("button");b.className="cy";b.innerHTML='<span class="yr'+ycl(k)+'">'+CO[k].y+'</span><span><b>'+CO[k].t+'</b><small>'+n+' سؤال</small></span>';b.onclick=()=>exOpen(k);d.appendChild(b)});h.appendChild(d)})}
try{var _show=show;
}catch(__e){__lerr(__e)}try{show=function(id){_show(id);if(id==="cyc")cycDraw()};
}catch(__e){__lerr(__e)}
try{$("t4").onclick=()=>show("cyc");
}catch(__e){__lerr(__e)}try{$("exb").onclick=()=>window.exs==="his_t"?nav("hist"):show("cyc");
}catch(__e){__lerr(__e)}
function chips(){const c=$("exc");c.innerHTML="";XS[window.exs].forEach(([v,n])=>{const L=xq.filter(x=>x.k===window.exs&&(!v||x.s===v)).length,b=document.createElement("button");b.className="chip"+((S.xf[window.exs]||"")===v?" on":"");b.innerHTML=esc(n)+' <i>'+L+'</i>';b.onclick=()=>{S.xf[window.exs]=v;save();chips();exhome()};c.appendChild(b)})}
function exOpen(k){window.exs=k;S.xf[k]=S.xf[k]||"";$("exy").textContent=CO[k].y;$("exb").textContent=k==="his_t"?"‹ النسج":"‹ الدورات";$("exy").className="yr"+ycl(k);$("ext").textContent=CO[k].t;chips();show("ex")}
try{var wk=x=>{const a=S.at[x.id];return a&&a.n?a.w*3+(a.w/a.n)*5+Math.max(0,a.t/a.n-12)/4:0};
}catch(__e){__lerr(__e)}
try{var dueX=L=>L.filter(x=>hc(x.id).seen&&hc(x.id).due<=Date.now());
}catch(__e){__lerr(__e)}
function exhome(){const L=xl(),all=xq.filter(x=>x.k===window.exs);let w=null,m=0;XS[window.exs].slice(1).forEach(([v,n])=>{const s=all.filter(x=>x.s===v).reduce((a,x)=>a+wk(x),0);if(s>m){m=s;w=n}});
$("exst").textContent=L.length+" سؤال · محفوظ: "+L.filter(x=>hc(x.id).b>=4).length+" · للمراجعة: "+dueX(L).length+" · جديد: "+L.filter(x=>!hc(x.id).seen).length+(w?" · أضعف قسم: "+w:"");
$("exrev").textContent="راجع المستحقة فقط ("+dueX(L).length+")";$("exrev").disabled=!dueX(L).length;$("exall").textContent="أعد حل الدورة كاملة ("+L.length+")"}
function startX(L){if(!L.length)return;xQ=L.map(x=>({x,tries:0}));xst={k:0,w:0};window.hmode=2;$("quit").onclick=()=>{save();show("ex")};show("sess");xnext()}
try{$("exgo").onclick=()=>{const L=shuf(xl().slice());startX(shuf(dueX(L).concat(L.filter(x=>!hc(x.id).seen).slice(0,20))))};
}catch(__e){__lerr(__e)}
try{$("exall").onclick=()=>startX(shuf(xl().slice()));
}catch(__e){__lerr(__e)}
try{$("exrev").onclick=()=>startX(shuf(dueX(xl())));
}catch(__e){__lerr(__e)}
try{$("exweak").onclick=()=>{const L=xl(),g={};L.forEach(x=>{if(wk(x)>0)(g[x.s]=g[x.s]||[]).push(x)});let r=[];Object.values(g).forEach(a=>r=r.concat(a.sort((p,q)=>wk(q)-wk(p)).slice(0,5)));r=r.sort((p,q)=>wk(q)-wk(p)).slice(0,25);if(!r.length){alert("لا توجد بيانات كافية بعد — حل بعض الأسئلة أولًا ليحدد التطبيق نقاط ضعفك.");return}startX(r)};
}catch(__e){__lerr(__e)}
try{$("dueGo").onclick=()=>{const d=dueList();if(!d.length)return;window.hmode=0;$("quit").onclick=()=>{save();show("home")};Q=shuf(d.map(t=>({t,tries:0})));stat={k:0,w:0};show("sess");next()};
}catch(__e){__lerr(__e)}
try{var _home=home;
}catch(__e){__lerr(__e)}try{home=function(){_home();$("dueN").textContent=dueList().length;$("dueGo").disabled=!dueList().length};
}catch(__e){__lerr(__e)}
try{$("mas").checked=!!S.set.mas;
}catch(__e){__lerr(__e)}try{$("mas").onchange=e=>{S.set.mas=e.target.checked;save()};
}catch(__e){__lerr(__e)}
function xnext(){if(!xQ.length){$("card").innerHTML='<div class="msg">خلصت الجلسة ✅</div><div class="row"><span>صح وسريع</span><b>'+xst.k+'</b></div><div class="row"><span>يحتاج إعادة</span><b>'+xst.w+'</b></div>';$("left").textContent="";save();return}
let i=xQ.findIndex(e=>e.x.id!==xlast);if(i<0)i=0;xcur=xQ.splice(i,1)[0];const x=xcur.x;xlast=x.id;$("left").textContent="المتبقي: "+(xQ.length+1);const el=$("card");el.innerHTML="";
if(x.c){const cx=document.createElement("div");cx.className="row";cx.style.cssText="display:block;white-space:pre-line;font-size:14px;margin-bottom:8px";cx.dir=x.k==="en"?"ltr":"rtl";cx.textContent=x.k==="en"?ENTXT:POEM;el.appendChild(cx)}
const q=document.createElement("div");q.className="q";q.dir="auto";q.style.fontSize="18px";q.innerHTML=rich(x.q,x.h);el.appendChild(q);if(typeof IMG24!=="undefined"&&IMG24[x.id]){const im=document.createElement("img");im.src=IMG24[x.id];im.alt="";im.style.cssText="display:block;width:100%;max-width:420px;margin:12px auto;background:#fff;border-radius:12px;padding:4px";el.appendChild(im)}
const op=x.o.some(o=>/كل ما|All of/.test(o))?x.o.slice():shuf(x.o.slice());
op.forEach(o=>{const b=document.createElement("button");b.className="opt";b.dir="auto";b.innerHTML=rich(o,x.h);b.dataset.v=o;b.onclick=()=>{const dt=(Date.now()-xt0)/1000,ok=o===x.a;el.querySelectorAll(".opt").forEach(z=>{z.disabled=true;if(z.dataset.v===x.a)z.classList.add("ok")});if(!ok)b.classList.add("no");xfin(ok,dt)};el.appendChild(b)});xt0=Date.now()}
function xfin(ok,dt){$("card").classList.add(ok?"glow-ok":"glow-no");const x=xcur.x,c=hc(x.id),g=!ok?"forgot":dt<=15?"know":dt<=30?"half":"weak",a=S.at[x.id]||(S.at[x.id]={n:0,w:0,t:0});a.n++;if(!ok)a.w++;a.t+=Math.min(dt,120);c.seen=1;
const msgs={forgot:"غلط — رح ترجع بعد شوي",know:"صح وسريع — ممتاز",half:"صح بس بطيء — رح تنعاد",weak:"صح بس تأخرت كتير — رح تنعاد"};
if(g==="know"){c.b=Math.min(5,c.b+1);xst.k++}else{xst.w++;c.b=g==="forgot"?0:g==="weak"?Math.max(1,c.b-1):Math.max(1,c.b);const pos=g==="forgot"?3+(Math.random()*3|0):g==="weak"?6+(Math.random()*3|0):10+(Math.random()*3|0);if(xcur.tries<3)xQ.splice(Math.min(pos,xQ.length),0,{x,tries:xcur.tries+1})}
const d=g==="know"?Math.min(IV[c.b],Math.max(1,daysLeft()-2)):0;c.due=Date.now()+(g==="half"?DAY:d*DAY);save();
const el=$("card"),m=document.createElement("div");m.className="msg";m.textContent=msgs[g]+" ("+dt.toFixed(1)+" ث)";el.appendChild(m);
if(S.set.mas){const b=document.createElement("div");b.className="ms";b.innerHTML="<b>"+(ok?"✓ لماذا هذه صحيحة":"✗ الصحيح: "+rich(x.a,x.h))+"</b><div>"+rich(x.e||"لا يوجد شرح مسجّل لهذا السؤال بعد.",x.h)+"</div>";const t=document.createElement("button");t.className="sec";t.textContent="تفصيل أكثر";const dv=document.createElement("div");dv.className="hide";t.onclick=()=>{dv.classList.toggle("hide")};
dv.innerHTML=x.o.map(o=>o===x.a?'<div class="row" style="display:block">✅ <b style="color:var(--ok)">'+rich(o,x.h)+"</b><br>صحيحة: "+rich(x.e||"هي الخيار المعتمد في الدورة.",x.h)+(/كل ما|All of/.test(o)?"<br>أي أن كل الخيارات السابقة صحيحة.":"")+"</div>":'<div class="row" style="display:block">❌ '+rich(o,x.h)+"<br><small>مستبعدة: ليست الإجابة المطلوبة"+(/كل ما|All of/.test(x.a)?"؛ لأنها صحيحة لكنها جزء من «"+esc(x.a)+"».":"؛ الصحيح هو «"+esc(x.a)+"».")+"</small></div>").join("")+'<div class="l" style="margin-top:6px">📍 '+esc(x.src)+"</div>";b.append(t,dv);el.appendChild(b)}
else if(!ok){const w=document.createElement("div");w.className="row";w.style.cssText="display:block;color:var(--tx);white-space:pre-line";w.innerHTML="الصحيح: "+rich(x.a,x.h)+(x.e?"<br>الشرح: "+rich(x.e,x.h):"");el.appendChild(w)}
el.appendChild(srcTag("📍 "+x.src,ok));gate(ok,xnext,el)}
try{xnext=_w(xnext);
}catch(__e){__lerr(__e)}
try{cycDraw();
}catch(__e){__lerr(__e)}



try{var NQ2={his_t:`t1|أصل معظم خلايا النسيج الضام:|الخلايا المتوسطية|الخلايا الشحمية|الخلايا البدينة|الخلايا المصورية|1|الخلايا المتوسطية (اللحمة المتوسطة) هي الخلايا الجذعية التي تتمايز إلى معظم خلايا الضام.
t1|أكثر الأنواع الخلوية مشاهدة في النسيج الضام:|الأرومات الليفية|البلاعم|الخلايا البدينة|اللمفاويات|1|الأرومات الليفية هي الأكثر مشاهدة.
t1|الخلايا المسؤولة عن تخليق الألياف الضامة والمادة الأساسية:|الأرومات الليفية|البلاعم|اللمفاويات|الخلايا الصباغية|1|تفرز طلائع الألياف (التروبوكولاجين) وتشارك في ترميم الجروح.
t1|تسمى الأرومات الليفية الخاملة (الكهلة):|الخلايا الليفية Fibrocytes|الخلايا المنسجة|الخلايا الحولية|خلايا موت|1|الخلايا الليفية هيولاها حمضية وشكلها مغزلي.
t1|الخلايا التي تحوي خيوط أكتين وميوزين وتساهم في تقلص الندبة:|أرومات الليف العضلية|البلاعم|الخلايا الشحمية|الخلايا الشبكية|1|Myofibroblasts تشبه الأرومات الليفية وتحوي أكتين وميوزين.
t1|تدعى البلاعم أحياناً:|الخلايا المنسجة Histiocytes|الخلايا الحولية|الخلايا الصباغية|الخلايا المصورية|1|البلاعم الثابتة والمتجولة تسمى المنسجة.
t1|تشتق البلاعم من:|الوحيدات الدموية|اللمفاويات البائية|الحمضات|الصفيحات|1|تغادر الوحيدات الدم فتصبح بلاعم.
t1|قطر البلعم يتراوح بين:|20-50 ميكرومتر|7-8 ميكرومتر|12-15 ميكرومتر|1-2 ميكرومتر|1|البلعم كبير (20–50 م)، أما اللمفاوية 7–8 والمصورية 12–15.
t1|الخلية التي تحوي الهيبارين والهستامين:|الخلية البدينة|الخلية المصورية|الأرومة الليفية|الخلية الشبكية|1|الهيبارين مانع تخثر والهستامين يوسع الأوعية ويزيد نفوذيتها.
t1|الخلايا البدينة تتلون بالأحمر المعتدل باللون:|الكستنائي الأحمر|الأخضر|الأزرق|الأسود|1|بسبب حبيباتها الذوابة بالماء.
t1|أصغر خلايا النسيج الضام (7-8 ميكرومتر):|اللمفاويات|البلاعم|المصورية|الشحمية|1|نواتها كروية تحتل معظم الخلية.
t1|الخلايا المصورية تتمايز من:|اللمفاويات البائية|اللمفاويات التائية|الوحيدات|الأسسات|1|تفرز الأضداد (Antibodies) بكميات كبيرة.
t1|من صفات الخلية المصورية:|نواة طرفية وكروماتين على شكل عجلة بعوارض|نواة كلوية|هيولى فارغة|حبيبات سودانية|1|قطرها 12–15 م وشبكتها الحبيبية متطورة جداً.
t1|الخلايا المصورية المملوءة بجسيمات روس تسمى:|خلايا موت Mott cells|خلايا كوبر|خلايا روجر|خلايا مولر|1|Russel's bodies هي غلوبولينات مناعية في الهيولى.
t1|الخلايا الصباغية (الميلانوسيت) تنشأ من:|العرف العصبي (الأديم الظاهر)|الأديم الباطن|الأديم المتوسط|الأديم الباطن والمتوسط|1|تهاجر وتستقر في الجلد والقزحية والمشيمية.
t1|الخلايا التي تتوضع حول الشعيرات الدموية وتسمى خلايا روجر:|الخلايا الحولية Pericytes|الخلايا الشبكية|الخلايا البدينة|الخلايا الصباغية|1|لها دور انقباضي في تحديد لمعة الأوعية.
t1|الخلايا الشبكية توجد في:|النسيج النخاعي والأعضاء اللمفية|الأوتار|القرنية|الشحمي الأبيض|1|تصنع الألياف الشبكية وقد تبلعم.
t1|خلايا كوبر في الكبد تنتمي إلى:|الجهاز الشبكي البطاني|الخلايا الصباغية|الخلايا الشحمية|الخلايا البدينة|1|من البلاعم المتخصصة: كوبر، البلاعم السنخية، الدبق الصغير.
t2|أكثر الألياف الضامة مشاهدة:|الكولاجينية|الشبكية|المرنة|الفيبرينية|1|الكولاجين أكثر البروتينات الصلبة وجوداً.
t2|نسبة الكولاجين من الوزن الجاف للجسم تصل إلى:|30%|5%|60%|90%|1|يعطي النسيج الصلابة ومقاومة الشد.
t2|اللون الذي تعطيه الألياف الكولاجينية بالإيوزين:|وردي باهت|أحمر قاتم|أسود|بنفسجي غامق|1|وبثلاثي الكروم (ماسون) أخضر أو أزرق وبفان غيزون أحمر.
t2|الدورية المميزة لتخطيط اللييفات الكولاجينية:|64 نانومتر|10 نانومتر|2 ميكرومتر|300 نانومتر|1|ناتجة عن انحراف الجزيئات بمقدار ربع طولها.
t2|الأحماض الأمينية التي تميز الكولاجين:|غليسين وبرولين وهيدروكسي برولين وهيدروكسي ليزين|فالين وفقط|هيستيدين وسيستئين|تريبتوفان وتيروزين|1|بنية GLY-X-Y.
t2|ينحل الكولاجين بالماء المغلي ويتحول إلى:|هلام (جيلاتين)|إيلاستين|مرنين|ألياف شبكية|1|وينحل أيضاً بالببسين والكولاجيناز.
t2|الكولاجين الأكثر انتشاراً (الأدمة، العظم، الأوتار):|النمط I|النمط II|النمط III|النمط IV|1|II في الغضاريف، III شبكي، IV الصفيحة القاعدية.
t2|الكولاجين الموجود في الغضاريف والجسم الزجاجي للعين:|النمط II|النمط I|النمط III|النمط IV|1|النمط II.
t2|الكولاجين المكون للألياف الشبكية:|النمط III|النمط I|النمط II|النمط VII|1|يغزر في النسج المكونة للدم والعضلة الملساء.
t2|الكولاجين المكون للصفيحة القاعدية:|النمط IV|النمط I|النمط II|النمط III|1|ويربطه بالنسيج الضام النمط VII.
t2|تظهر الألياف الشبكية بالتشريب بـ:|الفضة (أليفة الفضة)|الأورسئين|الفوشين ريزورسين|السودان|1|تظهر سوداء، ولا ترى بالهيماتوكسيلين إيوزين.
t2|تلون الألياف المرنة انتقائياً بـ:|الأورسئين (بني) والفوشين ريزورسين (بنفسجي)|الفضة|بيلتشوفسكي|فان غيزون فقط|1|الألياف المرنة لا تظهر بالإيوزين العادي.
t2|الألياف المرنة تتركب من:|الإيلاستين (المرنين)|الكولاجين|الفيبرونكتين|اللامينين|1|غنية بالغليسين والبرولين والفالين، وتنحل بالإيلاستاز.
t2|الألياف المرنة تحوي:|لا تحوي هيدروكسي ليزين|الكثير من هيدروكسي ليزين|الكثير من هيدروكسي برولين|لا غليسين|1|فقيرة بهيدروكسي برولين ولا تحوي هيدروكسي ليزين.
t2|الخلايا القادرة على تصنيع الكولاجين غير الأرومات الليفية:|الأرومات الغضروفية والسنية والعظمية|الخلايا البدينة|اللمفاويات|الحمضات|1|الغضروفية والسنية والعظمية (بانيات العظم).
t2|المادة الأساسية (Ground substance):|هلام شفاف من غليكوزامينوغليكان وبروتيوغليكان وبروتينات سكرية|ألياف دقيقة|خلايا جذعية|شحوم ثلاثية|1|صعبة الرؤية بالمجهر الضوئي بسبب ضياعها في التحضير.
t3|النسيج الضام المخاطي (هلام وارتون) يوجد في:|الحبل السري|الأدمة|الأوتار|القرنية|1|وهو نموذج للنسيج الجنيني الغني بالمطرق.
t3|النسيج الضام الكثيف المنتظم وحيد الاتجاه يوجد في:|الأوتار والأربطة|لحمة القرنية|أدمة الجلد|محافظ الأعضاء|1|خلاياه الوترية Tendinocytes بين الحزم.
t3|النسيج الضام الكثيف المنتظم ثنائي الاتجاه يوجد في:|لحمة القرنية وسفق العضلات|الأوتار|الأدمة الغائرة|الأم الجافية|1|اللييفات متصالبة بين الصفيحات.
t3|الخلايا الموجودة بين صفيحات لحمة القرنية:|Keratocytes|Adipocytes|Mastocytes|Melanocytes|1|الخلايا القرنية أرومات ليفية.
t3|سبب شفافية لحمة القرنية:|غياب الأوعية وتنظيم اللييفات|كثرة الأوعية|كثرة الخلايا الصباغية|الألياف المرنة|1|اللحمة تشكل نحو 90% من سماكة القرنية.
t3|النسيج الضام الكثيف غير المنتظم يوجد في:|الأدمة الغائرة وسمحاق العظم والأم الجافية|الأوتار|الأربطة الظهرية|لحمة القرنية|1|الألياف الكولاجينية متموجة بكثافة وباتجاهات مختلفة.
t3|النسيج الضام المرن يوجد في:|الرباط الأصفر وجدار الأبهر|الأوتار|الأدمة السطحية|الحبل السري|1|ألياف مرنة غالبة بشكل صفائح مثقبة في الأبهر.
t3|النسيج الضام الرخو الفجوي يوجد في:|المساريقا|القرنية|الأوتار|الغضاريف|1|يحوي حمض الهيالورونيك وحمض الكوندروئيتين الكبريتي.
t3|النسيج الضام الشبكي يشكل هيكل:|الأعضاء اللمفية والمولدة للدم|الأوتار|الجلد|الأربطة|1|مرشح آلي للدم واللمف (العقدة اللمفية).
t3|النسيج الضام الصباغي يوجد في:|القزحية والمشيمية والجلد|الأوتار|الحبل السري|الأبهر|1|خلاياه الصباغية كثيرة.
t3|الخلية الشحمية البيضاء:|وحيدة المسكن وشكل الخاتم ذو الفص|متعددة المساكن|نواتها مركزية|غنية بالمتقدرات|1|القطر يصل إلى 130 م، والنواة محيطية.
t3|الخلية الشحمية في النسيج الشحمي البني:|متعددة المساكن ونواتها مركزية|وحيدة المسكن|نواتها محيطية|بلا متقدرات|1|لونه البني من كثرة المتقدرات والسيتوكروم أوكسيداز.
t3|وظيفة النسيج الشحمي البني:|توليد الحرارة|ادخار الطاقة فقط|تصنيع الأضداد|الدعم الميكانيكي فقط|1|ويكثر عند الوليد وعند القوارض السابتة.
t3|الغرام من الشحم يعطي طاقة:|9 حريرات|4 حريرات|1 حريرة|2 حريرة|1|مقابل 4 حريرات للغرام من البروتين أو السكر.
t3|الهرمون الذي تفرزه الخلايا الشحمية ويعمل كهرمون الشبع:|الليبتين|الأنسولين|الغلوكاغون|الهيبارين|1|يقلل تناول الطعام ويزيد صرف الطاقة بتأثيره في الوطاء.
t3|النسيج الشحمي الأبيض عند الأنثى يتركز في:|الصدر والفخذين والإلية|الرقبة والكتف|البطن فقط|الجبهة|1|عند الرجل: الرقبة والكتف والصدر والبطن.
t3|يغزر النسيج الضام الرخو الذي يدعم الظهارات في:|الجهازين الهضمي والتنفسي|الأوتار|الغضاريف|العظام|1|ويسمى الصفيحة المخصوصة.`};
}catch(__e){__lerr(__e)}

try{XS.his_t=[["","كل المحاضرات"],["t1","خلايا النسيج الضام"],["t2","الألياف الضامة والمادة الأساسية"],["t3","نماذج النسيج الضام"]];
}catch(__e){__lerr(__e)}
try{CO.his_t={y:"نظري",t:"علم الأنسجة – النظري (المحاضرة 4: النسيج الضام)",c:" y2",n:"علم الأنسجة النظري – المحاضرة 4"};
}catch(__e){__lerr(__e)}
try{/* his_t moved to hist subject */
}catch(__e){__lerr(__e)}
try{Object.keys(NQ2).forEach(k=>NQ2[k].split("\n").forEach((l,i)=>{const p=l.split("|"),ok=j=>j>=4&&/^[1-4]$/.test(p[j])&&+p[j]<=j-2;let j=p.length-2;if(!ok(j))j--;const o=p.slice(2,j),sn=(XS[k].find(z=>z[0]===p[0])||[])[1]||"";xq.push({id:k+i,k,s:p[0],q:p[1],o,a:o[p[j]-1],e:p[j+1]||"",h:[],src:CO[k].n+" – "+sn+" – سؤال "+(i+1)})}));
}catch(__e){__lerr(__e)}
try{var NQ4={an25:`s1|توجد الثقبة الشوكية في:|غربالي|وتدي|جبهي|قذالي|2|حسب مفتاح الدورة.
s1|الذي يدخل تشكيل جوف الحجاج:|وجني|فكي علوي|جبهي|كل ما سبق|2|حسب مفتاح الدورة.
s1|يتمفصل الفكي مع:|الجبهي|الوجني|العظم الأنفي|كل ما سبق|4|جميع الخيارات صحيحة.
s1|نشاهد في العظم الصدغي:|تلم صدفي سباتي|تلم صخري كبير|تلمة خارجية للسمع|كل ما سبق|4|جميع الخيارات صحيحة.
s1|الأكثر تدويراً:|صدفة القذالي|صدفة الصدغي|الجناح الكبير للوتدي|ميكعة|1|حسب مفتاح الدورة.
s1|أي من المصطلحات صحيح:|Crista|Os|Cavitus|كل ما سبق|4|جميع الخيارات صحيحة.
s1|نشاهد على الوجه الداخلي للفك السفلي:|خط ضرسي لامي|تلم ضرسي لامي|حفرة الغدة تحت اللسان|كل ما سبق|4|جميع الخيارات صحيحة.
s1|المفصل الفكي السفلي الصدغي:|تدعمه أربطة تتصل بكل عظام القحف|واسع الحركات نسبياً|بين الناتئ التاجي والناتئ اللقمي|كل ما سبق|2|حسب مفتاح الدورة.
s1|Scalp:|هي الشواة أو الفروة|تعصيبها شوكي قحفي|تتلقى تروبتها من السباتي|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s2|من العضلات تحت اللامي:|ذات البطنين|لامية لسانية|قصية لامية|كل ما سبق صحيح|3|حسب مفتاح الدورة.
s2|الغدة النكفية:|أكبر الغدد اللعابية|تحت الجلد مباشرة|تعصب حركياً بالنظير الودي|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s2|M. masseter:|تحيط بالمفصل الصدغي الفكي السفلي|تعصب بالعصب الفكي السفلي|تربط الفك السفلي مع صخرة الصدغي|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s2|M. sternocleidomastoideus:|ترتبط بالحافة السفلية للفك السفلي|هي العضلة القترائية|تعصب من الرقبي المعترض|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s2|من العضلات التعبيرية للوجه:|الدويرية الفموية|الصدغية|الإبرية اللامية|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s3|الشريان الأساسي في تروية أحشاء الوجه:|الفكي العلوي|الوجهي|كلاهما بنفس الأهمية|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s3|الغمد السباتي:|جزء من اللفافة الرقبية العميقة|يدعى Vagina Carotidis|يغطي وريداً وشرياناً وعصباً|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s3|الوريد الوداجي الظاهر:|مساره معترض في العنق|يساهم في تشكيله الوريد خلف الفك السفلي|أهم وريد ينزح الدم من أحشاء العنق|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s3|الشريان اللساني:|lingual artery|يخترق اللسان من جذره|يسايِر على طول مسيره العصب تحت اللساني|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s3|الشريان الذي تغطيه العضلة القترائية عند منشئه:|القذالي|الصدغي السطحي|الوجهي|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s4|مفصل المرفق:|يكون بين الساعد والعضد|تؤثر فيه عضلات العضد بشكل أساسي|يكون عمله في محور معترض|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s4|عضلات المسكن الأمامي للساعد:|منها الكابة المدورة|يعصبها العصب الناصف|تعمل على مفصلي المرفق والرسغ|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s4|العضلة التي تغطي الكتف بشكل واسع:|Deltoideus|ترتكز على وتر العضد|يعصبها الإبطي|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s4|Biceps brachialis:|تنشأ برأسين من الحديبة فوق وتحت الحقانية|تعمل بمفصل المرفق|لا تعمل بالمفصل الحقاني العضدي|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s4|عضلات الوجه الأمامي للعضد:|لا تعمل على مفصل الكتف|أقصرها ذات الرأسين|يعصبها العضلي الجلدي|كل ما سبق صحيح|3|حسب مفتاح الدورة.
s4|عضلة قابضة الأصابع العميقة:|تنشأ من العضد|ترتكز على عظام الرسغ|تمر عبر النفق الرسغي|تعصب من العصب الكعبري|3|حسب مفتاح الدورة.
s4|عضلات الطبقة العميقة للمسكن الخلفي للساعد:|تعمل في مفصل المرفق واليد|باسطات|منها ما يشكل منشقة المشرحين|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s4|الحفرة المرفقية:|لها شكل V|يمر منها الشريان الكعبري|تغطيها المحفظة المفصلية|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s4|العضلة مبعدة الإبهام الطويلة:|أقرب مرتكزاً من باسطة الأصابع الطويلة|يسير الشريان الكعبري للإنسي منها|تنشأ من اللقمة الإنسية للعضد|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s4|Os radius:|رأس دائري مفصلي بالكامل|الكعبرة|جسم موشوري في أغلبه|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s4|Os ulnaris:|فيه Olecranon|يشبه الكعبرة|رأسه ضخم|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s4|العضلة مثلثة الرؤوس العضدية:|باسطة رئيسية لمفصل المرفق|تعصب من العصب الكعبري|ترتكز على عظم الكعبرة|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s4|الكب والاستلقاء:|يساهم فيه المفصلان الكعبريان الزنديان|يبقى الزند ثابتاً|يساهم فيه الكابة المدورة والكابة المربعة|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s4|المفصل الحقاني العضدي:|تغطيه ذات الرأسين|ينشأ منه وتر المدورة الصغيرة|كروي واسع الحركات|كل ما سبق صحيح|3|حسب مفتاح الدورة.
s4|من العضلات التي ترتكز على عظم العضد:|الصدرية الكبيرة|الدالية|العريضة الظهرية|كل ما سبق|4|جميع الخيارات صحيحة.
s4|عظم الكتف:|له تمفصل مع العضد|له شوك ينتهي بالأخرم|له عنق قصير سميك|كل ما سبق|4|جميع الخيارات صحيحة.
s4|M. Biceps brachii:|يثقبها العصب الناصف|تعمل على مفصلين|ترتكز على الغشاء بين العظمين|كل ما سبق|2|حسب مفتاح الدورة.
s4|يمر بالفسحة الإبطية السفلية:|العصب العضلي الجلدي|العصب الكعبري|العصب الإبطي|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s5|الشريان الإبطي:|تحيط به حزم الضفيرة العضدية|قطره أكبر من قطر الشريان العضدي|أهم فروعه تحت الكتف|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s5|Arteria Axillaris:|يمر بالحفرة الإبطية|يغذي الكتف|يتمادى بالشريان العضدي|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s5|N. Radialis:|فرعه الخلفي هو العميق والحركي|فرعه الأمامي هو السطحي والحسي|أغزر أعصاب الطرف العلوي بالألياف|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s5|N. Medianus:|العصب الأساسي لعضلات الساعد الأمامية|ليس له فروع حسية|يعصب الاستلقائية|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s5|الوريد القاعدي:|يصب على الوريد العضدي في ناحية المرفق|يتشكل من الشبكة الوريدية في ظهر اليد|يسير مغطى بالعضلة باسطة الرسغ الكعبرية|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s5|الشريان الزندي:|فرع نهائي للشريان العضدي|يروي أغلب موجودات الساعد|يكون مرافقاً للعصب الزندي|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s5|الشريان الكعبري:|أهم فروعه الشريان بين العظمين عادةً|سطحي قرب نهايته|مغطى بالجلد فقط على طول مساره|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s5|V. Cephalica:|يصب في الأوردة العضدية|هو الوريد السطحي الرئيسي للطرف العلوي|يسير على الجانب الكعبري للطرف العلوي|يرافق الشريان الكعبري|3|حسب مفتاح الدورة.
s5|N. Ulnaris:|يرافق الشريان العضدي في مساره|يسير على الجانب الإنسي للطرف العلوي|يعصب معظم عضلات الساعد|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s6|العضلة التي تقوم بالشنف:|ظنبوبية أمامية|شظوية طويلة|ظنبوبية خلفية|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s6|المفصل الوركي:|يشترك في تشكيله رأس الفخذ والجوف الحقي|يمر منه وتر المشطية|تغطيه العضلات المقربة|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s6|مفصل الركبة:|له سطح أفقي|يحوي أربطة ليفية مصالبة|يحوي هلالين غضروفيين|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s6|العضلات المؤثرة على حركة الفخذ:|المقربات الفخذية|الخاصية|الألويات الثلاثة|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s6|عضلات المسكن الخلفي للفخذ:|ترتكز على عظمي الساق|تعصب من الوركي|تقبض الساق على الفخذ|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s6|المدور الكبير:|Trochanter major|يتواصل مع الأحدوبة الألوية|ترتكز عليه عدة عضلات|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s6|M. Quadriceps femoris:|تبسط الساق على الفخذ|تنشأ أغلب رؤوسها من عظم الفخذ|يعصبها العصب الفخذي|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s6|العظم الأوسع في الحوض:|os ilium|تنشأ من الألويات|تنشأ منه العضلة الحرقفية|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s6|العضلات العميقة بالساق:|غير فعالة في مفصل الركبة|منها قابضة الأصابع الطويلة|منها الظنبوبية الخلفية|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s6|العضلة الظنبوبية الأمامية:|تسير على الجانب الإنسي للظنبوب|تعصب من العصب الشظوي السطحي|M Tibialis Anterior|كل ما سبق صحيح|3|حسب مفتاح الدورة.
s6|العضلة التي تنشأ من داخل مفصل الركبة:|توأمية ساقية|مأبضية|ظنبوبية أمامية|أخمصية|2|حسب مفتاح الدورة.
s6|الخياطية:|تنشأ من الشوكة الحرقفية الأمامية العلوية|تمر معترضة لرؤوس مربعة الرؤوس الفخذية|يعصبها الفخذي|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s6|العضلة الإلوية الكبرى:|تتعصب من الإلوي السفلي|ترتكز على حدبة الأسك|تنشأ من كامل جناح الحرقفة|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s6|Ischium:|هو أحد عظام الحوض|يشكل مع العانة ثقبة واسعة|له شوك|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s6|العضلات المقربة للفخذ:|أوسعها مرتكزاً المقربة الكبيرة|تشكل المقربة الصغيرة نفقاً لفافياً|تدعى Mm. Adductors|تعمل جميعها في مفصل الركبة|3|حسب مفتاح الدورة.
s7|العصب الفخذي:|أضخم عصب من الضفيرة القطنية|يعصب عضلات الفخذ جميعها|يعبر النفق المقربي ويسير بين عضلات الساق|كل ما سبق صحيح|1|حسب مفتاح الدورة.
s7|العصب الربلي:|هو فرع أساسي للظنبوب|هو فرع أساسي للشظوي السطحي|يعصب جلد الربلة|كل ما سبق صحيح|3|حسب مفتاح الدورة.
s7|الوريد الجلدي الأكبر بالطرف السفلي:|Vena saphena magna|يسير بالجانب الإنسي للطرف السفلي|يصب بالوريد الفخذي|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s7|الشريان الإلوي السفلي:|ليس له أي فروع مفصلية|يروي العضلة الألوية|فرع من الشريان الفخذي|كل ما سبق صحيح|2|حسب مفتاح الدورة.
s7|الشريان الفخذي:|يروي الفخذ بشكل أساسي|Arteria Femoralis|يسير في المثلث الفخذي|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s7|N. Tibialis:|له مسار عمودي طولاني|يرافق الشريان الظنبوبي الخلفي|يروي مع فروعه موجودات قسم الساق الخلفي وأخمص القدم|كل ما سبق صحيح|4|جميع الخيارات صحيحة.
s7|N. Fibularis superficialis:|عصب جلدي|يعصب العضلات الباسطة للقدم|هو العصب الشظوي السطحي|كل ما سبق صحيح|3|حسب مفتاح الدورة.`};XS.an25=[["", "كل الأقسام"], ["s1", "عظام الجمجمة"], ["s2", "عضلات الرأس والعنق"], ["s3", "تروية وتعصيب الرأس والعنق"], ["s4", "عظام وعضلات الطرف العلوي"], ["s5", "تروية وتعصيب الطرف العلوي"], ["s6", "عظام وعضلات الطرف السفلي"], ["s7", "تروية وتعصيب الطرف السفلي"]];CO.an25={y:"2025",t:"التشريح الوصفي 1",c:"",n:"دورة التشريح الوصفي 1 – 2025"};SUBJ.find(s=>s.n==="التشريح الوصفي").c.push("an25");
Object.keys(NQ4).forEach(k=>NQ4[k].split("\n").forEach((l,i)=>{const p=l.split("|"),ok=j=>j>=4&&/^[1-4]$/.test(p[j])&&+p[j]<=j-2;let j=p.length-2;if(!ok(j))j--;const o=p.slice(2,j),sn=(XS[k].find(z=>z[0]===p[0])||[])[1]||"";xq.push({id:k+i,k,s:p[0],q:p[1],o,a:o[p[j]-1],e:p[j+1]||"",h:[],src:CO[k].n+" – "+sn+" – سؤال "+(i+1)})}));
}catch(__e){__lerr(__e)}

try{window.PTS={bio:[{"t": "1) الأحماض الأمينية العشرون", "b": "!الهيكل العام واحد: NH₂ — CH(R) — COOH. يختلف الحمض بزمرة R فقط؛ احفظ الهيكل مرة واحدة ثم R لكل حمض.\n##التصنيف بالمجموعات: GAVLIMP | FYW | STCNQ | DE | KRH\n|المجموعة|الأحماض\n|غير قطبية غالباً|Gly, Ala, Val, Leu, Ile, Met, Pro\n|عطرية|Phe, Tyr, Trp\n|قطبية غير مشحونة|Ser, Thr, Cys, Asn, Gln\n|حمضية|Asp, Glu\n|قاعدية|Lys, Arg, His\n!التصنيفات تتداخل: التيروزين عطري وقطبي، والهستيدين قاعدي وعطري وشحنته تعتمد على pH.\n##زمرة R لكل حمض\n|الحمض|زمرة R|مفتاح الحفظ\n|Gly غليسين|H|الأصغر؛ غير كيرالي\n|Ala ألانين|CH₃|ميثيل\n|Val فالين|CH(CH₃)₂|متفرع\n|Leu ليوسين|CH₂–CH(CH₃)₂|متفرع وفيه CH₂ أولاً\n|Ile إيزوليوسين|CH(CH₃)–CH₂–CH₃|التفرع يبدأ مباشرة\n|Met ميثيونين|CH₂–CH₂–S–CH₃|كبريت داخل السلسلة\n|Pro برولين|–(CH₂)₃– متصلة بالنيتروجين|حلقة\n|Phe فينيل ألانين|CH₂–C₆H₅|حلقة بنزين\n|Tyr تيروزين|CH₂–C₆H₄–OH|Phe + OH\n|Trp تربتوفان|CH₂–حلقة إندول|أكبر امتصاص للأشعة فوق البنفسجية\n|Ser سيرين|CH₂–OH|كحول صغير\n|Thr ثريونين|CH(OH)–CH₃|سيرين + CH₃\n|Cys سيستئين|CH₂–SH|يشكل جسور S–S\n|Asp أسبارتات|CH₂–COOH|حمضي\n|Glu غلوتامات|CH₂–CH₂–COOH|Asp + CH₂\n|Asn أسباراجين|CH₂–CONH₂|أميد Asp\n|Gln غلوتامين|CH₂–CH₂–CONH₂|أميد Glu\n|Lys ليسين|(CH₂)₄–NH₂|قاعدي\n|Arg أرجينين|(CH₂)₃–NH–C(=NH)–NH₂|غوانيدين\n|His هستيدين|CH₂–حلقة إيميدازول|حلقة فيها نيتروجين\n##الحفظ بالأزواج\n-D وE أحماض: Asp أقصر، وGlu أطول بـCH₂. وكذلك N وQ أميدات: Asn أقصر وGln أطول بـCH₂.\n-S وT يحويان OH. وC وM يحويان كبريتاً. وF وY: التيروزين = فينيل ألانين + OH.\n-Val وLeu وIle متفرعة السلسلة. Gly صغير وغير كيرالي. Pro حلقي ويسبب انحناء السلسلة.\n##الأساسية غذائياً: PVT TIM HLL\n-Phenylalanine، Valine، Threonine، Tryptophan، Isoleucine، Methionine، Histidine، Leucine، Lysine = التسعة الأساسية للبالغ.\n-الأرجينين أساسي بشروط (النمو أو الشدة) وليس ضمن التسعة دائماً.\n##إضافات 2026\n-التيروزين من الأحماض الأمينية المعيارية العشرين، وR للأسبارتات: CH₂–COOH.\n-تسمية السلسلة His–Val–Met: هستيديل–فاليل–ميثيونين؛ يحتفظ الحمض الأخير باسمه الكامل.", "q": [["الحمض الأميني غير الكيرالي هو:", ["Glycine", "Alanine", "Valine", "Proline"], 0, "لأن R=H فيرتبط الكربون ألفا بذرتي هيدروجين. أما Ala وVal وPro فكربونها ألفا كيرالي."], ["زمرة R التي صيغتها CH₂–CONH₂ تخص:", ["Aspartate", "Asparagine", "Glutamine", "Cysteine"], 1, "Asp: CH₂–COOH، Gln: أطول بـCH₂، Cys: CH₂–SH."], ["أي زوج يحتوي الكبريت؟", ["Ser وThr", "Asp وGlu", "Cys وMet", "Asn وGln"], 2, "Cys فيه SH وMet فيه كبريت داخل السلسلة. Ser/Thr فيهما OH."], ["الأحماض الأمينية المتفرعة السلسلة هي:", ["Val وLeu وIle", "Phe وTyr وTrp", "Lys وArg وHis", "Ser وThr وCys"], 0, "B عطرية، C قاعدية، D قطبية غير مشحونة."]]}, {"t": "2) البروتينات والرابطة الببتيدية", "b": "##الرابطة الببتيدية\n-COOH من حمض + NH₂ من حمض آخر ⟵ CO–NH + H₂O.\n-مسطحة، لها رنين وصفة رابطة مضاعفة جزئية، فلا تسمح بدوران حر حول C–N.\n-تكون غالباً Trans، وتزداد إمكانية Cis قرب البرولين. تُكتب السلسلة من N إلى C.\n-في سلسلة خطية من n حمض: عدد الروابط الببتيدية = n−1.\n!الرنين ليس تحولاً بين Cis وTrans؛ إنه يفسر الصفة المضاعفة الجزئية وتقييد الدوران.\n##مستويات البنية\n|المستوى|ماذا يمثل|ما الذي يثبته\n|الأولية|ترتيب الحموض الأمينية|روابط ببتيدية\n|الثانوية|حلزون α وصفائح β|روابط هيدروجينية في العمود الفقري\n|الثالثية|الشكل ثلاثي الأبعاد|تآثرات R: شاردية، هيدروجينية، كارهة للماء، جسور S–S\n|الرابعة|تجمع أكثر من سلسلة|تآثرات بين السلاسل\n##دراسة نهايات السلسلة\n-Sanger: يحدد الحمض الأميني في النهاية N. وEdman: يحدد التسلسل بدءاً من N.\n-الهيدرازين: يحدد النهاية الكربوكسيلية C.\n-هذه الطرق وحدها لا تحدد شكل الحلزون.", "q": [["كل ما يلي صحيح عن الرابطة الببتيدية ما عدا (اختر الخطأ):", ["مسطحة", "لها صفة رابطة مضاعفة جزئية", "تسمح بالدوران الحر حول رابطة C–N", "تكون غالباً Trans"], 2, "الرنين يقيّد الدوران حول C–N."], ["البنية الثانوية للبروتين تثبت أساساً بواسطة:", ["الروابط الهيدروجينية في العمود الفقري", "الروابط الببتيدية وحدها", "ارتباط عدة سلاسل ببعضها", "جسور ثنائية الكبريت وحدها"], 0, "تثبت حلزون α وصفائح β. B أساس السلسلة، C البنية الرباعية."], ["تحديد النهاية الكربوكسيلية C يتم باستخدام:", ["Sanger", "Edman", "الهيدرازين", "فينيل إيزوثيوسيانات"], 2, "الباقي يرتبط بدراسة النهاية الأمينية N أو التسلسل منها."]]}, {"t": "3) الهيموغلوبين والكولاجين", "b": "##الهيموغلوبين\n-4 سلاسل و4 مجموعات هيم، وكل هيم يربط جزيء O₂ واحداً.\n-His F8 (القريب) يرتبط بحديد الهيم. His E7 (البعيد) قريب من موقع ارتباط الأكسجين ويقلل ألفة CO مقارنة بالهيم الحر.\n-HbF = α₂γ₂، وألفته للأكسجين أعلى من HbA لأنه يرتبط بـ2,3-BPG بدرجة أقل.\n-2,3-BPG يقلل ألفة الهيموغلوبين للأكسجين ويساعد على تحريره للأنسجة.\n##الكولاجين والإيلاستين\n-التتابع المتكرر: Gly–X–Y، غالباً X برولين وY هيدروكسي برولين. تضاف السكريات إلى بعض بقايا الهيدروكسي ليسين.\n-داخل الخلية: هيدروكسلة (تحتاج فيتامين C) وغلكزة. بعد الإفراز: شطر النهايات وتكوين الروابط العرضانية.\n-Lysyl oxidase (لتكوين الروابط العرضانية) يعتمد على النحاس.\n-الكولاجين IV: في الغشاء القاعدي الكبيبي.\n-الإيلاستين: في الرئة والأوعية ويحوي روابط Desmosine.", "q": [["العبارة الصحيحة عن الهيموغلوبين الجنيني:", ["يتكون من α₂β₂", "يتكون من α₂γ₂", "ألفته للأكسجين أقل من HbA", "يرتبط بـ2,3-BPG أكثر من HbA"], 1, "α₂β₂ هو HbA. HbF يرتبط بـ2,3-BPG أقل فألفته أعلى."], ["الكولاجين الموجود في الغشاء القاعدي الكبيبي هو:", ["النوع الأول", "النوع الثاني", "النوع الثالث", "النوع الرابع"], 3, "I: عظم وأوتار، II: غضروف، III: ألياف شبكية، IV: الغشاء القاعدي."], ["يضاف الغلوكوز والغالاكتوز إلى بعض بقايا الكولاجين عبر:", ["الهيدروكسي ليسين", "الهيدروكسي برولين", "الغليسين", "الألانين"], 0, "الهيدروكسي برولين لثبات الكولاجين وليس موضع الغلكزة."]]}, {"t": "4) السكريات", "b": "|المادة|ما يجب حفظه\n|حمض الهيالورونيك|غير مسلفت؛ لزوجة السائل الزليلي والهجرة الخلوية\n|الهيبارين|الأكثر سلفنة بين الخيارات\n|السيلوبيوز|غلوكوز + غلوكوز β(1→4)؛ يدخل في بنية السيللوز\n|الإنولين|بوليمر فركتوز؛ لقياس الرشح الكبيبي\n|الغليكوجين الكبدي|مخزن طاقة وينظم غلوكوز الدم\n|إستر كوري|غلوكوز-1-فوسفات\n|إستر روبيسون|غلوكوز-6-فوسفات\n##إضافات 2026\n-في الغلوكوز البيراني تتكون الحلقة بتفاعل C1 مع OH عند C5.\n-في إسقاط فيشر للسكر الخماسي: D أو L يحدده اتجاه OH عند C4.\n-اللاكتوز: رابطة β(1→4)، الغالاكتوز يشارك بكربونه الأنوميري، وكربون الغلوكوز الأنوميري يبقى حراً وهو سبب الخاصية الإرجاعية.\n-كبريتات الكيراتان: وحدتها غالاكتوز + N-أستيل غلوكوز أمين مسلفت.", "q": [["أي عبارة صحيحة عن الإنولين؟", ["بوليمر فركتوز يستخدم لقياس الرشح الكبيبي", "بوليمر غلوكوز يشكّل الغليكوجين", "سكر ثنائي من غلوكوز وغالاكتوز", "غليكوزأمينوغليكان شديد السلفنة"], 0, "B الغليكوجين، C اللاكتوز، D الهيبارين."], ["الرابطة بين وحدتي الغلوكوز في السيلوبيوز هي:", ["α(1→4)", "β(1→4)", "α(1→6)", "β(1→2)"], 1, "α(1→6) عند تفرعات النشاء والغليكوجين، وβ(1→2) في السكروز."], ["غلوكوز-6-فوسفات يسمى:", ["إستر كوري", "إستر روبيسون", "إستر اللاكتوز", "السيلوبيوز"], 1, "كوري هو غلوكوز-1-فوسفات."], ["المسؤول عن الخاصية الإرجاعية للاكتوز هو:", ["الكربون الأنوميري الحر للغلوكوز", "الكربون الأنوميري للغالاكتوز المشارك في الرابطة", "مجموعة السلفات", "عدم وجود رابطة غليكوزيدية"], 0, "كربون الغالاكتوز مشارك في الرابطة، وكربون الغلوكوز يبقى حراً."]]}, {"t": "5) الشحوم", "b": "-السيراميد = سفينغوزين + حمض دهني برابطة أميدية.\n-PAF: ألكيل + أسيتيل + فوسفو كولين. البلازمالوجين يحوي ألكينيل؛ لا تخلطه مع ألكيل PAF.\n-الكوليسترول: OH عند C3. حمض الكوليك: 24 كربون و3 زمر OH.\n-اللينوليك (18:2) أوميغا 6. α-لينولينيك (18:3) أوميغا 3، يكثر في زيت بذر الكتان، Δ9,12,15.\n-GM3 يحوي حمضاً سياليكياً واحداً. البروستاغلاندينات: حلقة خماسية كربونية. الثرمبوكسانات: حلقة سداسية فيها أكسجين.\n##إضافات 2026\n-فوسفاتيديل كولين = الليسيتين وليس السيفالين.\n-السفينغوميلين: سيراميد + فوسفات + كولين، ولا يحوي غليسرولاً.\n-الغالاكتوزيل سيراميد: سيراميد + غالاكتوز، يكثر في النسيج العصبي ومنه تُصنع السلفاتيدات.\n-مستضد الزمرة الدموية B: السكر الطرفي المميز غالاكتوز.\n-حمض الأولييك غير مشبع وغير أساسي غذائياً. حمض الأراكيديك مشبع فلا يُصنّف أوميغا.", "q": [["السيراميد يتكون من سفينغوزين وحمض دهني مرتبطين برابطة:", ["ببتيدية", "أميدية", "غليكوزيدية", "هيدروجينية"], 1, "الرابطة الببتيدية نوع خاص من الأميد بين حموض أمينية وليست المقصودة."], ["الصحيح عن حمض اللينوليك:", ["(18:2) أوميغا 6", "(18:3) أوميغا 3", "(14:0) مشبع", "(18:0) مشبع"], 0, "B α-لينولينيك، C الميريستيك، D الستاريك."], ["أي مركب يحوي سيراميداً وفوسفاتاً وكولين؟", ["السفينغوميلين", "ثلاثي الغليسيريد", "حمض اللينوليك", "الغليكوجين"], 0, "ثلاثي الغليسيريد = غليسرول + أحماض دسمة."]]}, {"t": "6) الإنزيمات والعظم", "b": "-Km: تركيز الركيزة الذي تكون عنده السرعة نصف القصوى (ميكايليس–منتن)، وليست دائماً مقياساً مباشراً للألفة. عند Km السرعة نصف العظمى لا العظمى.\n-Hexokinase: Km منخفضة مقارنة بـGlucokinase.\n-LDH: أكسدة واختزال؛ LDH1 يرتبط بالقلب.\n-أصناف الإنزيمات: 6 تقليدياً و7 حديثاً بإضافة الناقلات عبر الأغشية.\n-الصنف 1: أكسدة واختزال (مثل Glucose oxidase). الصنف 2: ناقلات. الصنف 3: حلمهة (الليباز والإستراز).\n-النظائر الإنزيمية: تحفز التفاعل نفسه وقد تختلف في البنية والخواص والتوزع النسيجي.\n-بانيات العظم مرتبطة بالفوسفاتاز القلوية؛ ناقضات العظم متعددة النوى، تحمّض الوسط وتهضم العظم.\n-ارتفاع الفوسفاتاز القلوية العظمي لا يترافق عادة مع ارتفاع 5′-nucleotidase الكبدي.", "q": [["في نموذج ميكايليس–منتن، تعني Km:", ["تركيز الركيزة عند نصف السرعة القصوى", "السرعة القصوى نفسها", "تركيز الإنزيم عند توقف التفاعل", "قيمة ثابتة لكل إنزيم مهما كانت الركيزة والظروف"], 0, "B هي Vmax، وD خطأ لأن الركيزة والظروف تؤثر."], ["الليباز والإستراز ينتميان إلى:", ["الصنف الأول: الأكسدة والاختزال", "الصنف الثاني: الناقلات", "الصنف الثالث: الحلمهة", "الصنف الرابع: الليياز"], 2, "كلاهما يحفز تفاعلات حلمهة."]]}, {"t": "7) الماء والأغشية والحموض النووية", "b": "-ارتفاع CO₂ بسبب نقص التهوية ⟵ حماض تنفسي. الفوسفات والأمونيا مهمان في الدارئات البولية.\n-الطبقة الخارجية للغشاء غنية بـفوسفاتيديل كولين والسفينغوميلين؛ وفوسفاتيديل إيتانول أمين يكثر في الداخلية.\n-الكافئين = ثلاثي ميتيل كسانتين.\n-DNA: ديوكسي ريبوز وثايمين. RNA: ريبوز ويوراسيل.\n-A=T برابطتين هيدروجينيتين، وG≡C بثلاث روابط.\n-ذيل Poly-A يحمي النهاية 3′ من التحلل.\n##إضافات 2026\n-محتوى المعلومات الوراثية يعتمد على ترتيب النكليوتيدات.\n-B-DNA حلزون يميني له ثلم كبير وآخر صغير.\n-الكروماتين المغاير البنيوي يكثر في القسيم المركزي والتيلوميرات.\n-في RNA المفرد لا يشترط تساوي عدد A وU.", "q": [["في الحماض التنفسي، العبارة الخاطئة هي (اختر الخطأ):", ["يرتفع CO₂", "ينخفض pH في الاضطراب غير المعوّض", "يحدث غالباً بسبب نقص التهوية", "يحدث بسبب التهوية الزائدة"], 3, "التهوية الزائدة تخفض CO₂ وتسبب قلاء تنفسياً."], ["في RNA مفرد السلسلة:", ["يجب أن يساوي عدد A عدد U دائماً", "لا يشترط أن يساوي عدد A عدد U", "يوجد ثايمين بدل اليوراسيل دائماً", "يحتوي ديوكسي ريبوز"], 1, "RNA فيه يوراسيل وريبوز، ولأنه مفرد لا يشترط التساوي."]]}, {"t": "8) التضاعف والانتساخ والترجمة", "b": "-DNA ⟵ (انتساخ) RNA ⟵ (ترجمة) عديد ببتيد ⟵ بروتين.\n-تضاعف DNA نصف محافظ.\n-Primase: يصنع بادئ RNA. DNA ligase: يغلق الفواصل. Topoisomerase: يعالج الالتفاف الفائق. Telomerase: يطيل التيلوميرات.\n-DNA polymerase γ: تضاعف DNA المتقدري.\n-eEF2: الانتقال أثناء الاستطالة. snRNA: تضفير RNA. microRNA: تنظيم التعبير الجيني.\n-رامزات الوقف: UAA – UAG – UGA.\n-أستلة الهستونات ترتبط بانفتاح الكروماتين وزيادة الانتساخ، والمعزز Enhancer أيضاً يزيد الانتساخ.", "q": [["العامل المسؤول عن الانتقال أثناء استطالة الترجمة في حقيقيات النوى:", ["eEF2", "eEF1A", "عامل الإنهاء", "Primase"], 0, "eEF1A يُدخل tRNA إلى الموقع A، وعامل الإنهاء يعمل عند رامز الوقف."], ["أي عبارة تميّز تسلسلاً تنظيمياً يمكنه زيادة الانتساخ؟", ["المعزز Enhancer", "رامز الوقف", "الرابطة الببتيدية", "التيلوميراز"], 0, "أستلة الهستونات تعديل للكروماتين وليست تسلسلاً من DNA."], ["إنزيم DNA polymerase γ مسؤول عن تضاعف:", ["DNA المتقدري", "DNA النووي الرئيسي", "بادئ RNA", "سلسلة البروتين"], 0, "بادئ RNA يصنعه Primase."]]}, {"t": "خلاصة للحفظ السريع", "b": "-GAVLIMP | FYW | STCNQ | DE | KRH\n-Asp وAsn أقصر من Glu وGln بـCH₂. Cys وMet فيهما كبريت. Gly غير كيرالي، Pro حلقي.\n-البنية الثانوية = روابط هيدروجينية. HbF = α₂γ₂. الكولاجين الكبيبي = IV.\n-السيلوبيوز = β(1→4). اللينوليك = أوميغا 6. اللينولينيك = أوميغا 3.\n-كوري = غلوكوز-1-فوسفات. روبيسون = غلوكوز-6-فوسفات.\n-هيدرازين = النهاية C. هيدروكسي ليسين = غلكزة الكولاجين.\n-ليباز وإستراز = الصنف الثالث. DNA pol γ = المتقدري. eEF2 = الانتقال أثناء الترجمة.", "q": []}]};
window.ptsOpen=function(k){var D=window.PTS[k],el=document.getElementById("pts");if(!D||!el)return;var done={},tot=0,ok=0;D.forEach(function(s){tot+=s.q.length});
function E(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function body(b){var o="",tb=0,ul=0;b.split("\n").forEach(function(l){l=l.trim();if(!l)return;var c=l[0];
if(c!=="|"&&tb){o+="</table></div>";tb=0}if(c!=="-"&&ul){o+="</ul>";ul=0}
if(c==="|"){var p=l.slice(1).split("|");if(!tb){o+='<div class="pt-tw"><table class="pt-t">';o+="<tr>"+p.map(function(x){return'<th dir="auto">'+E(x)+"</th>"}).join("")+"</tr>";tb=1}else o+="<tr>"+p.map(function(x){return'<td dir="auto">'+E(x)+"</td>"}).join("")+"</tr>"}
else if(c==="-"){if(!ul){o+="<ul>";ul=1}o+='<li dir="auto">'+E(l.slice(1))+"</li>"}
else if(c==="#"){o+='<h5 dir="auto">'+E(l.slice(2))+"</h5>"}
else if(c==="!"){o+='<div class="pt-n" dir="auto">'+E(l.slice(1))+"</div>"}
else o+='<p dir="auto">'+E(l)+"</p>"});
if(tb)o+="</table></div>";if(ul)o+="</ul>";return o}
var L="ABCD";
function draw(){var h='<div class="pt-top"><b>نقاط امتحانية</b><span>أجبت '+Object.keys(done).length+" / "+tot+" · صحيح "+ok+'</span><button onclick="ptsReset()">إعادة</button></div>';
D.forEach(function(s,si){h+='<section class="pt-c"><h4 dir="auto">'+E(s.t)+"</h4>"+body(s.b);
if(s.q.length)h+='<div class="pt-qh">✅ تأكد من دراستك</div>';
s.q.forEach(function(q,qi){var id=si+"_"+qi,a=done[id];h+='<div class="pt-q"><div class="pt-qt" dir="auto">'+E(q[0])+"</div>";
q[1].forEach(function(o,oi){var cl="pt-o";if(a!==undefined){if(oi===q[2])cl+=" ok";else if(oi===a)cl+=" no"}
h+='<button class="'+cl+'" dir="auto" '+(a!==undefined?"disabled":'onclick="ptsAns(\''+id+"',"+oi+')"')+"><b>"+L[oi]+"</b><span>"+E(o)+"</span></button>"});
if(a!==undefined)h+='<div class="pt-e" dir="auto">'+(a===q[2]?"✔ صحيح. ":"✘ الصحيح: "+L[q[2]]+". ")+E(q[3])+"</div>";h+="</div>"});
h+="</section>"});el.innerHTML=h}
window.ptsAns=function(id,oi){if(done[id]!==undefined)return;var p=id.split("_"),q=D[p[0]].q[p[1]];done[id]=oi;if(oi===q[2])ok++;draw()};
window.ptsReset=function(){done={};ok=0;draw();window.scrollTo(0,0)};
draw()};}catch(__e){__lerr(__e)}

try{var NQ3={bio25:`c1|الخطأ عن إسقاط فيشر للغلوكوز هو:|يحوي مصاوغات D وL|يحوي زمرة ألدهيدية|يوجد بالشكل الجاف|يحوي زمرة أنوميرية حرة|4|إسقاط فيشر يمثّل الشكل المفتوح السلسلي، ولا توجد فيه زمرة أنوميرية؛ تظهر الزمرة الأنوميرية بالشكل الحلقي.
c1|كل ما يلي صحيح عن حمض الهيالورونيك عدا:|يساهم في الهجرة الخلوية|يساهم في الهجرة المرضية|يحوي سلفات|يحوي N-acetylglucosamine|3|الهيالورونيك هو الغليكوزأمينوغليكان الوحيد غير المسلفت.
c1|تشتق الألدوزات من أحد السكريات الأبوية الأساسية:|L-Glyceraldehyde|Glycerol|D-Glyceraldehyde|Dihydroxyacetone|3|الألدوزات D مشتقة من D-غليسر ألدهيد.
c1|توجد خاصة خاطئة واحدة عن السيلوبيوز:|مركب غير طاقي|الوحدة البنيوية للسيللوز|الرابطة ألفا (1→4)|مكون من جزيئتين من الغلوكوز|3|الرابطة في السيلوبيوز بيتا (1→4) وليست ألفا.
c1|جميع الخصائص حول الإنولين صحيحة ما عدا:|سكر متعدد متجانس|بلمرة β-D-fructofuranose|بلمرة β-D-glucosamine|له دور في تحديد معدل الرشح الكبيبي|3|الإنولين متعدد فركتوز وليس غلوكوز أمين.
c1|أحد أفراد الغلوكوز أمينوغليكان الذي تحتوي وحدته البنيوية الثنائية على غالاكتوز هو:|كبريتات الكيراتان|كبريتات الديرماتان|الهيباران|الهيبارين|1|وحدة كبريتات الكيراتان: N-أستيل غلوكوز أمين + غالاكتوز.
c1|يتشكل الفركتوفورانوز الحلقي من ارتباط:|C5 مع C1|C6 مع C2|C5 مع C2|C4 مع C2|3|الحلقة الفورانوزية تنشأ بين C2 وC5.
c1|الصحيح عن الغالاكتوز:|تحديد الزمرة B|يدخل في تركيب الشحوم الفوسفورية السفينغولية|تبقى الزمرة الأنوميرية له في اللاكتوز حرة|يوجد في الدم بشكله الحر|2|الغالاكتوز يدخل في تركيب السيريبروزيدات والغانغليوزيدات (شحوم سفينغولية).
c2|كل ما يلي من صفات الرابطة الببتيدية ما عدا:|مسطحة|من نوع Cis|في حالة رنين|تثبت البنية الأولية|2|الرابطة الببتيدية بشكل Trans غالباً وليست Cis.
c2|أكثر الحموض الأمينية امتصاصًا للأشعة فوق البنفسجية:|فينيل ألانين|تيروزين|تربتوفان|فينيل بيروفات|3|التربتوفان الأكثر امتصاصاً عند 280 نم.
c2|الحمض الأميني الذي صيغته (CH2–CH2–S–CH3):|غلوتامات|سيرين|أسباراجين|ميثيونين|4|السلسلة الجانبية للميثيونين CH2-CH2-S-CH3.
c2|الذي يدل على شحنة بروتين أو عديد ببتيد:|الرابطة الببتيدية|الرابطة الهيدروجينية|الزمرة R|3|شحنة البروتين تعود للزمر R القابلة للتأين.
c2|الرابطة المثبتة للبنية الثانوية للبروتين:|الببتيدية|الهيدروجينية|ثنائية الكبريت|2|الروابط الهيدروجينية تثبت الحلزون ألفا والصفيحة بيتا.
c3|سبب انخفاض ألفة الهيموغلوبين لـCO من 25 ألفًا إلى 200 مرة هو:|ثمالة His E8|وجود ثمالة His E7|الشكل الفراغي للهيموغلوبين|2|His E7 (الهيستيدين القاصي) يعيق ارتباط CO بشكل مستقيم.
c3|كل ما يلي صحيح عن الهيموغلوبين الجنيني ما عدا:|يوجد عند الأجنة والبالغين|نسبته 60% عند الولادة|ألفته قليلة للأكسجين|يحوي سلاسل ألفا وسلاسل غاما|3|HbF ألفته للأكسجين عالية وليست قليلة.
c3|توجد ذرة الأكسجين في الهيموغلوبين:|بين الحديد وHis F8|بين الحديد وHis E7|2|يرتبط الأكسجين بالحديد من الجهة المقابلة لـHis F8 ويستقر قرب His E7.
c4|يحوي PAF على كل ما يلي عدا:|أسيتيل|ألكينيل|رابطة إيترية|2|PAF يحوي ألكيل (رابطة إيترية) وأسيتيل، والألكينيل (إيثر فينيلي) من خصائص البلازمالوجينات.
c4|كل ما يلي صحيح عن الشحوم الثلاثية ما عدا:|تختلف عن بعضها بنوعية الغول|تشكل نسبة عالية من الزيت والدهن الحيواني|المخزن الرئيسي للشحوم في الجسم|1|الغول واحد (الغليسرول)؛ تختلف الشحوم الثلاثية بالحموض الدسمة.
c4|حمض الكوليك، كل ما يلي صحيح عنه عدا:|يحوي 24 ذرة كربون|أكثر الحموض الصفراوية قطبية|يحوي 3 زمر OH|يحوي ثلاث روابط مضاعفة|4|الحموض الصفراوية مشبعة ولا تحوي روابط مضاعفة.
c4|المركب Cer–Glc–Gal–Gal–Glc يعبّر عن:|الغانغليوزيدات|غالاكتوزيل السيراميد|السيراميد|الغلوبوزيدات|4|سيراميد + عدة سكريات متعددة دون حمض سياليك = غلوبوزيد.
c4|من مكونات البلازمالوجينات كل ما يلي ما عدا:|أسيل|إيتانول أمين|أستيل|ألكينيل|3|البلازمالوجين: ألكينيل + أسيل + إيتانول أمين (أو كولين).
c4|أحد الإيكوزانويدات التالية يحتوي على حلقة سداسية تحوي الأكسجين:|البروستاغلاندينات|الثرمبوكسانات|اللوكوترينات|حمض الأراكيدونيك|2|الثرومبوكسانات تحوي حلقة سداسية (بيران) فيها أكسجين.
c4|الحمض الدهني الأعلى إنتاجًا للطاقة هو:|حمض الأراكيدونيك|حمض الستاريك|حمض اللينوليك|حمض البالميتيك|2|الستاريك (18:0) حمض دسم مشبع طويل السلسلة فينتج أكبر قدر من الطاقة بين الخيارات.
c4|كل ما يلي من خصائص الحمض 14:0 ما عدا:|حمض جوز الطيب|ينتمي إلى أوميغا 3|حمض الميريستيك|حمض دهني مشبع|2|14:0 مشبع فلا ينتمي لعائلة أوميغا.
c4|الكوليسترول الحر، العبارة الخاطئة:|يدخل في تركيب أغشية الخلايا|يحتوي OH عند C3|موجود في الزيوت النباتية|موجود في الدهون الحيوانية|3|الكوليسترول حيواني المنشأ؛ النباتات تحوي ستيرولات نباتية. (الخيار D في الأصل مكرر وصُحّح.)
c5|كل ما يلي صحيح عن LDH ما عدا:|LDH1 هو الأسرع|LDH4 الأكثر تواجدًا في المصل|يتوضع المركز الفعال بين الوحدات|هو من إنزيمات الصف الأول|2|الخيار B هو الخاطئ؛ أما الباقي فصحيح: LDH1 هو الأسرع هجرة، والمركز الفعال بين الوحدات، والإنزيم من الصف الأول (المؤكسدات والمرجعات).
c5|كل ما يلي من الإنزيمات البسيطة ما عدا:|كولسترول إستراز|الليباز اللساني|فركتوكيناز|مالتاز|1|كولسترول إستراز هو الخيار المستثنى من الإنزيمات البسيطة في هذا السؤال، أما الليباز اللساني والفركتوكيناز والمالتاز فبسيطة.
c5|كل ما يلي صحيح عن Km ما عدا:|قيمة عددية|تعبر عن ألفة الإنزيم للركيزة|Km الهيكسوكيناز منخفضة|لكل إنزيم Km واحدة|4|لإنزيم واحد قد توجد Km مختلفة بحسب الركيزة.
c5|عدد أصناف الإنزيمات حسب التقسيم الحديث:|8|7|6|5|3|عدد الأصناف 6 في التقسيم المعتمد بالمحاضرات؛ والتصنيف الأحدث يعدّ 7 بإضافة الناقلات Translocases.
c5|النظائر الإنزيمية تفيد في:|تحديد موقع الإصابة|تحديد شدة الإصابة|مراقبة العلاج|طريقة الإصابة|4|تفيد في الموقع والشدة والمراقبة لكن لا تحدد طريقة الإصابة.
c6|النمط الكولاجيني الذي يساهم في الوظيفة الترشيحية للكلية:|النمط الأول|الثاني|الثالث|الرابع|4|كولاجين النمط IV في الغشاء القاعدي للكبب.
c6|كل ما يلي صحيح عن الروابط العرضانية المتصالبة ما عدا:|تحتاج إلى نحاس|تحتاج إلى هيدروكسي برولين|تكثر في البروتينات المعمرة|تصنع خارج الأرومات|2|تحتاج إلى أوكسيداز الليزيل (نحاس) ولا تحتاج هيدروكسي برولين.
c6|يحدث تصخر العظم بسبب خلل في التعبير عن إنزيم:|Carbonic anhydrase|الفوسفاتاز الحمضية|الفوسفاتاز القلوية|البروتياز الحمضية|1|عوز الأنهيدراز الكربوني II يمنع التحمض الضروري لناقضات العظم.
c7|الماء يعتبر مذيبًا جيدًا وذلك لأنه:|جزيئة صغيرة|قطبي|يشكل روابط هيدروجينية مع الجزيئات|يشكل روابط شاردية مع الجزيئات|2|قطبية الماء هي السبب الأساسي لكونه مذيباً جيداً للمركبات القطبية والشاردية.
c7|في حال ارتفاع CO2 في الدم يؤدي ذلك إلى:|حماض تنفسي|حماض استقلابي|قلاء تنفسي|قلاء استقلابي|1|ارتفاع CO2 يزيد حمض الكربون فيحدث حماض تنفسي.
c7|كل ما يلي من الدارئات في بلازما الدم عدا:|البيكربونات–حمض الكربون|البروتينات|الهيموغلوبين|الأمونيا|3|الهيموغلوبين دارئ كريوي (داخل الكريات الحمراء) وليس من دارئات البلازما.
c7|شخص وزنه 70 kg ولديه 40 لتر ماء، تكون كمية الماء في الوسط داخل الخلوي:|25 لترًا|40 لترًا|20 لترًا|15 لترًا|1|الماء داخل الخلوي نحو ثلثي الماء الكلي تقريباً (≈25 لتراً).
c8|الغشاء بنية غير متناظرة، والطبقة الخارجية غنية بكل ما يلي عدا:|السيفالين|الليسيتين|السفينغوميلين|الكوليسترول|1|السيفالين (فوسفاتيديل إيتانول أمين) يكثر في الطبقة الداخلية.
c9|الكافئين هو:|أحادي أسيل الكسانتين|ثلاثي أسيل الكسانتين|أحادي ميتيل الكسانتين|ثلاثي ميتيل الكسانتين|4|الكافئين = 1,3,7-ثلاثي ميتيل كسانتين.
c9|ذيل عديد الأدينين يحافظ على mRNA من تأثير:|النكلياز الخارجي 3′|النكلياز الخارجي 5′|إندونكلياز|1|الذيل يحمي النهاية 3′ من الهدم بالنكلياز الخارجي.
c9|جزيء DNA يحوي 20 رابطة هيدروجينية مضاعفة و18 رابطة ثلاثية؛ ما عدد أسس الأدينين والتايمين؟|20|10|5|15|1|20 زوج A=T، أي 20 أدينين و20 تايمين.
c9|جزيء DNA يحوي 20 رابطة هيدروجينية مضاعفة و18 رابطة ثلاثية؛ عدد جزيئات الريبوز:|100|200|99|0|4|DNA يحوي ديوكسي ريبوز ولا يحوي ريبوزاً.
c9|جزيء DNA يحوي 20 رابطة هيدروجينية مضاعفة و18 رابطة ثلاثية؛ الحد الأقصى لعدد أسس اليوراسيل:|0|25|50|75|1|لا يوجد يوراسيل في DNA.
c9|جزيء DNA يحوي 20 رابطة هيدروجينية مضاعفة و18 رابطة ثلاثية؛ عدد أسس الغوانين والسيتوزين:|12|18|9|16|2|18 زوج G≡C أي 18 غوانين و18 سيتوزين.
c10|المسؤول عن تكثف الصبغيات:|متيلة H1|أستلة H1|فسفتة H1|أستلة H3|1|الهيستون H1 هو الهيستون الرابط الذي يشارك في تكثف الصبغيات عبر التعديلات الكيميائية عليه.
c10|تخليق بادئ RNA يحتاج إلى:|البريماز|بروتينات رابطة|الهيليكاز|التوبوايزوميراز|1|البريماز يصنع المشرع (البادئ) الرنوي.
c10|نمط التضاعف الأكثر شيوعًا:|محافظ|نصف محافظ|تبعثري|غير ذلك|2|التضاعف نصف محافظ.
c10|الإنزيم المسؤول عن تشكيل DNA المتقدم أثناء التضاعف:|DNA polymerase I|DNA polymerase II|DNA polymerase III|DNA polymerase IV|3|بوليميراز III هو المسؤول عن الاستطالة الرئيسية في الجديلة المتقدمة.
c10|اللب البروتيني للجسيم النووي يتكون من:|ثمانية بروتينات|تسعة بروتينات|أربعة أنواع من البروتينات|A + C|4|ثماني وحدات هستونية من أربعة أنواع.
c10|الكروماتين الموجود في الصبغي X هو:|متغاير اختياري|متغاير بنيوي|حقيقي|غير ذلك|1|الصبغي X المعطل كروماتين متغاير اختياري.
c10|الرمز ORC يشير إلى:|معقد منشأ التضاعف|عنصر منشأ التضاعف|عنصر فك ارتباط DNA|منشأ التضاعف|1|ORC = Origin Recognition Complex.
c10|المسؤول عن تشكيل التيلوميرات:|التيلوميراز|التوبوايزوميراز|إيزوميراز|1|التيلوميراز يضيف تكرارات التيلومير.
c11|توضع RNA polymerase وعلاقته بالأمانيتين:|في النوية وحساس للتراكيز القليلة|في النوية وغير حساس|في النوية وحساس للتراكيز المرتفعة|في البلازما النووية وغير حساس|2|RNA pol I نووي (النوية) وغير حساس لألفا-أمانيتين.
c11|يربط صندوق TATA بوليميراز RNA إلى:|النهاية 3′ المفتوحة للمحفز|صندوق CAAT|منتصف المحفز|غير ذلك|1|صندوق TATA جزء من المحفز ويحدد موضع ارتباط بوليميراز الرنا وبدء الانتساخ.
c11|يتعرف العامل سيغما على المحفز في:|بدائيات النوى|الفطور|النباتات|كل ما سبق خطأ|1|سيغما عامل بدائيات النوى.
c11|في معالجة tRNA:|نزع المقاطع أو الإنترونات|تقصير وتهيئة الذراع المناسب|تعديل القواعد|كل ما سبق صحيح|4|كلها خطوات معالجة tRNA.
c11|الخيار الذي لا يتعلق بالانتساخ عند بدائيات النوى:|تتزامن الترجمة مع الانتساخ|إخراج RNA من النواة|حدوث تعديلات بعد الانتساخ|وجود ريبوسومات|2|بدائيات النوى بلا نواة.
c11|العامل الذي يساهم في إزفاء peptidyl-tRNA من الموقع A إلى P:|eEF2|eEF1A|eEF1|عامل إطلاق|1|eEF2 هو عامل الانتقال (translocase).
c11|عدد رامزات الوقف هو:|ثلاثة|أربعة|خمسة|اثنان|1|UAA وUAG وUGA.
c1|أحد المركبات الآتية استر كوري:|غلوكوز-1-فوسفات|غلوكوز أمين|غلوكوز-6-فوسفات|غلوكوز-1,6-ثنائي الفوسفات|1|استر كوري هو غلوكوز-1-فوسفات.
c1|كل ما يلي صحيح عن الغليكوجين الكبدي ما عدا:|كميته 100 غرام|ينظم غلوكوز الدم|له دور طاقي|يشبه بنية الأميلوبكتين أكثر من الأميلوز|3|الغليكوجين الكبدي ينظم غلوكوز الدم، أما الدور الطاقي فهو للغليكوجين العضلي.
c1|اختر اسم السكر المناسب للصورة 1 (سكر أميني بشكل حلقة بيرانوز: زمرة NH2 على C2 إلى الأسفل، وOH الأنوميرية على C1 إلى الأسفل، وOH على C4 إلى الأسفل):|ألفا D غلوكوز أمين|ألفا D غالاكتوز أمين|بيتا D غلوكوز أمين|بيتا D غالاكتوز أمين|1|OH على C4 للأسفل = غلوكوز، والأنوميرية للأسفل = ألفا.
c1|اختر اسم السكر المناسب للصورة 2 (سكر أميني بشكل حلقة بيرانوز: زمرة NH2 على C2 إلى الأسفل، وOH الأنوميرية على C1 إلى الأسفل، وOH على C4 إلى الأعلى):|ألفا D غلوكوز أمين|ألفا D غالاكتوز أمين|بيتا D غلوكوز أمين|بيتا D غالاكتوز أمين|2|OH على C4 للأعلى = غالاكتوز، والأنوميرية للأسفل = ألفا.
c2|الطريقة المستخدمة لتحديد البنية الأولية لبروتين ما:|سنجر|فينيل إيزوثيوسيانات|هيدرازين|إيدمان|4|طريقة إيدمان تزيل الحموض الأمينية تباعاً من النهاية الأمينية بفينيل إيزوثيوسيانات.
c3|للمستبدلات الجانبية في الهيموغلوبين:|MVMVMPPM|MPMVMVPM|MPPMVMVM|1|الهيم (بروتوبورفيرين IX): M ميثيل، V فينيل، P بروبيونات؛ التسلسل MVMVMPPM.
c10|تنسخ الدنا يتم فيه تنسخ:|سلسلة|سلسلتين|المجين كاملاً|كل ما سبق خطأ|3|يتضاعف الدنا للمجين كاملاً (كل الصبغيات) قبل الانقسام، وليس لسلسلة واحدة فقط.
c10|المسؤول عن تجميع الصبغيات:|أستلة H3 وH4|أستلة الهستونات اللبية|متيلة H3 وH4|متيلة الهستونات اللبية|2|أستلة الهستونات اللبية تتحكم ببنية الكروماتين وتجميع الصبغيات.
c10|تنشيط انتساخ الجينات أو تعطيلها:|أستلة H1|أستلة H3 وH4|متيلة الهستونات اللبية|أستلة الهستونات اللبية|2|أستلة H3 وH4 تفتح الكروماتين فتنشّط انتساخ الجينات، وإزالة الأستلة تعطّلها.
c10|الإنزيم الهدف في المعالجة الكيميائية للسرطان:|التيلوميراز|التوبوايزوميراز|البريماز|A + C|1|التيلوميراز نشط في معظم الخلايا السرطانية فيُعدّ هدفاً علاجياً.
c11|المسؤول عن زيادة معدل الانتساخ:|صندوق TATA|المعزاز|أستلة الهيستونات|CAAT|2|المعزاز (Enhancer) يزيد معدل الانتساخ.`,bio24:`e1|الاسم الصحيح للمركب (1) في الصورة:|ألفا D غلوكوز أمين|بيتا D غلوكوز أمين|ألفا D غالاكتوز أمين|بيتا D غالاكتوز أمين|ألفا D مانوز أمين|1|المركب (1) هو ألفا-D-غلوكوز أمين.
e1|الاسم الصحيح للمركب (2) في الصورة:|ألفا D غلوكوز أمين|بيتا D غلوكوز أمين|ألفا D غالاكتوز أمين|بيتا D غالاكتوز أمين|ألفا D مانوز أمين|3|المركب (2) هو ألفا-D-غالاكتوز أمين.
e1|الأكثر سلفنة من الـGAGs هو:|كبريتات الكوندروئيتين|كبريتات الكيراتان|هيبارين|هيباران|3|الهيبارين هو الأكثر سلفنة (يحوي نحو 3 زمر سلفات للوحدة)، والبقية مسلفنة بدرجة أقل.
e1|السائل الزليلي يزلق المفاصل بسبب احتوائه على:|حمض هيالوروني|الهيبارين|اللينولينيك|شحوم ثلاثية|1|حمض الهيالورونيك محب للماء ولزج فيزلق المفاصل؛ الهيبارين مضاد تخثر، واللينولينيك حمض دهني، والشحوم الثلاثية مخزن للطاقة.
e1|إن المحلول السكري (السيروم المسمى دكستروز) والمستخدم لمعالجة نقصان السوائل لدى الأشخاص الذين تعرضوا للإسهالات والإقياءات هو:|الغلوكوز ذو الفعالية البصرية اليسرى|الغلوكوز ذو الفعالية البصرية اليمنى|السكروز ذو فعالية ضوئية|الفركتوز ذو الفعالية البصرية|2|الدكستروز هو D-غلوكوز ويدور الضوء يميناً (dextrorotatory)؛ اليساري هو L، والسكروز سكر ثنائي، والفركتوز سكر مختلف.
e1|توجد خاصة خاطئة وحيدة تدور حول خصائص الحمض الهيالوروني من الآتي:|شحنته الإجمالية سالبة|يساهم بالهجرة الخلوية الطبيعية|من مكوناته N-أسيتيل غالاكتوز أمين|يساهم بالهجرة الخلوية المرضية|3|الهيالورونيك = حمض الغلوكورونيك + N-أسيتيل غلوكوز أمين (وليس غالاكتوز أمين). شحنته سالبة بسبب زمر الكربوكسيل، ويشارك بالهجرة الطبيعية والمرضية.
e1|كل ما يلي صحيح عن السيلوبيوز ما عدا:|مركب طاقي|روابط بيتا 1←4|مؤلف من جزيئتي غلوكوز|يشكل بنية السيللوز|1|السيلوبيوز ثنائي غلوكوز برابطة β(1→4) وهو وحدة بنية السيللوز، وليس مركباً طاقياً أساسياً.
e1|كل ما يلي صحيح حول الإنولين ما عدا:|سكر متعدد متجانس|يحوي β-D-فركتوفورانوز|يحوي N-أسيتيل غلوكوز أمين|استقصاءات فيزيولوجية للترشيح الكبيبي|3|الإنولين بوليمر من الفركتوز ولا يحوي N-أسيتيل غلوكوز أمين؛ ويُستخدم لتقدير معدل الرشح الكبيبي.
e2|كل ما يلي يدخل بتركيب الـPAF ما عدا:|ألكيل|أسيتيل|كولين|إيتانول أمين|4|الأساس الآزوتي في PAF هو فوسفوكولين وليس إيتانول أمين (الذي يدخل في فوسفاتيديل إيتانول أمين).
e2|كل ما يلي يدخل بتركيب السيراميد عدا:|سفينغوزين|حمض دسم|زمرة أمينية غير حرة|إستر|4|الرابطة بين الحمض الدسم والسفينغوزين أميدية وليست إسترية.
e2|واحد من المركبات التالية يدخل بتركيبه البنتان الحلقي وتعترضه الأوكسجين:|بروستاغلاندينات|لوكوترينات|ثرمبوكسانات|حمض أراكيدونيك|3|حلقة البنتان توجد في البروستاغلاندينات، والأكسجين المعترض يوجد في الثرمبوكسانات؛ واللوكوترينات وحمض الأراكيدونيك بلا هذه الحلقة.
e2|واحد مما يلي عن الكوليسترول الحر خاطئ:|يوجد في الأغشية الحيوية|يحوي رابطة مضاعفة في الحلقة B|يحوي زمرة هيدروكسيل عند الكربون 2|يحوي سلسلة جانبية مشبعة|3|زمرة الهيدروكسيل عند الكربون 3 وليس 2؛ والرابطة المضاعفة بين C5 وC6 في الحلقة B.
e2|كل مما يلي عن الغانغليوزيد GM3 صحيح ماعدا:|أبسط أنواع الغانغليوزيدات|يحوي حمض سيالي واحد|شحنته سالبة|يحوي 3 أحماض سيالية|4|الحرف M يعني حمضاً سيالياً واحداً (mono)، فلا يحوي 3 أحماض سيالية؛ ووجوده يعطيه شحنة سالبة.
e2|الصيغة Cer-Glc-Gal تدل على:|سيروبروزيد|غلوبوزيد|غلوكوزيل السيراميد|غالاكتوزيل السيراميد|2|Cer-Glc-Gal هو لاكتوزيل سيراميد: سيراميد وثمالات سكرية أخرى دون حمض سيالي، فهو من الغلوبوزيدات. السيروبروزيد سكر واحد فقط.
e2|يتم اشتقاق الشحوم الفوسفورية الغليسرية من الشحوم الثلاثية بإضافة زمرة فوسفات وأساس آزوتي مكان الحمض:|الأول|الثاني|الثالث|الرابع|3|يبقى الحمضان الدهنيان في الموقعين 1 و2 ويُستبدل الموقع الثالث بفوسفات وأساس آزوتي؛ ولا يوجد موقع رابع بالغليسرول.
e2|كل ما يلي صحيح عن حمض الكوليك ما عدا:|أكثر الحموض الصفراوية قطبية|يحوي 24 ذرة كربون|يحوي 3 زمر OH|تكون الحلقة B غير مشبعة|4|حمض الكوليك يحوي 24 كربون وثلاث زمر OH، وحلقاته مشبعة.
e2|الصحيح عن حمض اللينوليك:|هو حمض بذر الكتان|أوميغا 3|أوميغا 6|يحوي 3 روابط مضاعفة|3|اللينوليك (18:2) رابطتان مضاعفتان من نوع أوميغا 6؛ أما حمض بذر الكتان وأوميغا 3 وثلاث روابط فهي صفات اللينولينيك.
e2|عندما يؤستر الغليسرول بثلاثة جزيئات من حمض الأولييك، كل ما يلي صحيح ما عدا:|يصبح اسمه Trioleic|فيزيائياً سائل|الشحوم الثلاثية مخزن الحموض الدسمة في الجسم|لا قطبي|إستر|1|الاسم الصحيح Triolein (تتغير اللاحقة إلى «ين» بدل «يك»)؛ وهو سائل لوجود الروابط المضاعفة، لا قطبي، وإستر.
e3|يتم تثبيت البنية للبروتين الليفي بواسطة نسبة عالية من:|بنية بيتا|حلزون ألفا|بنية ثانوية|بنية ثالثية|1|البروتين الليفي مثل الحرير تثبّت بنيته نسبة عالية من بنية بيتا؛ أما الكيراتين فغني بحلزون ألفا.
e3|سبب انخفاض ألفة الهيموغلوبين من 25 ألف إلى 200 مرة تجاه CO:|الشكل المورفولوجي للهيم|ذوبانية الـCO|وجود ثمالة His في الموقع E7|منافسة CO2 على الارتباط به|3|ثمالة His E7 تمنع الارتباط الخطي المثالي لـCO مع الحديد فتخفض ألفته.
e3|كل ما يلي خاطئ عن المركب 2,3 ثنائي فوسفو الغليسرات ما عدا:|شحنته الإجمالية موجبة|تختلف مستوياته داخل الكريات الحمراء|يزيد الألفة بين الهيم والقسم الغلوبيني|يحتوي HbF على 4 جزيئات منه|2|تختلف مستوياته حسب مستوى أكسجة الدم؛ وهو سالب الشحنة ويخفض ألفة الهيموغلوبين للأكسجين.
e3|كل ما يلي صحيح عن الهيم ما عدا:|يتوضع بين الحلزونين E وF|يحتوي على 8 مستبدلات|ألفتها في الهيموغلوبين تجاه الأكسجين بمستويات مختلفة|يؤكسج بذرة أكسجين واحدة|جزيئة مستوية|4|الهيم يرتبط بجزيء أكسجين واحد ارتباطاً عكوساً (أكسجة وليست أكسدة)، والباقي صحيح.
e3|كل الخصائص التالية صحيحة عن الهيموغلوبين ما عدا:|يمكن أن تتوضع بعض الثمالات المحبة للماء ضمنه|يحوي 4 جزيئات هيم|يتوضع O2 بين الحديد وE7|3|الأكسجين يرتبط بالحديد ويستقر قرب His E7 مقابل His F8، لذلك يُعدّ الخيار C هو المستثنى هنا.
e3|يحوي الأسباراجين:|CH2SH|CH2CH2COOH|CH3|CH2CONH2|CH2OH|4|السلسلة الجانبية للأسباراجين CH2-CONH2؛ A سيستئين، B غلوتامات، C ألانين، E سيرين.
e3|الحمض الأميني الذي يمتص الأشعة فوق البنفسجية أكثر:|تربتوفان|تيروزين|فينيل ألانين|فينيل بيروفات|1|الترتيب: تربتوفان > تيروزين > فينيل ألانين؛ وفينيل بيروفات ليس حمضاً أمينياً بروتينياً.
e3|كاشف سنجر:|فلور 2,4 ثنائي نترو الكبريت|فلور 2,4 ثنائي نترو الآزوت|يحدد البنية الأولية للبروتين|يرتبط مع الزمرة الأمينية الحرة|يرتبط مع الزمرة الكربوكسيلية الحرة|4|كاشف سنجر (فلورو-2,4-ثنائي نترو بنزين) يرتبط بالزمرة الأمينية الحرة فيحدد النهاية الأمينية، ولا يرتبط بالكربوكسيلية.
e3|الحمض الأميني الأقل كرهاً للماء هو:|فينيل ألانين|لوسين|إيزولوسين|ألانين|فالين|4|السلاسل الأليفاتية الكربونية والحلقات العطرية كارهة للماء، وكلما صغر هذا القسم كان الحمض أكثر انحلالية؛ والألانين (CH3) هو الأصغر.
e3|المسؤول عن تثبيت البنية الثالثية ما عدا:|كارهة للماء|ببتيدية|هيدروجينية|كهربائية ساكنة|2|الروابط الببتيدية تثبت البنية الأولية، أما الثالثية فتثبتها التآثرات الكارهة للماء والهيدروجينية والكهربائية الساكنة.
e3|المسؤول عن بنية البروتين وثباتيته:|الرابطة ثنائية السلفيد|ألكيل|الحموض الأمينية|الهدروكسيل|1|الجسور ثنائية السلفيد (الرابطة ثنائية الكبريت) تثبّت بنية البروتين وتزيد ثباتيته.
e4|كل مما يلي صحيح فيما يخص LDH عدا:|الأسرع هو LDH1|الأبطأ هو LDH5|المركز الفعال يقع في جيب خاص|LDH1 يوجد في القلب|3|للإنزيم بنية رابعية، والمركز الفعال بين الوحدات وليس داخل جيب.
e4|كل ما يلي من إنزيمات النمط الثاني ما عدا:|SGOT|الهكسوكيناز|غلوكوكيناز|كوليسترول أكسداز|4|SGOT ينقل مجموعة أمينية، والهكسوكيناز والغلوكوكيناز ينقلان الفوسفات (ناقلات)، أما كوليسترول أكسداز فمن المؤكسدات والمرجعات.
e4|عندما يرتفع الفوسفاتاز القلوي الكبدي يرتفع معه 5-ألفا نكليوتيداز وذلك في الحالات التالية عدا:|رضوض عظمية|انسداد أقنية صفراوية|ركود صفراوي|سرطان كبد|1|5′-نكليوتيداز يرتفع في أمراض الكبد والطرق الصفراوية، أما الرضوض العظمية فلا ترفعه.
e4|الغلط حول Km:|قيمة عددية|لكل إنزيم Km واحدة|تعبر عن ألفة الإنزيم تجاه الركيزة|الغلوكوكيناز مرتفع الـKm|2|الـKm تختلف حسب الركيزة والظروف فليست قيمة واحدة لكل إنزيم؛ والـKm المنخفضة تعني ألفة أعلى، والغلوكوكيناز Km مرتفعة.
e5|يتم حدوث العمليات التالية داخل أرومات العظم أثناء اصطناع الكولاجين:|غلكزة (كلوزة) فقط|كربكسلة|هدركسلة وغلكزة (كلوزة)|شطر امتدادات جانبية من النهايات الأمينية والكربوكسيلية الحرة|تشكيل روابط متصالبة عرضانية|3|الهدركسلة والغلكزة تحدثان داخل الأرومة، أما الشطر (D) وتشكيل الروابط العرضانية (E) فيحدثان خارجها.
e5|الكولاجين الذي يدخل في شبكة الترشيح الكبيبي:|الرابع|الأول|الثاني|الثالث|1|شبكة الترشيح (الغشاء القاعدي) تدخل فيها كولاجين النمط الرابع؛ الأول للعظم والجلد، الثاني للغضروف، الثالث للأوعية.
e5|كل ما يلي صحيح عن ناقضات العظم ما عدا:|تجعل الوسط حمضي|تفرز فوسفاتاز قلوية|تفرز بروتينات بروتيازية|تزيد ذوبان هيدروكسي الأباتيت|متعددة النوى|2|البانيات هي التي تفرز الفوسفاتاز القلوية؛ والناقضات متعددة النوى تحمّض الوسط وتفرز بروتيازات.
e5|الغلط حول الإيلاستين:|يوجد في الأوعية الدموية|يوجد في الأنسجة الرئوية|يحوي ثلاثية تكرارية|نسبته أقل من الكولاجين|يحوي ديسموزين|3|الثلاثية التكرارية (Gly-X-Y) خاصة بالكولاجين؛ أما الإيلاستين فيحوي روابط عرضانية من الديسموزين.
e5|ما يحدد نسبة البروتينات إلى الشحوم في الغشاء:|الفعالية الاستقلابية|حجمها|سيولتها|ثخانة الغشاء|1|الأغشية ذات النشاط الاستقلابي الأعلى تحوي نسبة بروتينات أكبر؛ والسيولة تتأثر بنوع الشحوم والكوليسترول.
e5|الأغشية بنى غير متناظرة لوجود مركبات بكمية أكبر على السطح الخارجي (عدا):|السيفالين|الليسيتين|السفينغوميلين|الكوليسترول|1|السيفالين (فوسفاتيديل إيتانول أمين) يتركز في الطبقة الداخلية، والليسيتين والسفينغوميلين خارجيان. ملاحظة: الكوليسترول يوجد في الطبقتين.
e6|تسهم مشتقات اليوراسيل في اصطناع:|الشحوم الفوسفورية|الشحوم الثلاثية|البروتينات الثلاثية|السكريات|4|مشتقات UDP مثل UDP-غلوكوز تدخل في اصطناع السكريات.
e6|لدينا جزيء دنا بطول 100 نكليوتيد يحوي 25 من أساس التايمين؛ ما عدد الروابط الهيدروجينية:|صفر|100|250|225|1|سؤال خلافي: لم يُحدد إن كان الجزيء مضاعف الطاق؛ إن كان مضاعفاً يلزم 275 رابطة ولا يوجد هذا الخيار، فالأرجح أنه طاق واحد فتكون الروابط صفراً.
e6|لدينا جزيء دنا بطول 100 نكليوتيد يحوي 25 من أساس التايمين؛ عدد سكر الريبوز في الرنا المنتسخ:|100|200|1|كل نكليوتيد رنا يحوي ريبوزاً واحداً، وطول الرنا المنتسخ 100 نكليوتيد فيحوي 100 ريبوز.
e6|لدينا جزيء دنا بطول 100 نكليوتيد يحوي 25 من أساس التايمين؛ عدد الروابط الفوسفو دي إسترية:|صفر|100|99|98|3|في السلسلة المفردة عدد الروابط = عدد النكليوتيدات − 1 = 99.
e6|لدينا جزيء دنا بطول 100 نكليوتيد يحوي 25 من أساس التايمين؛ عدد أسس اليوراسيل في الرنا المنتسخ:|25|50|75|1|تقابل T في السلسلة غير القالب U في الرنا المنتسخ، فعدد قواعد U = عدد قواعد T = 25؛ والسؤال يحتاج تحديد السلسلة التي توجد فيها قواعد T.
e6|الكافئين:|كسانتين ثلاثي الميتيل|كسانتين ثنائي الميتيل|هيبوكسانتين ثنائي الميتيل|هيبوكسانتين ثلاثي الميتيل|1|الكافئين = 1,3,7-ثلاثي ميتيل كسانتين.
e7|كل ما يلي صحيح في الحماض التنفسي ما عدا:|زيادة الضغط الجزئي لـCO2|انخفاض pH الدم|ارتفاع حمض الكربون|التهوية الزائدة|4|التهوية الزائدة تسبب قلاءً تنفسياً وليس حماضاً؛ في الحماض التنفسي يرتفع CO2 وحمض الكربون وينخفض pH.
e7|الجمل الدارئة الموجودة بالكلية:|فوسفات - بروتين|فوسفات - أمونيا|كربون - حمض الكربون|هيموغلوبين|2|الكلية تستخدم الدارئة الفوسفاتية والأمونيا؛ البيكربونات - حمض الكربون مهمة بالدم، والهيموغلوبين دارئ داخل الكريات الحمراء.
e8|الذي ينقل ببتيديل الرنا الناقل من A إلى P:|eEF2|eEF1|عامل إنهاء|عامل بدء|1|eEF2 هو عامل الانتقال (translocase) أثناء الاستطالة؛ وeEF1 يُدخل الرنا الناقل الجديد إلى الموقع A.
e8|يتم تنشيط بروتينات العظم بإضافة:|كربوكسيل|هيدروكسيل|ميتيل|1|تحدث كربكسلة لبروتينات العظم مثل الأوستيوكالسين وتعتمد على فيتامين K؛ أما الهدركسلة فمهمة في الكولاجين.
e8|يرتبط بوليميراز الرنا المعتمد على الدنا بـ:|المعزاز|المحفز|الوحدة الانتساخية|التسلسل النهائي|2|بوليميراز الرنا يرتبط بالمحفز (Promoter)؛ والمعزاز يزيد الانتساخ لكنه ليس موقع الارتباط الأساسي للبوليميراز.
e8|أي من العمليات لا تحدث على بروتينات البلازما:|إضافة هدروكسيل|الشطر الحال للبروتين|إضافة سكر|B + C|1|الغلكزة والشطر الحال شائعان في بروتينات البلازما، أما الهدركسلة فليست تعديلاً شائعاً فيها.
e8|إن موقع المعزاز بالنسبة للوحدة المنتسخة:|′5|′3|قبلها مباشرة|بعدها مباشرة|1|يقع المعزاز باتجاه ′5 من الوحدة المنتسخة، علماً أن المحفز هو الذي يقع قبلها مباشرة بينما قد يبعد المعزاز عنها.
e8|يتعلق إنهاء الانتساخ في حقيقيات النوى بـ:|رنا بوليميراز 2|العامل رو|القلنسوة على النهاية ′5|ذيل عديد الأدنين|4|العامل رو لبدائيات النوى، والقلنسوة ′5 تحمي الرنا، وعديد الأدنين مرتبط بمعالجة النهاية ′3 وإنهاء الانتساخ.
e8|تعديلات الرنا الريباسي:|متيلة الريبوز|أستلة الريبوز|متيلة الريبوز والأسس|غير ذلك|3|يحدث في rRNA متيلة للريبوز ولبعض الأسس الآزوتية.
e8|يسهم في تضفير الرنا:|mRNA|rRNA|tRNA|snRNA|4|snRNA يدخل في تركيب السبلايسوسوم المسؤول عن إزالة الإنترونات ووصل الإكسونات.
e8|IF:|عامل بدء|عامل إطالة|عامل إنهاء|عامل تعديل|1|IF = Initiation Factor أي عامل بدء الترجمة.
e8|نقطة ابتداء الانتساخ يحددها التسلسل:|صندوق تاتا|صندوق -35|صندوق كات|غير ذلك|1|صندوق TATA يحدد المحفز وموقع بدء الانتساخ في حقيقيات النوى؛ وصندوق -35 مميز لبدائيات النوى، وCAAT عنصر تنظيمي.
e8|تقع وحدة الانتساخ:|بين المعزاز ورامز التوقف|قبل المعزاز|بعد المعزاز|1|تمتد وحدة الانتساخ من بداية الانتساخ حتى منطقة الإنهاء (رامز التوقف).
e9|عدد المشارع اللازمة لتنسخ الدنا:|واحد|اثنان|عديدة|ثلاثة|3|الجينوم الكبير في حقيقيات النوى يحتاج إلى مناشئ تضاعف عديدة.
e9|الطاقة اللازمة لعمل إنزيم DNA ligase:|حلمهة ATP|حلمهة GTP|حلمهة GDP|1|يستخدم الليغاز حلمهة ATP لربط الفواصل (بعض الجراثيم تستخدم +NAD).
e9|الإنزيم الذي يقوم بفك الالتفاف الفائق للدنا:|الجيراز|الدنا بوليميراز|النوكلياز|إندونكلياز|1|الجيراز نوع من التوبوايزوميراز؛ والدنا بوليميراز يضيف النكليوتيدات، والنوكلياز والإندونكلياز يشطران الحموض النووية.
e9|يوجد الكروماتين المتغاير في:|جسيم نووي|قسيم مركزي|جسيم تضفير|B + C|2|الكروماتين المتغاير البنيوي يوجد في القسيمات المركزية والتيلوميرات.
e9|تخليق النهايات الطرفية:|بوليميراز الدنا|تيلوميراز|إيزوميراز|توبوايزوميراز|2|التيلوميراز يطيل التيلوميرات في نهايات الصبغيات.
e9|يترافق مع زيادة معدل الانتساخ:|أستلة الهستونات|معزاز|متيلة الهستونات|صندوق CAAT|1|أستلة الهستونات تفتح الكروماتين فيزيد معدل الانتساخ؛ والمعزاز يزيد الانتساخ أيضاً.
e9|الجين هو:|تسلسل نكليوتيدي مرتب|تسلسل نكليوتيدي|ثلاث نكليوتيدات|أربع نكليوتيدات|1|الجين تسلسل نكليوتيدي منظم يحمل معلومات وظيفية؛ وثلاث نكليوتيدات تمثل رامزاً واحداً.`,his25:`m|لقوة التكبيرية للعدسة العينية في المجهر الضوئي:|15|100|40|60|1|
m|The ability of the cell to response to stimulant arround is:|Irritability|Conductivity|Contractility|Non of above|1|
m|كل ما يلي صحيح عن إدماج البرافين عدا:|يتم غسل العينة|تجفف بالكحول متدرج التركيز|تمرر بهيماتوكسيلين الأيوزين|تمرر بـ xylene و toluene|3|
m|الريباسات الحرة:|تقل في الخلايا الورمية|تكثر في الكريات الحمر الناضجة|تصنيع البروتين الهيولي الضروري للنمو والانقسام|كل ما سبق خطأ|3|
m|في النهايات الوريدية الشعرية:|الضغط التناضحي عالي نسبياً|الضغط المائي السكوني منخفض نسبياً|عودة السوائل عبر جدار الشعيرات الدموية|كل ما سبق|4|
c|الغضروف المفصلي:|غضروف زجاجي|لا يحوي سمحاق.|يتغذى من السائل الزليلي.|كل ما سبق صحيح|4|
c|يوجد النسيج الضام الأبيض الكثيف المنتظم ثنائي الاتجاه في:|أوتار العضلات|قرنية العين|الطبقة الغائرة من الجلد.|كل ما سبق خاطئ|2|
c|نسيج شحمي بني:|نواة طرفية التوضع|قطيرة شحمية واحدة|تحوي العديد من المتقدرات|كل ما سبق صحيح|3|
c|خلايا مصورية:|نواة طرفية التوضع|يتوضع الكروماتين على شكل عوارض عجلة|شبكة هيولية حبيبية متطورة|كل ما سبق صحيح|4|
c|ألياف مرنة:|تنحل بالماء المغلي|كمية قليلة من الفالين|لا تحوي على هيدروكسي ليزين|تتلون بشكل جيد بالهيماتوكسيلين ايوزين|3|
c|فيما يخص النسيج الضام الشبكي عدا:|نسيج ضام كثيف|يتلون بنترات الفضة|يتألف بشكل أساسي من الخلايا الشبكية والألياف الشبكية|يشكل هيكل الطحال|1|
c|الخلايا الشائكة:|خلايا مضلعة بينها أشواك شولتز|لا تنقسم|تحوي عنبات مصلية|كل ما سبق صحيح|1|
c|الخاطئة عن الأرومات الليفية:|من الخلايا المهاجرة للنسيج الضام|تحوي نواة حويصلية كبيرة|جهاز غولجي متطور|شبكة سيتوبلاسمية حبيبية متطورة|1|
c|غضروف الركبة:|مفصل زليلي|يحوي السائل الزليلي على تركيز عالي من حمض الهيالورونيك|تغطى السطوح المفصلية لعظمي الظنبوب والفخذ بغضروف زجاجي|كل ما سبق صحيح|4|
c|الخلايا البدينة (اختر الخطأ):|تفرز الهيبارين كمانع تخثر.|تفرز السيروتونين كمقبض وعائي.|من الخلايا الأصلية للنسيج الضام.|تحوي حبيبات ذوابة في الدسم|4|
c|الخلايا الشحمية (اختر الخطأ):|قليلة التمايز|لا تنقسم|قد تتشكل من الخلايا الحولية|قد تتشكل من الخلايا المتوسطة|1|
r|الأذن الوسطى:|تبطن بظهارة مطبقة حرشفية.|تسبب الناميات تكرر التهابها.|يتصل الركاب بالنافذة الدائرية.|كل ما سبق خطأ.|2|
r|الجهاز الدمعي:|تتركب الغدد الدمعية من عنبات مخاطية|يتظاهر انسداد القناة الدمعية الأنفية بالتهاب ملتحمة|دور الدمع ترطيب العين فقط|كل ما سبق خطأ.|2|
r|Cristea ampullares:|Simple columnar epithelium|Contain otolithe|Proteoglican layer is thicher than maculae|All of the above are correct|3|
r|غشاء بورش:|يفصل بين المشيمية والشبكية|في المركز ألياف كولاجينية|على جانبي المركز ألياف مرنة|كل ما سبق|1|
r|الخلط المائي:|يتم تصريفه عن طريق قناة شليم|ينتج في الحجرة الخلفية للعين من ظهارة العدسة|يشبه تركيب المصورة لكن تركيب البروتين أكثر|كل ما سبق صحيح|1|
r|الملتحمة (الخطأ):|تغطي السطح الداخلي للأجفان.|ظهارة مطبقة عمودية.|تغطي القرنية.|تحوي خلايا كأسية.|3|
r|جسيمات مايسنر:|أكبر الجسيمات الحسية|توجد في الطبقة الشبكية للجلد|تزداد مع التقدم بالعمر|كل ما سبق خاطئ|3|جسيمات مايسنر مستقبلات لمس خفيف تتوضع في الأدمة الحليمية.
n|خلايا الدبق الصغيرة:|تنشأ من الأديم المتوسط|تشكل جزءاً من الجهاز الشبكي البطاني|توجد في المادة الرمادية والبيضاء|كل ما سبق صحيح|4|
n|توجد حبيبات الميلانين:|في النواة السوداء|عقدة شوكية|عقدة عصبية|كل ما سبق|4|
n|ما يلي صح عن محوار العصبون عدا:|أكثر طولاً واستقامة|لا يتفرع|أقل قطر من التغصنات|قطره ثابت|2|
n|الأستيل كولين ناقل في:|الألياف الودية قبل العقدة|الألياف نظيرة الودية قبل العقدة|الألياف نظيرة الودية بعد العقدة|كل ما سبق صحيح|4|
n|All is correct about oligodendrogliocytes exept:|The most common neurons in CNS|found only in CNS|make the mylien around the axon|The mylien facilitates rapid transmission nervous impluses|1|
n|كل ما يلي يشاهد في المقطع العرضي للعصب ما عدا:|نواة خلايا شوان|نواة العصبونات|غمد العصب|غمد الحزمة العصبية|2|
d|حامل الزمرة AB+:|لا يملك مستضدات|يملك anti-A و anti-B.|آخذ عام|كل ما سبق خطأ.|3|
d|العوامل الضرورية لتكون الكريات الحمراء:|الحديد|حمض الفوليك|فيتامين B12.|كل ما سبق صحيح.|4|
d|الأكثر نسبة في دم طفل:|العدلات.|الحمضات.|اللمفاويات|الأسسات|3|
d|جسيم بار (الخاطئة):|يشاهد في العدلات|يشاهد عند الذكور|يشبه عصا الطبل|يرتبط بأحد فصوص النواة بخيط من الكروماتين|2|
d|نقص قطر الكريات الحمراء:|عوز الحديد.|عوز B12.|كلاهما صح.|كلاهما خطأ|1|
d|الخلايا الليمفاوية التائية:|توجد في التيموس|حول الشرينات الطحال.|أكثر اللمفاويات في الدم المحيطي|كل ما سبق صحيح|4|
d|الانترلوكين 3:|تنتجه اللمفاويات البائية|محمول على الصبغي 7|مسؤول عن تحفيز إنتاج كل الخلايا النقوية|كل ما سبق|3|
d|الصحيح عن الصفيحات:|القسيم الصبغي يحوي متقدرات وشبكة هيولية حبيبية|القسيم الشفاف في المركز|تنشأ من هيولى النواء في الدم المحيطي|كل ما سبق|1|
d|الحمضات:|نسبتها 10%|تزداد بالإصابات الطفيلية|تزداد نسبتها بالستيروئيدات القشرانية|كل ما سبق خطأ|2|
d|Precursor cells _ Blasts:|Low mitotic division|Non Self-renewing|Scarce in the bone marrow|All of the above are correct|2|
u|الألياف العضلية من النموذج I:|تقلص سريع.|تستمد طاقتها من الأكسدة الفوسفورية للأحماض الدسمة|فقيرة بالميوغلوبين.|كل ما سبق خطأ|2|
u|قنوات T المستعرضة:|توجد بين القرصين A_I في العضلات الهيكلية|توجد في مستوى الأقراص Z في القلب|تعمل على وحدة التقلص|كل ما سبق|4|
u|المغازل العضلية:|توجد بالعضلات الملساء|غير محاطة بمحفظة|فيها ألياف سميكة يمتلئ مركزها بالنوى|كل ما سبق خطأ|3|
u|الصحيح عن العضلات الهيكلية:|الخيوط الثخينة تتكون من تروبوميوزين|التروبونين T يمنع ارتباط الأكتين بالميوزين|ألفا أكتينين يشكل الخط Z|كل ما سبق صحيح|3|
u|في مركز القسيم العضلي:|القرص العاتم|القرص H|الخط M|كل ما سبق صحيح|4|
g|المنطقة الحزمية في قشر الكظر كل ما يلي صحيح ما عدا:|تتوضع الخلايا على شكل خبال خلوية|تفرز القطيرات الشحمية في الثلثين الداخليين منها|النوى حوصلية وغالباً مضاعفة|أكبر منطقة في قشر الكظر|2|
g|الخلايا الحمضة:|أصغر حجماً من الرئيسية.|ينقص عددها مع التقدم بالعمر.|تفرز PTH.|كل ما سبق خطأ.|4|
g|كل ما يلي صحيح عن الدرق ما عدا:|تنشأ من الثقبة العوراء فقط|يعالج قصور الدرق الولادي بإعطاء تيروكسين بعد الجراحة|خلايا C أكبر من الجريبات ونواها لا مركزية|تفرز التيروكسين|1|
g|الصحيح عن النخامى:|الفص المتوسط هو الأكبر|الخلايا الحمضة تفرز ACTH|الخلايا الكارهة للون تفرز برولاكتين|كل ما سبق خطأ|4|
g|السائل الدماغي الشوكي يوجد في:|الفراغ فوق الجافي|الفراغ تحت الجافي|الفراغ تحت العنكبوتي|الفراغ تحت الأم الحنون|3|
g|تفرز الخلايا الأسسة في النخامى:|TRH|LH|FSH|كل ما سبق صحيح|4|
g|الخاطئ عن لب الكظر:|يتلون بالبني بثنائي كرومات البوتاسيوم|تحوي حبيبات ابنفرين ونورابنفرين|الحدود بين القشرة واللب منتظمة غير واضحة|منشأ ورم القواتم|3|
b|كل ما يلي صحيح عن تشكل العظام ما عدا:|PTH يزيد نسبة الكالسيوم في الدم|الكالسيتونين يخفض نسبة الكالسيوم في الدم|BmP1 له دور في تشكيل العظم|فيتامين D يساعد في تثبيت الكالسيوم على العظام|3|
b|The multineclear cells are:|Border cells|Osteoclasts|Osteoblasts|All of the above|2|
b|إبطال مورثة OPG يؤدي إلى:|زيادة عدد ناقضات العظم|زيادة الكتلة العظمية|Osteopetrosis|كل ما سبق|1|
b|ألياف شاربي:|ألياف كولاجينية تعامد المحور الطولي للعظم|تربط السمحاق الخارجي بالعظم|تتضخم في منطقة ارتباط الأوتار بالعظم|كل ما سبق صحيح|4|
b|في التعظم الغضروفي:|في طور الراحة غضروف ليفي|تتكاثر بسرعة في طور التكاثر|تتكاثر في طور النضج|كل ما سبق خطأ|2|
b|يزيد من تركيب سلفات غلكوز أمينو غليكان:|هرمون النمو|التيروكسين|كورتيزون.|التستوستيرون.|3|
e|تكون الطبقة السطحية من الظهارة البولية:|سماكة قمية|ثنائية النوى غالباً|نطيقات مغلقة|كل ما سبق صحيح|4|
e|توجد الأهداب المجسمة:|البربخ|الإحليل الموثي|المثانة|كل ما سبق|1|
e|الجسيم الرابط:|يوجد في المناطق المعرضة للاحتكاك|يتواجد في السطح القمي للخلية|خيار بما معناه أن الربط الخلوي رخو|كل ما سبق صحيح|1|
e|تتحول الظهارة المطبقة الكاذبة إلى حرشفية مطبقة بسبب:|عوز فيتامين A|التدخين.|كلاهما صحيح.|كلاهما خطأ|3|
e|في الخلايا العضلية الظهارية:|ترسل أذرع أخطبوطية على العنبات.|تساعد في طرد المفرزات.|تقع خارج الصفيحة القاعدية.|لها خصائص مشابهة للألياف العضلية الملساء.|3|
e|الغدد العرقية:|فارزة|مفترزة|منفرزة|كل ما سبق خاطئ|1|
e|Sebaceous glands|Holocrine|Merocrine|Apocrine|None if above|1|
e|The Nexus is:|Tight junction|Gap junction|Intermediate junction|Desmosome|2|
e|ظهارة حرشفية بسيطة ما عدا:|الجنبة|مخاطية الفم|الشفاف|عرى هنلي في الكلية|2|
e|كل مما يلي يملك ظهارة مكعبة بسيطة ماعدا:|جريبات الدرق|قشرة المبيض|البريتوان|الأقنية الصفراوية|3|
e|الصحيح مما يلي:|الغضروف الزجاجي أكثر انتشاراً|يحوي السمحاق الداخلي على أوعية دموية|—|كل ما سبق صحيح|1|
e|الغدد المخاطية:|النوى قاعدية مسطحة|تظهر العنبات بوضوح بـ PAS|الحدود الخلوية واضحة|كل ما سبق صحيح|4|
e|Mucous glands best colorized by:|Alcian blue|Meoscarmin|PAS|ALL Above|4|`,his24:`m|glycocalyx:|إيجابي مع P.A.S.|الغلالة الخلوية.|يصنعه جهاز غولجي.|كل ما سبق صحيح.|4|
m|Bone formation can studied by:|Oxytetracyclin.|..|..|None of all above.|1|
m|توجد الشبكة السيتوبلازمية الحبيبية نامية في:|بانيات العظم.|الخلايا البينية في الخصية.|قشرة الكظر.|الجسم الأصفر.|1|
m|الكروماتين المتغاير heterochromatin:|لا يحوي جينات.|متكثف بشدة.|لا ينتسخ transcriptal silent.|كل ما سبق.|4|
m|من محاليل التثبيت كل ما يلي عدا:|ماء.|سائل بوان.|فورمول.|التجميد.|1|
m|أفضل ملوّن للألياف المرنة:|الأورسئين.|الهيماتوكسيلين أيوزين.|ثلاثي الكروم.|نترات الفضة.|1|
m|The ability of the cell to change its shape is called:|Irritability|Contractility|Conductivity|None of the above.|2|
m|مادة الإدماج في المجهر الإلكتروني (بالإنكليزي):|Araldite resin.|Paraffin.|كلاهما خطأ.|كلاهما صحيح.|1|
m|الريباسات الحرة:|تصنع البروتين الإفرازي.|تكثر في الخلايا الورمية.|تكثر في كريات الدم الناضجة.|كل ما سبق صحيح.|2|
c|الأرومات الليفية (اختر الخطأ):|من الخلايا المهاجرة في النسيج الضام.|ذات شبكة هيولية حبيبية متطورة.|تصنع ألياف الكولاجين.|أكثر الخلايا مشاهدة في النسيج الضام.|1|ملاحظة الفريق: قد يكون الخيار الأخير غير مؤكد، أو يُقصد به: النوى حويصلية كروية أو بيضوية.
e|العنبات المخاطية اختر الغلط:|نوى مسطحة قاعدية.|حدود خلوية غير واضحة.|إيجابية التفاعل بالـ PAS.|هيولى رغوية المظهر.|2|
e|تكون إفرازات العنبات المصلية للبنكرياس:|Merocrine فارزة.|Apocrine مفترزة.|Holocrine منفرزة.|كل ما سبق صحيح.|1|
e|أيّ مما يأتي مبطن بظهارة حرشفية بسيطة:|التامور.|الحالب.|أنابيب ملففة.|الجدار الحشوي لمحفظة بومان.|1|
e|الجسيمات الرابطة:|توجد في الغشاء القاعدي للخلايا.|في المناطق كثيرة الاحتكاك.|يشكل مناطق قاسية للربط الخلوي.|كل ما سبق صحيح.|4|
c|يتوضّع النسيج الضام الليفي الأبيض الكثيف وحيد الاتجاه في:|قرنية العين.|الأدمة الغائرة في الجلد.|أوتار العضلات.|كل ما سبق.|3|
c|Leptin is secreted by:|Fat cells.|Fibrocells|Hepatocytes|Cardiac cells|1|
c|الغضروف المفصلي:|لا يحوي أوعية دموية.|لا يحوي ألياف عصبية.|يتلقى تغذيته من السائل الزليلي.|كل ما سبق صحيح.|4|
c|الخلايا البدينة اختر الغلط:|تفرز السيروتونين موسع وعائي.|يحوي حبيبات ذوابة بالماء.|يفرز هيبارين كمانع تخثر.|تعتبر من الخلايا الأصلية في النسيج الضام.|1|
c|الكولاجين:|تتلون بالأزرق بالأيوزين.|تنحل بالماء المغلي.|فقير بالبرولين.|كل ما سبق صحيح.|2|
c|الشحم البني:|فقير بالمتقدرات.|نواة دائرية مركزية.|يوجد فيه قطرة شحمية واحدة كبيرة.|كل ما سبق غلط.|2|
c|كل ما يلي صح عن غضروف الهلالة في الركبة ما عدا:|مرن.|لا يحوي سمحاق.|يعالج بالتنظير.|الأكثر إصابة عند الرياضيين.|1|
c|الطبقة الداخلية لسمحاق الغضروف الزجاجي:|الطبقة المولدة للغضروف.|غني بالأوعية المغذية.|غني بالنسيج الضام الليفي الكثيف.|كل ما سبق صحيح.|1|
b|كل ما يلي من تأثير الهرمونات على تشكل العظم ما عدا:|الـ BMP1 له تأثير مهم في تشكيل العظم.|يعمل الكالسيتونين على خفض كلس الدم.|يعمل الـ PTH على رفع كلس الدم.|يعمل D3 على تثبيت الكلس على العظم.|1|
b|Osteocytes connect with each others by:|Canaliculi.|Havers canals.|Volkmann canals.|All of above.|1|
b|Multinuclear cell:|osteoblast.|osteoclast.|osteocyte.|non of above.|2|
c|الوحيدات:|تمتلك أرجل كاذبة للتحرك على بطانة الأوعية.|النواة غير مركزية.|تقوم بوظيفتها داخل النسيج الضام.|كل ما سبق صحيح.|4|
b|التعظم الغضروفي:|منطقة الراحة غضروف مرن.|تنقسم الخلايا في منطقة النضج.|الانقسام السريع للخلايا في منطقة التكاثر.|كل ما سبق خاطئ.|3|
d|الخلايا المصورية:|تنشأ من تمايز اللمفاويات T.|النواة طرفية التوضع.|يتوضع الكروماتين بشكل مبعثر داخل النواة.|كل ما سبق صحيح.|2|
d|الزمرة B+ يحوي:|المستضد A.|الراصة Anti-a.|كلاهما صح.|كلاهما غلط.|2|
d|كريات الدم الحمراء صغيرة القطر في:|فقر الدم الانحلالي.|نقص الحديد.|نقص B12.|كل ما سبق صح.|2|
d|عند فحص عينة مخبر يكون ضمن الحد الفيزيولوجي عند المرأة كل مما يلي ماعدا:|العدلات 35%.|خضاب الدم 13.5.|الصفيحات 300000.|هيماتوكريت 42%.|1|
d|أكثر البروتينات تواجدا بمصل الدم:|غلوبين ألفا.|الألبومين.|غلوبين بيتا.|غلوبين غاما.|2|
d|الخلايا الجذعية:|فعالية انقسام فتيلي قليلة.|لا تتجدد ذاتيا.|توجد بكثرة في نقي العظم.|كل ما سبق خاطئ.|1|
d|في النهايات الشعرية الوريدية:|يكون الضغط التناضحي منخفض نسبياً.|يكون الضغط المائي السكوني عالي نسبياً.|تعود السوائل للدم عبر جدار الشعيرات.|كل ما سبق صحيح.|3|
u|العضلات الهيكلية من النمط 1:|سريعة الانقباض.|تستمد طاقتها من أكسدة الحموض الفوسفورية للأحماض الدسمة.|فقيرة بالميوغلوبين.|كل ما سبق خطأ.|2|
u|الخلايا العقدية في القلب:|غنية باللييفات.|فقيرة بالغليكوجين.|محرومة من نبيبات T.|كل ما سبق صح.|3|
u|المغازل العضلية:|تتواجد في العضلات المخططة.|تحاط بمحفظة.|تمتلئ طبقتها المركزية السميكة بالنوى.|كل ما سبق صح.|4|
u|تحوي العضلات الملس كل ما يلي عدا:|تروبوميوزين.|تروبونين.|ميوزين.|أكتين.|2|
u|الميوزين يوجد في:|قرص A.|قرص I.|كلاهما صحيح.|كلاهما خاطئ.|1|
u|في حال حدوث احتشاء بالعضلة القلبية يتشكل:|نسيج ضام ليفي.|نسيج ضام مرن.|نسيج قلبي مخطط.|نسيج عضلي أملس.|1|
u|في القسيم العضلي كل ما يلي صحيح ما عدا:|القرص A لا يتقلص.|طول القسيم 2.5 ميكرومتر.|يوجد الخط Z في منتصف I.|يوجد في المنتصف قرص I وعلى جانبيه قرصا A.|4|
n|عصبونات غولجي II:|شبكية العين.|العقد الودية.|القرون المحركة في النخاع الشوكي.|كل ما سبق.|1|
n|اللبد العصبي يحوي:|استطالات خلايا دبقية.|استطالات خلايا نجمية.|استطالات محوارية وتغصنية للعصبونات.|كل ما سبق.|4|
n|جسيمات نيسل:|تنعدم بالمحوار.|توجد بالتغصنات.|توجد بكثرة في العصبونات المحركة الكبيرة.|كل ما سبق صحيح.|4|
n|الخاطئ في الفراغ تحت الجافي:|Subdural Space|يحوي سائل دماغي شوكي.|يتوضّع بين الأم الجافية والغشاء العنكبوتي.|يحوي سائل مخمد للصدمات.|2|
n|خلايا شوان اختر الغلط:|تحيط بمحاوير الجهاز العصبي المركزي.|مشتقة من الأديم الظاهر.|دور بلعمي.|ترميم الألياف التالفة.|1|
n|الفرق بين الخلايا الجبلية والليفية:|الجبلية هيولاها أكثر.|النجمية الليفية موجودة بالمادة السنجابية للمخ.|النجمية الجبلية استطالاتها أطول وأقل قطراً.|كل ما سبق صحيح.|1|
n|جهاز عصبي مستقل:|يتحلله الأستيل كولين عن طريق الكولين استيراز.|النوى نظيرة ودية في القسم العجزي.|الأستيل كولين ناقل في الألياف بعد العقدية لغير الودي.|كل ما سبق صحيح.|4|
n|الخلايا قليلة الاستطالات كل ما يلي عدا:|قليلة العدد.|تشكيل غمد النخاعين في الجهاز العصبي المركزي.|لها دور داعم.|لها دور مغذي.|1|
n|تتواجد العصبونات ثنائية القطب:|في شبكية العين.|ظهارة شمية للأنف.|عقد عصبية قوقعية.|كل ما سبق صحيح.|4|
n|يوجد في المحوار كل ما يلي عدا:|النبيبات واللييفات العصبية.|أجزاء من الشبكة السيتوبلازمية الملساء.|تجمعات ريباسات.|متقدرات متطاولة.|3|
g|يفرز هرمون النمو من:|خلايا أليفة البرتقالي.|خلايا دلتا.|خلايا بيتا.|كل ما سبق صحيح.|1|
g|داء غريفز (الخاطئة):|زيادة الوزن.|ارتفاع النبض.|عصبية زائدة.|جحوظ عينين.|1|
g|قصور الغدة الدريقية:|ينتج عن استئصال الغدة الدرقية أحياناً.|انخفاض كالسيوم الدم.|يحدث تكزز.|كل ما سبق صحيح.|4|
g|الخلايا الحمضة في جارات الدرق اختر الغلط:|تفرز PTH.|الخلايا الحمضة أكبر من الرئيسة.|لا توجد قبل سن 6-7.|النوى تتلون بشدة.|1|
g|الخلايا أليفة الكارمن:|لا توجد عند النساء غير الولودات والرجال.|تفرز البرولاكتين.|تزداد فعاليتها أثناء الحمل وبعد الولادة.|كل ما سبق صحيح.|4|
g|All of these are correct about pheochromocytoma except:|Sometimes bilateral.|Arise in adrenal cortical cells.|Hyperglycemia.|Hypertension.|2|
g|توجد العنبات المصلية:|غدة نكفية.|غدة تحت الفك.|غدة تحت اللسان.|كل ما سبق صحيح.|4|
g|القسم الأكبر من النخامة:|الفص الأمامي.|الحدبي.|النخامة العصبية.|المتوسط.|1|
g|الشريان الكظري الأوسط ينشأ من:|الأبهر|الكلوي|الجذع الزلاقي.|المساريقي العلوي.|1|
g|الغدة الدرقية اختر الغلط:|ظهارة الجريبات مطبقة مكعبة.|الخلايا المجاورة تفرز الكالسيتونين.|يمكن علاج القصور الولادي بالتيروكسين.|التيروغلوبين إيجابي التفاعل بطريقة PAS.|1|
r|الغشاء السمعي:|غشاء هلامي ليفي.|خال من الخلايا.|غني بالكولاجين.|كل ما سبق.|4|
r|كل ما يلي يوجد بالطبقة النووية الخارجية عدا:|خلايا العصي.|خلايا المخاريط.|الخلايا الأفقية.|خلايا ثنائية القطب.|4|ملاحظة الفريق: السؤال خلافي.
r|الأعضاء الملحقة بالعين:|عنبات الدمع مخاطية.|انسداد القناة الدمعية الأنفية يؤدي لالتهاب ملتحمة.|الملتحمة مبطنة بظهارة عمودية بسيطة مع خلايا كأسية.|كل ما سبق صحيح.|2|
r|كل ما يلي عن الحفيرة صحيح ما عدا:|تكون الشبكية رقيقة.|تقدم أفضل حدة إبصار.|تحوي مخاريط أكثر من العصي.|تتوضع العصبونات ثنائية القطب والعقدية على محيطها.|3|
r|جسيم مايسنر اختر الغلط:|أكبر الجسيمات الحسية.|إحساس باللمس.|أكثر الجسيمات تواجداً.|يوجد في الطبقة الحليمية للأدمة.|1|
r|كل ما يلي صحيح في العدسة ما عدا:|تتثبت بواسطة نطيقة زين.|تشتق ألياف العدسة من الظهارة تحت المحفظة.|تحيط الظهارة بكامل العدسة.|تفقد مرونتها مع التقدم بالعمر.|3|
r|عضو كورتي (الخطأ):|في اللمف الباطن.|موجود في السقالة المتوسطة.|خلايا حسية داخلية أكثر من الخارجية.|الوعائية الخطية في الجدار الجانبي للسقالة المتوسطة.|3|
r|إن لون العين يختلف من شخص لآخر بسبب اختلاف لون:|القزحية.|القرنية.|جسم هدبي.|كل ما سبق.|1|
r|اللمف المحيطي:|تركيز منخفض من الصوديوم.|تركيز مرتفع من البوتاسيوم.|تركيز بروتين منخفض.|كل ما سبق.|3|`};XS.his25=[["", "كل الأقسام"], ["m", "المدخل"], ["c", "النسيج الضام"], ["e", "النسيج الظهاري"], ["b", "النسيج العظمي"], ["d", "النسيج الدموي"], ["u", "النسيج العضلي"], ["n", "النسيج العصبي"], ["g", "النسيج الغدي"], ["r", "المستقبلات"]];XS.his24=[["", "كل الأقسام"], ["m", "المدخل"], ["c", "النسيج الضام"], ["e", "النسيج الظهاري"], ["b", "النسيج العظمي"], ["d", "النسيج الدموي"], ["u", "النسيج العضلي"], ["n", "النسيج العصبي"], ["g", "النسيج الغدي"], ["r", "المستقبلات"]];CO.his25={y:"2025",t:"علم الأنسجة العام",c:"",n:"دورة علم الأنسجة 2025"};CO.his24={y:"2024",t:"علم الأنسجة العام",c:"",n:"دورة علم الأنسجة 2024"};XS.bio25=[["", "كل الأقسام"], ["c1", "السكريات"], ["c2", "الحموض الأمينية والبروتينات"], ["c3", "الهيموغلوبين والميوغلوبين"], ["c4", "الشحوم"], ["c5", "الإنزيمات"], ["c6", "كيمياء النسج"], ["c7", "الماء وpH"], ["c8", "الأغشية"], ["c9", "النكليوتيدات والحموض النووية"], ["c10", "تضاعف وتنظيم المادة الوراثية"], ["c11", "التعبير الجيني"]];CO.bio25={y:"2025",t:"الكيمياء الحيوية والبيولوجيا الجزيئية",c:"",n:"دورة الكيمياء الحيوية 2025"};SUBJ.find(s=>s.n==="الكيمياء الحيوية").c.push("bio25");XS.bio24=[["", "كل الأقسام"], ["e1", "السكريات"], ["e2", "الشحوم"], ["e3", "البروتينات والحموض الأمينية والهيموغلوبين"], ["e4", "الإنزيمات"], ["e5", "النسج والأغشية"], ["e6", "النكليوتيدات والحموض النووية"], ["e7", "الماء والتوازن الحمضي القاعدي"], ["e8", "تخليق البروتين والانتساخ وتحويره"], ["e9", "تعضي الدنا"]];CO.bio24={y:"2024",t:"الكيمياء الحيوية والبيولوجيا الجزيئية",c:"",n:"دورة الكيمياء الحيوية 2024"};SUBJ.find(s=>s.n==="الكيمياء الحيوية").c.push("bio24");var IMG24={bio240:"images/img15.jpg",bio241:"images/img16.jpg"};
Object.keys(NQ3).forEach(k=>NQ3[k].split("\n").forEach((l,i)=>{const p=l.split("|"),ok=j=>j>=4&&/^[1-4]$/.test(p[j])&&+p[j]<=j-2;let j=p.length-2;if(!ok(j))j--;const o=p.slice(2,j),sn=(XS[k].find(z=>z[0]===p[0])||[])[1]||"";xq.push({id:k+i,k,s:p[0],q:p[1],o,a:o[p[j]-1],e:p[j+1]||"",h:[],src:CO[k].n+" – "+sn+" – سؤال "+(i+1)})}));
}catch(__e){__lerr(__e)}
/* اختيار عدة أقسام معاً */
try{var selX=()=>{const v=S.xf[window.exs];return Array.isArray(v)?v:(v?[v]:[])};
}catch(__e){__lerr(__e)}
function chips(){const c=$("exc"),sel=selX(),k=window.exs;c.innerHTML="";XS[k].forEach(([v,n])=>{const L=xq.filter(x=>x.k===k&&(!v||x.s===v)).length,b=document.createElement("button");b.className="chip"+((!v&&!sel.length)||(v&&sel.includes(v))?" on":"");b.innerHTML=esc(n)+' <i>'+L+'</i>';b.onclick=()=>{let s=selX().slice();if(!v)s=[];else s=s.includes(v)?s.filter(z=>z!==v):s.concat(v);S.xf[k]=s;save();chips();exhome()};c.appendChild(b)});const h=document.createElement("div");h.className="l";h.style.cssText="width:100%;margin-top:4px";h.textContent="اختر قسماً واحداً لدراسته وحده، أو عدة أقسام معاً.";c.appendChild(h)}
/* العملي */
try{var HIMG2={"nk": ["images/img17.jpg", "images/img18.jpg"], "sm": ["images/img19.jpg", "images/img20.jpg"], "sl": ["images/img21.jpg", "images/img22.jpg"]};
}catch(__e){__lerr(__e)}try{Object.assign(HIMG,HIMG2);
}catch(__e){__lerr(__e)}
try{[["nk","الغدة النكفية"],["sm","الغدة تحت الفك السفلي"],["sl","الغدة تحت اللسان"]].forEach(([k,n])=>{HO.push([k,n]);$("ho").add(new Option(n,k))});
}catch(__e){__lerr(__e)}
try{Object.assign(HEXP,{nk:"النكفية غدة مصلية صرفة: عنيبات مصلية (لمعة ضيقة، أنوية كروية قريبة من القاعدة)، قنوات إفراغية مخططة بظهارة مكعبة بسيطة، وخلايا شحمية بين الفصيصات. لا توجد عنيبات مخاطية.",sm:"تحت الفك غدة مختلطة: عنيبات مصلية هي الغالبة (لمعة ضيقة)، وعنيبات مخاطية (لمعة واسعة، نواة عصوية قاعدية)، وأهلة جيانوزي، وقنوات إفراغية مخططة بظهارة مكعبة بسيطة. إذا لم تظهر المخاطية في المحضر يمكن أن تكون نكفية.",sl:"تحت اللسان غدة مختلطة يغلب عليها المخاطي: عنيبات مخاطية هي الغالبة (لمعة واسعة، نواة عصوية قاعدية)، وأهلة جيانوزي، وقنوات إفراغية."});
}catch(__e){__lerr(__e)}
try{var HQ2=`nk|F|مقطع في غدة نكفية: نشاهد عنيبات ____ ذات لمعة ضيقة وأنوية كروية قريبة من القاعدة.|مصلية
nk|F|مقطع في غدة نكفية: قنوات إفراغية ____ بظهارة مكعبة بسيطة.|مخططة
nk|F|مقطع في غدة نكفية: نشاهد أيضاً خلايا ____ بين الفصيصات.|شحمية
nk|M|ما نوع العنيبات في الغدة النكفية؟|مصلية|مخاطية|مختلطة|كأسية
nk|M|ما الظهارة التي تبطّن القنوات الإفراغية المخططة؟|مكعبة بسيطة|حرشفية بسيطة|عمودية مطبقة|حرشفية مطبقة
nk|M|ما الذي يميز لمعة العنيبة المصلية؟|ضيقة|واسعة|غائبة|مملوءة بالشحم
nk|M|أين تتوضع أنوية العنيبات المصلية؟|كروية قريبة من القاعدة|عصوية قاعدية|مركزية مضغوطة|محيطية ملتصقة بالغشاء
sm|F|مقطع في غدة تحت الفك (مختلطة): نشاهد عنيبات مصلية وهي ____ (لمعة ضيقة).|الغالبة
sm|F|مقطع في غدة تحت الفك: نشاهد عنيبات ____ ذات لمعة واسعة ونواة عصوية قاعدية.|مخاطية
sm|F|مقطع في غدة تحت الفك: نشاهد أهلة ____.|جيانوزي
sm|F|مقطع في غدة تحت الفك: قنوات إفراغية مخططة بظهارة ____ بسيطة.|مكعبة
sm|M|ما الذي يميز الغدة تحت الفك عن النكفية؟|وجود عنيبات مخاطية وأهلة جيانوزي|وجود الخلايا الشحمية|غياب القنوات الإفراغية|وجود عنيبات مصلية فقط
sm|M|أي نوع من العنيبات يكون غالباً في الغدة تحت الفك؟|المصلية|المخاطية|الكأسية|الدهنية
sm|M|أين تتوضع الأهلة الجيانوزية؟|فوق العنيبات المخاطية|في القنوات الإفراغية|في النسيج الشحمي|داخل الأوعية الدموية
sl|F|مقطع في غدة تحت اللسان (مختلطة): نشاهد عنيبات ____ وهي الغالبة (لمعة واسعة).|مخاطية
sl|F|مقطع في غدة تحت اللسان: نواة العنيبة المخاطية ____ قاعدية.|عصوية
sl|F|مقطع في غدة تحت اللسان: نشاهد أهلة ____.|جيانوزي
sl|M|ما نوع العنيبات الغالبة في الغدة تحت اللسان؟|مخاطية|مصلية|كأسية|شحمية
sl|M|ما الفرق بين تحت اللسان وتحت الفك؟|الغلبة للمخاطية في تحت اللسان|الغلبة للمصلية في تحت اللسان|تحت اللسان مصلية صرفة|لا فرق
sl|M|ما شكل نواة العنبة المخاطية؟|عصوية قاعدية|كروية قاعدية|مركزية|غير موجودة`;
}catch(__e){__lerr(__e)}
try{HQ2.split("\n").forEach((l,i)=>{const p=l.split("|");hq.push({id:"n"+i,o:p[0],t:p[1],q:p[2],a:p[3],d:p.slice(4)})});
}catch(__e){__lerr(__e)}
try{HO.filter(x=>["nk","sm","sl"].includes(x[0])).forEach(([k,n])=>hq.push({id:"i"+k,o:k,t:"I",q:"أي محضر هذا؟",a:n,d:shuf(HO.filter(x=>x[0]!==k).map(x=>x[1])).slice(0,3)}));
}catch(__e){__lerr(__e)}
try{var HIMG3={"tr": ["images/img23.jpg", "images/img24.jpg", "images/img25.jpg"], "sk": ["images/img26.jpg", "images/img27.jpg"], "es": ["images/img28.jpg", "images/img29.jpg", "images/img30.jpg"], "co": ["images/img31.jpg", "images/img32.jpg"], "bl": ["images/img33.jpg", "images/img34.jpg", "images/img35.jpg"], "ur": ["images/img36.jpg", "images/img37.jpg", "images/img38.jpg"], "te": ["images/img39.jpg", "images/img40.jpg", "images/img41.jpg"]};Object.assign(HIMG,HIMG3);
}catch(__e){__lerr(__e)}
try{[["tr","الرغامى"],["sk","الجلد"],["es","المريء"],["co","القرنية"],["bl","المثانة"],["ur","الحالب"],["te","الخصية"]].forEach(([k,n])=>HO.push([k,n]));
var ORD=["kc","km","vc","fb","gb","si","th","tr","sk","es","co","bl","ur","te","nk","sm","sl"];HO.sort((a,b)=>ORD.indexOf(a[0])-ORD.indexOf(b[0]));
var hsel=$("ho"),hcurv=(S.hf&&S.hf.o)||"";hsel.innerHTML="";hsel.add(new Option("كل المحضرات",""));HO.forEach(([k,n])=>hsel.add(new Option(n,k)));hsel.value=hcurv;
}catch(__e){__lerr(__e)}
try{Object.assign(HEXP,{"tr": "الرغامى: ظهارة عمودية مطبقة كاذبة مهدبة مع خلايا كأسية، وغضاريف زجاجية على شكل الحرف C وعضلة رغامية.", "sk": "الجلد: ظهارة حرشفية مطبقة متقرنة (حليمية)؛ طبقة الكيراتين تحمي الجلد والأنسجة الكامنة من الحرارة والميكروبات والمواد الكيميائية.", "es": "المريء: ظهارة حرشفية مطبقة غير متقرنة، وهي الشيء الوحيد المطلوب في هذا المحضر.", "co": "القرنية: ظهارة حرشفية مطبقة غير متقرنة فوق نسيج ضام كثيف ثنائي الاتجاه.", "bl": "المثانة: ظهارة بولية انتقالية (مطبقة) تتحول بين الحرشفية المطبقة والمكعبة المطبقة حسب امتلاء المثانة، وسطحها خلايا مظلية. وبهذا التكبير قد لا يُفرَّق بين المثانة والحالب، فاكتفِ بذكر نوع النسيج.", "ur": "الحالب: ظهارة بولية انتقالية مثل المثانة، لكن ظهارة المثانة أسمك. وبهذا التكبير قد لا يُفرَّق بين الحالب والمثانة، فاكتفِ بذكر نوع النسيج.", "te": "الخصية: نبيبات منوية بينها خلايا لايديغ، وفي النبيب خلايا سرتولي وظهارة منوية مطبقة غير مميزة أثناء مراحل تشكل النطاف."});Object.assign(HSRC,{"tr": "ملف النسج – الجلسة الثانية: محضر الرغامى (ص.5–14)، الكتابة الامتحانية ص.12", "sk": "ملف النسج – الجلسة الثانية: محضر الجلد (ص.15)", "es": "ملف النسج – الجلسة الثانية: محضر المريء (ص.16–23)، الكتابة الامتحانية ص.22", "co": "ملف النسج – الجلسة الثانية: محضر القرنية (ص.24–25)", "bl": "ملف النسج – الجلسة الثانية: محضر المثانة (ص.27–34)، الكتابة الامتحانية ص.31", "ur": "ملف النسج – الجلسة الثانية: محضر الحالب (ص.35–43)، الكتابة الامتحانية ص.41", "te": "ملف النسج – الجلسة الثانية: محضر الخصية (ص.44–51)، الكتابة الامتحانية ص.49", "nk": "ملف النسج – الجلسة الثالثة: الظهارة الغدية (الغدة النكفية)", "sm": "ملف النسج – الجلسة الثالثة: الظهارة الغدية (الغدة تحت الفك السفلي)", "sl": "ملف النسج – الجلسة الثالثة: الظهارة الغدية (الغدة تحت اللسان)"});
}catch(__e){__lerr(__e)}
try{var HQ3=`tr|F|مقطع في الرغامى: يظهر فيه نسيج ظهاري عمودي مطبق ____ مهدب.|كاذب
tr|F|مقطع في الرغامى: ظهارة عمودية مطبقة كاذبة مهدبة ونشاهد خلايا ____.|كأسية
tr|M|ما نوع الظهارة في الرغامى؟|عمودية مطبقة كاذبة مهدبة|حرشفية مطبقة متقرنة|حرشفية مطبقة غير متقرنة|بولية انتقالية
tr|M|أي غضروف يدعم جدار الرغامى؟|زجاجي|مرن|ليفي|لا يوجد غضروف
sk|F|مقطع في الجلد: نسيج ظهاري حرشفي مطبق ____.|متقرن
sk|F|في ظهارة الجلد يحمي ____ الجلد والأنسجة الكامنة من الحرارة والميكروبات والمواد الكيميائية.|الكيراتين
sk|M|ما نوع الظهارة في الجلد؟|حرشفية مطبقة متقرنة|حرشفية مطبقة غير متقرنة|عمودية مطبقة كاذبة مهدبة|بولية انتقالية
sk|M|ما الذي يحمي الجلد والأنسجة الكامنة من الحرارة والميكروبات والمواد الكيميائية؟|الكيراتين|الأهداب|الخلايا الكأسية|الطبقة العضلية
es|F|مقطع في المريء: يظهر فيه نسيج ظهاري حرشفي مطبق ____ متقرن.|غير
es|F|مقطع في المريء: ظهارة حرشفية ____ غير متقرنة.|مطبقة
es|M|ما نوع الظهارة في المريء؟|حرشفية مطبقة غير متقرنة|حرشفية مطبقة متقرنة|عمودية مطبقة كاذبة مهدبة|عمودية بسيطة
es|M|ما الفرق بين ظهارة المريء وظهارة الجلد؟|ظهارة المريء غير متقرنة|ظهارة المريء متقرنة|ظهارة المريء مهدبة|ظهارة المريء بسيطة
co|F|مقطع في القرنية: ظهارة حرشفية مطبقة ____ متقرنة.|غير
co|M|ما نوع الظهارة في القرنية؟|حرشفية مطبقة غير متقرنة|حرشفية مطبقة متقرنة|مكعبة بسيطة|عمودية مطبقة كاذبة
bl|F|مقطع في المثانة: يظهر فيه نسيج ظهاري مطبق بولي ____.|انتقالي
bl|F|تسمى الظهارة البولية انتقالية لأنها تتحول بين الحرشفية المطبقة و____ المطبقة حسب الضغط.|المكعبة
bl|M|ما نوع الظهارة في المثانة؟|مطبقة بولية انتقالية|حرشفية مطبقة متقرنة|عمودية بسيطة مهدبة|مكعبة بسيطة
bl|M|ما الخلايا السطحية الكبيرة في الظهارة البولية في حالة الراحة؟|الخلايا المظلية|الخلايا الكأسية|الخلايا الشائكة|الخلايا البينية
bl|M|ما الفرق بين ظهارة المثانة وظهارة الحالب؟|ظهارة المثانة أسمك|ظهارة الحالب أسمك|ظهارة الحالب متقرنة|لا توجد ظهارة في الحالب
ur|F|مقطع في الحالب: يظهر فيه نسيج ظهاري مطبق بولي ____.|انتقالي
ur|F|ظهارة الحالب مثل ظهارة المثانة لكن ظهارة المثانة ____.|أسمك
ur|M|ما نوع الظهارة في الحالب؟|مطبقة بولية انتقالية|حرشفية بسيطة|مكعبة بسيطة|حرشفية مطبقة متقرنة
te|F|مقطع في الخصية: ظهارة مطبقة ____ غير مميزة أثناء مراحل تشكل النطاف.|منوية
te|F|في الخصية نشاهد النبيبات ____ وبينها خلايا لايديغ.|المنوية
te|M|ما الخلايا الموجودة في النسيج الخلالي بين النبيبات المنوية؟|خلايا لايديغ|خلايا سرتولي|الخلايا المظلية|الخلايا الكأسية
te|M|ما الخلايا الداعمة داخل النبيب المنوي؟|خلايا سرتولي|خلايا لايديغ|الخلايا الكأسية|الخلايا المظلية`;
HQ3.split("\n").forEach((l,i)=>{const p=l.split("|");hq.push({id:"s2q"+i,o:p[0],t:p[1],q:p[2],a:p[3],d:p.slice(4)})});
}catch(__e){__lerr(__e)}
try{HO.filter(x=>["tr","sk","es","co","bl","ur","te"].includes(x[0])).forEach(([k,n])=>hq.push({id:"i"+k,o:k,t:"I",q:"أي محضر هذا؟",a:n,d:shuf(HO.filter(x=>x[0]!==k).map(x=>x[1])).slice(0,3)}));
}catch(__e){__lerr(__e)}
/* الكتابة الامتحانية: جواب كامل لكل المحضرات */
try{var WTXT={"kc": "مقطع في قشر كلية: نسيج ظهاري حرشفي بسيط في الوريقة الجدارية لمحفظة بومان، ونسيج ظهاري مكعب بسيط في النبيبات الملففة الدانية والقاصية.", "km": "مقطع في لب كلية: ظهارة عمودية بسيطة في القناة الجامعة، وحرشفية بسيطة في عرى هنلي، ومكعبة بسيطة في القسم النازل أو الصاعد للنبيب الملفف.", "vc": "مقطع في وريد أجوف: يظهر فيه نسيج ظهاري حرشفي بسيط.", "fb": "مقطع في نفير فالوب: يظهر فيه نسيج ظهاري عمودي بسيط مهدب.", "gb": "مقطع في المرارة: ظهارة عمودية بسيطة غير مهدبة.", "si": "مقطع في الأمعاء الدقيقة: نسيج ظهاري عمودي بسيط ذو طبق مخطط ونشاهد خلايا كأسية.", "th": "مقطع في الغدة الدرقية: نسيج ظهاري مكعب بسيط، جريبات مليئة بالغراء ونشاهد أيضًا خلايا C.", "tr": "مقطع في الرغامى: يظهر فيه نسيج ظهاري عمودي مطبق كاذب مهدب ونشاهد خلايا كأسية.", "sk": "مقطع في الجلد: يظهر فيه نسيج ظهاري حرشفي مطبق متقرن.", "es": "مقطع في المريء: يظهر فيه نسيج ظهاري حرشفي مطبق غير متقرن.", "co": "مقطع في القرنية: يظهر فيه نسيج ظهاري حرشفي مطبق غير متقرن.", "bl": "مقطع في المثانة: يظهر فيه نسيج ظهاري مطبق بولي انتقالي.", "ur": "مقطع في الحالب: يظهر فيه نسيج ظهاري مطبق بولي انتقالي.", "te": "مقطع في الخصية: يظهر فيه ظهارة مطبقة منوية غير مميزة أثناء مراحل تشكل النطاف.", "nk": "مقطع في غدة نكفية: نشاهد عنيبات مصلية ذات لمعة ضيقة وأنوية كروية قريبة من القاعدة، وقنوات إفراغية مخططة بظهارة مكعبة بسيطة، وخلايا شحمية بين الفصيصات.", "sm": "مقطع في غدة تحت الفك (مختلطة): نشاهد عنيبات مصلية وهي الغالبة (لمعة ضيقة)، وعنيبات مخاطية ذات لمعة واسعة ونواة عصوية قاعدية، وأهلة جيانوزي، وقنوات إفراغية مخططة بظهارة مكعبة بسيطة.", "sl": "مقطع في غدة تحت اللسان (مختلطة): نشاهد عنيبات مخاطية وهي الغالبة (لمعة واسعة) ونواتها عصوية قاعدية، ونشاهد أهلة جيانوزي."},WKW={"kc": [["حرشفي", "حرشف"], ["مكعب"], ["بسيط"], ["بومان"], ["نبيب"]], "km": [["عمودي", "عمود"], ["القناة الجامعة", "جامع"], ["حرشفي", "حرشف"], ["عرى هنلي", "هنل"], ["مكعب"]], "vc": [["حرشفي", "حرشف"], ["بسيط"]], "fb": [["عمودي", "عمود"], ["بسيط"], ["مهدب", "اهداب", "هدب"]], "gb": [["عمودي", "عمود"], ["بسيط"], ["غير مهدب", "بدون اهداب", "بلا اهداب", "لا اهداب"]], "si": [["عمودي", "عمود"], ["بسيط"], ["طبق مخطط", "زغاب"], ["كأسية", "كاس"]], "th": [["مكعب"], ["بسيط"], ["جريب"], ["الغراء", "غراء", "غرا"], ["C", "c"]], "tr": [["عمودي", "عمود"], ["مطبق"], ["كاذب"], ["مهدب", "اهداب"], ["كأسية", "كاس"]], "sk": [["حرشفي", "حرشف"], ["مطبق"], ["متقرن"], ["!غير متقرن"]], "es": [["حرشفي", "حرشف"], ["مطبق"], ["غير متقرن", "لا متقرن", "لا قرني"]], "co": [["حرشفي", "حرشف"], ["مطبق"], ["غير متقرن", "لا متقرن", "لا قرني"]], "bl": [["مطبق"], ["بولي"], ["انتقالي", "انتقال"]], "ur": [["مطبق"], ["بولي"], ["انتقالي", "انتقال"]], "te": [["مطبق"], ["منوي"], ["غير مميز", "غير متمايز"], ["النطاف", "نطاف"]], "nk": [["نكفي", "نكف"], ["مصلي"], ["ضيق"], ["قنوات", "قنو"], ["مخطط"], ["شحم"]], "sm": [["تحت الفك"], ["مختلط"], ["مصلي"], ["مخاطي"], ["جيانوزي", "اهله", "هلال"]], "sl": [["تحت اللسان"], ["مختلط"], ["مخاطي"], ["جيانوزي", "اهله", "هلال"]]};
function wNorm(s){return String(s||"").toLowerCase().replace(/[\u064b-\u0652\u0640\u0670]/g,"").replace(/[إأآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ئ/g,"ي").replace(/ؤ/g,"و").replace(/ة/g,"ه").replace(/[^\u0621-\u064aa-z0-9\s]/g," ").split(/\s+/).filter(Boolean).map(w=>w.length>3&&w.indexOf("ال")===0?w.slice(2):w).join(" ")}
function wCheck(v,kw){const t=" "+wNorm(v)+" ",miss=[];(kw||[]).forEach(g=>{if(g[0].charAt(0)==="!"){if(t.indexOf(wNorm(g[0].slice(1)))>-1)miss.push("«"+g[0].slice(1)+"» غير صحيحة هنا");return}if(!g.some(k=>t.indexOf(wNorm(k))>-1))miss.push(g[0])});return{ok:!miss.length,miss:miss}}
HO.forEach(([k])=>{if(WTXT[k])hq.push({id:"w"+k,o:k,t:"W",q:"اكتب الكتابة الامتحانية لهذا المحضر كاملة (كما تكتبها في الامتحان)",a:WTXT[k],d:[],kw:WKW[k]})});
HM.push(["W","اكتب الكتابة الامتحانية (جواب كامل)"]);$("hm").add(new Option("اكتب الكتابة الامتحانية (جواب كامل)","W"));$("hm").value=(S.hf&&S.hf.m)||"";
}catch(__e){__lerr(__e)}
try{var HLEC=[{id:"j1",n:"الجلسة الأولى – الظهارة البسيطة",o:["kc","km","vc","fb","gb","si","th"]},{id:"j2",n:"الجلسة الثانية – الظهارة المطبقة",o:["tr","sk","es","co","bl","ur","te"]},{id:"j3",n:"الجلسة الثالثة – الظهارة الغدية",o:["nk","sm","sl"]}];
}catch(__e){__lerr(__e)}
try{S.hlec=S.hlec||[];
}catch(__e){__lerr(__e)}
function hLecOk(x){if(!S.hlec||!S.hlec.length)return true;return HLEC.some(l=>S.hlec.includes(l.id)&&l.o.includes(x.o))}
function hlecDraw(){const c=$("hlc");c.innerHTML="";[{id:"",n:"كل المحاضرات"}].concat(HLEC).forEach(l=>{const b=document.createElement("button");b.className="chip"+((!l.id&&!S.hlec.length)||S.hlec.includes(l.id)?" on":"");b.textContent=l.n;b.onclick=()=>{S.hlec=!l.id?[]:S.hlec.includes(l.id)?S.hlec.filter(z=>z!==l.id):S.hlec.concat(l.id);S.hf.o="";$("ho").value="";save();hlecDraw();hhome()};c.appendChild(b)})}
try{hlecDraw();
}catch(__e){__lerr(__e)}try{hhome();
}catch(__e){__lerr(__e)}
try{$("hall").onclick=()=>{const L=shuf(hl().slice());if(!L.length)return;hQ=L.map(x=>({x,tries:0}));hst={k:0,w:0};window.hmode=1;$("quit").onclick=()=>{save();show("hist")};show("sess");hnext()};
}catch(__e){__lerr(__e)}



try{var NOTES=[
["علم النفس – مدخل (محاضرة 1)","كتاب علم النفس السلوكي – د. مهند إبراهيم، ص2–30",[
["التعريفات الثلاثة","1) دراسة الحياة النفسية (أفكار، مشاعر، ذكريات)؛ 2) دراسة السلوك الظاهر (أفعال وأقوال)؛ 3) دراسة نشاط الإنسان وهو يتفاعل مع بيئته ويتكيف لها. التعريفات متكاملة لا متناقضة."],
["أوجه النشاط","حركي لفظي = موضوعي (يُلاحَظ من الآخرين). عقلي ووجداني = ذاتي (لا يلاحظه إلا صاحبه). لا فصل بين النفسي والجسمي: الإنسان وحدة متكاملة (أرسطو)."],
["الأهداف الثلاثة","فهم السلوك وتفسيره ← التنبؤ به ← ضبطه والتحكم فيه بتعديله وتحسينه."],
["التكيف","تغيير السلوك ليلائم الظروف، أو تغيير البيئة، أو إيجاد حل وسط. النجاح = توافق، والفشل = سوء توافق (مهني، أسري، اجتماعي)."],
["البيئة","واقعية (كما هي فعلاً) مقابل سيكولوجية/المجال (كما يدركها الفرد). المنبه: عامل خارجي أو داخلي يثير النشاط. الموقف: مجموع المنبهات. الاستجابة: كل نشاط يثيره منبه."],
["التطور التاريخي","فلسفة (أفلاطون: الأفكار مستقلة؛ أرسطو: النفس وظائف الجسم؛ ديكارت: العقل والجسم شيئان) ← المدرسة الترابطية (لوك، هيوم، ميل، سبنسر) ← فونت 1879 أول معمل تجريبي (ليبزيج) ← داروين (الغرائز والفروق الفردية) ← فرويد (اللاشعور) ← علم السلوك."],
["الفروع النظرية","عام (أساس الكل)، فارق (الفروق بين الأفراد)، ارتقائي (مراحل النمو)، اجتماعي، شواذ، حيوان، مقارن."],
["الفروع التطبيقية","تربوي، صناعي، تجاري، جنائي، قضائي، حربي، إكلينيكي (تشخيص وعلاج الاضطرابات الخفيفة)."],
["خصائص علم النفس الحديث","يدرس السلوك بمنهج العلوم الطبيعية (ملاحظة منظمة وتجارب) – لا يبحث في ماهية النفس (فلسفة) – لا علاقة له بتحضير الأرواح والتخاطر – لا يدّعي قراءة الشخصية من الوجه – له تطبيقات عملية."]]],
["التعلم الشرطي – بافلوف","الكتاب ص31–40",[
["الفكرة","اقتران مثير طبيعي (الطعام) بمثير صناعي (الجرس) فيكتسب الصناعي قوة الطبيعي ويثير الاستجابة (لعاب). يُسمّى الإشراط أو الفعل المنعكس الشرطي."],
["شروط الاكتساب","اقتران زمني مباشر (أكثر من 30 ثانية لا يحدث) – تكرار (قد يبلغ 100 مرة) – حيوان جائع يقظ بصحة جيدة – عدم وجود مشتتات."],
["خاصيتا الاستجابة الشرطية","1) لا علاقة منطقية بينها وبين المثير الشرطي. 2) غير شعورية: لا تحتاج تذكراً أو تفكيراً."],
["1) المرة الواحدة","قد تتكون الاستجابة من مرة واحدة إذا اقترنت بانفعال شديد (لدغة ثعبان، حريق)."],
["2) التدعيم","تقوية الرابطة بتكرار اقتران الشرطي بالطبيعي. الإثابة تسبق الاستجابة هنا (الطعام مكافأة)."],
["3) الانطفاء","تكرار الشرطي دون الطبيعي ← تضعف الاستجابة حتى تزول. هو تعلّم الكف وليس نسياناً (النسيان بالترك، لا اقتران فيه)."],
["4) التعميم","تُثار الاستجابة بمثيرات تشبه الأصلي؛ كلما زاد التشابه زادت القوة (من لدغته أفعى يخاف الحبل)."],
["5) التمييز","تدعيم مثير وعدم تدعيم المشابه له ← يستجيب لأحدهما فقط (نغمة 1000 مقابل 800)."],
["6) الاستتباع","مثير شرطي يسبق مباشرة مثيراً آخر ينتقل أثره إليه: رتبة ثانية ثم ثالثة (تحذير ← عصا)."],
["الاستئصال الشرطي (علاج)","يُعرض المخيف تكراراً في ظروف آمنة دون أذى، فيتضاءل الخوف تدريجياً ويزول."]]],
["الإشراط الإجرائي – سكنر","الكتاب ص41–49",[
["الفكرة","الكائن يفعل شيئاً ← تأتي نتيجة (تعزيز) ← يتكرر السلوك أو يضعف. التعزيز يأتي بعد السلوك. النتيجة تُغيّر السلوك، لا المثير."],
["السلوك الاستجابي","يصدر استجابة لمثير معروف (إغماض العين، سيلان اللعاب)."],
["السلوك الإجرائي","ينبثق من الكائن ولا نعرف المنبه الذي سبّبه؛ إجراءات يقوم بها على البيئة (ضغط الرافعة)."],
["تجارب","صندوق سكنر: الفأر يضغط الرافعة ← كرة طعام. الحمامة ترفع رأسها فوق خط ← حبّة."],
["التعزيز الموجب","إضافة شيء سار (حلوى، استحسان) ← يقوي السلوك."],
["التعزيز السالب","إزالة منفّر عند ظهور السلوك المطلوب ← يقوي السلوك (تقوية، وليس عقاباً)."],
["العقاب","مثير منفّر أو حرمان عند سلوك غير مرغوب ← يكفّ السلوك ويقمعه فقط؛ تأثيره مؤقت ولا يعلّم بديلاً."],
["المعزز الأولي والثانوي","أولي: بيولوجي (طعام، ماء، دفء، ألم). ثانوي/شرطي: اكتسب قيمته بالاقتران بأولي (المال، الاهتمام، الاستحسان)."],
["نتائج سكنر","خطوات تعلّم صغيرة – مكافأة منتظمة – التعزيز فور الاستجابة الصحيحة – فرصة لاكتشاف التمايز. التعلم يتأثر بعاملي التعزيز والانطفاء."]]],
["النظرية المعرفية الانفعالية ABC – إليس","الكتاب ص50–56 + شرح محاضرة 2",[
["الفكرة","المشكلة في تفكيرنا بالأحداث وليس في الأحداث نفسها؛ التفكير السلبي واللاعقلاني هو الذي يسبب الاضطراب. غيّر الحوار الداخلي تتغير المشاعر والسلوك."],
["A","Activating Experience: الحدث الخارجي المنشّط (رسوب، وفاة، طلاق، صديق لم يسلّم عليك)."],
["B","Belief system: نظام المعتقدات، أفكارك وتفسيرك للحدث."],
["C","Consequences: النتائج الانفعالية والسلوكية الناتجة عن B (وليس عن A)."],
["أهداف الإرشاد","تحديد الأفكار اللاعقلانية – مساعدة المسترشد على مجابهتها – تقبّل الذات والتفكير بعقلانية – اكتساب أساليب فعالة."],
["الفنيات","سلوكية (تعزيز، تحصين تدريجي) – معرفية (تغيير الأفكار بالإقناع والمنطق) – انفعالية (مواجهة المشاعر السلبية بمشاعر إيجابية)."],
["الجلسات","8–16 جلسة، 30–45 دقيقة، بمعدل جلسة أسبوعياً. إرشاد مباشر وتوجيهي، ودور المرشد يتراجع في المراحل الأخيرة."],
["الاستخدام","خوف، قلق، اكتئاب، هستيريا، جنوح، إدمان، مشكلات الشباب والزواج."],
["أمثلة لاعقلانية","«يجب أن أكون محبوباً من الجميع»، «الكمال ضروري»، «من الأسهل تجنب الصعوبات». العقلانية: الكمال ليس من صفات البشر، والمواجهة بالعقل لا بالقلق."]]],
["الإرشاد السلوكي","الكتاب ص57–62",[
["المبادئ","معظم السلوك متعلَّم وقابل للتعديل. الدافع: أولي فيزيولوجي أو ثانوي متعلم؛ يحرر الطاقة ويوجه السلوك."],
["الانطفاء/محو التعلم/إعادة التعلم","محو التعلم بالانطفاء، ثم إعادة التعلم بسلوك جديد."],
["التحصين التدريجي","تعريض متكرر لمثيرات مدرّجة الشدة حتى لا تثير الاستجابة المضطربة."],
["الكف المتبادل","كف سلوكين غير متوافقين (مثل السلس الليلي: كف البول وكف النوم)."],
["الإشراط التجنبي","من الإقدام إلى الإحجام (الإدمان: عقار مقيئ أو صدمة كهربائية)."],
["التعزيز والعقاب والإغفال","موجب: إثابة المطلوب. سالب: إزالة منفّر. العقاب: خبرة منفرة. الإغفال: غياب التعزيز عن السلوك حتى ينطفئ."],
["الممارسة السالبة","ممارسة السلوك غير المرغوب حتى التعب والملل فيقلّ."],
["مثال","خوف المدرسة: علاقة طيبة، عدم التركيز على الشكاوى الجسدية، إرغام الطفل على الذهاب، لقاءات مع الأبوين."]]],
["النسج – ميزات الظهارات والغدد (محاضرة 3)","ملف الفريق العلمي – د. رحيل الأحمد",[
["الموصلات الأربعة","الساد (النطيقة السادة): الوريقتان الخارجيتان متماستان، الظهارة المعوية. الفضوي (Gap/Nexus): فجوة أكبر، نقل سريع للشوارد، ظهارات وعضلات. المتوسط: ظهارات ساترة، أقراص بينية قلبية، عضل أملس. الجسيم الرابط Desmosome: الأقوى، الجلد والفم والمهبل (أنصاف الجسيمات في السطح القاعدي)."],
["الصفيحة القاعدية","80–350 نانومتر، بروتينية سكرية، تربط الخلايا بالضام، وتعمل مصفاة (الكبب الكلوية، الأسناخ الرئوية: مبادلات غازية)."],
["الزغيبات","عادية: قليلة وغير منتظمة. الطبق المخطط: كثيرة منتظمة موازية، الأمعاء. الحافة الفرجونية: أطول وأقل انتظاماً، النبيب الملفف القريب. الأهداب المجسمة: متعرجة النهاية، البربخ والأسهر."],
["الأهداب المهتزة","استطالة بـ 9 أزواج محيطية + زوج مركزي، جسيم قاعدي (9 ثلاثيات بلا مركزية)، جذر. تحرك المخاط (المجاري التنفسية، الأنبوب الرحمي)."],
["الانغلاف القاعدي والإفراز القمي","الانغلاف يزيد السطح القاعدي (النبيب الملفف الكلوي). الإفراز القمي: خلايا غدية مفردة أو مجمعة."],
["الظهارة البولية","3 مناطق: قاعدية عمودية، متوسطة متغيرة، سطحية مقببة/حرشفية ثنائية النوى."],
["الغدد: خارجية/داخلية","خارجية: أقنية إفراغية. داخلية (صم): لا أقنية، هرمونات عبر الدم أو اللمف. مختلطة Amphicrine: البنكرياس والخلايا الكبدية."],
["طرق الإفراز","فارزة Merocrine: بلا فقد (لعابية، بنكرياس). منفرزة Holocrine: الخلية كلها تموت (زهمية). مفترزة Apocrine: فقد القمة (ثدي، كأسية، عرقية إبطية). بالجوار Paracrine."],
["حسب الخلايا والقناة","وحيدة الخلية: كأسية (كمثرية، أكثر عند المستقيم). متعددة. بسيطة: قناة واحدة. مركبة: متفرعة (فصيصية داخل/بين/فصية). الجزء المفرز: أنبوبي، عنبي، أنبوبي عنبي."],
["مخاطية ومصلية ومختلطة","مخاطية: PAS، لمعة كبيرة، نوى مسطحة قاعدية. مصلية: وردية قوية، نوى كروية، لمعة ضيقة، إنزيمات (نكفية). مختلطة: أهلة جيانوزي (تحت فكية، تحت لسانية)."],
["الخلايا العضلية الظهارية","خلايا سلية Basket، أصلها الأديم الظاهر، داخل الصفيحة القاعدية، تطرد الإفراز (لعابية، عرقية، ثديية)."],
["الأورام","الكارسينوما ورم خبيث ظهاري، السرطانة الغدية Adenocarcinoma الأكثر شيوعاً عند البالغين."]]]
];
}catch(__e){__lerr(__e)}
try{var MAPS=[
["بافلوف مقابل سكنر","المقارنة","#0a84a6",[
["بافلوف (كلاسيكي)",["المثير يسبق الاستجابة","استجابة استجابية/منعكسة","تجربة الكلب واللعاب","يربط مثيراً بمثير"]],
["سكنر (إجرائي)",["النتيجة بعد السلوك","سلوك إجرائي صادر من الكائن","صندوق الفأر والرافعة","يربط سلوكاً بنتيجة (تعزيز)"]],
["مثال الحضور","المكافأة (درجة/رحلة) بعد الحضور = سكنر، وليس قبله"]]],
["التعزيز السالب مقابل العقاب","الأكثر خلطاً","#ff9500",[
["تعزيز موجب",["إضافة سار","يقوي السلوك"]],
["تعزيز سالب",["إزالة منفّر","يقوي السلوك","مثال: صدمة تتوقف عند الاستجابة"]],
["عقاب",["إضافة منفّر أو حرمان","يكفّ السلوك فقط","مؤقت، لا يعلّم بديلاً"]],
["القاعدة","التعزيز (موجباً أو سالباً) = تقوية. العقاب = قمع."]]],
["الانطفاء والتعميم والتمييز والاستتباع","قوانين بافلوف","#af52de",[
["الانطفاء",["شرطي دون طبيعي","تضاؤل الاستجابة","ليس نسياناً"]],
["التعميم",["مثيرات مشابهة تثير الاستجابة","كلما زاد التشابه زادت القوة"]],
["التمييز",["دعّم مثيراً واترك المشابه","النتيجة: استجابة انتقائية"]],
["الاستتباع",["شرطي يسبق شرطياً","رتب ثانية وثالثة"]]]],
["طرق الإفراز الأربعة","النسج","#34c759",[
["فارزة Merocrine",["لا فقد في الهيولى","اللعابية، البنكرياس"]],
["منفرزة Holocrine",["الخلية كلها تموت","الزهمية"]],
["مفترزة Apocrine",["فقد القمة","الثدي، الكأسية، العرقية الإبطية والإربية"]],
["بالجوار Paracrine",["صم أو خلايا مبعثرة"]]]],
["الموصلات الخلوية","النسج","#ff3b30",[
["الساد",["الوريقتان متماستان","ظهارة معوية"]],
["الفضوي",["فجوة أوسع","نقل سريع للشوارد","Nexus"]],
["المتوسط",["ظهارات ساترة","الأقراص البينية القلبية"]],
["الجسيم الرابط",["أقوى ارتباط","جلد، فم، مهبل","نصف الجسيم في القاعدة"]]]],
["الزغيبات والأهداب","النسج","#5ac8fa",[
["طبق مخطط",["أمعاء","منتظمة وموازية"]],
["حافة فرجونية",["نبيب ملفف قريب","أطول وأقل انتظاماً"]],
["أهداب مجسمة",["بربخ وأسهر","متعرجة النهاية"]],
["أهداب مهتزة",["تحرك المخاط","9 أزواج + 2 مركزيان"]]]],
["غدد مخاطية مقابل مصلية","النسج","#ffcc00",[
["مخاطية",["لمعة كبيرة","نوى مسطحة قاعدية","PAS، أزرق السيان","شاحبة بالهيماتوكسيلين"]],
["مصلية",["لمعة ضيقة","نوى كروية","وردية قوية","إنزيمات: نكفية، بنكرياس"]],
["مختلطة",["أهلة جيانوزي","تحت فكية وتحت لسانية"]]]],
["ABC – إليس","النظرية المعرفية","#0a84a6",[
["A",["الحدث المنشّط","صديق لم يسلّم عليك"]],
["B",["المعتقد/التفسير","«يكرهني» أو «مشغول»"]],
["C",["النتيجة","غضب أو تعاطف"]],
["الفكرة","السبب هو B وليس A"]]],
["فروع علم النفس","مدخل","#af52de",[
["نظرية",["عام","فارق","ارتقائي","اجتماعي","شواذ","حيوان","مقارن"]],
["تطبيقية",["تربوي","صناعي","تجاري","جنائي","قضائي","حربي","إكلينيكي"]]]]
];
}catch(__e){__lerr(__e)}
try{var nTab=0;
}catch(__e){__lerr(__e)}
function nhome(){const b=$("nbody");document.querySelectorAll("#ntabs button").forEach(x=>x.classList.toggle("on",+x.dataset.n===nTab));
if(nTab===0){b.innerHTML=NOTES.map(n=>'<details class="nd"><summary>'+n[0]+'</summary><div class="nsrc">'+n[1]+'</div>'+n[2].map(i=>'<div class="ni"><b>'+i[0]+':</b> '+i[1]+'</div>').join("")+'</details>').join("")}
else{b.innerHTML=MAPS.map(m=>'<details class="nd"><summary>🧠 '+m[0]+' <span class="pill">'+m[1]+'</span></summary><div class="mc">'+m[0]+'</div>'+m[3].map((x,k)=>'<div class="mb" style="--bc:'+(k?['#ff9500','#34c759','#af52de','#ff3b30'][k%4]:m[2])+'"><b>'+x[0]+'</b>'+(Array.isArray(x[1])?x[1].map(t=>'<span>'+t+'</span>').join(""):'<span>'+x[1]+'</span>')+'</div>').join("")+'</details>').join("")}}
try{document.querySelectorAll("#ntabs button").forEach(x=>x.onclick=()=>{nTab=+x.dataset.n;nhome()});
}catch(__e){__lerr(__e)}
try{$("t6").onclick=()=>show("notes");
}catch(__e){__lerr(__e)}

})();
