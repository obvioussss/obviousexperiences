export type Lang = 'fr' | 'en';
export type ProductId = 'portal' | 'fresques' | 'magic-mirror';
export const productIds: ProductId[] = ['portal','fresques','magic-mirror'];
export const isLang = (v: string): v is Lang => v === 'fr' || v === 'en';
export const isProduct = (v: string): v is ProductId => productIds.includes(v as ProductId);
export const origin = 'https://obvious-experiences.com';
export const copy = {
 fr: {
  experiences:'Les expériences', about:'Le trio', contact:'Organiser un événement', discover:'Découvrir l’expérience', back:'Toutes les expériences',
  eyebrow:'ART · INTELLIGENCE ARTIFICIELLE · PARTICIPATION', title:'L’art se vit.', titleItalic:'Ensemble.',
  intro:'Trois façons de faire entrer vos invités dans l’œuvre. Des expériences imaginées par Obvious, à vivre lors de vos événements.',
  scroll:'Explorer les expériences', selected:'Trois expériences, une autre rencontre avec l’art.',
  selectedIntro:'Pour une soirée d’entreprise, un séminaire ou un stand de salon, Obvious imagine trois animations artistiques avec l’IA. Quel geste voulez-vous proposer à vos invités ?',
  chapter:'L’expérience', custom:'Un univers à votre image.', journey:'Du premier geste à l’expérience.',
  planTitle:'Votre événement.\nNotre terrain de création.', planIntro:'Agences, marques, entreprises et institutions culturelles : construisons une expérience qui trouve sa place dans votre événement.',
  steps:[['Choisir une expérience','Portal, une fresque, un miroir — ou plusieurs expériences qui se répondent.'],['Dessiner votre univers','Nous échangeons sur vos envies, votre public, le lieu et la direction artistique.'],['Faire place à l’expérience','Nous définissons ensemble le dispositif et les conditions de son accueil.']],
  aboutLabel:'IMAGINÉ PAR OBVIOUS', aboutTitle:'L’art comme point\nde rencontre.', aboutText:'Obvious est un trio d’artistes qui explore l’intelligence artificielle comme outil de création. Avec Obvious Experiences, cette recherche devient une invitation : entrer dans l’œuvre, la transformer et la vivre ensemble.', aboutLink:'Découvrir le trio',
  ctaTitle:'Et si votre prochain\névénement faisait œuvre ?', ctaBody:'Pour préparer un devis, indiquez la date, le lieu et le nombre d’invités envisagé.',
  footer:'Des expériences artistiques à vivre ensemble.', privacy:'Confidentialité', pause:'Mettre la vidéo en pause', play:'Lire la vidéo', illustration:'ILLUSTRATION CONCEPTUELLE · NON FILMÉE',
  request:'Parlons de votre événement.', requestIntro:'Demandez un devis pour votre animation IA. Indiquez la date, le lieu et le public envisagés. Notre équipe étudiera votre demande avant toute réservation.',
 },
 en: {
  experiences:'Experiences', about:'The trio', contact:'Plan an event', discover:'Explore the experience', back:'All experiences',
  eyebrow:'ART · ARTIFICIAL INTELLIGENCE · PARTICIPATION', title:'Art comes alive.', titleItalic:'Together.',
  intro:'Three ways to bring your guests into the artwork. Experiences imagined by Obvious, made for your events.',
  scroll:'Explore the experiences', selected:'Three experiences. A new encounter with art.',
  selectedIntro:'Looking for AI event entertainment for a conference, company party or brand activation? Choose how your guests take part in an artwork by Obvious.',
  chapter:'The experience', custom:'A world shaped around you.', journey:'From the first gesture to the experience.',
  planTitle:'Your event.\nOur creative playground.', planIntro:'Agencies, brands, companies and cultural institutions: let’s create an experience that belongs at your event.',
  steps:[['Choose an experience','Portal, a mural, a mirror — or several experiences in dialogue.'],['Shape your world','We discuss your ideas, audience, venue and artistic direction.'],['Make room for the experience','Together, we define the installation and the conditions for hosting it.']],
  aboutLabel:'IMAGINED BY OBVIOUS', aboutTitle:'Art as a place\nto meet.', aboutText:'Obvious is a trio of artists exploring artificial intelligence as a creative tool. With Obvious Experiences, this research becomes an invitation: step into the artwork, transform it and experience it together.', aboutLink:'Meet the trio',
  ctaTitle:'What if your next event\nbecame a work of art?', ctaBody:'For a tailored quote, tell us your event date, venue and expected guest count.',
  footer:'Artistic experiences to share.', privacy:'Privacy', pause:'Pause video', play:'Play video', illustration:'CONCEPT ILLUSTRATION · NOT LIVE FOOTAGE',
  request:'Let’s talk about your event.', requestIntro:'Request a quote for your AI event experience. Tell us the date, venue and audience. Our team will review your enquiry before any booking is confirmed.',
 }
};
export const products = {
 portal: {
  number:'01', name:{fr:'Portal',en:'Portal'}, category:{fr:'LES MOTS DEVIENNENT DES MONDES',en:'WORDS BECOME WORLDS'}, image:'/media/portal-poster.jpg', video:'/media/portal-hero.mp4',
  headline:{fr:'Vous l’imaginez.\nL’œuvre prend vie.',en:'You imagine it.\nThe artwork comes alive.'},
  description:{fr:'Quelques mots suffisent pour ouvrir un ailleurs. Écrits ou prononcés, ils nourrissent un flux d’images générées en temps réel. Vos invités donnent une direction ; l’œuvre poursuit son voyage.',en:'A few words open a door to somewhere else. Written or spoken, they feed a stream of images generated in real time. Your guests set a direction; the artwork continues its journey.'},
  short:{fr:'Au micro ou sur téléphone, les mots des invités font évoluer une vidéo en direct.',en:'Guests speak into a microphone or type on a phone to shape live AI video.'},
  journey:{fr:[['Exprimer une idée','Un invité parle dans le micro ou écrit sur son téléphone via la webapp, selon le mode choisi.'],['Voir l’œuvre se transformer','Les mots deviennent la matière d’une vidéo générée en temps réel.'],['Poursuivre le voyage','Les contributions font évoluer l’univers visuel au fil de l’événement.']],en:[['Share an idea','A guest speaks into the microphone or types in the phone web app, depending on the chosen mode.'],['Watch the artwork transform','Words become the material of a video generated in real time.'],['Continue the journey','Contributions shape the visual world throughout the event.']]},
  custom:{fr:'Direction artistique, mode d’interaction et scénographie : nous construisons avec vous la place de Portal dans votre événement.',en:'Artistic direction, interaction and scenography: we work with you to shape Portal’s place within your event.'}
 },
 fresques: {
  number:'02',name:{fr:'Fresques collaboratives',en:'Collaborative murals'},category:{fr:'UNE ŒUVRE, TOUTES VOS IMAGINATIONS',en:'ONE ARTWORK, MANY IMAGINATIONS'},image:'/media/collaborative-mural.webp',video:'/media/collaborative-mural.mp4',
  headline:{fr:'Chacun contribue.\nL’œuvre nous rassemble.',en:'Everyone contributes.\nArt brings us together.'},
  description:{fr:'Une image commune, une multitude d’imaginaires. Les participants apportent leur contribution à une fresque qui se construit collectivement. Une façon de faire dialoguer les idées et de leur donner une forme partagée.',en:'One shared image, many imaginations. Participants contribute to a mural built collectively. A way to bring ideas into dialogue and give them a shared form.'},
  short:{fr:'Sur tablette ou ordinateur, chaque invité ajoute une scène à la fresque collective.',en:'Guests use a tablet or computer to add a scene to a shared digital mural.'},
  journey:{fr:[['Découvrir un univers','Une direction artistique commune donne le point de départ.'],['Apporter sa contribution','Chaque participant prend part à la création de la fresque.'],['Voir l’œuvre commune apparaître','Les contributions composent une œuvre à découvrir ensemble.']],en:[['Discover a world','A shared artistic direction provides the starting point.'],['Add a contribution','Each participant takes part in creating the mural.'],['See the shared artwork emerge','Contributions form an artwork to discover together.']]},
  custom:{fr:'Une thématique et une direction artistique pensées pour votre événement. Nous précisons ensemble le parcours de participation et la présentation de l’œuvre.',en:'A theme and artistic direction designed for your event. Together, we define how guests participate and how the artwork is presented.'}
 },
 'magic-mirror': {
  number:'03',name:{fr:'Magic Mirror',en:'Magic Mirror'},category:{fr:'LE REFLET DE TOUS LES POSSIBLES',en:'A REFLECTION OF WHAT COULD BE'},image:'',video:'',
  headline:{fr:'C’est vous.\nEt déjà quelqu’un d’autre.',en:'It’s you.\nAnd someone entirely new.'},
  description:{fr:'Une caméra, un écran et une seule interface pour transformer votre reflet. Choisissez parmi 20 styles enregistrés ou écrivez votre propre prompt. Après un temps de chargement, l’image générée suit vos mouvements. Chaque nouvelle direction relance le live.',en:'One camera, one screen and a single interface to transform your reflection. Choose from 20 saved styles or write your own prompt. After loading, the generated image follows your movements. Each new direction restarts the live session.'},
  short:{fr:'Face à la caméra, vos invités transforment leur reflet avec un style ou quelques mots.',en:'Guests face a camera and transform their reflection using a style or a few words.'},
  journey:{fr:[['Se placer face à l’écran','Le participant découvre son image dans le dispositif.'],['Choisir sa transformation','Un menu propose 20 styles ; le prompt reste modifiable pour créer sa propre interprétation.'],['Se découvrir autrement','Après le chargement, le reflet transformé suit les gestes. Changer de prompt lance un nouveau chargement.']],en:[['Stand in front of the screen','The participant sees their image in the installation.'],['Choose a transformation','A menu offers 20 styles, with an editable prompt to create a personal interpretation.'],['See yourself differently','After loading, the transformed reflection follows each gesture. Changing the prompt starts a new loading phase.']]},
  custom:{fr:'Des transformations sur mesure, adaptées au thème de votre événement ou à l’identité de votre marque. Nous imaginons les univers et leur mise en scène avec vous.',en:'Bespoke transformations tailored to your event’s theme or brand identity. We imagine the worlds and their staging with you.'}
 }
};
