// Contenu de la page « Histoire du Kurdistan » (17 décembre 2026)
const PERIODS = [
  { value: "antiquite", label: "Antiquité", intro: "Des premières mentions anciennes au monde iranien préislamique : des origines discutées par les historiens." },
  { value: "medieval", label: "Moyen Âge", intro: "De la conquête islamique aux dynasties kurdes, à l'apparition du nom « Kurdistan » et aux Ayyoubides de Saladin." },
  { value: "empires", label: "Ottomans et Safavides", intro: "Les Kurdes entre deux empires rivaux, l'âge des émirats autonomes, puis la centralisation du XIXe siècle." },
  { value: "vingtieme", label: "XXe siècle", intro: "Du partage de l'Empire ottoman aux traités de Sèvres et de Lausanne, des révoltes à la république de Mahabad et à Anfal." },
  { value: "recent", label: "De 1991 à 2026", intro: "L'autonomie du Kurdistan d'Irak, le Rojava, le référendum de 2017 et les bouleversements de 2024 à 2026." },
];

const EVENTS = {
  antiquite: [
    { title: "Fin du IIIe millénaire av. J.-C. : un « pays Kar-da-ka »", detail: "Une tablette sumérienne mentionne un pays de ce nom, que certains chercheurs situent près du lac de Van. Le rapprochement avec le nom « kurde » reste une hypothèse." },
    { title: "VIIe–VIe siècles av. J.-C. : les Mèdes", detail: "Peuple iranien installé dans le nord-ouest de l'Iran, autour d'Ecbatane (l'actuelle Hamadan), les Mèdes s'allient aux Babyloniens pour prendre Ninive, capitale assyrienne, en 612 av. J.-C. Leur puissance prend fin vers 550 av. J.-C., lorsque Cyrus le Grand fonde l'Empire perse achéménide. Beaucoup de Kurdes se considèrent comme leurs descendants, et l'année 612 av. J.-C. sert de point de départ au calendrier kurde. Le consensus savant actuel estime toutefois qu'aucun ancêtre pré-moderne des langues kurdes n'est attesté et que le kurde ne descend pas directement du mède." },
    { title: "Vers 401 av. J.-C. : les Kardouques de Xénophon", detail: "Dans l'Anabase, Xénophon décrit les Kardouques, un peuple montagnard qui harcèle la retraite des Dix Mille à travers les montagnes du sud de l'Arménie, sur le chemin du retour vers la mer Noire. L'identification des Kurdes à ce peuple, longtemps admise, est aujourd'hui contestée par de nombreux linguistes, qui la jugent impossible sur le plan philologique." },
    { title: "Antiquité tardive : entre Rome, Byzance et la Perse", detail: "Pendant des siècles, les montagnes où vivent les populations kurdes forment une zone de contact et de conflit entre l'Empire romain, puis byzantin, et les empires parthe puis sassanide. Les sources antiques mentionnent aussi la Corduène, une région située sur le cours supérieur du Tigre." },
    { title: "Époque sassanide : le mot « kurd »", detail: "Des textes en moyen-perse, comme le Kar-Namag, évoquent les Kurdes. À cette époque, le mot désigne probablement un mode de vie, celui de nomades iraniens, plutôt qu'un groupe ethnique précis." },
  ],
  medieval: [
    { title: "VIIe siècle : la conquête islamique", detail: "Les sources arabes mentionnent les Kurdes à partir du VIIe siècle, notamment lors de la conquête de la région à partir de 637. Le terme désigne alors surtout un ensemble de tribus nomades iraniennes." },
    { title: "Xe–XIe siècles : les dynasties kurdes", detail: "À l'époque où le pouvoir des califes abbassides s'affaiblit, plusieurs dynasties kurdes règnent sur des territoires de la région : les Hasanwayhides dans le Jibal, dans l'ouest de l'Iran (vers 959–1015), les Annazides dans les régions frontalières entre l'Iran et l'Irak actuels (de la fin du Xe siècle au XIIe siècle), les Chaddadides, d'origine kurde, en Arménie et en Arran (951–1199), et les Marwanides dans le Diyar Bakr. Ces dynasties disparaissent pour la plupart après l'arrivée des Turcs seldjoukides." },
    { title: "983–1085 : les Marwanides de Diyarbakır", detail: "Fondée par Badh ibn Dustak, la dynastie marwanide, kurde et sunnite, s'installe à Mayyafariqin (Silvan) et gouverne le Diyar Bakr, autour d'Amid (Diyarbakır). Elle contrôle aussi, selon les périodes, des villes comme Bitlis, Siirt, Cizre ou Hisn Kayfa. Elle disparaît en 1085 face aux Seldjoukides." },
    { title: "XIIe siècle : le nom « Kurdistan »", detail: "Le nom Kurdistan apparaît sous les Seldjoukides, pour une province centrée autour de Bahar, près de Hamadan. Auparavant, les sources parlaient du « pays des Kurdes » (Bilad al-Akrad). L'identité kurde en tant que peuple se dessine nettement dans les textes des XIIe et XIIIe siècles." },
    { title: "1137–1193 : Saladin et les Ayyoubides", detail: "Saladin (Salah ad-Din Yusuf ibn Ayyub), né vers 1137 à Tikrit dans une famille kurde, met fin au califat fatimide d'Égypte en 1171 et fonde la dynastie ayyoubide. Il écrase l'armée croisée à Hattin le 4 juillet 1187, puis reprend Jérusalem en octobre de la même année. Il meurt à Damas le 4 mars 1193. Les Ayyoubides perdent l'Égypte au profit des Mamelouks en 1250 et sont chassés de Syrie par les Mongols en 1260, mais une branche de la famille continue de régner à Hisn Kayfa (Hasankeyf) jusqu'au début du XVIe siècle." },
  ],
  empires: [
    { title: "1514 : la bataille de Tchaldiran", detail: "L'Empire ottoman de Sélim Ier bat les Safavides du chah Ismaïl Ier. Commence alors une longue rivalité entre les deux empires, et pendant près de trois siècles de nombreuses régions kurdes changent plusieurs fois de mains." },
    { title: "Après 1514 : les émirats kurdes autonomes", detail: "Sélim Ier confie l'organisation des territoires conquis à Idris de Bitlis, un savant kurde. Les chefs locaux qui se rallient aux Ottomans restent en place, et des émirats héréditaires semi-autonomes, comme Bitlis, Botan (Cizre), Hakkari, Bahdinan, Soran ou Baban, servent de zone tampon face à l'Iran. Ce système dure jusqu'au milieu du XIXe siècle." },
    { title: "1555 et 1639 : les traités qui fixent la frontière", detail: "La paix d'Amasya, conclue le 29 mai 1555 entre Soliman le Magnifique et le chah Tahmasp Ier, met fin à la première grande guerre ottomano-safavide. Le traité de Qasr-e Chirin (ou de Zuhab), signé le 17 mai 1639, précise la frontière entre les deux empires : une grande partie des terres kurdes reste ottomane, le reste revient aux Safavides. Cette frontière annonce en grande partie celle qui sépare aujourd'hui la Turquie et l'Irak de l'Iran." },
    { title: "1597 : le Cherefname", detail: "Cheref Khan (Cheref al-Din) de Bitlis écrit en persan le Cherefname, une histoire des dynasties et principautés kurdes, considérée comme la plus ancienne source sur l'histoire kurde." },
    { title: "1692 : Mem û Zîn d'Ehmedê Xanî", detail: "Le poète et savant Ehmedê Xanî (1651–1707) achève Mem û Zîn, une histoire d'amour inspirée d'un récit transmis par la tradition orale. L'œuvre, marquée par la pensée soufie, est considérée comme l'épopée de la littérature kurde." },
    { title: "1847 : la fin des émirats", detail: "La centralisation ottomane du XIXe siècle (les réformes des Tanzimat) réduit le pouvoir des principautés. Bedirhan Bey, émir de Botan (Cizre) de 1821 à 1847, se soulève en 1847 ; sa révolte est écrasée. L'émirat de Soran, autour de Rawanduz, et celui de Baban, dont la capitale était Souleimaniye, fondée en 1784, disparaissent également au XIXe siècle, le dernier chef baban étant écarté en 1850." },
    { title: "1880 : le soulèvement du cheikh Ubeydullah", detail: "Ce soulèvement contre la Perse qadjare et l'Empire ottoman réclame l'autonomie, voire l'indépendance, des Kurdes. Il est souvent présenté comme le premier mouvement nationaliste kurde moderne. Il est réprimé." },
  ],
  vingtieme: [
    { title: "1918 : la fin de la Première Guerre mondiale", detail: "L'Empire ottoman est vaincu et démantelé. Pendant la guerre, des centaines de milliers de Kurdes avaient été déportés de force par les Jeunes-Turcs, et une grande partie des déplacés y avait péri." },
    { title: "1918–1925 : le cheikh Mahmoud Barzandji à Souleimaniye", detail: "Dans le sud du Kurdistan, passé sous contrôle britannique, le cheikh Mahmoud Barzandji est nommé gouverneur de Souleimaniye en 1918, puis se soulève contre les Britanniques. En septembre 1921, il proclame à Souleimaniye un « royaume du Kurdistan », qui n'est pas reconnu. Les Britanniques y mettent fin en 1924, et ses dernières résistances cessent en 1925." },
    { title: "10 août 1920 : le traité de Sèvres", detail: "Signé avec le gouvernement ottoman, il prévoit, dans ses articles 62 à 64, la possibilité d'une autonomie puis d'un État kurde, sous certaines conditions. Il n'est jamais ratifié, face à la guerre d'indépendance menée par Mustafa Kemal." },
    { title: "24 juillet 1923 : le traité de Lausanne", detail: "Il fixe les frontières de la Turquie et ne mentionne plus d'État kurde. Les régions kurdes se retrouvent partagées entre la Turquie, l'Irak sous mandat britannique, l'Iran et la Syrie sous mandat français. La question de Mossoul, disputée entre la Turquie et le Royaume-Uni, est tranchée par la Société des Nations, dont le Conseil attribue le vilayet à l'Irak en décembre 1925 ; la Turquie l'accepte par le traité d'Ankara de 1926." },
    { title: "Février–mars 1925 : la révolte du cheikh Saïd", detail: "Menée par le cheikh Saïd, avec le soutien du mouvement Azadî, cette révolte, dont les motivations religieuses et nationalistes sont débattues par les historiens, éclate dans le sud-est de l'Anatolie. Elle est réprimée, et le cheikh Saïd est exécuté à Diyarbakır en 1925." },
    { title: "1927–1930 : la révolte de l'Ararat", detail: "Autour du mont Ararat, dans la province d'Ağrı, des Kurdes liés à l'organisation Xoybûn proclament une « république de l'Ararat ». Les forces kurdes sont notamment commandées par Ihsan Nouri. La révolte est écrasée en 1930." },
    { title: "1937–1938 : Dersim", detail: "Dans la région de Dersim, rebaptisée Tunceli, l'armée turque mène à partir de mai 1937 une vaste campagne militaire, avec des bombardements aériens, des destructions de villages et des déportations. Le chef tribal Seyid Riza est pendu, et la résistance prend fin en 1938." },
    { title: "Janvier–décembre 1946 : la république de Mahabad", detail: "Proclamée le 22 janvier 1946 dans le Kurdistan iranien, avec le soutien de l'Union soviétique, et présidée par Qazi Muhammad. Mustafa Barzani, réfugié d'Irak, commande ses forces. Après le retrait soviétique, l'armée iranienne entre dans Mahabad le 15 décembre 1946 ; Qazi Muhammad est pendu à Mahabad le 31 mars 1947." },
    { title: "16 août 1946 : la fondation du PDK", detail: "Le Parti démocratique du Kurdistan (PDK) d'Irak tient son premier congrès à Bagdad le 16 août 1946 et élit Mustafa Barzani président, alors en exil. Il réclame l'autonomie du Kurdistan irakien." },
    { title: "1961–1975 : les guerres irako-kurdes", detail: "Menées par Mustafa Barzani et le PDK, elles aboutissent à un accord d'autonomie en 1970, puis à une défaite kurde en 1975 après l'accord d'Alger entre l'Irak et l'Iran. L'Union patriotique du Kurdistan (UPK) est fondée en 1975 par Jalal Talabani." },
    { title: "1978 : la fondation du PKK", detail: "En Turquie, le Parti des travailleurs du Kurdistan (PKK) est fondé les 26 et 27 novembre 1978 dans le village de Fîs, près de Lice (province de Diyarbakır), sous la direction d'Abdullah Öcalan. Après le coup d'État de 1980, la loi n° 2932 de 1983 interdit l'usage de langues autres que le turc ; ses dispositions visant le kurde sont abrogées en 1991. La lutte armée à grande échelle commence le 15 août 1984 et fera au moins 50 000 morts sur plus de quatre décennies, selon les autorités turques." },
    { title: "1988 : Anfal et Halabja", detail: "De février à septembre 1988, le régime de Saddam Hussein mène la campagne Anfal contre les Kurdes d'Irak. Human Rights Watch estime le nombre de morts entre 50 000 et 100 000 et la qualifie de génocide ; cette qualification a été discutée, un tribunal néerlandais ayant jugé en 2007 que les preuves documentaires ne suffisaient pas à l'établir. Le 16 mars 1988, l'armée irakienne bombarde Halabja aux armes chimiques, tuant environ 5 000 civils." },
  ],
  recent: [
    { title: "1991–1992 : la naissance de l'autonomie irakienne", detail: "Après la guerre du Golfe et l'exode de centaines de milliers de Kurdes, une zone d'exclusion aérienne est mise en place en mars 1991. Les premières élections kurdes ont lieu en mai 1992, et un premier gouvernement régional est formé en juillet 1992." },
    { title: "1994–1997 : la guerre civile kurde en Irak", detail: "De mai 1994 à novembre 1997, un conflit armé oppose le PDK et l'UPK, qui administrent chacun une partie de la région. L'accord de Washington, signé en septembre 1998, consolide la paix, et les deux administrations sont réunifiées en 2006." },
    { title: "2003 : la chute de Saddam Hussein", detail: "L'invasion de l'Irak par une coalition menée par les États-Unis renverse le régime de Saddam Hussein. Les partis kurdes participent ensuite à la construction du nouvel Irak fédéral." },
    { title: "2005 : la Région du Kurdistan reconnue", detail: "La nouvelle Constitution irakienne reconnaît officiellement la Région du Kurdistan, dont l'autonomie existait de fait depuis 1992. Le kurde y est langue officielle aux côtés de l'arabe. Jalal Talabani devient président de l'Irak en 2005 et le reste jusqu'en 2014." },
    { title: "2012–2019 : le Rojava et la lutte contre l'État islamique", detail: "Pendant la guerre civile syrienne, les Kurdes de Syrie mettent en place une administration autonome dans le Nord-Est, souvent appelée Rojava. Les Forces démocratiques syriennes (FDS), coalition à dominante kurde mais aussi arabe et assyrienne, sont créées en octobre 2015 avec le soutien des États-Unis et jouent un rôle central dans la défaite territoriale de l'État islamique, notamment à Kobané (2014–2015) et Raqqa (2017). La Turquie les considère comme une extension du PKK." },
    { title: "Août 2014 : le génocide des Yézidis", detail: "L'État islamique attaque la région du Sindjar, dans le nord de l'Irak, et massacre, réduit en esclavage ou déplace des dizaines de milliers de Yézidis, une minorité kurdophone. L'ONU a qualifié ces crimes de génocide." },
    { title: "25 septembre 2017 : le référendum d'indépendance", detail: "Dans la Région du Kurdistan d'Irak, environ 92,7 % des votants se prononcent pour l'indépendance. Bagdad juge le scrutin illégal ; l'armée irakienne reprend ensuite Kirkouk et d'autres territoires disputés, et le président régional Massoud Barzani démissionne." },
    { title: "Décembre 2024 : la chute du régime Assad", detail: "En Syrie, le régime de Bachar al-Assad tombe et un gouvernement de transition dirigé par Ahmed al-Charaa se met en place. Le 10 mars 2025, les FDS acceptent le principe d'une intégration dans les institutions de l'État, mais sa mise en œuvre tarde." },
    { title: "2025 : le PKK annonce sa dissolution", detail: "Le 27 février 2025, Abdullah Öcalan, fondateur du PKK emprisonné depuis 1999, appelle l'organisation à se dissoudre et à déposer les armes. Le PKK déclare un cessez-le-feu le 1er mars, annonce en mai sa dissolution lors de son 12e congrès, et un groupe de combattants brûle ses armes dans le nord de l'Irak en juillet 2025." },
    { title: "Janvier 2026 : l'offensive syrienne et l'accord d'intégration", detail: "En janvier 2026, le gouvernement syrien lance une offensive contre les FDS dans le Nord-Est. Un cessez-le-feu en 14 points, négocié par l'envoyé américain Tom Barrack, est annoncé le 18 janvier : les FDS doivent être intégrées à l'État, et les gouvernorats de Raqqa et Deir ez-Zor, les camps de détenus de l'État islamique, les postes-frontières et les champs pétroliers passent sous contrôle de Damas." },
    { title: "10 août 2026 : la loi turque sur la réintégration", detail: "Le Parlement turc adopte par 468 voix sur 562 une loi encadrant le retour à la vie civile des combattants du PKK qui renoncent aux armes. Elle ne prévoit pas d'amnistie générale et ne tranche pas le sort d'Öcalan (France 24)." },
    { title: "25 août 2026 : la dissolution des FDS", detail: "À Damas, le commandant des FDS Mazloum Abdi annonce l'intégration des FDS dans l'État syrien et leur dissolution formelle. De nombreuses questions restent ouvertes, notamment le sort des combattantes des Unités de protection de la femme (YPJ) et de milliers de combattants non intégrés, ainsi que la reconnaissance constitutionnelle des droits linguistiques kurdes, réclamée par de nombreux Kurdes syriens." },
    { title: "Décembre 2026 : tensions entre Bagdad et Erbil", detail: "Plus de deux ans après les élections régionales du 20 octobre 2024, remportées par le PDK (39 sièges sur 100), le dixième gouvernement régional n'est toujours pas formé en raison de désaccords entre le PDK et l'UPK. Le 17 décembre 2026, le porte-parole du gouvernement irakien affirme qu'un accord est trouvé sur la remise de la production pétrolière et des recettes douanières de la Région, et que seul le déploiement de forces fédérales aux frontières reste en litige ; le gouvernement régional, de son côté, réclame 14,14 % du budget fédéral (Rudaw)." },
  ],
};

