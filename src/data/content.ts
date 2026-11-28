/** Supported visitor-facing languages. */
export type Locale = "es" | "ca" | "en" | "fr" | "it" | "de" | "nl" | "ru";

/** A string translated for every supported locale. */
export type LocalizedText = Record<Locale, string>;

/** Native-language names used by the language selector. */
export const languages = [
	{ locale: "es", name: "Español" },
	{ locale: "ca", name: "Català" },
	{ locale: "en", name: "English" },
	{ locale: "fr", name: "Français" },
	{ locale: "it", name: "Italiano" },
	{ locale: "de", name: "Deutsch" },
	{ locale: "nl", name: "Nederlands" },
	{ locale: "ru", name: "Русский" },
] as const satisfies readonly { locale: Locale; name: string }[];

/** Shared labels and calls to action used by the site interface. */
export interface TranslationSet {
	header: {
		brand: string;
		home: string;
		properties: string;
		contact: string;
		language: string;
		openLanguageCurtain: string;
		closeLanguageCurtain: string;
		navigation: string;
		skipToContent: string;
		switchToDark: string;
		switchToLight: string;
	};
	footer: {
		description: string;
		navigation: string;
		contact: string;
	};
	hero: {
		eyebrow: string;
		title: string;
		description: string;
		cta: string;
	};
	sections: {
		propertiesTitle: string;
		propertiesDescription: string;
		highlightsTitle: string;
		locationTitle: string;
		aboutTitle: string;
		mapTitle: string;
		mapApproximate: string;
		openMap: string;
	};
	contact: {
		phoneLabel: string;
		cta: string;
		availability: string;
	};
	facts: {
		guests: string;
		bedrooms: string;
		beds: string;
		bathrooms: string;
		bathroomSingle: string;
	};
	detail: {
		backToProperties: string;
		viewDetails: string;
		reserve: string;
		viewOnAirbnb: string;
		registration: string;
	};
	gallery: {
		label: string;
		open: string;
		close: string;
		previous: string;
		next: string;
		image: string;
	};
}

