// Progreso, perfil, problemas de conducta y juegos extra.
// Redacción original inspirada en Pat Miller, "The Power of Positive Dog Training" (2.ª ed.),
// caps. 10-15 (juegos extra) y 18-24 (problemas), y en Patricia McConnell, cap. 2.
window.EXTRAS = {
ui: {
  es: {
    tabs: ['Hoy', 'Programa', 'Progreso', 'Comprender', 'Preguntar'],
    profileBtn: 'Perfil de mi perro',
    // sesión
    time: 'Tiempo', timeHint: 'Ideal: entre 5 y 15 minutos.', place: '¿Dónde?', places: ['Casa', 'Jardín', 'Calle', 'Parque'],
    note: 'Nota (opcional)', notePh: '¿Cómo ha ido? ¿Qué le ha distraído?',
    // juegos extra
    bonusTitle: 'Juegos extra', bonusNote: 'Opcionales, para divertirse juntos. No cuentan para desbloquear semanas.',
    // progreso
    progTitle: 'Progreso', week7: 'Últimos 7 días', sessions: 'sesiones esta semana', minutes: 'minutos entrenando', mastered: 'ejercicios dominados',
    noData: 'Todavía no hay sesiones. Empieza por los ejercicios de Hoy.', legend: '% de aciertos por día. Verde oscuro: 80 % o más.',
    placesTitle: 'Lugares donde ya responde', placesNote: 'Ejercicios con al menos una sesión de 80 % en ese lugar.',
    diary: 'Diario', days: ['D', 'L', 'M', 'X', 'J', 'V', 'S'], min: 'min',
    // perfil
    birth: 'Fecha de nacimiento (aprox.)', breed: 'Raza o mezcla', breedPh: 'Ej.: mestizo, border collie…',
    character: 'Carácter', traits: ['Tranquilo', 'Juguetón', 'Nervioso', 'Miedoso', 'Independiente', 'Muy sociable'],
    months: (n) => n < 24 ? n + (n === 1 ? ' mes' : ' meses') : Math.floor(n / 12) + ' años',
    // problemas
    probTitle: 'Problemas frecuentes', probIntro: 'Piensa qué quieres que haga, no solo qué quieres que deje de hacer.',
    probPro: 'Pide ayuda profesional', proNote: 'Busca un adiestrador o especialista en conducta que trabaje en positivo, y consulta al veterinario: algunos cambios de conducta tienen una causa física.',
    doTitle: 'Qué hacer', avoidTitle: 'Qué evitar', probBtn: 'Tengo un problema de conducta', back: 'Volver'
  },
  fr: {
    tabs: ['Aujourd’hui', 'Programme', 'Progrès', 'Comprendre', 'Question'],
    profileBtn: 'Profil de mon chien',
    time: 'Durée', timeHint: 'Idéal : entre 5 et 15 minutes.', place: 'Où ?', places: ['Maison', 'Jardin', 'Rue', 'Parc'],
    note: 'Note (facultatif)', notePh: 'Comment ça s’est passé ? Qu’est-ce qui l’a distrait ?',
    bonusTitle: 'Jeux bonus', bonusNote: 'Facultatifs, pour s’amuser ensemble. Ils ne comptent pas pour débloquer les semaines.',
    progTitle: 'Progrès', week7: '7 derniers jours', sessions: 'séances cette semaine', minutes: 'minutes d’entraînement', mastered: 'exercices maîtrisés',
    noData: 'Pas encore de séance. Commencez par les exercices du jour.', legend: '% de réussite par jour. Vert foncé : 80 % ou plus.',
    placesTitle: 'Lieux où il répond déjà', placesNote: 'Exercices avec au moins une séance à 80 % dans ce lieu.',
    diary: 'Journal', days: ['D', 'L', 'M', 'M', 'J', 'V', 'S'], min: 'min',
    birth: 'Date de naissance (approx.)', breed: 'Race ou croisement', breedPh: 'Ex. : croisé, border collie…',
    character: 'Caractère', traits: ['Calme', 'Joueur', 'Nerveux', 'Craintif', 'Indépendant', 'Très sociable'],
    months: (n) => n < 24 ? n + ' mois' : Math.floor(n / 12) + ' ans',
    probTitle: 'Problèmes fréquents', probIntro: 'Pensez à ce que vous voulez qu’il fasse, pas seulement à ce que vous voulez qu’il arrête.',
    probPro: 'Faites-vous aider', proNote: 'Cherchez un éducateur ou un comportementaliste en méthode positive, et consultez un vétérinaire : certains changements de comportement ont une cause physique.',
    doTitle: 'Que faire', avoidTitle: 'À éviter', probBtn: 'J’ai un problème de comportement', back: 'Retour'
  }
},
bonus: [
  { id: 'girar', week: 0, es: { name: 'Girar', goal: 'Que dé una vuelta completa sobre sí mismo.', steps: ['Con él de pie, premia cualquier giro de cabeza hacia un lado.', 'Pide giros cada vez más amplios, hasta que gire el cuerpo.', 'Cuando dé la vuelta entera, añade la palabra.'], tip: 'Elige un sentido y mantenlo; el otro sentido puede tener otra palabra.' },
    fr: { name: 'Tourner', goal: 'Qu’il fasse un tour complet sur lui-même.', steps: ['Chien debout, récompensez tout mouvement de tête d’un côté.', 'Demandez des rotations de plus en plus grandes, jusqu’à ce que le corps suive.', 'Quand il fait le tour entier, ajoutez le mot.'], tip: 'Choisissez un sens et gardez-le ; l’autre sens peut avoir un autre mot.' } },
  { id: 'pata', week: 1, es: { name: 'Dar la pata', goal: 'Que te dé la pata en la mano.', steps: ['Premia cuando levante una pata, aunque sea un poco.', 'Pide levantamientos cada vez más altos.', 'Ofrece tu mano abierta y añade la palabra.'], tip: 'Si no la levanta, sujeta un premio en el puño cerrado: muchos perros lo tocan con la pata.' },
    fr: { name: 'Donner la patte', goal: 'Qu’il vous donne la patte dans la main.', steps: ['Récompensez quand il lève une patte, même un peu.', 'Demandez des levers de plus en plus hauts.', 'Tendez la main ouverte et ajoutez le mot.'], tip: 'S’il ne la lève pas, gardez une friandise dans le poing fermé : beaucoup de chiens le touchent avec la patte.' } },
  { id: 'choca', week: 1, es: { name: 'Choca esos cinco', goal: 'Que toque tu palma levantada con la pata.', steps: ['Cuando ya dé la pata, ofrece la palma de frente, con los dedos hacia arriba.', 'Premia cualquier toque de su pata con tu palma.', 'Luego premia solo los toques más decididos.'], tip: 'Cambia la palabra en cuanto responda al nuevo gesto de la mano.' },
    fr: { name: 'Tape là', goal: 'Qu’il touche votre paume levée avec la patte.', steps: ['Quand il donne déjà la patte, présentez la paume de face, doigts vers le haut.', 'Récompensez tout contact de sa patte avec votre paume.', 'Puis ne récompensez que les touches franches.'], tip: 'Changez de mot dès qu’il répond au nouveau geste de la main.' } },
  { id: 'adios', week: 1, es: { name: 'Decir adiós', goal: 'Que levante la pata y la mueva como saludando.', steps: ['Cuando dé la pata, ofrece la mano boca abajo moviendo los dedos.', 'Espera: al no recibir premio, levantará o moverá más la pata. Prémialo.', 'Pide dos movimientos, luego más.'], tip: 'Puede tardar varias sesiones: ten paciencia.' },
    fr: { name: 'Faire au revoir', goal: 'Qu’il lève la patte et l’agite comme pour saluer.', steps: ['Quand il donne la patte, présentez la main paume vers le bas en bougeant les doigts.', 'Attendez : sans récompense, il lèvera ou agitera davantage la patte. Récompensez.', 'Demandez deux mouvements, puis plus.'], tip: 'Cela peut prendre plusieurs séances : patience.' } },
  { id: 'erguido', week: 2, caution: true, es: { name: 'Sentarse erguido', goal: 'Que se siente levantando las patas delanteras.', steps: ['Con él sentado, sube un premio por encima de su nariz.', 'Premia cuando despegue las patas delanteras del suelo.', 'Pide cada vez más altura; luego añade la palabra.'], tip: 'No lo hagas con perros con problemas de espalda o de cadera.' },
    fr: { name: 'Faire le beau', goal: 'Qu’il s’assoie en levant les pattes avant.', steps: ['Chien assis, montez une friandise au-dessus de son nez.', 'Récompensez quand les pattes avant quittent le sol.', 'Demandez de plus en plus de hauteur, puis ajoutez le mot.'], tip: 'À éviter avec un chien qui a des problèmes de dos ou de hanches.' } },
  { id: 'muerto', week: 4, caution: true, es: { name: 'Hacerse el muerto', goal: 'Que se tumbe panza arriba.', steps: ['Parte de «Relájate», sobre una superficie blanda.', 'Lleva el premio en arco hacia su lomo para que gire; premia cuando levante las patas.', 'Aumenta el giro hasta que quede boca arriba, y luego el tiempo.'], tip: 'A algunos perros de pecho profundo y lomo estrecho les resulta muy difícil: no insistas.' },
    fr: { name: 'Faire le mort', goal: 'Qu’il se mette sur le dos.', steps: ['Partez de « Détends-toi », sur une surface douce.', 'Amenez la friandise en arc vers son dos pour qu’il pivote ; récompensez quand les pattes se soulèvent.', 'Augmentez la rotation jusqu’au dos, puis la durée.'], tip: 'Certains chiens à poitrine profonde et dos étroit trouvent cela très difficile : n’insistez pas.' } },
  { id: 'rodar', week: 4, es: { name: 'Rodar', goal: 'Que dé una vuelta completa tumbado.', steps: ['Empieza como «Hacerse el muerto» y sigue el giro con el premio.', 'Cuando pase al otro lado, marca y premia.', 'Después pide dos vueltas seguidas.'], tip: 'Muchos perros ruedan mejor hacia un lado: empieza por ese.' },
    fr: { name: 'Rouler', goal: 'Qu’il fasse un tour complet couché.', steps: ['Commencez comme « Faire le mort » et poursuivez la rotation avec la friandise.', 'Quand il bascule de l’autre côté, marquez et récompensez.', 'Ensuite, demandez deux tours de suite.'], tip: 'Beaucoup de chiens roulent mieux d’un côté : commencez par celui-là.' } }
],
problemas: [
  { id: 'casa', src: 'Miller, cap. 18', srcFr: 'Miller, chap. 18', es: { name: 'Hace sus necesidades en casa', do: ['Sácalo a un sitio fijo al despertar, después de comer y de jugar, y cada hora al principio.', 'Espera allí con él y premia justo cuando termine.', 'Mientras no esté educado, tenlo siempre vigilado, con correa o en su zona.', 'Si orina muy a menudo, consulta al veterinario: puede haber una infección.'], avoid: 'Castigarlo por un accidente: solo aprende a esconderse. Si ocurre, limpia y vigila más.' },
    fr: { name: 'Il fait ses besoins à la maison', do: ['Sortez-le à un endroit fixe au réveil, après les repas et le jeu, et toutes les heures au début.', 'Attendez avec lui et récompensez dès qu’il a fini.', 'Tant qu’il n’est pas propre, surveillez-le toujours : en laisse ou dans son espace.', 'S’il urine très souvent, consultez un vétérinaire : il peut s’agir d’une infection.'], avoid: 'Le punir après un accident : il apprend seulement à se cacher. Nettoyez et surveillez davantage.' } },
  { id: 'muerde', src: 'Miller, cap. 20', srcFr: 'Miller, chap. 20', es: { name: 'Muerde cosas de casa', do: ['Dale mordedores resistentes y apetecibles, como un juguete rellenable con comida.', 'Guarda zapatos, calcetines y cables fuera de su alcance.', 'Si lo hace al quedarse solo, puede ser ansiedad: mira «Sufre cuando se queda solo».'], avoid: 'Darle zapatos o calcetines viejos como juguete: no distingue los viejos de los nuevos.' },
    fr: { name: 'Il mâchouille les objets', do: ['Donnez-lui des jouets à mâcher solides et attrayants, comme un jouet à remplir de nourriture.', 'Rangez chaussures, chaussettes et câbles hors de sa portée.', 'S’il le fait quand il est seul, ce peut être de l’anxiété : voyez « Il souffre quand il reste seul ».'], avoid: 'Lui donner de vieilles chaussures ou chaussettes : il ne distingue pas les vieilles des neuves.' } },
  { id: 'cava', src: 'Miller, cap. 20', srcFr: 'Miller, chap. 20', es: { name: 'Cava en el jardín', do: ['Evita dejarlo solo en el jardín durante mucho tiempo: se aburre.', 'Dale ejercicio y juego antes de salir al jardín.', 'Protege con una valla la zona que quieras conservar.'], avoid: 'Regañarlo después: no relaciona el regaño con el agujero.' },
    fr: { name: 'Il creuse dans le jardin', do: ['Évitez de le laisser longtemps seul dans le jardin : il s’ennuie.', 'Faites-le jouer et se dépenser avant de sortir au jardin.', 'Clôturez la zone que vous voulez préserver.'], avoid: 'Le gronder après coup : il ne relie pas la remarque au trou.' } },
  { id: 'ladra', src: 'Miller, cap. 20', srcFr: 'Miller, chap. 20', es: { name: 'Ladra demasiado', do: ['Enséñale primero una palabra como «aquí» que significa: gírate hacia mí y ganas un premio.', 'Cuando ladre, di esa palabra; cuando se calle y se gire, marca y premia.', 'Di «silencio» solo cuando ya esté callado, para que asocie la palabra al silencio.'], avoid: 'Gritarle que se calle mientras ladra: puede entender que ladras con él.' },
    fr: { name: 'Il aboie trop', do: ['Apprenez-lui d’abord un mot comme « ici » qui veut dire : tourne-toi vers moi et gagne une friandise.', 'Quand il aboie, dites ce mot ; quand il se tait et se tourne, marquez et récompensez.', 'Ne dites « silence » que lorsqu’il est déjà calme, pour qu’il associe le mot au silence.'], avoid: 'Lui crier de se taire pendant qu’il aboie : il peut croire que vous aboyez avec lui.' } },
  { id: 'otros', src: 'McConnell, cap. 2', srcFr: 'McConnell, chap. 2', es: { name: 'Se pone tenso con otros perros', do: ['Relaja la cara y respira despacio: tu tensión se le contagia.', 'Afloja la correa y aléjate en lugar de inclinarte hacia los perros.', 'Deja que se saluden de lado, sin cara a cara forzado.'], avoid: 'Tirar de la correa con fuerza: aumenta la tensión. Si hay peleas, pide ayuda profesional.' },
    fr: { name: 'Il est tendu avec les autres chiens', do: ['Détendez votre visage et respirez lentement : votre tension se transmet.', 'Relâchez la laisse et éloignez-vous au lieu de vous pencher vers les chiens.', 'Laissez-les se saluer de côté, sans face-à-face forcé.'], avoid: 'Tirer fort sur la laisse : cela augmente la tension. En cas de bagarres, faites-vous aider.' } },
  { id: 'ninos', src: 'Miller, cap. 24', srcFr: 'Miller, chap. 24', es: { name: 'Llega un bebé o hay niños', do: ['Empieza pronto: cuando haya niños cerca, dale sus premios favoritos.', 'Practica las órdenes básicas antes de que llegue el bebé.', 'Supervisa siempre: nunca dejes solos a un perro y a un niño pequeño.'], avoid: 'Apartarlo de golpe o ignorarlo cuando llega el bebé: que la presencia del niño signifique cosas buenas.' },
    fr: { name: 'Un bébé arrive ou il y a des enfants', do: ['Commencez tôt : quand des enfants sont là, donnez-lui ses friandises préférées.', 'Entraînez les ordres de base avant l’arrivée du bébé.', 'Surveillez toujours : ne laissez jamais seuls un chien et un jeune enfant.'], avoid: 'L’écarter brutalement ou l’ignorer à l’arrivée du bébé : la présence de l’enfant doit annoncer de bonnes choses.' } },
  { id: 'solo', pro: true, src: 'Miller, cap. 21', srcFr: 'Miller, chap. 21', es: { name: 'Sufre cuando se queda solo', do: ['Mientras consigues ayuda: juega y haz ejercicio con él antes de salir.', 'Despídete y vuelve con calma, sin grandes saludos.', 'Al salir, dale un juguete relleno de comida.', 'No lo encierres en una jaula si se angustia en ella.'], avoid: 'Castigarlo por lo que hizo en tu ausencia: aumenta su ansiedad.' },
    fr: { name: 'Il souffre quand il reste seul', do: ['En attendant de l’aide : jouez et faites-le se dépenser avant de partir.', 'Partez et revenez calmement, sans grandes effusions.', 'En partant, donnez-lui un jouet rempli de nourriture.', 'Ne l’enfermez pas en cage s’il y panique.'], avoid: 'Le punir pour ce qu’il a fait en votre absence : cela augmente son anxiété.' } },
  { id: 'protege', pro: true, src: 'Miller, cap. 23', srcFr: 'Miller, chap. 23', es: { name: 'Protege su comida u objetos', do: ['Mientras consigues ayuda: no le quites cosas a la fuerza.', 'Si tiene algo que no debe, ofrécele a cambio algo mejor.', 'Con un cachorro sin este problema, prevenlo: dale parte de la comida a mano.'], avoid: 'Castigar el gruñido: elimina el aviso y puede morder sin avisar.' },
    fr: { name: 'Il protège sa nourriture ou ses objets', do: ['En attendant de l’aide : ne lui retirez rien de force.', 'S’il a quelque chose d’interdit, proposez-lui un échange contre mieux.', 'Avec un chiot sans ce problème, prévenez-le : donnez une partie du repas à la main.'], avoid: 'Punir le grognement : cela supprime l’avertissement et il peut mordre sans prévenir.' } },
  { id: 'agresion', pro: true, src: 'Miller, cap. 22 · McConnell, cap. 2', srcFr: 'Miller, chap. 22 · McConnell, chap. 2', es: { name: 'Gruñe o muerde a personas', do: ['Da distancia y evita las situaciones que lo provocan.', 'Observa las señales previas: cuerpo rígido, mirada fija, comisuras hacia delante.', 'Consulta al veterinario: el dolor puede causar mordiscos.'], avoid: 'Castigar o enfrentarte a él: aumenta el estrés, y el estrés aumenta el riesgo de mordedura.' },
    fr: { name: 'Il grogne ou mord des personnes', do: ['Gardez vos distances et évitez les situations déclenchantes.', 'Observez les signes avant-coureurs : corps raide, regard fixe, commissures vers l’avant.', 'Consultez un vétérinaire : la douleur peut provoquer des morsures.'], avoid: 'Le punir ou l’affronter : cela augmente le stress, et le stress augmente le risque de morsure.' } }
]
};