const PLACES = [
  { id: "diyarbakir", lat: 37.9144, lng: 40.2306, label: "Diyarbakır (Amed)", detail: "Turquie · l'une des plus grandes villes kurdes ; capitale des Marwanides au Moyen Âge", category: "Turquie" },
  { id: "cizre", lat: 37.3326, lng: 42.1870, label: "Cizre (Cizîr)", detail: "Turquie · siège de l'émirat de Botan, sur le Tigre", category: "Turquie" },
  { id: "bitlis", lat: 38.4006, lng: 42.1095, label: "Bitlis (Bilîs)", detail: "Turquie · siège d'un émirat kurde ; ville natale de Cheref Khan, auteur du Cherefname", category: "Turquie" },
  { id: "van", lat: 38.4942, lng: 43.3800, label: "Van (Wan)", detail: "Turquie · ville au bord du lac de Van, dans les montagnes de l'est anatolien", category: "Turquie" },
  { id: "erbil", lat: 36.1911, lng: 44.0092, label: "Erbil (Hewlêr)", detail: "Irak · capitale de la Région du Kurdistan ; sa citadelle est inscrite au patrimoine mondial de l'UNESCO", category: "Irak" },
  { id: "sulaymaniyah", lat: 35.5572, lng: 45.4356, label: "Souleimaniye (Silêmanî)", detail: "Irak · grand centre culturel du sorani, fondée en 1784 par les Baban", category: "Irak" },
  { id: "dohuk", lat: 36.8679, lng: 42.9886, label: "Dohouk (Dihok)", detail: "Irak · chef-lieu de la province de Dohouk, dans la Région du Kurdistan", category: "Irak" },
  { id: "kirkuk", lat: 35.4681, lng: 44.3922, label: "Kirkouk (Kerkûk)", detail: "Irak · ville pétrolière disputée, reprise par Bagdad en 2017", category: "Irak" },
  { id: "halabja", lat: 35.1778, lng: 45.9861, label: "Halabja (Helebce)", detail: "Irak · bombardée aux armes chimiques le 16 mars 1988", category: "Irak" },
  { id: "mahabad", lat: 36.7631, lng: 45.7222, label: "Mahabad", detail: "Iran · capitale de la république kurde de 1946", category: "Iran" },
  { id: "sanandaj", lat: 35.3144, lng: 46.9923, label: "Sanandaj (Sine)", detail: "Iran · chef-lieu de la province du Kurdistan", category: "Iran" },
  { id: "kermanshah", lat: 34.3142, lng: 47.0650, label: "Kermanshah (Kirmaşan)", detail: "Iran · grande ville de l'ouest iranien, chef-lieu de la province de Kermanshah", category: "Iran" },
  { id: "qamishli", lat: 37.0522, lng: 41.2314, label: "Qamichli (Qamişlo)", detail: "Syrie · principale ville kurde du Nord-Est", category: "Syrie" },
  { id: "kobani", lat: 36.8909, lng: 38.3535, label: "Kobané (Kobanî)", detail: "Syrie · assiégée par l'État islamique en 2014–2015", category: "Syrie" },
  { id: "afrin", lat: 36.5114, lng: 36.8695, label: "Afrin (Efrîn)", detail: "Syrie · principale ville de la région kurde du nord-ouest de la Syrie", category: "Syrie" },
];

