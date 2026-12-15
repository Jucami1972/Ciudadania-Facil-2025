// Banco de frases originales en español, escritas para esta herramienta.
// Cada categoría tiene su etiqueta (la que aparece en la imagen) y sus plantillas sugeridas.
const CATS = {
  buenosdias: {
    name: 'Buenos días', tag: 'Buenos días', tpls: ['amanecer', 'amanecer', 'amanecer', 'dividido'],
    list: [
      'Buenos días. Hoy es una página en blanco: escríbela con fe y una sonrisa.',
      'Que tu café sea fuerte y tu día, bendecido.',
      'Abre los ojos, respira y da gracias: tienes un día nuevo por estrenar.',
      'Buenos días a quienes se levantan con ganas, aunque el cuerpo diga que no.',
      'Que hoy te encuentres con buenas noticias y personas bonitas.',
      'Hoy amaneció para ti también. Aprovéchalo.',
      'Empieza el día dando gracias, y verás cómo cambia todo lo demás.',
      'Que la paz te acompañe en cada paso que des hoy.',
      'Levántate con calma, sonríe sin prisa y camina con fe.',
      'Que la alegría te madrugue antes que las preocupaciones.',
      'Nuevo día, nuevas fuerzas. Lo de ayer ya pasó.',
      'Hoy no tienes que poder con todo; solo con hoy.',
      'Que tu mañana empiece con luz y termine con gratitud.',
      'Dios ya se levantó primero para cuidar tu día.',
      'Un nuevo amanecer es la forma que tiene la vida de decirte: inténtalo otra vez.',
      'Buenos días a ti, que sigues luchando aunque nadie lo aplauda.',
      'Que hoy no te falte salud, trabajo ni un motivo para sonreír.',
      'Café en mano, fe en el corazón y a darle con todo.',
      'Hoy es un buen día para ser amable, incluso contigo.',
      'Que todo lo bueno que siembres hoy regrese multiplicado.',
      'La mañana trae una oportunidad nueva. No la dejes pasar.',
      'Despierta, agradece y sal a brillar.'
    ]
  },
  fe: {
    name: 'Fe y esperanza', tag: 'Fe y esperanza', tpls: ['solido', 'papel', 'noche', 'dividido'],
    list: [
      'Aunque hoy no entiendas el camino, Dios ya conoce cada paso que vas a dar.',
      'Tu fe no tiene que ser grande; basta con que no la sueltes.',
      'Cuando se cierra una puerta, Dios no te deja en el pasillo: te enseña otra salida.',
      'La esperanza es esa pequeña luz que se niega a apagarse aunque sople fuerte el viento.',
      'Lo que hoy te quita el sueño, mañana será tu testimonio.',
      'Dios trabaja en silencio, pero nunca deja de trabajar en ti.',
      'No estás solo en esta tormenta: Él va contigo en la misma barca.',
      'Ora con calma. Lo que es para ti no se va a perder en el camino.',
      'Hay oraciones que tardan, pero ninguna se pierde.',
      'Pon tus planes en manos de Dios y deja que Él escriba los detalles.',
      'La fe no quita las montañas de un día para otro, pero te da fuerzas para subirlas.',
      'Si Dios te trajo hasta aquí, no es para dejarte a medio camino.',
      'Esperar en Dios no es perder el tiempo; es dejar que todo madure a su hora.',
      'Tus lágrimas de hoy están regando la alegría de mañana.',
      'Cuando no sepas qué pedir, solo di: Señor, aquí estoy.',
      'Detrás de cada noche larga hay un amanecer que Dios ya preparó.',
      'La esperanza no es pensar que todo será fácil, sino saber que no estarás solo.',
      'Dios no te promete un camino sin piedras, pero sí unos pies que no se rinden.',
      'Confía: lo que hoy parece un final, Dios lo está convirtiendo en un comienzo.',
      'Bendecido no es el que nunca cae, sino el que siempre encuentra la mano de Dios para levantarse.',
      'Mi fe es pequeña como una semilla, pero la siembro cada mañana.',
      'Lo que Dios guarda para ti llega en el momento justo, ni antes ni después.'
    ]
  },
  motivacion: {
    name: 'Motivación', tag: 'Motivación', tpls: ['bloque', 'minimal', 'marco', 'solido'],
    list: [
      'Nadie va a vivir tus sueños por ti. Levántate y empieza hoy.',
      'Un paso pequeño todos los días le gana a un salto grande que nunca das.',
      'No te compares: tu proceso tiene su propio reloj.',
      'Cansarte está permitido. Rendirte, no.',
      'Lo que hoy te cuesta, mañana te va a sostener.',
      'Haz hoy lo que tu yo del futuro te va a agradecer.',
      'No necesitas ver toda la escalera; solo el siguiente escalón.',
      'Cada vez que te levantas, le enseñas a la vida de qué estás hecho.',
      'El éxito no hace ruido: se construye en los días que nadie ve.',
      'Si te equivocaste, ya aprendiste algo que otros todavía no saben.',
      'Empieza con lo que tienes, desde donde estás. Lo demás llega andando.',
      'La disciplina es acordarte de lo que quieres cuando nadie te está aplaudiendo.',
      'Tu ritmo no es lento; es el tuyo. Sigue.',
      'Lo difícil no es para siempre. Tu fuerza sí puede serlo.',
      'No esperes a sentirte listo. Nadie lo está la primera vez.',
      'Hay días para correr y días para avanzar despacio. Los dos cuentan.',
      'Tus excusas no te van a pagar las cuentas ni a cumplir tus metas.',
      'Cree en ti aunque todavía nadie lo haga. Alguien tiene que empezar.',
      'Cada «no puedo» que vences te hace más fuerte que el anterior.',
      'Hoy no tienes que ganar la guerra; solo esta batalla.',
      'Lo que siembras con esfuerzo, lo cosechas con orgullo.',
      'No te detengas a mitad del camino: ya hiciste lo más difícil, que fue empezar.'
    ]
  },
  familia: {
    name: 'Familia', tag: 'Familia', tpls: ['papel', 'marco', 'dividido', 'solido'],
    list: [
      'La familia no es perfecta, pero es el lugar donde siempre te esperan.',
      'Mi mayor riqueza cabe en una mesa llena los domingos.',
      'Una madre ve lo que nadie más nota, y ama lo que nadie más entiende.',
      'Los abrazos de papá no hablan mucho, pero lo dicen todo.',
      'Hermanos: los que pelean contigo y por ti, el mismo día.',
      'Un hogar no se mide en metros, sino en la risa que cabe adentro.',
      'Los abuelos son el lugar donde el tiempo se vuelve más dulce.',
      'Lo mejor que les puedes dejar a tus hijos es el ejemplo de cada día.',
      'Familia es quien te conoce de verdad y aun así se queda.',
      'No hay distancia que pueda con una llamada que empieza con «te extraño».',
      'La casa de mamá siempre huele a regreso.',
      'Que nunca nos falte una mesa para compartir ni un motivo para reír juntos.',
      'Mis hijos no necesitan un padre perfecto; necesitan uno presente.',
      'Las familias fuertes no son las que nunca discuten, sino las que siempre se perdonan.',
      'Dale a tu familia el tiempo que hoy le das al teléfono.',
      'En mi familia aprendí que el amor también se dice con un plato caliente.',
      'Ser mamá es cansarse de todo, menos de amar.',
      'Un hermano es un amigo que la vida te regaló sin pedirlo.',
      'Que tus hijos te recuerden por las veces que los escuchaste.',
      'No importa cuántos años cumplas: para tus padres siempre vas a ser su niño.',
      'El mejor lugar del mundo es cualquiera donde estemos todos juntos.',
      'Cuida a los tuyos mientras están; el cariño no se guarda para después.'
    ]
  },
  gratitud: {
    name: 'Gratitud', tag: 'Gratitud', tpls: ['papel', 'amanecer', 'minimal', 'solido'],
    list: [
      'Hoy doy gracias por lo que tengo, mientras trabajo por lo que sueño.',
      'Agradecer convierte lo poco en suficiente.',
      'Si despertaste hoy, ya tienes un motivo para dar gracias.',
      'Gracias por las personas que llegaron sin hacer ruido y se quedaron para siempre.',
      'No todo salió como quería, pero sí salió como necesitaba. Gracias.',
      'Un corazón agradecido siempre encuentra algo bonito en el día.',
      'Gracias, Dios, por las cosas que no te pedí y aun así me diste.',
      'Agradece el pan en la mesa: hay quien hoy lo está pidiendo.',
      'Lo que hoy das por sentado, alguien lo está pidiendo en oración.',
      'Gracias a quienes me tendieron la mano cuando nadie me veía caer.',
      'Ser agradecido no cuesta nada y lo cambia todo.',
      'Gracias por el techo, por la salud y por las personas que me hacen sonreír.',
      'Antes de quejarte por lo que falta, cuenta todo lo que ya tienes.',
      'Un «gracias» a tiempo vale más que mil regalos tarde.',
      'Hoy agradezco hasta las caídas: me enseñaron a caminar mejor.',
      'Gracias, vida, por las segundas oportunidades.',
      'Quien aprende a agradecer lo pequeño nunca se siente pobre.',
      'Gracias a mis padres por todo lo que dieron sin decir lo que les costó.',
      'Mi oración de hoy es corta: gracias por todo.',
      'La felicidad empieza cuando dejas de contar lo que falta.',
      'Agradece a quien te enseñó con paciencia; no todos tienen esa suerte.',
      'Gracias por este día: no lo merecía, y aun así me lo regalaste.'
    ]
  },
  reflexion: {
    name: 'Reflexión de vida', tag: 'Reflexión', tpls: ['minimal', 'bloque', 'papel', 'marco'],
    list: [
      'La vida no se trata de tener más, sino de necesitar menos.',
      'No todo lo que pierdes es una pérdida. A veces es espacio para algo mejor.',
      'Lo que das con cariño nunca se pierde; solo cambia de lugar.',
      'El tiempo no vuelve. Úsalo con quien te hace bien.',
      'Madurar es entender que no todo merece tu respuesta.',
      'A veces la paz llega cuando dejas de explicar lo que nadie quiere entender.',
      'No cargues con lo que no te toca. Tu espalda también merece descanso.',
      'La vida es muy corta para guardar rencores.',
      'Aprende a irte de donde ya no te cuidan.',
      'Lo sencillo también es valioso: un café, una charla, un abrazo a tiempo.',
      'Nadie sabe lo que cuesta sonreír cuando por dentro llueve.',
      'Cada herida que sanas te enseña a cuidarte mejor.',
      'Vive de manera que, cuando mires atrás, no te duela haber sido tú.',
      'Hay silencios que dicen más que cualquier discusión.',
      'Las cosas que más valen no se compran: se cuidan.',
      'Quien te quiere te busca, aunque esté ocupado.',
      'La vida te enseña con lo que te quita y con lo que te deja.',
      'No todos los que se alejan te fallaron. Algunos solo terminaron su parte del camino.',
      'Escucha más, juzga menos y abraza más seguido.',
      'El orgullo te deja solo; la humildad te deja en paz.',
      'Hoy es un buen día para arreglar lo que todavía tiene arreglo.',
      'Un día vas a extrañar esto que hoy te parece normal.'
    ]
  },
  buenasnoches: {
    name: 'Buenas noches', tag: 'Buenas noches', tpls: ['noche'],
    list: [
      'Deja tus preocupaciones en manos de Dios y descansa en paz.',
      'Hoy hiciste lo que pudiste, y eso es suficiente. Duerme tranquilo.',
      'Que la luna te cuide y el sueño te devuelva las fuerzas.',
      'Cierra los ojos con gratitud: hoy también llegaste hasta aquí.',
      'Lo que no se resolvió hoy puede esperar a mañana. Descansa.',
      'Buenas noches a quienes terminan el día cansados, pero con el corazón en paz.',
      'Antes de dormir, da gracias por tres cosas buenas de hoy.',
      'Que tu almohada sea suave y tus sueños, bonitos.',
      'La noche también es un regalo: es tiempo de sanar.',
      'Señor, cuida mi casa, mi familia y mis sueños esta noche.',
      'Suelta el día. Mañana te espera con nuevas oportunidades.',
      'Descansa el cuerpo, calma la mente y abraza la fe.',
      'No te acuestes con rencor; duerme ligero y despierta libre.',
      'Las estrellas brillan más cuando la noche es más oscura. Descansa.',
      'Que esta noche te traiga la paz que el día no te dio.',
      'Gracias por este día, Dios. Te entrego la noche.',
      'Apaga la pantalla, enciende la gratitud y descansa.',
      'Mañana será otro día, y tú vas a estar más fuerte. Duerme bien.',
      'Buenas noches a ti, que diste lo mejor aunque nadie lo notara.',
      'Dormir también es cuidarte. Ve a descansar.',
      'Que los ángeles cuiden tu sueño y el de los que más quieres.',
      'Termina el día sin deudas con nadie: perdona, agradece y descansa.'
    ]
  }
};

