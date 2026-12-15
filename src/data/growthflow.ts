import havenImg from '../assets/images/haven_barbershop_montreal_1797344452311.jpg';
import kinatexImg from '../assets/images/kinatex_physio_montreal_1797344453012.jpg';
import oliveImg from '../assets/images/olive_bakery_montreal_1797344452052.jpg';

export type Lang = 'en' | 'fr';

export const CONTACT_INFO = {
  email: 'edouardscorteanu@gmail.com',
  phoneDisplay: '+1 (438) 813-3482',
  phoneHref: 'tel:+14388133482',
  emailHref: 'mailto:edouardscorteanu@gmail.com',
} as const;

export const REFERRAL_CODE = 'GROWTH5' as const;
export const REFERRAL_DISCOUNT_PERCENT = 5 as const;

export interface BusinessService {
  nameEn: string;
  nameFr: string;
  descEn: string;
  descFr: string;
  price: string;
  dur: string;
}

export interface MontrealBusiness {
  id: string;
  name: string;
  image: string;
  imgAltEn: string;
  imgAltFr: string;
  categoryEn: string;
  categoryFr: string;
  metricEn: string;
  metricFr: string;
  summaryEn: string;
  summaryFr: string;
  taglineEn: string;
  taglineFr: string;
  address: string;
  phone: string;
  hoursEn: string;
  hoursFr: string;
  ig: string;
  tk: string;
  services: BusinessService[];
}