// ---- Ajouts MA-8 : étapes supplémentaires de la frise (insérées dans l'ordre chronologique) ----
const ADDITIONS = {
  antiquite: [
    { before: "VIIe–VIe", title: "IXe–VIe siècles av. J.-C. : l'Urartu autour du lac de Van", detail: "Le royaume d'Urartu, rival de l'Assyrie, domine les hauts plateaux autour du lac de Van depuis sa capitale Tushpa. Ce royaume n'était pas kurde, mais il appartient à l'histoire ancienne des terres où vivent aujourd'hui les Kurdes." },
    { before: "Vers 401", title: "550 av. J.-C. : Cyrus le Grand et l'Empire perse", detail: "Cyrus II, roi des Perses, renverse le roi mède Astyage et fonde l'Empire achéménide. Les hauts plateaux où vivent plus tard les Kurdes passent sous domination perse, puis, après la conquête d'Alexandre, sous celle des Séleucides, des Parthes et enfin des Sassanides." },
  ],
  medieval: [
    { before: "Xe–XIe", title: "VIIIe–Xe siècles : révoltes et participation à la vie des califats", detail: "Les chroniques arabes rapportent plusieurs révoltes de tribus kurdes contre les califats omeyyade puis abbasside, mais aussi la participation de Kurdes aux armées et à la vie politique de l'époque. Le mot « kurde » reste alors souvent employé pour désigner des populations montagnardes de langue iranienne." },
    { before: "XIIe siècle", title: "1071 : Manzikert et l'arrivée des Turcs seldjoukides", detail: "La victoire des Seldjoukides sur l'Empire byzantin à Manzikert (Malazgirt), au nord du lac de Van, ouvre l'Anatolie aux Turcs. Au cours des décennies suivantes, les dynasties kurdes perdent peu à peu leur pouvoir face aux Seldjoukides." },
    { before: null, title: "XIIIe siècle : les invasions mongoles", detail: "Les Mongols ravagent une grande partie du Proche-Orient, prennent Bagdad en 1258 et chassent les Ayyoubides de Syrie en 1260. Les régions kurdes subissent destructions et déplacements de population, puis passent sous l'influence des Ilkhanides, les souverains mongols de l'Iran." },
  ],
  empires: [
    { before: "1597", title: "XVIe siècle : les principautés kurdes d'Iran", detail: "Du côté safavide, plusieurs principautés kurdes, comme celles d'Ardalan (autour de Sanandaj) ou de Mukriyan (autour de Mahabad), conservent une autonomie variable. Les souverains safavides déplacent aussi des tribus kurdes vers d'autres régions de l'Iran." },
    { before: "1692", title: "XVIIe siècle : des Kurdes déportés au Khorassan", detail: "Le chah safavide Abbas Ier déporte des tribus kurdes vers le Khorassan, dans le nord-est de l'Iran, notamment pour défendre la frontière. Leurs descendants y parlent toujours le kurmandji ; l'Institut kurde de Paris estime leur nombre actuel à plus d'un million et demi." },
    { after: "1880", title: "1891 : les régiments hamidiye", detail: "Le sultan Abdülhamid II crée des régiments de cavalerie tribale kurde, les hamidiye, chargés notamment de surveiller l'est de l'Anatolie. Ces régiments sont aussi impliqués dans les violences contre les Arméniens de la fin du XIXe siècle." },
    { after: "1891", title: "22 avril 1898 : le journal Kurdistan", detail: "Miqdad Midhat Bedir Khan publie au Caire le premier numéro de Kurdistan, considéré comme le premier journal en langue kurde. Le journal paraît ensuite dans plusieurs villes, dont Genève et Londres. Cette presse naissante accompagne l'émergence d'un mouvement intellectuel et national kurde." },
  ],
  vingtieme: [
    { after: "24 juillet 1923", title: "1923–1930 : le « Kurdistan rouge » soviétique", detail: "En Azerbaïdjan soviétique, un district autonome kurde, surnommé « Kurdistan rouge », existe de 1923 à 1929 autour de Latchin, puis est remplacé en 1930 par une région kurde, supprimée la même année. À la fin des années 1930, une partie des Kurdes d'Azerbaïdjan et d'Arménie est déportée vers l'Asie centrale." },
    { before: "1937–1938", title: "1930 : la répression de la vallée de Zilan", detail: "Pendant la révolte de l'Ararat, l'armée turque mène une opération dans la vallée de Zilan, dans la province de Van, où de nombreux villageois sont tués. Le nombre de victimes fait l'objet d'estimations divergentes." },
    { before: "1961–1975", title: "1946–1962 : les Kurdes de Syrie et le recensement de 1962", detail: "Après l'indépendance de la Syrie en 1946, les Kurdes syriens participent à la vie politique du pays ; le Parti démocratique du Kurdistan de Syrie est fondé en 1957. En 1962, un recensement exceptionnel dans la province de Hassaké prive environ 120 000 Kurdes, selon les estimations, de la citoyenneté syrienne, les laissant apatrides, ainsi que leurs descendants." },
    { after: "1978", title: "1979 : la révolution iranienne et la question kurde", detail: "Après la révolution islamique, les partis kurdes d'Iran, notamment le Parti démocratique du Kurdistan d'Iran (PDKI), réclament l'autonomie. Des combats opposent les forces kurdes à la République islamique à la fin des années 1970 et au début des années 1980. Le secrétaire général du PDKI, Abdul Rahman Ghassemlou, est assassiné à Vienne en 1989." },
    { before: null, title: "Années 1990 : l'évacuation des villages en Turquie", detail: "Dans le cadre du conflit armé avec le PKK, les forces de sécurité turques évacuent et détruisent de nombreux villages du sud-est du pays. Des centaines de milliers de personnes, voire plusieurs millions selon certaines estimations, sont déplacées, souvent vers les grandes villes de l'ouest de la Turquie." },
    { before: null, title: "15 février 1999 : l'arrestation d'Abdullah Öcalan", detail: "Le fondateur du PKK est arrêté au Kenya, à Nairobi, et transféré en Turquie. Condamné à mort, il voit sa peine commuée en réclusion à perpétuité après l'abolition de la peine de mort, et il est détenu depuis lors sur l'île-prison d'İmralı." },
  ],
  recent: [
    { before: null, title: "2018 : l'opération turque à Afrin", detail: "En janvier 2018, la Turquie et des groupes syriens alliés lancent l'opération « Rameau d'olivier » contre les YPG à Afrin, dans le nord-ouest de la Syrie. La ville est prise en mars 2018, et une grande partie de sa population kurde est déplacée." },
    { before: null, title: "Octobre 2019 : l'opération « Source de paix »", detail: "Après un retrait partiel des forces américaines du nord de la Syrie, la Turquie lance une offensive et prend le contrôle d'une bande frontalière, notamment autour de Tall Abyad (Girê Spî) et de Ras al-Aïn (Serê Kaniyê), ce qui provoque de nouveaux déplacements de population." },
    { before: null, title: "Septembre 2022 : « Jin, jiyan, azadî »", detail: "La mort de Jina Mahsa Amini, une jeune femme kurde iranienne, le 16 septembre 2022, après son arrestation par la police des mœurs à Téhéran, déclenche un vaste mouvement de protestation en Iran. Le slogan kurde « Jin, jiyan, azadî » (« Femme, vie, liberté ») devient l'un des mots d'ordre du mouvement." },
  ],
};
// recent : placements chronologiques (2018 et 2019 après « 2012–2019 », 2022 après 2017)
ADDITIONS.recent[0].after = "25 septembre 2017";
ADDITIONS.recent[1].after = "2018 :";
ADDITIONS.recent[2].after = "Octobre 2019";