// Banco para el texto de cada publicación (copy). Original, por categoría.
// {e} se reemplaza por el emoji de la categoría o se quita si los emojis están apagados.
// Las preguntas invitan a conversar sin pedir «comenta», «comparte» o «etiqueta»,
// que Facebook considera cebo de interacción y castiga con menos alcance.
const COPY = {
  buenosdias: {
    e: '☀️',
    hooks: ['¡Buenos días! {e}', 'Arrancamos el día con fe {e}', 'Que este día te trate bonito {e}', 'Un mensaje para empezar la mañana {e}', 'Café, fe y ganas: así empieza hoy {e}', 'Para ti, que ya estás de pie {e}'],
    bodies: ['Guarda esta frase para leerla cuando el día se ponga pesado.', 'No importa cómo terminó ayer: hoy tienes otra oportunidad.', 'Respira hondo, da gracias y sal con todo.', 'Que hoy te pasen cosas buenas y que tú seas una de ellas para alguien.', 'Empieza despacio, pero empieza con ánimo.', 'Lo que siembres esta mañana se nota en la tarde.'],
    questions: ['¿Con qué empiezas tu mañana: café o té?', '¿Qué es lo primero que agradeces hoy?', '¿Desde qué ciudad nos lees esta mañana?', '¿Qué plan bonito tienes para hoy?', '¿A quién le mandarías este buenos días?', '¿Cómo amaneciste hoy?'],
    tags: ['#BuenosDías', '#FelizDía', '#FrasesDelDía', '#Bendiciones', '#MensajesDeBuenosDías', '#DíaBendecido']
  },
  fe: {
    e: '🙏',
    hooks: ['Para quien hoy necesita fe {e}', 'Una palabra de esperanza {e}', 'Si estás esperando una respuesta, lee esto {e}', 'Dios no se olvida de ti {e}', 'Para leer con calma {e}', 'Que esta frase llegue a quien la necesita {e}'],
    bodies: ['A veces la respuesta tarda, pero llega a su tiempo.', 'Sigue orando aunque todavía no veas cambios.', 'Lo que hoy pesa, Dios lo puede cargar contigo.', 'No sueltes tu fe: es lo que te sostiene en los días difíciles.', 'Hay procesos que no se entienden hasta que terminan.', 'La esperanza también se cuida, igual que una planta.'],
    questions: ['¿Qué estás poniendo hoy en manos de Dios?', '¿Por qué o por quién estás orando esta semana?', '¿Qué versículo te da fuerza en los días difíciles?', '¿Cuándo sentiste que Dios te respondió a tiempo?', '¿Qué te ayuda a mantener la fe cuando todo se complica?', '¿Qué le dirías a alguien que está perdiendo la esperanza?'],
    tags: ['#Fe', '#Esperanza', '#Dios', '#Bendiciones', '#FrasesCristianas', '#Confianza']
  },
  motivacion: {
    e: '💪',
    hooks: ['Para ti, que estás luchando por algo {e}', 'Léelo antes de rendirte {e}', 'Recordatorio del día {e}', 'Hoy toca seguir {e}', 'Esto es para los que no se rinden {e}', 'Un empujón para hoy {e}'],
    bodies: ['Nadie ve el esfuerzo de todos los días, pero un día se va a notar.', 'No tienes que hacerlo perfecto; tienes que hacerlo.', 'Cada pequeño avance cuenta, aunque parezca poco.', 'Lo que hoy te cansa es lo que mañana te va a hacer más fuerte.', 'Tu meta no se mueve; el que se mueve eres tú.', 'Hoy da un paso, aunque sea pequeño.'],
    questions: ['¿Qué meta estás persiguiendo este año?', '¿Qué te motiva a levantarte cada día?', '¿Cuál es el paso pequeño que vas a dar hoy?', '¿Qué consejo le darías a alguien que quiere rendirse?', '¿De qué logro tuyo te sientes orgulloso?', '¿Qué te ayudó a seguir cuando quisiste parar?'],
    tags: ['#Motivación', '#Superación', '#FrasesMotivadoras', '#NoTeRindas', '#Éxito', '#Disciplina']
  },
  gratitud: {
    e: '🤍',
    hooks: ['Hoy toca dar gracias {e}', 'Un momento para agradecer {e}', 'Gratitud antes que queja {e}', 'Lo bonito de lo sencillo {e}', 'Para leer y dar gracias {e}', 'Gracias por lo de hoy {e}'],
    bodies: ['Cuando cuentas lo que tienes, lo que falta pesa menos.', 'Agradecer no cambia lo que pasó, pero cambia cómo lo vives.', 'Hay bendiciones tan cotidianas que se nos olvida verlas.', 'Un corazón agradecido encuentra paz hasta en los días grises.', 'Dar gracias también es una forma de orar.', 'Hoy mira alrededor: hay más motivos de los que crees.'],
    questions: ['¿Qué tres cosas agradeces hoy?', '¿A quién le debes un «gracias» que todavía no le has dicho?', '¿Qué cosa sencilla te hizo feliz esta semana?', '¿Por qué das gracias hoy?', '¿Qué momento difícil hoy agradeces por lo que te enseñó?', '¿Qué bendición diaria no quieres dar por sentada?'],
    tags: ['#Gratitud', '#Gracias', '#Agradecido', '#Bendiciones', '#FrasesBonitas', '#Paz']
  },
  familia: {
    e: '🏡',
    hooks: ['La familia primero {e}', 'Para los que valoran su hogar {e}', 'Una frase para la familia {e}', 'Esto es lo que de verdad importa {e}', 'Para quien extraña a los suyos {e}', 'El tesoro de casa {e}'],
    bodies: ['El tiempo con los tuyos no se recupera: aprovéchalo.', 'No hace falta una familia perfecta para tener un hogar lleno de amor.', 'Llama hoy a esa persona de tu familia que hace tiempo no escuchas.', 'Lo que se aprende en casa se queda para toda la vida.', 'Una mesa compartida vale más que cualquier regalo.', 'Abraza a los tuyos mientras puedes.'],
    questions: ['¿Qué tradición familiar no puede faltar en tu casa?', '¿Qué te enseñaron tus padres que todavía usas?', '¿Cuál es tu recuerdo favorito en familia?', '¿A quién de tu familia extrañas hoy?', '¿Qué comida te recuerda a tu casa?', '¿Qué valor quieres dejarles a tus hijos?'],
    tags: ['#Familia', '#Hogar', '#AmorDeFamilia', '#Mamá', '#Papá', '#FrasesBonitas']
  },
  reflexion: {
    e: '🌿',
    hooks: ['Para pensar un momento {e}', 'Una reflexión para hoy {e}', 'Léelo despacio {e}', 'La vida enseña {e}', 'Esto lo aprendí con el tiempo {e}', 'Para guardar {e}'],
    bodies: ['A veces lo que más cuesta soltar es lo que más paz te da.', 'No todo merece tu energía. Elige bien tus batallas.', 'Lo simple también puede ser lo más valioso.', 'Cada etapa trae su lección, aunque no la veamos enseguida.', 'Vive más despacio: lo bonito pasa rápido.', 'Cuida lo que tienes antes de que se vuelva un recuerdo.'],
    questions: ['¿Qué lección te dejó este año?', '¿Qué te costó aprender pero hoy agradeces?', '¿Qué cosa sencilla valoras más ahora que antes?', '¿Qué le dirías a tu yo de hace diez años?', '¿Estás de acuerdo con esta frase?', '¿Qué te da paz cuando todo se complica?'],
    tags: ['#Reflexión', '#Vida', '#FrasesDeVida', '#Sabiduría', '#Paz', '#Crecimiento']
  },
  buenasnoches: {
    e: '🌙',
    hooks: ['Buenas noches {e}', 'Para cerrar el día {e}', 'Antes de dormir, lee esto {e}', 'Descansa, que te lo ganaste {e}', 'Un mensaje para terminar el día {e}', 'Hora de soltar el día {e}'],
    bodies: ['Lo que no se resolvió hoy puede esperar a mañana.', 'Deja el teléfono, respira y descansa.', 'Hoy hiciste lo que pudiste, y eso cuenta.', 'Mañana es otra oportunidad. Ahora toca recargar.', 'Duerme en paz: el día ya pasó.', 'Entrega tus preocupaciones y descansa el corazón.'],
    questions: ['¿Qué fue lo mejor de tu día?', '¿A qué hora te vas a dormir hoy?', '¿Qué agradeces antes de dormir?', '¿Qué te ayuda a descansar cuando tienes la mente llena?', '¿Cómo te fue hoy?', '¿Qué esperas con ilusión para mañana?'],
    tags: ['#BuenasNoches', '#DulcesSueños', '#Descansa', '#Paz', '#FrasesDeNoche', '#Bendiciones']
  }
};