export const MONTREAL_BUSINESSES: MontrealBusiness[] = [
  {
    id: 'haven',
    name: 'Haven Barbershop',
    image: havenImg,
    imgAltEn: 'Haven Barbershop interior in Montréal with wood styling stations and warm gold lighting',
    imgAltFr: 'Intérieur de Haven Barbershop à Montréal avec postes de coiffage en bois et éclairage doré',
    categoryEn: "Barbershop & Men's Grooming · Montréal, QC",
    categoryFr: 'Barbier & Soins pour Hommes · Montréal, QC',
    metricEn: '+68% Online Bookings in 90 Days',
    metricFr: '+68 % de réservations en ligne en 90 jours',
    summaryEn:
      'Replaced phone-only walk-in check-ins and DMs with a single bilingual chair-booking storefront on Rue Saint-Jacques.',
    summaryFr:
      'A remplacé les appels manqués et les DM par une vitrine bilingue de réservation de chaise sur la rue Saint-Jacques.',
    taglineEn: 'Tailored scissor & fade cuts, hot towel shaves, and 24/7 chair booking in Montréal.',
    taglineFr:
      'Coupes aux ciseaux et dégradés, rasage à la serviette chaude et réservation 24/7 à Montréal.',
    address: '3289 Rue Saint-Jacques, Montréal, QC H4C 1G8',
    phone: '(514) 846-6636',
    hoursEn: 'Tue–Fri · 10:00 AM – 7:00 PM · Sat · 10:00 AM – 5:00 PM',
    hoursFr: 'Mar–Ven · 10h00 – 19h00 · Sam · 10h00 – 17h00',
    ig: '@havenbarbershop',
    tk: '@havenbarbershop',
    services: [
      {
        nameEn: 'Signature Haircut & Wash',
        nameFr: 'Coupe Signature & Shampoing',
        descEn: 'Precision scissor & clipper cut with styling finish.',
        descFr: 'Coupe précise aux ciseaux et tondeuse avec coiffage.',
        price: '$45',
        dur: '45 min',
      },
      {
        nameEn: 'Haircut & Hot Towel Beard',
        nameFr: 'Coupe & Barbe Serviette Chaude',
        descEn: 'Full cut paired with straight-razor beard sculpting.',
        descFr: 'Coupe complète et taille de barbe au rasoir droit.',
        price: '$65',
        dur: '60 min',
      },
      {
        nameEn: 'Traditional Straight Razor Shave',
        nameFr: 'Rasage Traditionnel au Rasoir',
        descEn: 'Eucalyptus steam towels and soothing balm finish.',
        descFr: 'Serviettes chaudes à l’eucalyptus et baume apaisant.',
        price: '$40',
        dur: '35 min',
      },
    ],
  },
  {
    id: 'olive',
    name: 'Olive et Gourmando',
    image: oliveImg,
    imgAltEn:
      'Olive et Gourmando bakery counter in Old Montréal with fresh croissants and sourdough loaves',
    imgAltFr:
      'Comptoir d’Olive et Gourmando dans le Vieux-Montréal avec croissants et pains au levain',
    categoryEn: 'Artisanal Bakery & Café · Old Montréal, QC',
    categoryFr: 'Boulangerie & Café Artisanal · Vieux-Montréal, QC',
    metricEn: '12 hrs/wk Saved on Catering & Group Orders',
    metricFr: '12 h/sem économisées sur les commandes traiteur',
    summaryEn:
      'Streamlined office brunch boxes, pastry platters, and group pickup slots into instant scheduled orders.',
    summaryFr:
      'A centralisé les boîtes brunch, plateaux de viennoiseries et créneaux de cueillette en ligne.',
    taglineEn:
      'Iconic Old Montréal artisanal breads, paninis, pastries, and scheduled group catering boxes.',
    taglineFr:
      'Pains artisanaux, paninis, viennoiseries et boîtes traiteur emblématiques du Vieux-Montréal.',
    address: '351 Rue St-Paul Ouest, Montréal, QC H2Y 2A7',
    phone: '(514) 350-1083',
    hoursEn: 'Mon–Fri · 8:00 AM – 4:00 PM · Sat–Sun · 8:00 AM – 5:00 PM',
    hoursFr: 'Lun–Ven · 8h00 – 16h00 · Sam–Dim · 8h00 – 17h00',
    ig: '@oliveetgourmando',
    tk: '@oliveetgourmando',
    services: [
      {
        nameEn: 'Morning Pastry & Viennoiserie Box',
        nameFr: 'Boîte Viennoiseries du Matin',
        descEn: 'Assorted croissants, brioches, and muffins for 8 guests.',
        descFr: 'Assortiment de croissants, brioches et muffins pour 8 personnes.',
        price: '$52',
        dur: 'Pickup slot',
      },
      {
        nameEn: 'Signature Panini Lunch Platter',
        nameFr: 'Plateau Lunch Paninis Signature',
        descEn: 'Selection of house paninis and seasonal salads for 10.',
        descFr: 'Sélection de paninis maison et salades de saison pour 10.',
        price: '$145',
        dur: 'Pickup slot',
      },
      {
        nameEn: 'Whole Artisanal Cake Reservation',
        nameFr: 'Réservation Gâteau Artisanal Entier',
        descEn: 'Custom weekend dessert pickup scheduled in advance.',
        descFr: 'Réservation de gâteau maison pour cueillette fin de semaine.',
        price: '$65',
        dur: '24h notice',
      },
    ],
  },
  {
    id: 'kine',
    name: 'Kinatex Sports Physio Downtown',
    image: kinatexImg,
    imgAltEn:
      'Kinatex Sports Physio Downtown clinic in Montréal with treatment tables and rehab equipment',
    imgAltFr:
      'Clinique Kinatex Sports Physio Centre-Ville à Montréal avec tables de traitement et équipement',
    categoryEn: 'Physiotherapy & Osteopathy · Montréal, QC',
    categoryFr: 'Physiothérapie & Ostéopathie · Montréal, QC',
    metricEn: '41% Fewer No-Shows With Auto-Confirmations',
    metricFr: '41 % moins d’absences grâce aux confirmations auto',
    summaryEn:
      'Gave bilingual Montréal patients transparent session rates, Google Maps directions, and 24/7 appointment booking.',
    summaryFr:
      'A offert aux patients montréalais bilingues des tarifs clairs, l’itinéraire Google Maps et la prise de RDV 24/7.',
    taglineEn:
      'Multidisciplinary sports physiotherapy, osteopathy, and massage therapy with instant online scheduling.',
    taglineFr:
      'Physiothérapie sportive, ostéopathie et massothérapie avec prise de rendez-vous instantanée.',
    address: '1538 Sherbrooke St W Ste 600, Montréal, QC H3G 1L5',
    phone: '(514) 939-1416',
    hoursEn: 'Mon–Tue, Thu · 8:00 AM – 8:00 PM · Wed · 8:00 AM – 6:30 PM · Fri · 8:00 AM – 5:00 PM',
    hoursFr: 'Lun–Mar, Jeu · 8h00 – 20h00 · Mer · 8h00 – 18h30 · Ven · 8h00 – 17h00',
    ig: '@kinatexsportsphysio',
    tk: '@kinatexsportsphysio',
    services: [
      {
        nameEn: 'Initial Physiotherapy Evaluation',
        nameFr: 'Évaluation Initiale en Physiothérapie',
        descEn: 'Comprehensive biomechanical assessment & recovery plan.',
        descFr: 'Bilan biomécanique complet et plan de réadaptation.',
        price: '$130',
        dur: '60 min',
      },
      {
        nameEn: 'Follow-Up Physiotherapy Treatment',
        nameFr: 'Suivi en Physiothérapie',
        descEn: 'Targeted manual therapy and guided rehabilitation.',
        descFr: 'Thérapie manuelle ciblée et rééducation guidée.',
        price: '$105',
        dur: '45 min',
      },
      {
        nameEn: 'Sports Massage Therapy (60 min)',
        nameFr: 'Massothérapie Sportive (60 min)',
        descEn: 'Deep tissue recovery session with insurance receipt.',
        descFr: 'Séance de récupération musculaire avec reçu d’assurance.',
        price: '$115',
        dur: '60 min',
      },
    ],
  },
];