Object.keys(ADDITIONS).forEach(function (k) {
  ADDITIONS[k].forEach(function (a) {
    var arr = EVENTS[k];
    var idx = arr.length;
    if (a.before) { var b = arr.findIndex(function (e) { return e.title.indexOf(a.before) === 0; }); if (b > -1) idx = b; }
    else if (a.after) { var c = -1; arr.forEach(function (e, i) { if (e.title.indexOf(a.after) === 0) c = i; }); if (c > -1) idx = c + 1; }
    arr.splice(idx, 0, { title: a.title, detail: a.detail });
  });
});

// ---- Ajouts MA-8 : villes supplémentaires sur la carte ----
PLACES.push(
  { id: "mardin", lat: 37.3129, lng: 40.7340, label: "Mardin (Mêrdîn)", detail: "Turquie · vieille ville perchée sur un éperon rocheux dominant la plaine de Mésopotamie ; région historiquement multiconfessionnelle", category: "Turquie" },
  { id: "batman", lat: 37.8812, lng: 41.1351, label: "Batman (Êlih)", detail: "Turquie · ville pétrolière du sud-est anatolien, sur la rivière Batman", category: "Turquie" },
  { id: "sirnak", lat: 37.5228, lng: 42.4594, label: "Şırnak (Şirnex)", detail: "Turquie · chef-lieu de province proche de Cizre, dans les montagnes du sud-est", category: "Turquie" },
  { id: "hakkari", lat: 37.5744, lng: 43.7408, label: "Hakkari (Colemêrg)", detail: "Turquie · ville de haute montagne, siège de l'émirat kurde de Hakkari à l'époque ottomane", category: "Turquie" },
  { id: "tunceli", lat: 39.1079, lng: 39.5401, label: "Tunceli (Dêrsim)", detail: "Turquie · au cœur de l'ancienne région de Dersim, théâtre de la campagne militaire de 1937–1938 ; région majoritairement alévie", category: "Turquie" },
  { id: "agri", lat: 39.7191, lng: 43.0503, label: "Ağrı", detail: "Turquie · chef-lieu de la province où se dresse le mont Ararat, théâtre de la révolte de 1927–1930", category: "Turquie" },
  { id: "zakho", lat: 37.1487, lng: 42.6858, label: "Zakho (Zaxo)", detail: "Irak · ville frontalière avec la Turquie, sur la rivière Khabour, connue pour son vieux pont de pierre", category: "Irak" },
  { id: "akre", lat: 36.7411, lng: 43.8933, label: "Akre (Akrê)", detail: "Irak · ville bâtie à flanc de montagne, célèbre pour ses célébrations de Newroz", category: "Irak" },
  { id: "rawanduz", lat: 36.6119, lng: 44.5247, label: "Rawanduz (Rewandiz)", detail: "Irak · ancienne capitale de l'émirat de Soran, près du canyon de Rawanduz", category: "Irak" },
  { id: "sinjar", lat: 36.3209, lng: 41.8766, label: "Sindjar (Şingal)", detail: "Irak · au pied du mont Sindjar, foyer historique des Yézidis, attaqué par l'État islamique en août 2014", category: "Irak" },
  { id: "ilam", lat: 33.6374, lng: 46.4227, label: "Ilam (Îlam)", detail: "Iran · chef-lieu de la province d'Ilam, dans le sud du Kurdistan iranien", category: "Iran" },
  { id: "bukan", lat: 36.5210, lng: 46.2089, label: "Boukan (Bokan)", detail: "Iran · ville du sud de l'Azerbaïdjan occidental iranien, dans la région historique de Mukriyan", category: "Iran" },
  { id: "piranshahr", lat: 36.6944, lng: 45.1417, label: "Piranshahr (Pîranşar)", detail: "Iran · ville proche de la frontière irakienne, au sud de Mahabad", category: "Iran" },
  { id: "hasakah", lat: 36.5024, lng: 40.7477, label: "Hassaké (Hesekê)", detail: "Syrie · chef-lieu du gouvernorat de Hassaké, dans le nord-est de la Syrie (Djézireh)", category: "Syrie" },
  { id: "amuda", lat: 37.1042, lng: 40.9300, label: "Amouda (Amûdê)", detail: "Syrie · ville kurde proche de la frontière turque, à l'ouest de Qamichli", category: "Syrie" }
);