/** All visitor-facing interface labels, keyed by locale. */
export const translations = {
	es: {
		header: {
			brand: "Alojamientos vacacionales",
			home: "Inicio",
			properties: "Alojamientos",
			contact: "Contacto",
			language: "Idioma",
			openLanguageCurtain: "Cambiar idioma",
			closeLanguageCurtain: "Cerrar selector de idioma",
			navigation: "Navegación principal",
			skipToContent: "Saltar al contenido",
			switchToDark: "Activar tema oscuro",
			switchToLight: "Activar tema claro",
		},
		footer: {
			description: "Encuentra tu próximo alojamiento vacacional.",
			navigation: "Navegación",
			contact: "Contacto",
		},
		hero: {
			eyebrow: "Alojamientos vacacionales",
			title: "Entre el mar y la montaña, a tu manera",
			description: "Tres alojamientos con carácter, entre el Mediterráneo de la Costa Brava y los paisajes de la Cerdanya.",
			cta: "Ver alojamientos",
		},
		sections: {
			propertiesTitle: "Nuestros alojamientos",
			propertiesDescription: "Explora los detalles de cada alojamiento.",
			highlightsTitle: "Lo más destacado",
			locationTitle: "Ubicación",
			aboutTitle: "Sobre el alojamiento",
			mapTitle: "Dónde estamos",
			mapApproximate: "El mapa señala la zona aproximada; Airbnb no publica la dirección exacta del alojamiento.",
			openMap: "Abrir en Google Maps",
		},
		contact: {
			phoneLabel: "Teléfono",
			cta: "Consultar disponibilidad",
			availability: "Pregunta por las fechas disponibles.",
		},
		facts: {
			guests: "Huéspedes",
			bedrooms: "Dormitorios",
			beds: "Camas",
			bathrooms: "Baños",
			bathroomSingle: "Baño",
		},
		detail: {
			backToProperties: "Volver a los alojamientos",
			viewDetails: "Ver detalles",
			reserve: "Consultar y reservar",
			viewOnAirbnb: "Ver en Airbnb",
			registration: "Número de registro",
		},
		gallery: {
			label: "Galería de imágenes",
			open: "Abrir galería",
			close: "Cerrar galería",
			previous: "Imagen anterior",
			next: "Imagen siguiente",
			image: "Imagen",
		},
	},
	ca: {
		header: {
			brand: "Allotjaments vacacionals",
			home: "Inici",
			properties: "Allotjaments",
			contact: "Contacte",
			language: "Idioma",
			openLanguageCurtain: "Canviar idioma",
			closeLanguageCurtain: "Tancar el selector d'idioma",
			navigation: "Navegació principal",
			skipToContent: "Ves al contingut",
			switchToDark: "Activa el tema fosc",
			switchToLight: "Activa el tema clar",
		},
		footer: {
			description: "Troba el teu proper allotjament vacacional.",
			navigation: "Navegació",
			contact: "Contacte",
		},
		hero: {
			eyebrow: "Allotjaments vacacionals",
			title: "Entre el mar i la muntanya, a la teva manera",
			description: "Tres allotjaments amb caràcter, entre la Mediterrània de la Costa Brava i els paisatges de la Cerdanya.",
			cta: "Veure allotjaments",
		},
		sections: {
			propertiesTitle: "Els nostres allotjaments",
			propertiesDescription: "Explora els detalls de cada allotjament.",
			highlightsTitle: "Punts destacats",
			locationTitle: "Ubicació",
			aboutTitle: "Sobre l'allotjament",
			mapTitle: "On som",
			mapApproximate: "El mapa assenyala la zona aproximada; Airbnb no publica l'adreça exacta de l'allotjament.",
			openMap: "Obrir a Google Maps",
		},
		contact: {
			phoneLabel: "Telèfon",
			cta: "Consultar disponibilitat",
			availability: "Pregunta per les dates disponibles.",
		},
		facts: {
			guests: "Hostes",
			bedrooms: "Dormitoris",
			beds: "Llits",
			bathrooms: "Banys",
			bathroomSingle: "Bany",
		},
		detail: {
			backToProperties: "Tornar als allotjaments",
			viewDetails: "Veure els detalls",
			reserve: "Consultar i reservar",
			viewOnAirbnb: "Veure a Airbnb",
			registration: "Número de registre",
		},
		gallery: {
			label: "Galeria d'imatges",
			open: "Obrir la galeria",
			close: "Tancar la galeria",
			previous: "Imatge anterior",
			next: "Imatge següent",
			image: "Imatge",
		},
	},
	en: {
		header: {
			brand: "Vacation rentals",
			home: "Home",
			properties: "Properties",
			contact: "Contact",
			language: "Language",
			openLanguageCurtain: "Change language",
			closeLanguageCurtain: "Close language selector",
			navigation: "Main navigation",
			skipToContent: "Skip to content",
			switchToDark: "Switch to dark theme",
			switchToLight: "Switch to light theme",
		},
		footer: {
			description: "Find your next vacation rental.",
			navigation: "Navigation",
			contact: "Contact",
		},
		hero: {
			eyebrow: "Vacation rentals",
			title: "Between sea and mountains, your way",
			description: "Three distinctive stays between the Mediterranean shores of the Costa Brava and the landscapes of Cerdanya.",
			cta: "Browse properties",
		},
		sections: {
			propertiesTitle: "Our properties",
			propertiesDescription: "Explore the details of each property.",
			highlightsTitle: "Highlights",
			locationTitle: "Location",
			aboutTitle: "About the property",
			mapTitle: "Where to find us",
			mapApproximate: "The map shows the approximate area; Airbnb does not publish the property's exact address.",
			openMap: "Open in Google Maps",
		},
		contact: {
			phoneLabel: "Phone",
			cta: "Ask about availability",
			availability: "Ask us about available dates.",
		},
		facts: {
			guests: "Guests",
			bedrooms: "Bedrooms",
			beds: "Beds",
			bathrooms: "Bathrooms",
			bathroomSingle: "Bathroom",
		},
		detail: {
			backToProperties: "Back to properties",
			viewDetails: "View details",
			reserve: "Enquire and book",
			viewOnAirbnb: "View on Airbnb",
			registration: "Registration number",
		},
		gallery: {
			label: "Image gallery",
			open: "Open gallery",
			close: "Close gallery",
			previous: "Previous image",
			next: "Next image",
			image: "Image",
		},
	},
	fr: {
		header: {
			brand: "Locations de vacances",
			home: "Accueil",
			properties: "Logements",
			contact: "Contact",
			language: "Langue",
			openLanguageCurtain: "Changer de langue",
			closeLanguageCurtain: "Fermer le sélecteur de langue",
			navigation: "Navigation principale",
			skipToContent: "Aller au contenu",
			switchToDark: "Activer le thème sombre",
			switchToLight: "Activer le thème clair",
		},
		footer: {
			description: "Trouvez votre prochaine location de vacances.",
			navigation: "Navigation",
			contact: "Contact",
		},
		hero: {
			eyebrow: "Locations de vacances",
			title: "Entre mer et montagne, à votre façon",
			description: "Trois hébergements de caractère, entre la Méditerranée de la Costa Brava et les paysages de la Cerdagne.",
			cta: "Voir les logements",
		},
		sections: {
			propertiesTitle: "Nos logements",
			propertiesDescription: "Découvrez les détails de chaque logement.",
			highlightsTitle: "Points forts",
			locationTitle: "Emplacement",
			aboutTitle: "À propos du logement",
			mapTitle: "Où nous trouver",
			mapApproximate: "La carte indique une zone approximative ; Airbnb ne publie pas l'adresse exacte du logement.",
			openMap: "Ouvrir dans Google Maps",
		},
		contact: {
			phoneLabel: "Téléphone",
			cta: "Demander les disponibilités",
			availability: "Renseignez-vous sur les dates disponibles.",
		},
		facts: {
			guests: "Voyageurs",
			bedrooms: "Chambres",
			beds: "Lits",
			bathrooms: "Salles de bain",
			bathroomSingle: "Salle de bain",
		},
		detail: {
			backToProperties: "Retour aux logements",
			viewDetails: "Voir les détails",
			reserve: "Se renseigner et réserver",
			viewOnAirbnb: "Voir sur Airbnb",
			registration: "Numéro d'enregistrement",
		},
		gallery: {
			label: "Galerie d'images",
			open: "Ouvrir la galerie",
			close: "Fermer la galerie",
			previous: "Image précédente",
			next: "Image suivante",
			image: "Image",
		},
	},
	it: {
		header: {
			brand: "Case vacanza",
			home: "Home",
			properties: "Alloggi",
			contact: "Contatti",
			language: "Lingua",
			openLanguageCurtain: "Cambia lingua",
			closeLanguageCurtain: "Chiudi il selettore della lingua",
			navigation: "Navigazione principale",
			skipToContent: "Vai al contenuto",
			switchToDark: "Attiva il tema scuro",
			switchToLight: "Attiva il tema chiaro",
		},
		footer: {
			description: "Trova il tuo prossimo alloggio per le vacanze.",
			navigation: "Navigazione",
			contact: "Contatti",
		},
		hero: {
			eyebrow: "Case vacanza",
			title: "Tra mare e montagna, a modo tuo",
			description: "Tre alloggi di carattere tra il Mediterraneo della Costa Brava e i paesaggi della Cerdanya.",
			cta: "Scopri gli alloggi",
		},
		sections: {
			propertiesTitle: "I nostri alloggi",
			propertiesDescription: "Scopri i dettagli di ogni alloggio.",
			highlightsTitle: "Punti di forza",
			locationTitle: "Posizione",
			aboutTitle: "Informazioni sull'alloggio",
			mapTitle: "Dove siamo",
			mapApproximate: "La mappa indica l'area approssimativa; Airbnb non pubblica l'indirizzo esatto dell'alloggio.",
			openMap: "Apri in Google Maps",
		},
		contact: {
			phoneLabel: "Telefono",
			cta: "Chiedi disponibilità",
			availability: "Contattaci per conoscere le date disponibili.",
		},
		facts: {
			guests: "Ospiti",
			bedrooms: "Camere da letto",
			beds: "Posti letto",
			bathrooms: "Bagni",
			bathroomSingle: "Bagno",
		},
		detail: {
			backToProperties: "Torna agli alloggi",
			viewDetails: "Scopri i dettagli",
			reserve: "Chiedi informazioni e prenota",
			viewOnAirbnb: "Vedi su Airbnb",
			registration: "Numero di registrazione",
		},
		gallery: {
			label: "Galleria di immagini",
			open: "Apri la galleria",
			close: "Chiudi la galleria",
			previous: "Immagine precedente",
			next: "Immagine successiva",
			image: "Immagine",
		},
	},
	de: {
		header: {
			brand: "Ferienunterkünfte",
			home: "Startseite",
			properties: "Unterkünfte",
			contact: "Kontakt",
			language: "Sprache",
			openLanguageCurtain: "Sprache ändern",
			closeLanguageCurtain: "Sprachauswahl schließen",
			navigation: "Hauptnavigation",
			skipToContent: "Zum Inhalt springen",
			switchToDark: "Dunkles Design aktivieren",
			switchToLight: "Helles Design aktivieren",
		},
		footer: {
			description: "Finden Sie Ihre nächste Ferienunterkunft.",
			navigation: "Navigation",
			contact: "Kontakt",
		},
		hero: {
			eyebrow: "Ferienunterkünfte",
			title: "Zwischen Meer und Bergen, ganz nach Ihrem Geschmack",
			description: "Drei besondere Unterkünfte zwischen dem Mittelmeer der Costa Brava und den Landschaften der Cerdanya.",
			cta: "Unterkünfte ansehen",
		},
		sections: {
			propertiesTitle: "Unsere Unterkünfte",
			propertiesDescription: "Entdecken Sie die Details jeder Unterkunft.",
			highlightsTitle: "Besondere Merkmale",
			locationTitle: "Lage",
			aboutTitle: "Über die Unterkunft",
			mapTitle: "Unser Standort",
			mapApproximate: "Die Karte zeigt nur die ungefähre Umgebung; Airbnb veröffentlicht nicht die genaue Adresse der Unterkunft.",
			openMap: "In Google Maps öffnen",
		},
		contact: {
			phoneLabel: "Telefon",
			cta: "Verfügbarkeit anfragen",
			availability: "Fragen Sie nach verfügbaren Terminen.",
		},
		facts: {
			guests: "Gäste",
			bedrooms: "Schlafzimmer",
			beds: "Betten",
			bathrooms: "Badezimmer",
			bathroomSingle: "Badezimmer",
		},
		detail: {
			backToProperties: "Zurück zu den Unterkünften",
			viewDetails: "Details ansehen",
			reserve: "Anfragen und buchen",
			viewOnAirbnb: "Auf Airbnb ansehen",
			registration: "Registrierungsnummer",
		},
		gallery: {
			label: "Bildergalerie",
			open: "Galerie öffnen",
			close: "Galerie schließen",
			previous: "Vorheriges Bild",
			next: "Nächstes Bild",
			image: "Bild",
		},
	},
	nl: {
		header: {
			brand: "Vakantieverblijven",
			home: "Home",
			properties: "Verblijven",
			contact: "Contact",
			language: "Taal",
			openLanguageCurtain: "Taal wijzigen",
			closeLanguageCurtain: "Taalkeuze sluiten",
			navigation: "Hoofdnavigatie",
			skipToContent: "Ga naar de inhoud",
			switchToDark: "Donker thema inschakelen",
			switchToLight: "Licht thema inschakelen",
		},
		footer: {
			description: "Vind je volgende vakantieverblijf.",
			navigation: "Navigatie",
			contact: "Contact",
		},
		hero: {
			eyebrow: "Vakantieverblijven",
			title: "Tussen zee en bergen, op jouw manier",
			description: "Drie karaktervolle verblijven tussen de Middellandse Zee van de Costa Brava en het landschap van Cerdanya.",
			cta: "Bekijk de verblijven",
		},
		sections: {
			propertiesTitle: "Onze verblijven",
			propertiesDescription: "Ontdek de details van elk verblijf.",
			highlightsTitle: "Uitgelicht",
			locationTitle: "Locatie",
			aboutTitle: "Over de accommodatie",
			mapTitle: "Waar je ons vindt",
			mapApproximate: "De kaart toont de omgeving bij benadering; Airbnb publiceert het exacte adres niet.",
			openMap: "Openen in Google Maps",
		},
		contact: {
			phoneLabel: "Telefoon",
			cta: "Vraag naar beschikbaarheid",
			availability: "Informeer naar beschikbare data.",
		},
		facts: {
			guests: "Gasten",
			bedrooms: "Slaapkamers",
			beds: "Bedden",
			bathrooms: "Badkamers",
			bathroomSingle: "Badkamer",
		},
		detail: {
			backToProperties: "Terug naar de verblijven",
			viewDetails: "Bekijk de details",
			reserve: "Informeer en boek",
			viewOnAirbnb: "Bekijk op Airbnb",
			registration: "Registratienummer",
		},
		gallery: {
			label: "Fotogalerij",
			open: "Galerij openen",
			close: "Galerij sluiten",
			previous: "Vorige afbeelding",
			next: "Volgende afbeelding",
			image: "Afbeelding",
		},
	},
	ru: {
		header: {
			brand: "Жильё для отдыха",
			home: "Главная",
			properties: "Варианты жилья",
			contact: "Контакты",
			language: "Язык",
			openLanguageCurtain: "Сменить язык",
			closeLanguageCurtain: "Закрыть выбор языка",
			navigation: "Основная навигация",
			skipToContent: "Перейти к содержимому",
			switchToDark: "Включить тёмную тему",
			switchToLight: "Включить светлую тему",
		},
		footer: {
			description: "Найдите жильё для следующего отдыха.",
			navigation: "Навигация",
			contact: "Контакты",
		},
		hero: {
			eyebrow: "Жильё для отдыха",
			title: "Море и горы — отдых по-вашему",
			description: "Три особенных места для отдыха между Средиземноморьем Коста-Бравы и пейзажами Серданьи.",
			cta: "Смотреть варианты жилья",
		},
		sections: {
			propertiesTitle: "Наши варианты жилья",
			propertiesDescription: "Подробнее о каждом варианте жилья.",
			highlightsTitle: "Особенности",
			locationTitle: "Расположение",
			aboutTitle: "Об объекте",
			mapTitle: "Расположение",
			mapApproximate: "На карте показан примерный район; Airbnb не публикует точный адрес жилья.",
			openMap: "Открыть в Google Maps",
		},
		contact: {
			phoneLabel: "Телефон",
			cta: "Узнать о доступности",
			availability: "Уточните доступные даты.",
		},
		facts: {
			guests: "Гости",
			bedrooms: "Спальни",
			beds: "Кровати",
			bathrooms: "Ванные комнаты",
			bathroomSingle: "Ванная комната",
		},
		detail: {
			backToProperties: "Вернуться к вариантам жилья",
			viewDetails: "Подробнее",
			reserve: "Уточнить и забронировать",
			viewOnAirbnb: "Посмотреть на Airbnb",
			registration: "Регистрационный номер",
		},
		gallery: {
			label: "Галерея изображений",
			open: "Открыть галерею",
			close: "Закрыть галерею",
			previous: "Предыдущее изображение",
			next: "Следующее изображение",
			image: "Изображение",
		},
	},
} satisfies Record<Locale, TranslationSet>;

