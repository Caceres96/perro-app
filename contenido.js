// Contenido original, redactado a partir de las ideas de:
// Patricia B. McConnell, "Al otro extremo de la correa" / "The Other End of the Leash" (2003)
// Pat Miller, "The Power of Positive Dog Training" (2.ª ed., 2008)
// Ningún texto está copiado de los libros. Fichas de chat: problema → resumen propio → capítulo.
window.CONTENIDO = {
es: {
  app: 'Mi perro',
  tabs: ['Hoy', 'Comprender', 'Preguntar', 'Mi perro'],
  back: 'Volver', next: 'Siguiente', prev: 'Anterior',
  // Inicio
  hi: 'Hola', noName: 'tu perro', startDiag: 'Haz el diagnóstico inicial', redoDiag: 'Repetir el diagnóstico',
  todayTitle: 'Hoy', yourStart: 'Tu punto de partida', lessonOfDay: 'Lección sugerida',
  progress: (n, t) => n + ' de ' + t + ' lecciones superadas',
  // Diagnóstico
  diag: 'Diagnóstico', step: (i, n) => 'Diagnóstico · ' + i + ' / ' + n, result: 'Tu punto de partida', goHome: 'Ir a Hoy',
  alert: 'Antes de empezar: pide ayuda a un adiestrador en positivo y consulta al veterinario. Mientras tanto, evita lo que provoca la reacción.',
  questions: [
    ['¿Qué edad tiene tu perro?', ['Menos de 6 meses', 'De 6 meses a 2 años', 'Más de 2 años']],
    ['¿Ha gruñido o mordido a alguien?', ['No', 'Sí']],
    ['¿Qué hace ya cuando se lo pides?', ['Casi nada todavía', 'Sentado o echado, a veces', 'Sentado y echado, 8 de cada 10 veces']],
    ['¿Cómo reacciona a ruidos secos?', ['Tranquilo', 'Se asusta']],
    ['¿Le motiva la comida?', ['Mucho', 'Poco']],
    ['¿Cuánto tiempo tienes al día?', ['Unos 10 minutos', '30 minutos o más']]
  ],
  w1: 'Empieza por lo básico: su nombre, sentado y echado.', w2: 'Ya tiene una buena base: repasa y pasa a venir y caminar.',
  young: 'Cachorro: sesiones muy cortas y mucho descanso.', adult: 'Elige un lugar sin distracciones para empezar.',
  fear: 'Usa una palabra como marcador, o un clic muy suave.', calm: 'Puedes usar el clicker como marcador.',
  food: 'Prueba premios más apetecibles y practica antes de comer.', toy: 'Reparte premios muy pequeños.',
  short: 'Dos sesiones de 5 minutos al día.', long: 'Varias sesiones de 5 a 15 minutos.',
  // Lecciones
  lessonsTitle: 'Comprender', lessonsIntro: 'Lecciones cortas para entender qué le dice tu cuerpo a tu perro.',
  tryIt: 'Pruébalo hoy', right: 'Correcto.', wrong: 'Casi.', passed: 'Superada',
  source: 'Inspirado en Patricia McConnell, «Al otro extremo de la correa».',
  // Chat
  askTitle: 'Preguntar', askHello: 'Cuéntame qué pasa con tu perro. Busco si los libros tratan el tema y te digo dónde.',
  askLabel: 'Escribe tu pregunta', send: 'Enviar',
  askNone: 'No encuentro este tema en mis fichas. No voy a inventar una respuesta: consulta a un adiestrador en positivo o al veterinario.',
  askNoSrc: 'Sin fuente', askWarn: 'Respuestas resumidas a partir de los libros. No sustituyen al veterinario ni a un profesional.',
  // Perfil
  profile: 'Mi perro', name: 'Nombre', photo: 'Foto', hello: 'Saluda', party: 'Celebra', sleep: 'Duerme',
  empty: 'Aquí aparecerá tu perro', privacy: 'La foto y los datos se guardan solo en este teléfono.', save: 'Guardar',
  saved: 'Guardado', reset: 'Borrar todos mis datos', confirmReset: '¿Borrar todos los datos de esta app en este teléfono?',
  moods: { hello: '¡Hola!', party: '¡Muy bien hecho!', sleep: 'Hora de descansar' }
},
fr: {
  app: 'Mon chien',
  tabs: ['Aujourd’hui', 'Comprendre', 'Question', 'Mon chien'],
  back: 'Retour', next: 'Suivant', prev: 'Précédent',
  hi: 'Bonjour', noName: 'votre chien', startDiag: 'Faire le diagnostic initial', redoDiag: 'Refaire le diagnostic',
  todayTitle: 'Aujourd’hui', yourStart: 'Votre point de départ', lessonOfDay: 'Leçon suggérée',
  progress: (n, t) => n + ' leçons réussies sur ' + t,
  diag: 'Diagnostic', step: (i, n) => 'Diagnostic · ' + i + ' / ' + n, result: 'Votre point de départ', goHome: 'Aller à Aujourd’hui',
  alert: 'Avant de commencer : faites-vous aider par un éducateur en méthode positive et consultez un vétérinaire. En attendant, évitez ce qui provoque la réaction.',
  questions: [
    ['Quel âge a votre chien ?', ['Moins de 6 mois', 'De 6 mois à 2 ans', 'Plus de 2 ans']],
    ['A-t-il déjà grogné ou mordu quelqu’un ?', ['Non', 'Oui']],
    ['Que fait-il déjà sur demande ?', ['Presque rien pour l’instant', 'Assis ou couché, parfois', 'Assis et couché, 8 fois sur 10']],
    ['Comment réagit-il aux bruits secs ?', ['Calmement', 'Il a peur']],
    ['La nourriture le motive-t-elle ?', ['Beaucoup', 'Peu']],
    ['Combien de temps avez-vous par jour ?', ['Environ 10 minutes', '30 minutes ou plus']]
  ],
  w1: 'Commencez par les bases : son nom, assis et couché.', w2: 'Il a de bonnes bases : révisez puis passez au rappel et à la marche.',
  young: 'Chiot : séances très courtes et beaucoup de repos.', adult: 'Commencez dans un lieu sans distractions.',
  fear: 'Utilisez un mot comme marqueur, ou un clic très doux.', calm: 'Vous pouvez utiliser le clicker comme marqueur.',
  food: 'Essayez des friandises plus appétentes et entraînez avant le repas.', toy: 'Donnez de très petites friandises.',
  short: 'Deux séances de 5 minutes par jour.', long: 'Plusieurs séances de 5 à 15 minutes.',
  lessonsTitle: 'Comprendre', lessonsIntro: 'Des leçons courtes pour saisir ce que votre corps dit à votre chien.',
  tryIt: 'À essayer aujourd’hui', right: 'Bonne réponse.', wrong: 'Presque.', passed: 'Réussie',
  source: 'Inspiré de Patricia McConnell, « The Other End of the Leash ».',
  askTitle: 'Question', askHello: 'Dites-moi ce qui se passe avec votre chien. Je cherche si les livres en parlent et je vous dis où.',
  askLabel: 'Écrivez votre question', send: 'Envoyer',
  askNone: 'Je ne trouve pas ce sujet dans mes fiches. Je ne vais pas inventer de réponse : consultez un éducateur en méthode positive ou un vétérinaire.',
  askNoSrc: 'Aucune source', askWarn: 'Réponses résumées à partir des livres. Elles ne remplacent ni le vétérinaire ni un professionnel.',
  profile: 'Mon chien', name: 'Nom', photo: 'Photo', hello: 'Salut', party: 'Bravo', sleep: 'Dodo',
  empty: 'Votre chien apparaîtra ici', privacy: 'La photo et les données restent uniquement sur ce téléphone.', save: 'Enregistrer',
  saved: 'Enregistré', reset: 'Effacer toutes mes données', confirmReset: 'Effacer toutes les données de cette application sur ce téléphone ?',
  moods: { hello: 'Coucou !', party: 'Très bien joué !', sleep: 'C’est l’heure du repos' }
},
lessons: [
  { es: { name: 'Tu cuerpo habla', sub: 'Pequeños gestos, grandes efectos', points: ['Tu perro percibe cambios mínimos de postura y de peso.', 'Un gesto de la mano puede pesar más que la palabra.', 'Si cada persona de casa usa gestos distintos, se confunde.'], practice: 'Pide "sentado" sin mover nada más que los labios. Observa qué pasa.', q: 'Tu perro no se sienta al oírte. ¿Qué revisas primero?', a: 'Los gestos que hacías al pedirlo', b: 'Si es testarudo', why: 'Quizá aprendió el gesto y todavía no la palabra.' },
    fr: { name: 'Votre corps parle', sub: 'Petits gestes, grands effets', points: ['Votre chien perçoit de minimes changements de posture et d’appui.', 'Un geste de la main peut compter plus que le mot.', 'Si chaque membre de la famille a ses propres gestes, il s’y perd.'], practice: 'Demandez « assis » en ne bougeant que les lèvres. Observez le résultat.', q: 'Votre chien ne s’assoit pas quand vous le demandez. Que vérifier d’abord ?', a: 'Les gestes qui accompagnaient la demande', b: 'S’il est têtu', why: 'Il a peut-être appris le geste, pas encore le mot.' }, right: 'a' },
  { es: { name: 'Saludar sin asustar', sub: 'De lado, sin prisa', points: ['Acercarse de frente y mirar fijo puede resultar amenazante.', 'Muchos perros toleran mal los abrazos y las manos sobre la cabeza.', 'Deja que sea el perro quien se acerque.'], practice: 'Ponte de lado, mira a otro punto y espera. Si viene relajado, acaricia el pecho.', q: 'Un perro desconocido no se acerca. ¿Qué haces?', a: 'Me agacho hacia él con la mano extendida', b: 'Respeto su distancia', why: 'Si no viene, probablemente no quiere contacto.' },
    fr: { name: 'Saluer sans effrayer', sub: 'De côté, sans se presser', points: ['Approcher de face en fixant le chien peut sembler menaçant.', 'Beaucoup de chiens supportent mal les câlins et la main sur la tête.', 'Laissez le chien venir à vous.'], practice: 'Placez-vous de côté, regardez ailleurs et attendez. S’il vient détendu, caressez le poitrail.', q: 'Un chien inconnu ne s’approche pas. Que faites-vous ?', a: 'Je me penche vers lui, main tendue', b: 'Je respecte sa distance', why: 'S’il ne vient pas, il ne souhaite sans doute pas de contact.' }, right: 'b' },
  { es: { name: 'Llamar a tu perro', sub: 'Tu dirección importa', points: ['Los perros tienden a ir hacia donde apuntan tu cara y tus pies.', 'Avanzar hacia él mientras dices "ven" puede frenarlo.', 'Venir se enseña: no es algo que traiga aprendido.'], practice: 'En un lugar seguro, llama, da una palmada y aléjate. Premia con juego o comida.', q: 'Quieres que venga. ¿Hacia dónde te mueves?', a: 'En dirección contraria a él', b: 'Directo hacia él', why: 'Al alejarte lo invitas a seguirte.' },
    fr: { name: 'Rappeler son chien', sub: 'Votre direction compte', points: ['Les chiens vont plutôt là où pointent votre visage et vos pieds.', 'Avancer vers lui en disant « viens » peut le freiner.', 'Le rappel s’apprend : il n’est pas inné.'], practice: 'Dans un lieu sûr, appelez, tapez dans les mains et éloignez-vous. Récompensez par le jeu ou une friandise.', q: 'Vous voulez qu’il vienne. Dans quelle direction aller ?', a: 'À l’opposé de lui', b: 'Droit vers lui', why: 'En vous éloignant, vous l’invitez à vous suivre.' }, right: 'a' },
  { es: { name: 'Mirar de verdad', sub: 'Aprende a observarlo', points: ['Fíjate si su peso va hacia delante o hacia atrás.', 'Observa respiración, boca y ojos sin clavarle la mirada.', 'Rigidez, inmovilidad y mirada dura piden distancia.'], practice: 'Mira una sola parte de su cuerpo durante dos minutos y anota lo que cambia.', q: 'Un perro se queda rígido y te mira fijo. ¿Qué haces?', a: 'Lo acaricio para calmarlo', b: 'Me aparto y dejo de mirarlo', why: 'Da espacio. Si se repite, consulta a un profesional.' },
    fr: { name: 'Savoir observer', sub: 'Apprendre à le regarder', points: ['Voyez si son poids se porte vers l’avant ou vers l’arrière.', 'Observez respiration, gueule et yeux sans le fixer.', 'Raideur, immobilité et regard dur demandent de la distance.'], practice: 'Observez une seule partie de son corps pendant deux minutes et notez ce qui change.', q: 'Un chien se raidit et vous fixe. Que faites-vous ?', a: 'Je le caresse pour le calmer', b: 'Je m’écarte et détourne le regard', why: 'Laissez-lui de l’espace. Si cela se répète, consultez un professionnel.' }, right: 'b' }
],
fichas: [
  { keys: ['muerd', 'mordi', 'grun', 'mord', 'grogn', 'agres'],
    es: { chip: 'Gruñe o muerde', a: 'No intentes resolverlo solo. Da distancia, evita la situación que lo provoca y busca ayuda profesional y veterinaria.', s: 'McConnell, cap. 2' },
    fr: { chip: 'Il grogne ou mord', a: 'N’essayez pas de régler cela seul. Gardez vos distances, évitez la situation déclenchante et faites-vous aider par un professionnel et un vétérinaire.', s: 'McConnell, chap. 2' } },
  { keys: ['viene', 'venir', 'llam', 'vient', 'rappel', 'revient'],
    es: { chip: 'No viene', a: 'Empieza sin distracciones. Llámalo, da una palmada y aléjate de él. Cuando venga, premia con juego o comida.', s: 'McConnell, cap. 2' },
    fr: { chip: 'Il ne revient pas', a: 'Commencez sans distractions. Appelez-le, tapez dans les mains et éloignez-vous. Quand il vient, récompensez par le jeu ou une friandise.', s: 'McConnell, chap. 2' } },
  { keys: ['echa', 'tumba', 'couch', 'allonge'],
    es: { chip: 'No se echa', a: 'Desde sentado, baja el premio despacio y en vertical. Premia cada pequeño avance hacia el suelo.', s: 'Miller, cap. 10' },
    fr: { chip: 'Il ne se couche pas', a: 'Depuis la position assise, descendez la friandise lentement et à la verticale. Récompensez chaque petit progrès vers le sol.', s: 'Miller, chap. 10' } },
  { keys: ['sienta', 'sentad', 'assis', 'asseoir', 'assoit'],
    es: { chip: 'No se sienta', a: 'Espera a que se siente solo y marca ese momento con un clic o "¡sí!" y un premio. Añade la palabra cuando lo haga 8 de cada 10 veces.', s: 'Miller, cap. 10' },
    fr: { chip: 'Il ne s’assoit pas', a: 'Attendez qu’il s’assoie de lui-même et marquez ce moment par un clic ou « oui ! » puis une friandise. Ajoutez le mot quand il le fait 8 fois sur 10.', s: 'Miller, chap. 10' } },
  { keys: ['nombre', 'no me mira', 'nom', 'regarde pas'],
    es: { chip: 'No responde a su nombre', a: 'Di su nombre una sola vez; si te mira, marca y premia. No lo repitas: si no mira, haz otro sonido y premia cuando lo haga.', s: 'Miller, cap. 10' },
    fr: { chip: 'Il ne réagit pas à son nom', a: 'Dites son nom une seule fois ; s’il vous regarde, marquez et récompensez. Ne le répétez pas : s’il ne regarde pas, faites un autre bruit et récompensez.', s: 'Miller, chap. 10' } },
  { keys: ['clicker', 'clic', 'miedo al', 'peur du'],
    es: { chip: 'Le asusta el clicker', a: 'Amortigua el sonido (tela o cinta) o usa una palabra como "¡sí!". Cada clic va siempre seguido de un premio.', s: 'Miller, cap. 10' },
    fr: { chip: 'Le clicker lui fait peur', a: 'Atténuez le son (tissu ou ruban adhésif) ou utilisez un mot comme « oui ! ». Chaque clic est toujours suivi d’une friandise.', s: 'Miller, chap. 10' } },
  { keys: ['dedos', 'dientes', 'doigts', 'dents', 'brusco'],
    es: { chip: 'Me muerde al dar premios', a: 'Da el premio con la palma abierta o déjalo en el suelo. Abre la mano solo cuando su boca sea suave.', s: 'Miller, cap. 10' },
    fr: { chip: 'Il me mord en prenant les friandises', a: 'Donnez la friandise main à plat ou posez-la au sol. N’ouvrez la main que lorsque sa gueule est douce.', s: 'Miller, chap. 10' } },
  { keys: ['sombrero', 'gorro', 'capucha', 'mochila', 'chapeau', 'capuche', 'sac'],
    es: { chip: 'Ladra a un sombrero', a: 'Un cambio de silueta puede asustarlo. Acostúmbralo poco a poco a verte con esa prenda en casa.', s: 'McConnell, cap. 2' },
    fr: { chip: 'Il aboie sur un chapeau', a: 'Un changement de silhouette peut l’effrayer. Habituez-le peu à peu à vous voir ainsi à la maison.', s: 'McConnell, chap. 2' } },
  { keys: ['abraz', 'calin', 'câlin'],
    es: { chip: 'No le gustan los abrazos', a: 'Es normal: para muchos perros un abrazo es incómodo. Prefiere caricias en el pecho y deja que él busque el contacto.', s: 'McConnell, cap. 1' },
    fr: { chip: 'Il n’aime pas les câlins', a: 'C’est normal : pour beaucoup de chiens, le câlin est gênant. Préférez des caresses sur le poitrail et laissez-le chercher le contact.', s: 'McConnell, chap. 1' } },
  { keys: ['otro perro', 'otros perros', 'autre chien', 'autres chiens', 'correa', 'laisse'],
    es: { chip: 'Tenso con otros perros', a: 'Relaja la cara, respira despacio, afloja la correa y aléjate en vez de inclinarte hacia ellos. Tu tensión se contagia.', s: 'McConnell, cap. 2' },
    fr: { chip: 'Tendu avec les autres chiens', a: 'Détendez votre visage, respirez lentement, relâchez la laisse et éloignez-vous au lieu de vous pencher vers eux. Votre tension se transmet.', s: 'McConnell, chap. 2' } },
  { keys: ['salta', 'encima', 'saute', 'sauter', 'regazo', 'genoux'],
    es: { chip: 'Se me sube encima', a: 'Manos pegadas al cuerpo, ocupa el espacio con el hombro o la cadera antes de que salte y premia cuando tenga las cuatro patas en el suelo.', s: 'McConnell, cap. 2 · Miller, cap. 10' },
    fr: { chip: 'Il me saute dessus', a: 'Mains contre le corps, occupez l’espace avec l’épaule ou la hanche avant qu’il saute, et récompensez quand ses quatre pattes sont au sol.', s: 'McConnell, chap. 2 · Miller, chap. 10' } }
]
};