// ---- Ajouts MA-8b : précisions pour les étapes de la frise (affichées dans un volet dépliable) ----
const MORE = {
  "Fin du IIIe millénaire av. J.-C.": "Les Sumériens, installés dans le sud de la Mésopotamie, ont laissé des dizaines de milliers de tablettes d'argile. C'est sur l'une d'elles qu'apparaît ce nom de pays, dont la lecture et la localisation restent discutées.",
  "IXe–VIe siècles av. J.-C.": "Les rois d'Urartu ont laissé des inscriptions et des forteresses, notamment sur le rocher de Van. Le lac de Van, le plus grand lac de Turquie, est toujours un repère majeur de la région.",
  "VIIe–VIe siècles av. J.-C.": "L'historien grec Hérodote est l'une des principales sources antiques sur les Mèdes. Le calendrier kurde commence en 612 av. J.-C. : l'année 2026 du calendrier grégorien correspond ainsi à l'année 2638 du calendrier kurde.",
  "550 av. J.-C.": "L'Empire achéménide s'étend ensuite de l'Asie Mineure à l'Indus, jusqu'à la conquête d'Alexandre le Grand au IVe siècle av. J.-C.",
  "Vers 401 av. J.-C.": "Xénophon, lui-même l'un des chefs des mercenaires grecs, raconte cette retraite dans l'Anabase, un texte devenu un classique de la littérature grecque.",
  "Antiquité tardive": "La ville d'Erbil, appelée Arbèles dans l'Antiquité, se trouve non loin du champ de bataille de Gaugamèles, où Alexandre le Grand bat le roi perse Darius III en 331 av. J.-C.",
  "Époque sassanide": "Le moyen-perse était la langue officielle de l'Empire sassanide, qui domine l'Iran et une partie de la Mésopotamie du IIIe au VIIe siècle.",
  "VIIe siècle : la conquête islamique": "La conquête arabe met fin à l'Empire sassanide. Les populations de la région s'islamisent progressivement au cours des siècles suivants.",
  "VIIIe–Xe siècles": "Les sources de cette époque sont surtout des chroniques et des ouvrages géographiques rédigés en arabe.",
  "Xe–XIe siècles": "Cette période est parfois appelée par les historiens l'« intermède iranien », car plusieurs dynasties d'origine iranienne, dont des dynasties kurdes, exercent alors le pouvoir dans la région.",
  "983–1085": "Mayyafariqin, l'actuelle Silvan, était la capitale des Marwanides ; on y voit encore des vestiges de cette époque.",
  "1071": "Après Manzikert, des principautés turques s'installent en Anatolie, et la région devient peu à peu majoritairement turcophone dans l'ouest, tandis que l'est conserve une forte population arménienne et kurde.",
  "XIIe siècle : le nom « Kurdistan »": "Le suffixe « -stan » signifie « pays » dans les langues iraniennes : Kurdistan veut donc dire « pays des Kurdes ».",
  "1137–1193": "Le père de Saladin, Ayyoub, et son oncle Chirkouh servaient les Zengides, une dynastie turque qui régnait en Syrie et dans le nord de l'Irak.",
  "XIIIe siècle : les invasions mongoles": "Les Ilkhanides, descendants de Gengis Khan, se convertissent à l'islam à la fin du XIIIe siècle et font de l'Iran le centre de leur pouvoir.",
  "1514": "Les Ottomans disposaient d'artillerie et d'armes à feu, ce qui a joué un rôle important dans leur victoire.",
  "Après 1514": "En échange de leur autonomie, les émirs kurdes devaient fournir des troupes aux Ottomans en cas de guerre.",
  "1555 et 1639": "La paix d'Amasya est signée le 29 mai 1555, et le traité de Qasr-e Chirin le 17 mai 1639.",
  "XVIe siècle : les principautés kurdes d'Iran": "La principauté d'Ardalan a duré plusieurs siècles, jusqu'au XIXe siècle, sous l'autorité des souverains iraniens.",
  "XVIIe siècle : des Kurdes déportés": "Le Khorassan se trouve dans le nord-est de l'Iran actuel, autour de villes comme Bojnourd et Quchan.",
  "1597": "Le Cherefname est rédigé en persan, langue de culture très utilisée dans la région à cette époque.",
  "1692": "Mem û Zîn raconte l'amour impossible de Mem et Zîn, séparés par les intrigues d'un rival. L'œuvre est toujours lue et adaptée aujourd'hui.",
  "1847": "Les réformes des Tanzimat, menées de 1839 à 1876, visaient à moderniser et à centraliser l'Empire ottoman.",
  "1880": "Le cheikh Ubeydullah était un chef de la confrérie soufie naqshbandie, très influente chez les Kurdes.",
  "1891": "Ces régiments portaient le nom du sultan Abdülhamid II, d'où leur nom de « hamidiye ».",
  "22 avril 1898": "La famille Bedir Khan, issue des émirs de Botan, a joué un rôle important dans l'émergence de la presse et de l'alphabet kurdes.",
  "1918 : la fin de la Première Guerre mondiale": "L'armistice de Moudros, signé le 30 octobre 1918, marque la défaite de l'Empire ottoman.",
  "1918–1925": "Souleimaniye avait été fondée en 1784 par les Baban.",
  "10 août 1920": "Le traité de Sèvres prévoyait aussi un référendum sur le rattachement de la région de Mossoul à un éventuel État kurde.",
  "24 juillet 1923": "Le traité de Lausanne remplace celui de Sèvres et reconnaît la souveraineté de la nouvelle Turquie.",
  "1923–1930": "Des communautés kurdes vivent encore aujourd'hui dans le Caucase et en Asie centrale.",
  "Février–mars 1925": "Le mouvement Azadî (« liberté » en kurde) regroupait des officiers et des notables kurdes opposés aux politiques de la jeune République.",
  "1927–1930": "L'organisation Xoybûn (« être soi-même ») avait été fondée en 1927 par des intellectuels et des notables kurdes en exil.",
  "1930 : la répression": "La vallée de Zilan se trouve au nord de la ville de Van.",
  "1937–1938": "Dersim est une région majoritairement alévie, où l'on parle notamment le zazaki.",
  "Janvier–décembre 1946": "La république de Mahabad a duré moins d'un an.",
  "16 août 1946": "Le PDK est toujours l'un des deux grands partis de la Région du Kurdistan d'Irak.",
  "1946–1962": "Les Kurdes privés de citoyenneté en 1962 étaient appelés ajanib (« étrangers »), et leurs descendants non enregistrés maktumin (« dissimulés »).",
  "1961–1975": "L'accord d'Alger de 1975 est signé entre l'Irak et l'Iran, ce qui prive les Kurdes d'Irak du soutien iranien.",
  "1978": "Le village de Fîs se trouve dans la province de Diyarbakır.",
  "1979": "Le PDKI, Parti démocratique du Kurdistan d'Iran, avait été fondé en 1945.",
  "1988": "Le 16 mars est devenu une journée de commémoration pour de nombreux Kurdes.",
  "Années 1990": "Beaucoup de personnes déplacées se sont installées dans les grandes villes de l'ouest de la Turquie, comme Istanbul, İzmir ou Mersin.",
  "15 février 1999": "L'île d'İmralı se trouve dans la mer de Marmara.",
  "1991–1992": "La zone d'exclusion aérienne était surveillée par les États-Unis, le Royaume-Uni et la France.",
  "1994–1997": "L'accord de Washington est signé en septembre 1998 par Massoud Barzani et Jalal Talabani.",
  "2003": "Après 2003, les partis kurdes participent aux gouvernements irakiens successifs.",
  "2005": "L'Irak devient alors un État fédéral, et la Région du Kurdistan est la seule région fédérée reconnue par la Constitution.",
  "2012–2019": "Les FDS sont créées en octobre 2015 avec le soutien de la coalition internationale contre l'État islamique.",
  "Août 2014": "De nombreux Yézidis se sont réfugiés sur le mont Sindjar, puis dans la Région du Kurdistan.",
  "25 septembre 2017": "Le référendum portait aussi sur les territoires disputés, comme Kirkouk.",
  "2018": "Afrin est connue pour ses oliveraies.",
  "Octobre 2019": "Tall Abyad est appelée Girê Spî en kurde, et Ras al-Aïn Serê Kaniyê.",
  "Septembre 2022": "Jina est le prénom kurde de Mahsa Amini, originaire de Saqqez, dans la province iranienne du Kurdistan.",
  "Décembre 2024": "Le régime de Bachar al-Assad tombe le 8 décembre 2024.",
  "2025 : le PKK": "Le 12e congrès du PKK se tient en mai 2025.",
  "Janvier 2026": "L'accord en 14 points est annoncé le 18 janvier 2026.",
  "10 août 2026": "La loi est adoptée par 468 voix sur 562.",
  "25 août 2026": "Les Unités de protection de la femme (YPJ) sont la branche féminine des forces kurdes de Syrie.",
  "Décembre 2026": "Les élections régionales du 20 octobre 2024 avaient été remportées par le PDK, avec 39 sièges sur 100."
};
Object.keys(EVENTS).forEach(function (k) {
  EVENTS[k].forEach(function (e) {
    Object.keys(MORE).forEach(function (p) { if (e.title.indexOf(p) === 0 && !e.more) e.more = MORE[p]; });
  });
});

