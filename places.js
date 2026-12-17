// Villes de la carte interactive (page carte.html)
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