export const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
  '6:00 PM',
];

export const TRANSLATIONS = {
  en: {
    pageTitle: 'GrowthFlow | Websites & Automated Booking for Local Businesses',
    navFeatures: 'What You Get',
    navWork: 'Client Work',
    navPreview: 'Live Preview',
    navPricing: 'Pricing',
    navCta: 'Book a Call',
    heroBadge: 'Serving Montréal & Local Businesses · Zero Tech Jargon',
    heroTitle1: 'Your business online,',
    heroTitle2: 'taking bookings while you work.',
    heroSub:
      'We design bold, bilingual websites with automated appointment scheduling, transparent service menus, Google Maps, and social links—built for restaurants, barbers, clinics, and local shops who want clients without wrestling with software.',
    heroBtnPrimary: 'Schedule a Setup Call',
    heroBtnSecondary: 'Try a Live Client Site',
    stat1: 'Average launch turnaround',
    stat2: 'Automated client booking',
    stat3: 'Bilingual versions ready',
    stat4: 'Tech experience required',
    featEyebrow: 'What We Build For You',
    featTitle: 'Every detail your customers look for before they book.',
    featSub:
      'Most local businesses lose clients because their prices are hidden, their Instagram link goes nowhere, or booking requires three phone calls. We replace that friction with one sleek storefront.',
    f1Title: 'Business Name, Photos & Service Menu',
    f1Desc:
      'We organize your real photography, service descriptions, durations, and clear prices so new visitors immediately understand what you offer.',
    f2Title: 'One-Click Appointment Booking',
    f2Desc:
      'A prominent Book an Appointment button lets customers pick a service, choose an open time slot, and receive instant confirmation without texting you at midnight.',
    f3Title: 'Location, Google Maps & Social Links',
    f3Desc:
      'Customers get one-tap driving directions on Google Maps alongside direct links to your Instagram and TikTok galleries.',
    f4Title: 'English & French When Needed',
    f4Desc:
      'Serve both English and French speakers effortlessly with properly translated copy, service menus, and booking confirmations.',
    workEyebrow: 'Gallery of Previous Work',
    workTitle: 'Real Montréal businesses outpacing their neighborhood.',
    workSub:
      'Click any Montréal business below to load its interactive storefront and test the live appointment booking flow yourself.',
    servicesConfigured: 'Services configured',
    currentlyPreviewed: 'Currently Previewed',
    previewLiveBtn: 'Preview Live Site',
    prevEyebrow: 'Interactive Client Site Builder',
    prevTitle: 'Test what your website and booking flow will look like.',
    prevSub:
      'Switch between real Montréal business templates or type your own business name, address, and social handles below. Everything updates live—including the Book an Appointment flow.',
    ctrlTitle: 'Customize This Preview',
    ctrlReset: 'Reset Template',
    ctrlLoadLabel: 'Load a Real Montréal Template',
    ctrlName: 'Business Name',
    ctrlAddr: 'Street Address (for Google Maps)',
    ctrlPhone: 'Phone Number',
    ctrlIg: 'Instagram Handle',
    ctrlTk: 'TikTok Handle',
    liveBadge: 'LIVE PREVIEW',
    mockBookBtn: 'Book an Appointment',
    mockBookShort: 'Book',
    mockLocLabel: 'Location & Hours',
    mockMapCta: 'Open in Google Maps →',
    mockSocialLabel: 'Social & Direct',
    mockSrvHeading: 'Services & Pricing',
    mockBookingsTitle: 'Confirmed Demo Bookings',
    mockNoBookings:
      'No test appointments booked yet. Click "Book an Appointment" above to try it.',
    priceEyebrow: 'Agency Pricing',
    priceTitle: 'Simple, transparent pricing for business owners.',
    priceSub:
      'Every plan includes both French and English versions as standard, plus monthly hosting and care so you never have to touch a setting.',
    p1Title: 'Starter Business Site',
    p1Sub: 'One-time setup · + $25/month care & hosting',
    p1Desc:
      'A complete bilingual website in French and English to look credible online and turn local visitors into customers.',
    p1B1: 'Bilingual French & English website versions included as standard',
    p1B2: 'Custom site with business name, photos, services, prices, and hours',
    p1B3: 'Street address with direct links to Google Maps, Instagram, and TikTok',
    p1B4: 'Mobile-ready layout plus monthly hosting, updates, and care',
    p1Btn: 'Select This Package',
    p2Badge: 'Most Popular',
    p2Title: 'Booking & Automation Pro',
    p2Sub: 'One-time setup · + $50/month care & hosting',
    p2Desc:
      'Full bilingual website plus automated online appointment scheduling so you stop losing clients to phone tag.',
    p2B1: 'Everything in Starter (including full French & English bilingual versions)',
    p2B2: 'Automated appointment booking button with live time-slot calendar',
    p2B3: 'Portfolio gallery of your previous work and instant booking confirmations',
    p2B4: 'Full hosting, priority care, and simple walkthrough to manage bookings',
    p2Btn: 'Select This Package',
    referralBannerTitle: 'Referral Program — Save 5% on Any Setup',
    referralBannerDesc:
      'Have a referral code? Enter it below when requesting your setup to get 5% off. After submitting a request, you will also receive a 5% referral code to share with other business owners.',
    setupEyebrow: 'Start Your Setup',
    setupTitle: 'Tell us about your business. We handle the rest.',
    setupSub:
      'Leave your details below and we will prepare a custom mockup and walkthrough call—no technical knowledge required on your part.',
    fBiz: 'Business Name',
    fName: 'Your Name',
    fEmail: 'Email Address',
    fPhone: 'Phone Number',
    fType: 'Business Type',
    fLang: 'Website Language Needed',
    optBi: 'Bilingual (English + French)',
    optEn: 'English only',
    optFr: 'French only',
    fPkg: 'Selected Package',
    fReferral: 'Referral Code (Optional — 5% Off)',
    fReferralPlaceholder: 'Enter referral code',
    fReferralApplied: '5% referral discount applied',
    fReferralHint: 'Referral code not recognized — leave blank if you do not have one.',
    fNotes: 'What would you like on your website?',
    fSubmit: 'Request My Website Setup',
    fSubmitting: 'Sending your request...',
    fSuccess:
      "Request received! We'll send your custom GrowthFlow mockup within 1–2 days.",
    fFallbackMsg:
      'Tap below to send your details directly to us by email or text message:',
    fSendEmailApp: 'Send via Email',
    fSendSmsApp: 'Send via Text (SMS)',
    referralRewardLabel: 'Your Shareable Referral Code (5% Off)',
    referralRewardNote:
      'Share this code with any other business owner so they get 5% off their GrowthFlow website setup.',
    copyCode: 'Copy Code',
    copiedCode: 'Copied!',
    contactDirectLabel: 'Or reach out directly',
    contactEmailLabel: 'Email',
    contactPhoneLabel: 'Phone',
    footerTag: 'Websites & automated online booking built for local business owners.',
    modalTitle: 'Book a Demo Appointment',
    modalSrvLabel: 'Select Service',
    modalDateLabel: 'Preferred Date',
    modalSlotLabel: 'Available Time Slot',
    modalClientLabel: 'Your Name',
    modalConfirm: 'Confirm Instant Booking',
    modalNameErr: 'Please enter your name to confirm the demo booking.',
  },
  fr: {
    pageTitle: 'GrowthFlow | Sites Web & Réservation Automatisée pour Entreprises Locales',
    navFeatures: 'Ce Que Vous Obtenez',
    navWork: 'Réalisations',
    navPreview: 'Aperçu en Direct',
    navPricing: 'Tarifs',
    navCta: 'Réserver un Appel',
    heroBadge: 'Au service de Montréal & des entreprises locales · Zéro jargon tech',
    heroTitle1: 'Votre entreprise en ligne,',
    heroTitle2: 'prenant des rendez-vous pendant que vous travaillez.',
    heroSub:
      'Nous concevons des sites bilingues percutants avec prise de rendez-vous automatisée, menus de services clairs, Google Maps et réseaux sociaux—pour restaurants, barbiers, cliniques et commerces locaux.',
    heroBtnPrimary: 'Planifier un appel',
    heroBtnSecondary: 'Tester un site client',
    stat1: 'Délai moyen de lancement',
    stat2: 'Réservation client automatisée',
    stat3: 'Versions bilingues prêtes',
    stat4: 'Expérience technique requise',
    featEyebrow: 'Ce Que Nous Créons Pour Vous',
    featTitle: 'Chaque détail que vos clients cherchent avant de réserver.',
    featSub:
      'La plupart des commerces locaux perdent des clients parce que leurs prix sont cachés ou que réserver demande trois appels. Nous remplaçons cette friction par une vitrine claire.',
    f1Title: 'Nom, Photos & Menu des Services',
    f1Desc:
      'Nous mettons en valeur vos vraies photos, descriptions de services, durées et tarifs transparents dès la première visite.',
    f2Title: 'Prise de Rendez-Vous en Un Clic',
    f2Desc:
      'Un bouton Réserver permet aux clients de choisir un service, un créneau disponible et de recevoir une confirmation instantanée.',
    f3Title: 'Adresse, Google Maps & Réseaux Sociaux',
    f3Desc:
      "Vos clients obtiennent l'itinéraire Google Maps en un clic ainsi que l'accès direct à vos pages Instagram et TikTok.",
    f4Title: 'Français & Anglais Inclus',
    f4Desc:
      'Servez facilement votre clientèle francophone et anglophone avec des textes, menus et confirmations parfaitement traduits.',
    workEyebrow: 'Galerie de Réalisations',
    workTitle: 'De vraies entreprises montréalaises qui se démarquent.',
    workSub:
      'Cliquez sur une entreprise montréalaise ci-dessous pour charger sa vitrine interactive et tester la réservation en direct.',
    servicesConfigured: 'Services configurés',
    currentlyPreviewed: 'Aperçu actif',
    previewLiveBtn: 'Tester ce site en direct',
    prevEyebrow: "Constructeur d'Aperçu Interactif",
    prevTitle: 'Testez à quoi ressembleront votre site et votre réservation.',
    prevSub:
      "Basculez entre nos modèles montréalais réels ou entrez le nom, l'adresse et les réseaux de votre entreprise. Tout se met à jour en direct.",
    ctrlTitle: 'Personnaliser cet aperçu',
    ctrlReset: 'Réinitialiser',
    ctrlLoadLabel: 'Charger un modèle montréalais réel',
    ctrlName: "Nom de l'entreprise",
    ctrlAddr: 'Adresse civique (pour Google Maps)',
    ctrlPhone: 'Numéro de téléphone',
    ctrlIg: 'Compte Instagram',
    ctrlTk: 'Compte TikTok',
    liveBadge: 'APERÇU EN DIRECT',
    mockBookBtn: 'Prendre rendez-vous',
    mockBookShort: 'Réserver',
    mockLocLabel: 'Adresse & Horaires',
    mockMapCta: 'Ouvrir dans Google Maps →',
    mockSocialLabel: 'Réseaux & Contact',
    mockSrvHeading: 'Services & Tarifs',
    mockBookingsTitle: 'Réservations Démo Confirmées',
    mockNoBookings:
      'Aucun rendez-vous test encore. Cliquez sur « Prendre rendez-vous » ci-dessus pour essayer.',
    priceEyebrow: 'Tarifs Agence',
    priceTitle: 'Des tarifs simples et transparents pour propriétaires.',
    priceSub:
      "Chaque forfait inclut les versions française et anglaise de série, ainsi que l'hébergement et l'entretien mensuel.",
    p1Title: 'Site Vitrine Essentiel',
    p1Sub: 'Installation unique · + 25 $/mois entretien & hébergement',
    p1Desc:
      'Un site bilingue complet en français et anglais pour inspirer confiance et convertir les visiteurs locaux en clients.',
    p1B1: 'Versions bilingues français et anglais incluses de série',
    p1B2: 'Site personnalisé avec nom, photos, services, tarifs et horaires',
    p1B3: 'Adresse avec liens directs vers Google Maps, Instagram et TikTok',
    p1B4: 'Design mobile plus hébergement, mises à jour et support mensuel',
    p1Btn: 'Choisir ce forfait',
    p2Badge: 'Le Plus Populaire',
    p2Title: 'Pro Réservation & Automatisation',
    p2Sub: 'Installation unique · + 50 $/mois entretien & hébergement',
    p2Desc:
      'Site bilingue complet plus système automatisé de prise de rendez-vous en ligne 24/7.',
    p2B1: 'Tout le forfait Essentiel (versions bilingues français & anglais incluses)',
    p2B2: 'Bouton de réservation automatisée avec calendrier de créneaux en direct',
    p2B3: 'Galerie de réalisations et confirmations instantanées par courriel/SMS',
    p2B4: 'Hébergement complet, support prioritaire et accompagnement simple',
    p2Btn: 'Choisir ce forfait',
    referralBannerTitle: 'Programme de Parrainage — 5 % de rabais',
    referralBannerDesc:
      "Vous avez un code de parrainage ? Entrez-le dans le formulaire ci-dessous pour obtenir 5 % de rabais sur votre installation. Après votre demande, vous recevrez aussi un code de 5 % à partager avec d'autres commerçants.",
    setupEyebrow: 'Démarrer Votre Projet',
    setupTitle: "Parlez-nous de votre entreprise. On s'occupe du reste.",
    setupSub:
      'Laissez vos coordonnées ci-dessous et nous préparerons une maquette personnalisée—aucune compétence technique requise.',
    fBiz: "Nom de l'entreprise",
    fName: 'Votre nom',
    fEmail: 'Adresse courriel',
    fPhone: 'Numéro de téléphone',
    fType: "Type d'entreprise",
    fLang: 'Langue du site souhaitée',
    optBi: 'Bilingue (Français + Anglais)',
    optEn: 'Anglais seulement',
    optFr: 'Français seulement',
    fPkg: 'Forfait sélectionné',
    fReferral: 'Code de parrainage (Optionnel — 5 % de rabais)',
    fReferralPlaceholder: 'Entrez un code',
    fReferralApplied: 'Rabais de parrainage de 5 % appliqué',
    fReferralHint: "Code non reconnu — laissez ce champ vide si vous n'en avez pas.",
    fNotes: 'Que souhaitez-vous sur votre site ?',
    fSubmit: 'Demander ma maquette',
    fSubmitting: 'Envoi en cours...',
    fSuccess:
      "Demande reçue ! Nous vous enverrons votre maquette personnalisée GrowthFlow d'ici 1 à 2 jours.",
    fFallbackMsg:
      'Appuyez ci-dessous pour nous envoyer vos détails directement par courriel ou texto :',
    fSendEmailApp: 'Envoyer par courriel',
    fSendSmsApp: 'Envoyer par texto (SMS)',
    referralRewardLabel: 'Votre code de parrainage à partager (5 % de rabais)',
    referralRewardNote:
      'Partagez ce code avec tout autre commerçant pour lui offrir 5 % de rabais sur son site GrowthFlow.',
    copyCode: 'Copier le code',
    copiedCode: 'Copié !',
    contactDirectLabel: 'Ou contactez-nous directement',
    contactEmailLabel: 'Courriel',
    contactPhoneLabel: 'Téléphone',
    footerTag:
      'Sites web et réservation automatisée conçus pour les entreprises locales.',
    modalTitle: 'Réserver un rendez-vous démo',
    modalSrvLabel: 'Choisir un service',
    modalDateLabel: 'Date souhaitée',
    modalSlotLabel: 'Créneau disponible',
    modalClientLabel: 'Votre nom',
    modalConfirm: 'Confirmer la réservation',
    modalNameErr: 'Veuillez entrer votre nom pour confirmer le rendez-vous démo.',
  },
} as const;