// ---- Ajouts MA-8b : « Le saviez-vous ? » ----
const FACTS = [
  "Le suffixe « -stan » signifie « pays » dans les langues iraniennes : « Kurdistan » veut donc dire « pays des Kurdes ».",
  "Le drapeau kurde porte en son centre un soleil doré à 21 rayons.",
  "L'année 612 av. J.-C., date de la chute de Ninive, sert de point de départ au calendrier kurde.",
  "Le kurmandji s'écrit principalement en alphabet latin, tandis que le sorani s'écrit avec une version adaptée de l'alphabet arabo-persan.",
  "Newroz figure depuis 2009 sur la liste du patrimoine culturel immatériel de l'humanité de l'UNESCO.",
  "La citadelle d'Erbil est inscrite au patrimoine mondial de l'UNESCO.",
  "Le Cherefname, écrit en 1597 par Cheref Khan de Bitlis, est rédigé en persan.",
  "Djeladet Bedir Khan a fondé en 1932 à Damas la revue Hawar, qui a diffusé l'alphabet kurde latin.",
  "Le journal Kurdistan, considéré comme le premier journal kurde, a été publié au Caire à partir de 1898.",
  "La république de Mahabad, proclamée en janvier 1946, a duré moins d'un an.",
  "« Peshmerga » signifie « ceux qui affrontent la mort ».",
  "Le principal lieu saint des Yézidis, le sanctuaire de Lalesh, se trouve dans le nord de l'Irak.",
  "Des Kurdes déportés au XVIIe siècle vers le Khorassan, dans le nord-est de l'Iran, y parlent toujours le kurmandji.",
  "Souleimaniye, grand centre culturel du sorani, a été fondée en 1784 par les Baban.",
  "Saladin est né vers 1137 à Tikrit, dans une famille kurde.",
  "Le slogan « Jin, jiyan, azadî » signifie « Femme, vie, liberté ».",
  "Selon l'Institut kurde de Paris, la France abriterait entre 320 000 et 400 000 Kurdes (estimation de juillet 2026).",
  "Le mot « roj », qui signifie « jour » ou « soleil », se retrouve dans Rojava (l'Ouest) et Rojhilat (l'Est).",
  "Yol, coréalisé par Yılmaz Güney et Şerif Gören, a reçu la Palme d'or au Festival de Cannes en 1982.",
  "L'Institut kurde de Paris a été fondé en 1983."
];