/** Capacity facts for a rental; all values are plain numbers. */
export interface PropertyCapacity {
	guests: number;
	bedrooms: number;
	beds: number;
	bathrooms: number;
}

/** Localized information and booking details for one rental. */
export interface Property {
	slug: string;
	title: LocalizedText;
	location: LocalizedText;
	description: LocalizedText;
	intro: LocalizedText;
	highlights: Record<Locale, readonly [string, string, string]>;
	imageAlt: LocalizedText;
	gallery: readonly string[];
	about: LocalizedText;
	mapQuery: string;
	capacity: PropertyCapacity;
	registration: string;
	airbnbUrl: string;
	image: string;
}

/** The three vacation rentals shown on the site. */
export const properties = [
	{
		slug: "apartamento-playa-pals",
		title: {
			es: "Apartamento junto a Playa de Pals",
			ca: "Apartament al costat de la Platja de Pals",
			en: "Apartment beside Playa de Pals",
			fr: "Appartement près de la plage de Pals",
			it: "Appartamento vicino alla spiaggia di Pals",
			de: "Apartment nahe dem Strand von Pals",
			nl: "Appartement bij Playa de Pals",
			ru: "Апартаменты рядом с пляжем Пальс",
		},
		location: {
			es: "Pals",
			ca: "Pals",
			en: "Pals",
			fr: "Pals",
			it: "Pals",
			de: "Pals",
			nl: "Pals",
			ru: "Пальс",
		},
		description: {
			es: "Apartamento con patio privado, piscinas y jardín compartidos, y vistas al jardín y al mar.",
			ca: "Apartament amb pati privat, piscines i jardí compartits, i vistes al jardí i al mar.",
			en: "Apartment with a private patio, shared pools and garden, and garden and sea views.",
			fr: "Appartement avec patio privé, piscines et jardin partagés, et vue sur le jardin et la mer.",
			it: "Appartamento con patio privato, piscine e giardino in comune, vista sul giardino e sul mare.",
			de: "Apartment mit privater Terrasse, gemeinschaftlichen Pools und Garten sowie Garten- und Meerblick.",
			nl: "Appartement met een privépatio, gedeelde zwembaden en tuin, en uitzicht op de tuin en zee.",
			ru: "Апартаменты с частным патио, общими бассейнами и садом, с видом на сад и море.",
		},
		intro: {
			es: "Este apartamento en Pals cuenta con patio privado y vistas al jardín y al mar. Comparte piscinas y jardín con acceso directo a la playa; Gola del Ter está a 10 minutos a pie.",
			ca: "Aquest apartament a Pals té pati privat i vistes al jardí i al mar. Comparteix piscines i jardí amb accés directe a la platja; la Gola del Ter és a 10 minuts a peu.",
			en: "This apartment in Pals has a private patio and garden and sea views. It shares pools and a garden with direct beach access; Gola del Ter is a 10-minute walk away.",
			fr: "Cet appartement à Pals dispose d'un patio privé et offre une vue sur le jardin et la mer. Il partage des piscines et un jardin avec accès direct à la plage ; la Gola del Ter est à 10 minutes à pied.",
			it: "Questo appartamento a Pals dispone di un patio privato e offre una vista sul giardino e sul mare. Le piscine e il giardino con accesso diretto alla spiaggia sono condivisi; la Gola del Ter è raggiungibile a piedi in 10 minuti.",
			de: "Dieses Apartment in Pals bietet eine private Terrasse sowie Garten- und Meerblick. Pools und Garten mit direktem Strandzugang werden gemeinschaftlich genutzt; die Gola del Ter ist 10 Gehminuten entfernt.",
			nl: "Dit appartement in Pals heeft een privépatio en uitzicht op de tuin en zee. De zwembaden en tuin met directe toegang tot het strand worden gedeeld; Gola del Ter ligt op 10 minuten lopen.",
			ru: "В этих апартаментах в Пальсе есть частное патио и вид на сад и море. Бассейны и сад с прямым выходом к пляжу общие; до Гола-дель-Тер — 10 минут пешком.",
		},
		highlights: {
			es: [
				"Piscinas y jardín compartidos con acceso directo a la playa",
				"Patio privado con vistas al jardín y al mar",
				"Cocina, Wi-Fi y paseo de 10 minutos hasta Gola del Ter",
			],
			ca: [
				"Piscines i jardí compartits amb accés directe a la platja",
				"Pati privat amb vistes al jardí i al mar",
				"Cuina, Wi-Fi i passeig de 10 minuts fins a la Gola del Ter",
			],
			en: [
				"Shared pools and garden with direct beach access",
				"Private patio with garden and sea views",
				"Kitchen, Wi-Fi and a 10-minute walk to Gola del Ter",
			],
			fr: [
				"Piscines et jardin partagés avec accès direct à la plage",
				"Patio privé avec vue sur le jardin et la mer",
				"Cuisine, Wi-Fi et Gola del Ter à 10 minutes à pied",
			],
			it: [
				"Piscine e giardino condivisi con accesso diretto alla spiaggia",
				"Patio privato con vista sul giardino e sul mare",
				"Cucina, Wi-Fi e Gola del Ter a 10 minuti a piedi",
			],
			de: [
				"Gemeinschaftliche Pools und Garten mit direktem Strandzugang",
				"Private Terrasse mit Garten- und Meerblick",
				"Küche, WLAN und 10 Gehminuten bis zur Gola del Ter",
			],
			nl: [
				"Gedeelde zwembaden en tuin met directe toegang tot het strand",
				"Privépatio met uitzicht op de tuin en zee",
				"Keuken, wifi en 10 minuten lopen naar Gola del Ter",
			],
			ru: [
				"Общие бассейны и сад с прямым выходом к пляжу",
				"Частное патио с видом на сад и море",
				"Кухня, Wi-Fi и 10 минут пешком до Гола-дель-Тер",
			],
		},
		imageAlt: {
			es: "Acceso a la playa, piscina compartida y entorno costero del alojamiento en Pals",
			ca: "Accés a la platja, piscina compartida i entorn costaner de l'allotjament a Pals",
			en: "Beach access, shared pool and coastal setting at the Pals holiday rental",
			fr: "Accès à la plage, piscine partagée et cadre côtier du logement à Pals",
			it: "Accesso alla spiaggia, piscina condivisa e contesto costiero dell'alloggio a Pals",
			de: "Strandzugang, Gemeinschaftspool und Küstenumgebung der Ferienwohnung in Pals",
			nl: "Strandtoegang, gedeeld zwembad en kustomgeving van de vakantiewoning in Pals",
			ru: "Выход к пляжу, общий бассейн и прибрежная территория жилья в Пальсе",
		},
		capacity: { guests: 4, bedrooms: 2, beds: 4, bathrooms: 1 },
		registration: "HUTG061562",
		airbnbUrl: "https://www.airbnb.es/rooms/597576367477850489",
		image: "/images/apartamento-playa-pals-01.webp",
		gallery: [
			"/images/apartamento-playa-pals-01.webp",
			"/images/apartamento-playa-pals-02.webp",
			"/images/apartamento-playa-pals-03.webp",
			"/images/apartamento-playa-pals-04.webp",
			"/images/apartamento-playa-pals-05.webp",
			"/images/apartamento-playa-pals-06.webp",
			"/images/apartamento-playa-pals-07.webp",
			"/images/apartamento-playa-pals-08.webp",
			"/images/apartamento-playa-pals-09.webp",
		],
		about: {
			es: "Apartamento en una zona residencial tranquila junto a Playa de Pals y el campo de golf. Tiene patio privado; la comunidad dispone de jardín, una piscina infantil y otra grande con escalera adaptada, además de acceso directo compartido a la playa. Cerca hay restaurantes y supermercado, y la playa de la Gola del Ter queda a unos 10 minutos a pie.",
			ca: "Apartament en una zona residencial tranquil·la al costat de la Platja de Pals i del camp de golf. Té pati privat; la comunitat disposa de jardí, una piscina infantil i una altra de gran amb escala adaptada, a més d'accés directe compartit a la platja. A prop hi ha restaurants i un supermercat, i la platja de la Gola del Ter és a uns 10 minuts a peu.",
			en: "Set in a quiet residential area beside Playa de Pals and the golf course, this apartment has a private patio. The shared grounds include a garden, a children's pool and a larger pool with adapted steps, plus shared direct access to the beach. Restaurants and a supermarket are nearby, and Gola del Ter beach is about a 10-minute walk away.",
			fr: "Situé dans un quartier résidentiel calme près de la plage de Pals et du golf, cet appartement dispose d'un patio privé. Les espaces communs comprennent un jardin, une pataugeoire et une grande piscine avec escalier adapté, ainsi qu'un accès partagé direct à la plage. Restaurants et supermarché sont à proximité ; la plage de la Gola del Ter est à environ 10 minutes à pied.",
			it: "Situato in una tranquilla zona residenziale vicino alla spiaggia di Pals e al campo da golf, questo appartamento dispone di un patio privato. Gli spazi comuni comprendono un giardino, una piscina per bambini e una piscina più grande con gradini accessibili, oltre all'accesso diretto condiviso alla spiaggia. Ristoranti e supermercato sono nelle vicinanze; la spiaggia della Gola del Ter dista circa 10 minuti a piedi.",
			de: "Das Apartment liegt in einer ruhigen Wohngegend nahe dem Strand von Pals und dem Golfplatz und verfügt über eine private Terrasse. Zur gemeinschaftlichen Anlage gehören ein Garten, ein Kinderbecken und ein großes Becken mit angepasster Treppe sowie ein gemeinsamer direkter Strandzugang. Restaurants und ein Supermarkt sind in der Nähe; der Strand Gola del Ter ist etwa 10 Gehminuten entfernt.",
			nl: "Dit appartement ligt in een rustige woonwijk bij Playa de Pals en de golfbaan en heeft een privépatio. De gedeelde tuin beschikt over een kinderbad en een groot zwembad met aangepaste trap, en biedt directe gezamenlijke toegang tot het strand. Restaurants en een supermarkt zijn vlakbij; het strand van Gola del Ter ligt op ongeveer 10 minuten lopen.",
			ru: "Апартаменты находятся в тихом жилом районе рядом с пляжем Пальс и полем для гольфа; есть частное патио. На общей территории расположены сад, детский бассейн и большой бассейн с удобным входом по ступеням, а также общий прямой выход к пляжу. Рядом есть рестораны и супермаркет; до пляжа Гола-дель-Тер около 10 минут пешком.",
		},
		mapQuery: "Platja de Pals, Pals, Girona, Spain",
	},
	{
		slug: "chalet-tartera-das",
		title: {
			es: "Chalet vacacional en Tartera, Das",
			ca: "Xalet vacacional a Tartera, Das",
			en: "Holiday chalet in Tartera, Das",
			fr: "Chalet de vacances à Tartera, Das",
			it: "Chalet vacanze a Tartera, Das",
			de: "Ferienchalet in Tartera, Das",
			nl: "Vakantiechalet in Tartera, Das",
			ru: "Шале для отдыха в Тартере, Дас",
		},
		location: {
			es: "Das, Cerdanya",
			ca: "Das, Cerdanya",
			en: "Das, Cerdanya",
			fr: "Das, Cerdagne",
			it: "Das, Cerdanya",
			de: "Das, Cerdanya",
			nl: "Das, Cerdanya",
			ru: "Дас, Серданья",
		},
		description: {
			es: "Chalet con jardín privado de 4.000 m², vistas a la montaña, chimenea exterior y barbacoa.",
			ca: "Xalet amb jardí privat de 4.000 m², vistes a la muntanya, llar de foc exterior i barbacoa.",
			en: "Chalet with a 4,000 m² private garden, mountain views, an outdoor fireplace and BBQ.",
			fr: "Chalet avec jardin privé de 4 000 m², vue sur la montagne, cheminée extérieure et barbecue.",
			it: "Chalet con giardino privato di 4.000 m², vista sulle montagne, camino esterno e barbecue.",
			de: "Chalet mit 4.000 m² großem Privatgarten, Bergblick, Außenkamin und Grill.",
			nl: "Chalet met een privétuin van 4.000 m², uitzicht op de bergen, buitenhaard en barbecue.",
			ru: "Шале с частным садом площадью 4 000 м², видом на горы, уличным камином и барбекю.",
		},
		intro: {
			es: "Este chalet en Tartera, Das, tiene un jardín privado de 4.000 m², vistas a la montaña, chimenea exterior y barbacoa. Está cerca de Masella y La Molina.",
			ca: "Aquest xalet a Tartera, Das, té un jardí privat de 4.000 m², vistes a la muntanya, llar de foc exterior i barbacoa. És a prop de Masella i la Molina.",
			en: "This chalet in Tartera, Das, has a 4,000 m² private garden, mountain views, an outdoor fireplace and a BBQ. It is close to Masella and La Molina.",
			fr: "Ce chalet à Tartera, Das, possède un jardin privé de 4 000 m², une vue sur la montagne, une cheminée extérieure et un barbecue. Il se trouve près de Masella et de La Molina.",
			it: "Questo chalet a Tartera, Das, dispone di un giardino privato di 4.000 m², vista sulle montagne, camino esterno e barbecue. Si trova vicino a Masella e La Molina.",
			de: "Dieses Chalet in Tartera, Das, verfügt über einen 4.000 m² großen Privatgarten, Bergblick, einen Außenkamin und einen Grill. Masella und La Molina liegen in der Nähe.",
			nl: "Dit chalet in Tartera, Das, heeft een privétuin van 4.000 m², uitzicht op de bergen, een buitenhaard en een barbecue. Masella en La Molina liggen vlakbij.",
			ru: "В этом шале в Тартере, Дас, есть частный сад площадью 4 000 м², вид на горы, уличный камин и барбекю. Рядом находятся Маселья и Ла-Молина.",
		},
		highlights: {
			es: [
				"Jardín privado de 4.000 m²",
				"Vistas a la montaña, chimenea exterior y barbacoa",
				"Cerca de Masella y La Molina",
			],
			ca: [
				"Jardí privat de 4.000 m²",
				"Vistes a la muntanya, llar de foc exterior i barbacoa",
				"A prop de Masella i la Molina",
			],
			en: [
				"4,000 m² private garden",
				"Mountain views, outdoor fireplace and BBQ",
				"Close to Masella and La Molina",
			],
			fr: [
				"Jardin privé de 4 000 m²",
				"Vue sur la montagne, cheminée extérieure et barbecue",
				"Près de Masella et de La Molina",
			],
			it: [
				"Giardino privato di 4.000 m²",
				"Vista sulle montagne, camino esterno e barbecue",
				"Vicino a Masella e La Molina",
			],
			de: [
				"4.000 m² großer Privatgarten",
				"Bergblick, Außenkamin und Grill",
				"Masella und La Molina in der Nähe",
			],
			nl: [
				"Privétuin van 4.000 m²",
				"Uitzicht op de bergen, buitenhaard en barbecue",
				"Dicht bij Masella en La Molina",
			],
			ru: [
				"Частный сад площадью 4 000 м²",
				"Вид на горы, уличный камин и барбекю",
				"Рядом с Масельей и Ла-Молиной",
			],
		},
		imageAlt: {
			es: "Chalet y espacios exteriores en Tartera, Das",
			ca: "Xalet i espais exteriors a Tartera, Das",
			en: "Chalet and outdoor spaces in Tartera, Das",
			fr: "Chalet et espaces extérieurs à Tartera, Das",
			it: "Chalet e spazi esterni a Tartera, Das",
			de: "Chalet und Außenbereiche in Tartera, Das",
			nl: "Chalet en buitenruimtes in Tartera, Das",
			ru: "Шале и территория вокруг него в Тартере, Дас",
		},
		capacity: { guests: 10, bedrooms: 4, beds: 7, bathrooms: 3.5 },
		registration: "HUTL-001214",
		airbnbUrl: "https://www.airbnb.es/rooms/17541319",
		image: "/images/chalet-tartera-das-01.webp",
		gallery: [
			"/images/chalet-tartera-das-01.webp",
			"/images/chalet-tartera-das-02.webp",
			"/images/chalet-tartera-das-03.webp",
			"/images/chalet-tartera-das-04.webp",
			"/images/chalet-tartera-das-05.webp",
			"/images/chalet-tartera-das-06.webp",
			"/images/chalet-tartera-das-07.webp",
			"/images/chalet-tartera-das-08.webp",
		],
		about: {
			es: "Casa de estilo nórdico en una parcela privada de 4.000 m². Cuenta con cuatro habitaciones dobles, dos de ellas suites, una sala de juegos para los más pequeños y un salón amplio con chimenea. En el exterior hay mobiliario para descansar y una zona de barbacoa. Para llegar a las pistas de Masella y La Molina es imprescindible disponer de coche.",
			ca: "Casa d'estil nòrdic en una parcel·la privada de 4.000 m². Té quatre habitacions dobles, dues de les quals són suites, una sala de jocs per als més petits i un saló ampli amb llar de foc. A l'exterior hi ha mobiliari per descansar i una zona de barbacoa. Per arribar a les pistes de Masella i la Molina és imprescindible disposar de cotxe.",
			en: "A Nordic-style home on a private 4,000 m² plot, with four double bedrooms (two en-suite), a playroom for children and a spacious living room with a fireplace. The outdoor area has seating and a barbecue. A car is essential for reaching the Masella and La Molina ski slopes.",
			fr: "Maison de style nordique sur un terrain privé de 4 000 m², avec quatre chambres doubles, dont deux suites, une salle de jeux pour les enfants et un grand séjour avec cheminée. L'extérieur est aménagé avec du mobilier et un espace barbecue. Une voiture est indispensable pour rejoindre les pistes de Masella et de La Molina.",
			it: "Casa in stile nordico su un terreno privato di 4.000 m², con quattro camere doppie, due delle quali con bagno privato, una sala giochi per i bambini e un ampio soggiorno con camino. All'esterno ci sono posti a sedere e un'area barbecue. L'auto è indispensabile per raggiungere le piste da sci di Masella e La Molina.",
			de: "Das Haus im nordischen Stil liegt auf einem 4.000 m² großen Privatgrundstück. Es bietet vier Doppelzimmer, davon zwei mit eigenem Bad, ein Spielzimmer für Kinder und ein großes Wohnzimmer mit Kamin. Draußen gibt es Sitzgelegenheiten und einen Grill. Für die Anfahrt zu den Skigebieten Masella und La Molina ist ein Auto erforderlich.",
			nl: "Een huis in Scandinavische stijl op een privéterrein van 4.000 m², met vier tweepersoonsslaapkamers (waarvan twee en-suite), een speelkamer voor kinderen en een ruime woonkamer met open haard. Buiten zijn zitplaatsen en een barbecue. Een auto is noodzakelijk om de skipistes van Masella en La Molina te bereiken.",
			ru: "Дом в скандинавском стиле расположен на частном участке площадью 4 000 м². В нём четыре спальни с двуспальными кроватями, две из них — с собственными ванными, игровая комната для детей и просторная гостиная с камином. На улице есть мебель для отдыха и зона барбекю. Для поездок на горнолыжные склоны Маселья и Ла-Молина необходим автомобиль.",
		},
		mapQuery: "Tartera, Das, Girona, Spain",
	},
	{
		slug: "villa-cala-del-rey",
		title: {
			es: "Villa Cala del Rey",
			ca: "Vil·la Cala del Rey",
			en: "Cala del Rey Villa",
			fr: "Villa Cala del Rey",
			it: "Villa Cala del Rey",
			de: "Villa Cala del Rey",
			nl: "Villa Cala del Rey",
			ru: "Вилла Cala del Rey",
		},
		location: {
			es: "Sa Riera, Begur",
			ca: "Sa Riera, Begur",
			en: "Sa Riera, Begur",
			fr: "Sa Riera, Begur",
			it: "Sa Riera, Begur",
			de: "Sa Riera, Begur",
			nl: "Sa Riera, Begur",
			ru: "Са-Риера, Бегур",
		},
		description: {
			es: "Villa con piscina privada, jardín de 3.000 m², terrazas con vistas al mar y barbacoa.",
			ca: "Vil·la amb piscina privada, jardí de 3.000 m², terrasses amb vistes al mar i barbacoa.",
			en: "Villa with a private pool, 3,000 m² garden, sea-view terraces and BBQ.",
			fr: "Villa avec piscine privée, jardin de 3 000 m², terrasses avec vue sur la mer et barbecue.",
			it: "Villa con piscina privata, giardino di 3.000 m², terrazze vista mare e barbecue.",
			de: "Villa mit privatem Pool, 3.000 m² großem Garten, Terrassen mit Meerblick und Grill.",
			nl: "Villa met privézwembad, tuin van 3.000 m², terrassen met zeezicht en barbecue.",
			ru: "Вилла с частным бассейном, садом площадью 3 000 м², террасами с видом на море и барбекю.",
		},
		intro: {
			es: "Villa Cala del Rey, en Sa Riera, Begur, cuenta con piscina privada, jardín de 3.000 m², terrazas con vistas al mar y barbacoa. Se puede ir a pie a Sa Riera, Illa Roja y Platja del Racó.",
			ca: "La vil·la Cala del Rey, a Sa Riera, Begur, té piscina privada, jardí de 3.000 m², terrasses amb vistes al mar i barbacoa. Es pot anar a peu a Sa Riera, Illa Roja i la platja del Racó.",
			en: "Cala del Rey Villa in Sa Riera, Begur, has a private pool, a 3,000 m² garden, sea-view terraces and a BBQ. Sa Riera, Illa Roja and Platja del Racó are within walking distance.",
			fr: "La villa Cala del Rey, à Sa Riera, Begur, dispose d'une piscine privée, d'un jardin de 3 000 m², de terrasses avec vue sur la mer et d'un barbecue. Sa Riera, Illa Roja et Platja del Racó sont accessibles à pied.",
			it: "Villa Cala del Rey, a Sa Riera, Begur, dispone di una piscina privata, un giardino di 3.000 m², terrazze vista mare e barbecue. Sa Riera, Illa Roja e Platja del Racó sono raggiungibili a piedi.",
			de: "Die Villa Cala del Rey in Sa Riera, Begur, bietet einen privaten Pool, einen 3.000 m² großen Garten, Terrassen mit Meerblick und einen Grill. Sa Riera, Illa Roja und Platja del Racó sind zu Fuß erreichbar.",
			nl: "Villa Cala del Rey in Sa Riera, Begur, heeft een privézwembad, een tuin van 3.000 m², terrassen met zeezicht en een barbecue. Sa Riera, Illa Roja en Platja del Racó zijn te voet bereikbaar.",
			ru: "Вилла Cala del Rey в Са-Риера, Бегур, располагает частным бассейном, садом площадью 3 000 м², террасами с видом на море и барбекю. До Са-Риера, Илья-Роха и Платжа-дель-Рако можно дойти пешком.",
		},
		highlights: {
			es: [
				"Piscina privada y jardín de 3.000 m²",
				"Terrazas con vistas al mar y barbacoa",
				"A pie de Sa Riera, Illa Roja y Platja del Racó",
			],
			ca: [
				"Piscina privada i jardí de 3.000 m²",
				"Terrasses amb vistes al mar i barbacoa",
				"A peu de Sa Riera, Illa Roja i la platja del Racó",
			],
			en: [
				"Private pool and 3,000 m² garden",
				"Sea-view terraces and BBQ",
				"Walkable to Sa Riera, Illa Roja and Platja del Racó",
			],
			fr: [
				"Piscine privée et jardin de 3 000 m²",
				"Terrasses avec vue sur la mer et barbecue",
				"Sa Riera, Illa Roja et Platja del Racó accessibles à pied",
			],
			it: [
				"Piscina privata e giardino di 3.000 m²",
				"Terrazze vista mare e barbecue",
				"Sa Riera, Illa Roja e Platja del Racó raggiungibili a piedi",
			],
			de: [
				"Privater Pool und 3.000 m² großer Garten",
				"Terrassen mit Meerblick und Grill",
				"Sa Riera, Illa Roja und Platja del Racó zu Fuß erreichbar",
			],
			nl: [
				"Privézwembad en tuin van 3.000 m²",
				"Terrassen met zeezicht en barbecue",
				"Sa Riera, Illa Roja en Platja del Racó op loopafstand",
			],
			ru: [
				"Частный бассейн и сад площадью 3 000 м²",
				"Террасы с видом на море и барбекю",
				"До Са-Риера, Илья-Роха и Платжа-дель-Рако можно дойти пешком",
			],
		},
		imageAlt: {
			es: "Vistas de la costa y espacios exteriores de Villa Cala del Rey, Sa Riera",
			ca: "Vistes de la costa i espais exteriors de la vil·la Cala del Rey, Sa Riera",
			en: "Coastal views and outdoor spaces at Cala del Rey Villa, Sa Riera",
			fr: "Vue sur la côte et espaces extérieurs de la villa Cala del Rey, Sa Riera",
			it: "Vista sulla costa e spazi esterni di Villa Cala del Rey, Sa Riera",
			de: "Küstenblick und Außenbereiche der Villa Cala del Rey in Sa Riera",
			nl: "Uitzicht op de kust en buitenruimtes van Villa Cala del Rey, Sa Riera",
			ru: "Виды на побережье и открытые пространства виллы Cala del Rey в Са-Риера",
		},
		capacity: { guests: 10, bedrooms: 5, beds: 6, bathrooms: 3 },
		registration: "HUTG-010491",
		airbnbUrl: "https://www.airbnb.es/rooms/1336991650614082073",
		image: "/images/villa-cala-del-rey-01.webp",
		gallery: [
			"/images/villa-cala-del-rey-01.webp",
			"/images/villa-cala-del-rey-02.webp",
			"/images/villa-cala-del-rey-03.webp",
			"/images/villa-cala-del-rey-04.webp",
			"/images/villa-cala-del-rey-05.webp",
			"/images/villa-cala-del-rey-06.webp",
			"/images/villa-cala-del-rey-07.webp",
			"/images/villa-cala-del-rey-08.webp",
			"/images/villa-cala-del-rey-09.webp",
		],
		about: {
			es: "Villa mediterránea de tres plantas, con jardín de 3.000 m², piscina privada, varias terrazas con vistas al mar y a las Islas Medes, barbacoa y patio interior de piedra. La distribución incluye salón-comedor con chimenea y salida a una terraza, cocina independiente equipada, dormitorios dobles y suites. El anuncio sitúa la Platja del Racó a unos 500 m y Sa Riera a unos 600 m, ambas accesibles a pie. También indica que los huéspedes deben facilitar documentación para el registro y abonar la tasa turística en efectivo a la llegada.",
			ca: "Vil·la mediterrània de tres plantes, amb jardí de 3.000 m², piscina privada, diverses terrasses amb vistes al mar i a les Illes Medes, barbacoa i pati interior de pedra. La distribució inclou sala d'estar i menjador amb llar de foc i sortida a una terrassa, cuina independent equipada, dormitoris dobles i suites. L'anunci situa la Platja del Racó a uns 500 m i Sa Riera a uns 600 m, totes dues accessibles a peu. També indica que els hostes han de facilitar documentació per al registre i abonar la taxa turística en efectiu a l'arribada.",
			en: "A three-level Mediterranean villa with a 3,000 m² garden, private pool, several terraces overlooking the sea and the Medes Islands, a barbecue and a stone-walled interior patio. It has a living-dining room with a fireplace and terrace access, a separate equipped kitchen, double bedrooms and suites. The listing places Platja del Racó about 500 m away and Sa Riera about 600 m away, both within walking distance. It also says guests must provide identification for registration and pay the tourist tax in cash on arrival.",
			fr: "Villa méditerranéenne sur trois niveaux, avec un jardin de 3 000 m², une piscine privée, plusieurs terrasses donnant sur la mer et les îles Medes, un barbecue et un patio intérieur en pierre. Elle comprend un séjour-salle à manger avec cheminée et accès à une terrasse, une cuisine indépendante équipée, des chambres doubles et des suites. L'annonce situe la Platja del Racó à environ 500 m et Sa Riera à environ 600 m, toutes deux accessibles à pied. Elle précise également que les voyageurs doivent fournir leurs documents pour l'enregistrement et régler la taxe de séjour en espèces à l'arrivée.",
			it: "Villa mediterranea su tre livelli con giardino di 3.000 m², piscina privata, diverse terrazze con vista sul mare e sulle Isole Medes, barbecue e patio interno in pietra. Comprende un soggiorno-sala da pranzo con camino e accesso a una terrazza, una cucina separata attrezzata, camere doppie e suite. Secondo l'annuncio, Platja del Racó dista circa 500 m e Sa Riera circa 600 m; entrambe sono raggiungibili a piedi. L'annuncio specifica inoltre che gli ospiti devono fornire i documenti per la registrazione e pagare in contanti la tassa di soggiorno all'arrivo.",
			de: "Mediterrane Villa auf drei Ebenen mit 3.000 m² großem Garten, privatem Pool, mehreren Terrassen mit Blick auf das Meer und die Medes-Inseln, Grill und einem steinernen Innenhof. Sie bietet einen Wohn- und Essbereich mit Kamin und Terrassenzugang, eine separate ausgestattete Küche sowie Doppelzimmer und Suiten. Laut Inserat ist die Platja del Racó etwa 500 m und Sa Riera etwa 600 m entfernt; beide sind zu Fuß erreichbar. Außerdem müssen Gäste laut Inserat ihre Ausweisdokumente zur Registrierung vorlegen und die Touristensteuer bei der Ankunft bar bezahlen.",
			nl: "Mediterrane villa met drie verdiepingen, een tuin van 3.000 m², privézwembad, meerdere terrassen met uitzicht op zee en de Medes-eilanden, barbecue en een stenen binnenpatio. De villa heeft een woon-eetkamer met open haard en toegang tot een terras, een aparte ingerichte keuken en tweepersoonsslaapkamers en suites. Volgens de advertentie ligt Platja del Racó op ongeveer 500 m en Sa Riera op ongeveer 600 m; beide zijn te voet bereikbaar. De advertentie vermeldt ook dat gasten hun identiteitsdocumenten moeten aanleveren voor registratie en de toeristenbelasting bij aankomst contant betalen.",
			ru: "Средиземноморская вилла в три уровня с садом площадью 3 000 м², частным бассейном, несколькими террасами с видом на море и острова Медес, зоной барбекю и внутренним каменным патио. В доме есть гостиная-столовая с камином и выходом на террасу, отдельная оборудованная кухня, спальни с двуспальными кроватями и сьюты. В объявлении указано, что до пляжа Платжа-дель-Рако около 500 м, а до Са-Риера около 600 м; до обоих можно дойти пешком. Также в объявлении указано, что гостям необходимо предоставить документы для регистрации и оплатить туристический сбор наличными по прибытии.",
		},
		mapQuery: "Sa Riera, Begur, Girona, Spain",
	},
] satisfies readonly Property[];
