(function () {
  const profile = window.RITM_PROFILE || {
    id: 'default',
    userName: 'Атлет',
    gender: 'male',
    theme: 'male',
    welcomeSlogan: 'Это Твой ритм',
    welcomeSubtitle: 'Персональная система тренировок.',
    defaultLevel: 'experienced',
    defaultGoal: 'toning',
    inventory: ['dumbbells_3_10', 'barbell', 'jump_rope', 'band', 'ankle_weights_1'],
    guiltyPleasure: {
      name: 'любимый десерт',
      titleLabel: 'Вкусный эквивалент',
      unitNominative: 'порция',
      unitGenitive: 'порции',
      unitPlural: 'порций',
      kcalPerUnit: 400,
      emoji: '🔥'
    },
    restPhrases: {
      beforeFirstSet: ['Проверь технику в модальном окне перед стартом и включайся в работу.'],
      betweenSets: ['Хороший темп! Восстанови дыхание — осталось {remaining} {setsWord}.'],
      beforeNextExercise: ['«{prevExercise}» выполнено! Дальше — «{nextExercise}».']
    }
  };

  const WELCOME_SUBTITLES = [
    'Твоё тело — главный проект. Начни с одного подхода прямо сейчас.',
    'Дисциплина сильнее настроения. Включай свой ритм!',
    'Через полчаса ты скажешь себе спасибо за эту тренировку.',
    'Не жди идеального момента — сделай этот момент идеальным.',
    'Маленький шаг сегодня превращается в большую форму завтра.',
    'Сила рождается там, где заканчивается «не хочется».',
    'Каждый подход — это голос за ту версию себя, которой ты гордишься.',
    'Твой темп, твои правила, твой результат. Поехали!',
    'Энергия не приходит на диване — она вырабатывается в движении.',
    'Сегодня ты становишься сильнее, выносливее и собраннее, чем вчера.',
    'Неважно, насколько быстр твой старт — важно, что ты уже в игре.',
    'Лучшая инвестиция, которая всегда остаётся с тобой, — это твоё тело.',
    'Сфокусируйся на технике: качество движений важнее суеты.',
    'Усталость проходит через час, а гордость за себя остаётся надолго.',
    'Твоя главная победа сегодня — выйти на коврик и нажать «Старт».',
    'Регулярность бьёт талант: просто закрой сегодняшнюю тренировку.',
    'Включи музыку громче, выдохни лишнее и поймай свой рабочий ритм.',
    'Каждая капля пота — это минус стресс и плюс уверенность в себе.',
    'Ты способен на большее, чем подсказывает привычка полежать.',
    'Форма не покупается — она собирается по кирпичику на каждой тренировке.',
    'Дыши ровно, держи корпус и забирай свой максимум из этого дня.',
    'Сегодняшняя тренировка — твой личный антистресс и перезагрузка.',
    'Не сравнивай свой старт с чужим финишем — держи собственный темп.',
    'Тело запоминает каждое усилие. Сделай эту сессию по-настоящему твоей.',
    'Всего несколько упражнений отделяют тебя от отличного самочувствия.',
    'Характер закаляется в последних трёх повторениях подхода.',
    'Забудь про отговорки на ближайшие 30 минут — время работать на результат.',
    'Сильное тело начинается с решения не пропускать сегодня.',
    'Движение запускает жизнь. Дай телу ту нагрузку, которую оно заслуживает.',
    'Никакой магии — только ты, твой ритм и честная работа над собой.'
  ];

  const FINISH_PHRASES_MALE = [
    '{name}, мощная работа! Даже железо сегодня зауважало твой характер.',
    '{name}, тренировка закрыта на чистое «отлично». Плечи шире, голова яснее!',
    '{name}, вот это мужской подход к делу — ни одной отговорки, только результат.',
    '{name}, ты сегодня на шаг впереди вчерашнего себя. Так держать!',
    '{name}, отличный темп! Тело получило честную нагрузку и уже запускает рост.',
    '{name}, красавчик! Вышел, отпахал и забрал свой прогресс без лишних слов.',
    '{name}, дисциплина в действии: ещё одна галочка в твою копилку силы.',
    '{name}, крутой финиш! Эндорфины в крови, спина ровная — день точно удался.',
    '{name}, с таким настроем любая цель программы — лишь вопрос времени.',
    '{name}, ни капли халтуры! Каждое повторение сегодня работало на твою форму.',
    '{name}, ты поймал свой ритм на 100%. Отдыхай и восстанавливайся с гордостью.',
    '{name}, сессия закрыта! Мышцы гудят, характер закаляется — всё по плану.',
    '{name}, браво! Пока кто-то ищет мотивацию, ты просто берёшь и делаешь.',
    '{name}, солидный объём работы! Твоё тело точно скажет спасибо завтра.',
    '{name}, ещё одна тренировка в активе. Стабильность — твой главный козырь!',
    '{name}, отлично поработал! Пульс в норме, заряд энергии на весь день обеспечен.',
    '{name}, ты доказал, что хозяин своего графика и своей формы.',
    '{name}, мощно закрыл программу! Осталось восполнить воду и спокойно выдохнуть.',
    '{name}, настоящий боевой настрой от первого до последнего подхода!',
    '{name}, форма строится именно из таких честных домашних сессий. Красавчик!',
    '{name}, уровень выносливости снова подрос. Отличная работа, чемпион!',
    '{name}, ни шагу назад — тренировка завершена, результат зафиксирован.',
    '{name}, круто, что не сбавил темп до самого финала. Респект!',
    '{name}, сегодня ты инвестировал полчаса в свою силу и здоровье. Лучшая сделка!',
    '{name}, спина прямая, взгляд уверенный — «Твой ритм» снова сработал на ура.',
    '{name}, отличная проработка! Мышцы получили нужный импульс для прогресса.',
    '{name}, ты сделал это без лишнего шума, но с максимальной отдачей.',
    '{name}, ещё один кирпичик в фундамент твоей лучшей физической формы.',
    '{name}, классная сессия! Усталость приятная, а результат вполне реальный.',
    '{name}, характер проверяется в последних подходах — и ты эту проверку прошёл.',
    '{name}, твоя регулярность вызывает уважение. Продолжаем в том же духе!',
    '{name}, финишная черта пройдена! Заслуженный отдых и чувство победы.',
    '{name}, отличная техника и контроль на каждом движении. Так держать!',
    '{name}, сегодня ты был сильнее лени и любых отговорок. Зачёт!',
    '{name}, энергия на максимуме, стресс на нуле — идеальный итог тренировки.',
    '{name}, шаг за шагом, подход за подходом — ты уверенно двигаешься вперёд.',
    '{name}, крутой результат! Калории сожжены, тонус на высоте.',
    '{name}, ты снова подтвердил, что в твоём ритме нет места слабине.',
    '{name}, мощный заряд бодрости получен! Отлично закрыл тренировочный день.',
    '{name}, гордись собой: ты не пропустил и отработал программу полностью.',
    '{name}, каждая такая тренировка делает тебя выносливее и собраннее.',
    '{name}, финал на высшем уровне! Теперь — вода, питание и восстановление.',
    '{name}, ты задал отличную планку на сегодня. Отдыхай, заслуженно!',
    '{name}, железная выдержка! Программа дня выполнена без компромиссов.',
    '{name}, вот так выглядит настоящий прогресс — без магии, за счёт твоих усилий.',
    '{name}, супер! Тело в тонусе, настроение на подъёме, цель становится ближе.',
    '{name}, ты отработал каждый подход как профи. Отличный день!',
    '{name}, ещё одна победа над диваном в сухую. Так держать, {name}!',
    '{name}, отличный финиш! Твой организм уже начал становиться крепче.',
    '{name}, тренировка в копилке! С каждым разом ты всё увереннее в своём ритме.',
    '{name}, сегодня твоя сила воли отработала громче любых будильников.',
    '{name}, ещё одна честная победа! Пусть завтра приятная крепатура напомнит о результате.',
    '{name}, ты не искал удобный момент — ты просто создал его сам.',
    '{name}, мышцы получили отличный сигнал к росту, а голова — свежий воздух.',
    '{name}, вот так куётся железная привычка: спокойно, регулярно, без лишнего пафоса.',
    '{name}, крутой задел на всю неделю! Уважение за фокус до финала.',
    '{name}, ты сегодня на 100% оправдал звание хозяина своего дня.',
    '{name}, мощный выброс энергии! Пусть остаток дня пройдёт на той же волне.',
    '{name}, ещё одно доказательство: маленькие шаги каждый раз дают огромный отрыв.',
    '{name}, зачёт! Дыхание выровнялось, осанка подтянулась — красавец.',
    '{name}, ты провёл это время с максимальной пользой для здоровья и драйва.',
    '{name}, отличная выносливость! Там, где раньше было тяжело, сегодня уже уверенный ритм.',
    '{name}, каждый подход был как точный удар в цель. Так держать!',
    '{name}, после такой работы и отдых ощущается в разы слаще.',
    '{name}, лень сегодня даже не рискнула вылезти из-за дивана. Чистая победа!',
    '{name}, ты снова вложился в самое надёжное — в собственное тело и характер.',
    '{name}, ровная техника и железная концентрация от старта до финиша!',
    '{name}, отличный темп! Теперь вода, нормальный белок — и восстановление на максимум.',
    '{name}, ты умеешь собираться в нужный момент. Это дорогого стоит!',
    '{name}, плечи назад, подбородок выше — ты заслужил эту гордость за себя.',
    '{name}, ещё одна сессия в фундаменте твоей лучшей версии.',
    '{name}, круто, что держишь слово перед самим собой. Настоящая мужская опора!',
    '{name}, пульс успокоился, а ощущение силы только разгоняется. Мощно!',
    '{name}, сегодня ты выиграл главную схватку — со вчерашней усталостью.',
    '{name}, классная прокачка! Тело работает как слаженный механизм.',
    '{name}, ни грамма суеты, зато максимум дела. Браво!',
    '{name}, твоя система работает безотказно: вышел, сделал, стал сильнее.',
    '{name}, отличный повод улыбнуться — план закрыт, и сделан он на совесть.',
    '{name}, выдержка сегодня на пятёрку с плюсом. Дальше будет ещё круче!',
    '{name}, хорошая тренировка всегда меняет настроение на правильное. Проверено!',
    '{name}, ты задал ритм, и весь организм с радостью его подхватил.',
    '{name}, меньше слов — больше выполненных подходов. Уважаю такой стиль!',
    '{name}, чувствуешь этот заряд? Это твои усилия превращаются в энергию.',
    '{name}, отличное завершение! Ты стал немного крепче, быстрее и собраннее.',
    '{name}, у тебя получилось сделать даже больше, чем хотелось в самом начале.',
    '{name}, стабильность бьёт любую разовую мотивацию — и ты это доказываешь.',
    '{name}, ещё один день без компромиссов. Твой прогресс точно тебя догонит!',
    '{name}, приятно видеть такую собранность: всё по делу и с характером.',
    '{name}, ты не сбавил обороты, когда стало жарко. Вот где растёт результат!',
    '{name}, крутая работа над выносливостью и силой — оба фронта закрыты.',
    '{name}, теперь твои мышцы будут благодарно работать на тебя весь вечер.',
    '{name}, каждая капля пота сегодня — это уверенность в завтрашнем зеркале.',
    '{name}, достойный финиш! Выдохни, потянись и запиши этот день в победы.',
    '{name}, ты построил отличный импульс. Сохрани это ощущение до следующей сессии!',
    '{name}, никакие дела не помешали тебе уделить время себе. Респект!',
    '{name}, тренировка прошла на одном дыхании — значит, ритм пойман идеально.',
    '{name}, сегодня ты показал класс: чётко, мощно и без лишних пауз.',
    '{name}, твоя форма — отражение таких вот честных получасов. Молодец!',
    '{name}, финиш! Поздравляю с ещё одной уверенной галочкой в «Твоём ритме».',
    '{name}, отличный темп до самой последней секунды — ты сегодня на высоте!'
  ];

  const FINISH_PHRASES_FEMALE = [
    '{name}, ты просто космос! Осанка королевы и минус один повод сомневаться в себе.',
    '{name}, блестящая тренировка! Лёгкость в теле, сияние в глазах — ты молодец!',
    '{name}, горжусь тобой! Никаких отговорок — только твоя энергия и грация.',
    '{name}, тренировка закрыта на «отлично»! Ты сегодня стала ещё ближе к форме мечты.',
    '{name}, умница! Полчаса для себя — и настроение сразу взлетело до небес.',
    '{name}, вот это ритм! Каждое движение было точным, красивым и осознанным.',
    '{name}, ты справилась великолепно! Приятный тонус в мышцах и море эндорфинов.',
    '{name}, ещё одна победа в твоей копилке! Твоя регулярность восхищает.',
    '{name}, супер-результат! Тело благодарно за заботу, а ты просто неотразима.',
    '{name}, ты поймала свой идеальный темп! Отдохни, выпей воды и улыбнись себе.',
    '{name}, браво, {name}! Сила, гибкость и уверенность в каждом шаге после такой сессии.',
    '{name}, ты сделала это красиво и без суеты. Настоящее удовольствие наблюдать твой прогресс!',
    '{name}, минус стресс, плюс энергия и подтянутый силуэт. Идеальный баланс!',
    '{name}, твоя дисциплина творит чудеса — шаг за шагом ты создаёшь фигуру мечты.',
    '{name}, потрясающая отдача от первого до последнего подхода! Так держать!',
    '{name}, ты сегодня выбрала себя и своё здоровье — и это самое правильное решение.',
    '{name}, лёгкость, тонус и гордость за себя — вот твой главный трофей сегодня!',
    '{name}, умничка! Даже если сначала не хотелось, ты включилась и блестяще финишировала.',
    '{name}, с таким настроем любой этап программы покорится тебе играючи!',
    '{name}, ты сегодня на высоте! Красивая техника и отличный расход энергии.',
    '{name}, ещё одна тренировка позади, а впереди — ещё больше лёгкости и уверенности.',
    '{name}, твоё тело расцветает с каждой такой сессией. Продолжай в своём ритме!',
    '{name}, великолепный финиш! Заслуженный отдых и чувство приятной гордости.',
    '{name}, ты доказала себе, что можешь всё, когда действуешь регулярно и с любовью к себе.',
    '{name}, классная работа! Спинка ровная, мышцы в тонусе, настроение на максимуме.',
    '{name}, сегодня ты подарила себе заряд бодрости на весь оставшийся день!',
    '{name}, ни капли сомнений — ты двигаешься к своей цели уверенно и красиво.',
    '{name}, восхитительный темп! Каждая минута этой тренировки работала на твой результат.',
    '{name}, ты большая молодец! Осталось восстановить силы и наслаждаться эффектом.',
    '{name}, гармония движения и характера — вот что делает тебя особенной, {name}!',
    '{name}, финишная ленточка твоя! Отличная проработка и море позитивной энергии.',
    '{name}, ты снова в своём лучшем ритме! Тело запоминает эту лёгкость и силу.',
    '{name}, прекрасная сессия! С каждой тренировкой ты становишься выносливее и стройнее.',
    '{name}, ты справилась на все сто! Улыбнись своему отражению — ты это заслужила.',
    '{name}, супер-энергия! Тренировка завершена, а бодрость останется с тобой надолго.',
    '{name}, маленький шаг сегодня — большой результат совсем скоро. Ты умница!',
    '{name}, как же круто ты отработала! Никакой спешки, максимум пользы для фигуры.',
    '{name}, ты сегодня просто сияешь! Отличная тренировка в твоей личной коллекции.',
    '{name}, гордись каждым выполненным подходом — ты стала ещё сильнее и грациознее.',
    '{name}, твой ритм вдохновляет! Отдыхай с чувством выполненного на «отлично» дела.',
    '{name}, замечательный результат! Калории сожжены, а настроение на самом пике.',
    '{name}, ты не просто потренировалась — ты перезагрузила тело и мысли.',
    '{name}, браво! Твоя настойчивость и мягкая сила дают потрясающий результат.',
    '{name}, ещё один день в твою пользу! Продолжай бережно и уверенно идти вперёд.',
    '{name}, невероятная молодчина! Тело откликается на твою заботу тонусом и лёгкостью.',
    '{name}, всё получилось идеально! Теперь время для воды, отдыха и приятных дел.',
    '{name}, ты сделала этот день ярче и продуктивнее. Отличный финиш, {name}!',
    '{name}, с каждой тренировкой твоя выносливость растёт, а движения становятся ещё красивее.',
    '{name}, полная победа над усталостью и ленью! Ты сегодня настоящая звезда.',
    '{name}, тренировка закрыта! Спасибо себе за старания — ты на верном пути.',
    '{name}, как же красиво ты прошла всю сессию — с заботой о себе и настоящим характером!',
    '{name}, ты сегодня подарила телу тонус, а себе — лёгкое и ясное настроение.',
    '{name}, ещё одна звёздочка в твою коллекцию побед! Ты вдохновляешь.',
    '{name}, удивительно, сколько энергии открывается, когда просто выбираешь движение.',
    '{name}, ты сделала это в своём темпе — без давления, но с прекрасным результатом!',
    '{name}, плечики расправлены, улыбка на лице — лучший эффект от тренировки.',
    '{name}, твоя регулярность — настоящая суперсила. Шаг за шагом ты расцветаешь!',
    '{name}, сегодня ты была сильнее усталости, и это чувствуется в каждой клеточке.',
    '{name}, классная работа! Теперь можно с чистой совестью насладиться отдыхом.',
    '{name}, ты умница: не отложила на завтра, а сделала всё здесь и сейчас.',
    '{name}, твой ритм звучит всё увереннее — приятно видеть такой рост!',
    '{name}, лёгкость после тренировки — самое честное «спасибо» от твоего организма.',
    '{name}, сегодня в копилку добавились и бодрость, и сила, и капелька гордости за себя.',
    '{name}, ты справилась даже с самыми непростыми моментами — настоящая молодец!',
    '{name}, отличная забота о себе! Такие полчаса меняют не только форму, но и день.',
    '{name}, ты создаёшь фигуру и самочувствие своими руками — и получается прекрасно!',
    '{name}, грация и выносливость идут рука об руку, когда ты держишь такой настрой.',
    '{name}, выдохни, выпей воды и похвали себя: ты сегодня правда огромная умница.',
    '{name}, ещё одна тренировка стала доказательством твоей внутренней силы.',
    '{name}, ни капли лишней суеты — только красивая техника и приятная усталость.',
    '{name}, ты уверенно движешься вперёд, и каждая сессия приближает тебя к цели.',
    '{name}, как здорово, что ты умеешь находить время для себя в любом графике!',
    '{name}, настроение в плюсе, стресс в минусе — идеальная формула твоего дня.',
    '{name}, ты сегодня просто зажгла! Тело отблагодарит тебя лёгкостью и энергией.',
    '{name}, твоя настойчивость мягкая, но невероятно результативная. Браво!',
    '{name}, каждый выполненный подход — это твой маленький комплимент себе будущей.',
    '{name}, потрясающе собранная тренировка! Держи этот светлый настрой весь день.',
    '{name}, ты снова доказала: маленькие регулярные шаги творят настоящее волшебство.',
    '{name}, осанка стала ещё выше, взгляд ещё увереннее — ты великолепна!',
    '{name}, приятно, когда после спорта хочется улыбаться. Сегодня именно такой финиш!',
    '{name}, ты не искала поводы остановиться — ты просто дошла до конца. Горжусь!',
    '{name}, отличная работа на тонус и бодрость! Пусть восстановление будет мягким.',
    '{name}, ещё один день, когда ты выбрала здоровье и энергию вместо отговорок.',
    '{name}, твой личный темп работает на тебя идеально. Продолжай с удовольствием!',
    '{name}, сегодня ты стала чуть выносливее, гибче и увереннее в своих силах.',
    '{name}, финишная точка взята легко и красиво! Отдыхай, ты это точно заслужила.',
    '{name}, эта тренировка останется не только в истории, но и в твоём прекрасном настроении.',
    '{name}, твоё тело любит, когда о нём так бережно и регулярно заботятся.',
    '{name}, крутой результат! Калории потрачены, эндорфины на максимуме.',
    '{name}, даже если старт был непростым, финал получился просто блестящим!',
    '{name}, ты сегодня словно перезапустила батарейку — чувствуешь этот прилив сил?',
    '{name}, гармония, лёгкость и характер — вот твоя формула успеха!',
    '{name}, умничка! С такой дисциплиной любые цели становятся реальностью.',
    '{name}, ещё одно подтверждение, что ты можешь гораздо больше, чем думаешь.',
    '{name}, бережный, но уверенный шаг вперёд. Так рождается долгосрочный результат!',
    '{name}, пусть этот заряд радости и лёгкости сопровождает тебя до самого вечера.',
    '{name}, ты отлично поработала над собой! Теперь время для тепла, воды и покоя.',
    '{name}, сияй! Сегодняшняя тренировка — твоя заслуженная маленькая победа.',
    '{name}, финиш! Спасибо тебе за этот ритм — увидимся на следующей тренировке.',
    '{name}, ты сегодня сделала максимум для своего тонуса и настроения — просто браво!'
  ];

  const catalog = window.RitmCatalog;
  const apiClient = window.RitmApi;
  const STORAGE_KEY = (apiClient && apiClient.STORAGE_KEY) || 'tvoy_ritm_state_v4';

  const VALID_GOALS = ['comeback', 'weight_loss', 'toning', 'strength'];
  const WORKOUTS_PER_STAGE = 12;
  const RING_RADIUS = 80;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

  function getAchievementIconPath(iconFile) {
    const themeDir = (profile.theme === 'female' || profile.gender === 'female') ? 'female' : 'male';
    return `icons/achievements/${themeDir}/${iconFile}.png`;
  }

  function calcCumulativeProgress(value, tiers, unitLabel) {
    let next = tiers[tiers.length - 1];
    let prev = 0;
    for (let i = 0; i < tiers.length; i++) {
      if (value < tiers[i]) {
        next = tiers[i];
        prev = i > 0 ? tiers[i - 1] : 0;
        break;
      }
      prev = tiers[i];
    }
    const pct = value >= tiers[tiers.length - 1]
      ? 100
      : Math.max(4, Math.min(100, Math.round(((value - prev) / Math.max(1, next - prev)) * 100)));
    return {
      pct,
      label: `${Math.round(value)} / ${next} ${unitLabel}`
    };
  }

  const ACHIEVEMENT_DEFS = [
    // --- НАКОПИТЕЛЬНЫЕ (открываются после 1-й тренировки) ---
    {
      id: 'fuel',
      title: 'Топливо',
      icon: 'fuel',
      isCumulative: true,
      shareHeadline: 'Сжигаю калории и держу темп в приложении ТВОЙ РИТМ!',
      check(history) {
        const totalKcal = history.reduce((sum, h) => sum + (Number(h.kcal) || 0), 0);
        const p = calcCumulativeProgress(totalKcal, [500, 2000, 5000, 10000, 25000], 'ккал');
        return {
          unlocked: history.length >= 1,
          pct: p.pct,
          metaLabel: p.label,
          progressLabel: `Сожжено всего: ${p.label}`
        };
      }
    },
    {
      id: 'time',
      title: 'Время в ритме',
      icon: 'time',
      isCumulative: true,
      shareHeadline: 'Накапливаю часы работы над собой в приложении ТВОЙ РИТМ!',
      check(history) {
        const totalMin = history.reduce((sum, h) => sum + (Number(h.durationMin) || 0), 0);
        const totalHours = Number((totalMin / 60).toFixed(1));
        const p = calcCumulativeProgress(totalHours, [1, 5, 10, 25, 50], 'ч');
        return {
          unlocked: history.length >= 1,
          pct: p.pct,
          metaLabel: `${totalHours} ч`,
          progressLabel: `Время тренировок: ${totalHours} ч (цель: ${p.label})`
        };
      }
    },
    {
      id: 'volume',
      title: 'Железный объём',
      icon: 'volume',
      isCumulative: true,
      shareHeadline: 'Каждый подход приближает к цели вместе с ТВОЙ РИТМ!',
      check(history) {
        const totalEx = history.length * 5;
        const p = calcCumulativeProgress(totalEx, [10, 50, 150, 300, 500], 'упр.');
        return {
          unlocked: history.length >= 1,
          pct: p.pct,
          metaLabel: p.label,
          progressLabel: `Выполнено упражнений: ~${p.label}`
        };
      }
    },
    // --- НОВЫЕ КЛАССИЧЕСКИЕ ---
    {
      id: 'streak',
      title: 'Неделя без пауз',
      icon: 'streak',
      shareHeadline: 'Закрываю полную неделю тренировок без пропусков в ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 3,
          progressLabel: `Выполнено: ${Math.min(count, 3)} из 3 тренировок`
        };
      }
    },
    {
      id: 'early',
      title: 'Ранняя пташка',
      icon: 'early',
      shareHeadline: 'Начинаю день с тренировки в приложении ТВОЙ РИТМ!',
      check(history) {
        const earlyCount = history.filter((h) => h.hour !== undefined && Number(h.hour) < 9).length;
        return {
          unlocked: earlyCount >= 1,
          progressLabel: earlyCount >= 1 ? `Утренних тренировок: ${earlyCount}` : 'Заверши тренировку до 9:00 утра'
        };
      }
    },
    {
      id: 'cycle',
      title: 'Полный цикл',
      icon: 'cycle',
      shareHeadline: 'Прошёл полный цикл программы в приложении ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 12,
          progressLabel: `Выполнено: ${Math.min(count, 12)} из 12 тренировок`
        };
      }
    },
    // --- СТАРЫЕ 6 В НОВОМ 3D-СТИЛЕ ---
    {
      id: 'week_handsome',
      title: 'Красавчик недели',
      icon: 'week_handsome',
      shareHeadline: 'Я закрыл 3 тренировки за неделю в приложении ТВОЙ РИТМ!',
      check(history) {
        const countsByWeek = {};
        let maxInWeek = 0;
        history.forEach((h) => {
          const dt = new Date(`${h.date}T00:00:00`);
          if (Number.isNaN(dt.getTime())) return;
          const day = (dt.getDay() + 6) % 7;
          const monday = new Date(dt);
          monday.setDate(dt.getDate() - day);
          const key = monday.toISOString().slice(0, 10);
          countsByWeek[key] = (countsByWeek[key] || 0) + 1;
          if (countsByWeek[key] > maxInWeek) maxInWeek = countsByWeek[key];
        });
        return {
          unlocked: maxInWeek >= 3,
          progressLabel: `Пока закрыто: ${Math.min(maxInWeek, 3)} из 3 тренировок за неделю`
        };
      }
    },
    {
      id: 'double_rhythm',
      title: 'Двойной ритм',
      icon: 'double_rhythm',
      shareHeadline: 'Держу темп и закрываю серии тренировок в ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 2,
          progressLabel: `Выполнено: ${Math.min(count, 2)} из 2 тренировок`
        };
      }
    },
    {
      id: 'month_rhythm',
      title: 'Месяц в ритме',
      icon: 'month_rhythm',
      shareHeadline: 'Целый месяц системной работы над собой в ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 12,
          progressLabel: `Выполнено: ${Math.min(count, 12)} из 12 тренировок`
        };
      }
    },
    {
      id: 'iron_habit',
      title: 'Железная привычка',
      icon: 'iron_habit',
      shareHeadline: 'Тренировки стали железной привычкой вместе с ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 25,
          progressLabel: `Выполнено: ${Math.min(count, 25)} из 25 тренировок`
        };
      }
    },
    {
      id: 'half_year_power',
      title: 'Полгода силы',
      icon: 'half_year_power',
      shareHeadline: '50 тренировок силы и характера в приложении ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 50,
          progressLabel: `Выполнено: ${Math.min(count, 50)} из 50 тренировок`
        };
      }
    },
    {
      id: 'year_in_rhythm',
      title: 'Год в своём ритме',
      icon: 'year_in_rhythm',
      shareHeadline: '100 тренировок в своём ритме — дисциплина и результат!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 100,
          progressLabel: `Выполнено: ${Math.min(count, 100)} из 100 тренировок`
        };
      }
    }
  ];

  let state = {
    onboardingCompleted: false,
    goal: VALID_GOALS.includes(profile.defaultGoal) ? profile.defaultGoal : 'toning',
    stage: 1,
    stageWorkouts: 0,
    level: profile.defaultLevel || 'experienced',
    dayIndex: 0,
    history: [],
    measurements: [],
    settings: {
      restSec: 60,
      wakeLock: true,
      soundEnabled: true,
      soundTheme: 'kinetic_chord'
    },
    updatedAt: null
  };

  let tempOnboarding = {
    level: state.level,
    goal: state.goal
  };

  let exercisesExpanded = false;
  let calendarCursor = new Date();
  let wakeLockSentinel = null;
  let audioCtx = null;
  let selectedAchievement = null;
  let activeModalExercise = null;
  let activeModalPhase = 0;
  let modalAutoplay = true;
  let modalAutoId = null;
  let lastWorkoutSummaryShareText = '';
  let lastWorkoutSummaryData = null;
  let playerPausedBeforeModal = false;
  let completeConfettiRaf = null;
  let completeCountRafs = [];
  const RECENT_FINISH_PHRASES_KEY = 'tvoy_ritm_recent_finish_phrases_v1';

  let player = {
    active: false,
    mode: 'workout',
    paused: false,
    phase: 'prepare',
    side: 1,
    exercises: [],
    sessionLog: [],
    workoutMeta: null,
    exIndex: 0,
    setIndex: 1,
    totalSets: 3,
    totalSeconds: 20,
    secondsLeft: 0,
    timerId: null
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getExerciseNorm(ex, sets = 0) {
    if (catalog && typeof catalog.getExerciseNormText === 'function') {
      return catalog.getExerciseNormText(ex, state.level, sets);
    }
    const lvlCfg = catalog && catalog.LEVEL_CONFIGS
      ? (catalog.LEVEL_CONFIGS[state.level] || catalog.LEVEL_CONFIGS.experienced)
      : { reps: '12–15 повторений' };
    return sets > 0 ? `${sets} подх. · ${lvlCfg.reps}` : lvlCfg.reps;
  }

  function getExerciseSideShort(ex) {
    if (catalog && typeof catalog.getExerciseSideShort === 'function') {
      return catalog.getExerciseSideShort(ex);
    }
    return '';
  }

  function getExerciseSideLabel(ex) {
    if (catalog && typeof catalog.getExerciseSideLabel === 'function') {
      return catalog.getExerciseSideLabel(ex);
    }
    return '';
  }

  function isBothSidesTimed(ex) {
    return Boolean(ex && ex.isTimed && ex.sideMode === 'timed_both_sides');
  }

  function getSideWorkSeconds(ex) {
    const total = getExerciseWorkSeconds(ex);
    if (isBothSidesTimed(ex)) {
      return Math.max(10, Math.round(total / 2));
    }
    return total;
  }

  function pausePlayerForModal() {
    if (player.active && !player.paused) {
      playerPausedBeforeModal = true;
      player.paused = true;
      const pauseBtn = byId('btn-player-pause');
      if (pauseBtn) pauseBtn.textContent = 'Продолжить';
    }
  }

  function resumePlayerAfterModal() {
    if (player.active && playerPausedBeforeModal) {
      playerPausedBeforeModal = false;
      player.paused = false;
      const pauseBtn = byId('btn-player-pause');
      if (pauseBtn) pauseBtn.textContent = 'Пауза';
    }
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === 'function') {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const r = String(s % 60).padStart(2, '0');
    return `${m}:${r}`;
  }

  function pluralize(n, one, few, many) {
    const abs = Math.abs(n) % 100;
    const n1 = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (n1 > 1 && n1 < 5) return few;
    if (n1 === 1) return one;
    return many;
  }

  function pickRandom(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return '';
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function getGuiltyPleasureConfig() {
    const gp = profile.guiltyPleasure || {};
    return {
      name: gp.name || 'любимый десерт',
      titleLabel: gp.titleLabel || `Эквивалент (${gp.name || 'вкусняшки'})`,
      unitNominative: gp.unitNominative || 'порция',
      unitGenitive: gp.unitGenitive || 'порции',
      unitPlural: gp.unitPlural || 'порций',
      kcalPerUnit: Number(gp.kcalPerUnit) > 0 ? Number(gp.kcalPerUnit) : 400,
      emoji: gp.emoji || '🔥',
      iconSvg: gp.iconSvg || '',
      jokes: gp.jokes || {}
    };
  }

  function formatGuiltyUnits(pieces, gp) {
    const isExactInt = Math.abs(pieces - Math.round(pieces)) < 0.05;
    if (isExactInt) {
      const whole = Math.round(pieces);
      const label = pluralize(whole, gp.unitNominative, gp.unitGenitive, gp.unitPlural);
      return `${whole} ${label}`;
    }
    const formatted = pieces.toFixed(1).replace('.', ',');
    return `${formatted} ${gp.unitGenitive}`;
  }

  function renderGuiltyIcon(el, gp) {
    if (!el) return;
    if (gp.iconSvg) {
      el.innerHTML = gp.iconSvg;
    } else {
      el.textContent = gp.emoji;
    }
  }

  function setFeedback(msg) {
    const el = byId('settings-action-feedback');
    if (el) el.textContent = msg;
  }

  const FREE_TRIAL_WORKOUTS = 3;

  function isUserSignedIn() {
    return Boolean(apiClient && apiClient.getSession());
  }

  function hasActivePaidPro() {
    const sub = state.subscription || {};
    return Boolean(sub.planId === 'lifetime' || sub.status === 'active');
  }

  function formatAchHeadline(ach) {
    if (!ach || !ach.shareHeadline) return '';
    return profile.gender === 'female'
      ? ach.shareHeadline.replace(/\bПрошёл\b/g, 'Прошла').replace(/\bзакрыл\b/g, 'закрыла')
      : ach.shareHeadline;
  }

  function hasProOrFreeWorkoutAccess() {
    if (hasActivePaidPro()) return true;
    return (Array.isArray(state.history) ? state.history.length : 0) < FREE_TRIAL_WORKOUTS;
  }

  let preloaderTimer = null;
  function showPreloader(text) {
    const el = byId('app-preloader');
    const lbl = byId('preloader-label');
    if (lbl && text) lbl.textContent = text;
    if (el) el.classList.remove('is-done');
    if (preloaderTimer) clearTimeout(preloaderTimer);
    preloaderTimer = setTimeout(() => {
      const target = byId('app-preloader');
      if (target) target.classList.add('is-done');
    }, 12000);
  }

  function hidePreloader() {
    if (preloaderTimer) {
      clearTimeout(preloaderTimer);
      preloaderTimer = null;
    }
    const el = byId('app-preloader');
    if (el) el.classList.add('is-done');
  }

  function updateTrialHint() {
    const hint = byId('workout-trial-hint');
    if (!hint) return;
    const done = Array.isArray(state.history) ? state.history.length : 0;
    if (hasActivePaidPro()) {
      hint.textContent = '⭐ PRO активен — без ограничений';
      hint.classList.remove('hidden');
      return;
    }
    const left = Math.max(0, FREE_TRIAL_WORKOUTS - done);
    if (left > 0) {
      hint.textContent = `Бесплатно осталось тренировок: ${left} из ${FREE_TRIAL_WORKOUTS}`;
    } else {
      hint.textContent = 'Бесплатные 3 тренировки использованы — выбери тариф PRO';
    }
    hint.classList.remove('hidden');
  }

  function refreshUserBranding() {
    const displayName = (state.userProfile && state.userProfile.userName) || profile.userName || 'Атлет';
    profile.userName = displayName;
    const sloganEl = byId('welcome-slogan');
    if (sloganEl) {
      sloganEl.textContent = displayName && displayName !== 'Атлет'
        ? `${displayName}, это Твой ритм`
        : 'Это Твой ритм';
    }
    const topbarEl = byId('topbar-user');
    if (topbarEl) {
      topbarEl.textContent = displayName && displayName !== 'Атлет'
        ? `Профиль: ${displayName}`
        : 'Твой личный профиль';
    }
    const enterBtn = byId('btn-enter-app');
    const authBlock = byId('welcome-auth-block');
    const signedIn = isUserSignedIn();
    if (enterBtn && authBlock) {
      enterBtn.classList.toggle('hidden', !signedIn);
      authBlock.classList.toggle('hidden', signedIn);
    }
    const openAuth = byId('btn-open-auth-modal');
    const logoutBtn = byId('btn-logout-account');
    if (openAuth) openAuth.classList.toggle('hidden', signedIn);
    if (logoutBtn) logoutBtn.classList.toggle('hidden', !signedIn);
    updateTrialHint();
  }

  function applyProfileTheme() {
    const resolvedTheme = profile.gender === 'female' ? 'female' : (profile.gender === 'male' ? 'male' : (profile.theme || 'male'));
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolvedTheme === 'female' ? '#0E0B10' : '#0B0D10');
    }
  }

  function playSignal(themeOverride) {
    if (!state.settings.soundEnabled && !themeOverride) return;
    const theme = themeOverride || state.settings.soundTheme || 'kinetic_chord';

    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      const playTone = (freq, startOffset, duration, type = 'triangle', peakGain = 0.22) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.001, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.02);
      };

      if (theme === 'kinetic_chord') {
        playTone(329.63, 0.00, 0.22, 'triangle', 0.2);
        playTone(415.30, 0.08, 0.24, 'triangle', 0.2);
        playTone(493.88, 0.16, 0.26, 'triangle', 0.22);
        playTone(659.25, 0.24, 0.42, 'sine', 0.26);
      } else if (theme === 'arena_gong') {
        playTone(196.00, 0.00, 0.65, 'sine', 0.3);
        playTone(392.00, 0.00, 0.55, 'triangle', 0.16);
        playTone(587.33, 0.02, 0.40, 'sine', 0.12);
      } else if (theme === 'double_pulse') {
        playTone(523.25, 0.00, 0.14, 'sawtooth', 0.14);
        playTone(783.99, 0.00, 0.14, 'sine', 0.2);
        playTone(523.25, 0.20, 0.18, 'sawtooth', 0.16);
        playTone(1046.50, 0.20, 0.30, 'sine', 0.24);
      } else if (theme === 'cyber_rise') {
        [330, 440, 554.37, 659.25, 880].forEach((f, idx) => {
          playTone(f, idx * 0.065, 0.22, 'triangle', 0.18);
        });
      } else {
        playTone(880, 0.00, 0.16, 'sine', 0.22);
        playTone(880, 0.22, 0.22, 'sine', 0.22);
      }
    } catch (e) {
      console.warn('Audio error:', e);
    }
  }

  async function updateWakeLock(shouldKeepAwake) {
    if (!('wakeLock' in navigator)) return;
    try {
      if (shouldKeepAwake && state.settings.wakeLock) {
        if (!wakeLockSentinel) {
          wakeLockSentinel = await navigator.wakeLock.request('screen');
          wakeLockSentinel.addEventListener('release', () => {
            wakeLockSentinel = null;
          });
        }
      } else if (wakeLockSentinel) {
        await wakeLockSentinel.release();
        wakeLockSentinel = null;
      }
    } catch (e) {
      console.warn('WakeLock unavailable:', e);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && player.active) {
      updateWakeLock(true);
    }
  });

  function normalizeStateValues() {
    if (!VALID_GOALS.includes(state.goal)) {
      state.goal = 'toning';
    }
    if (![1, 2, 3].includes(Number(state.stage))) {
      state.stage = 1;
    } else {
      state.stage = Number(state.stage);
    }
    if (!Number.isFinite(Number(state.stageWorkouts)) || Number(state.stageWorkouts) < 0) {
      state.stageWorkouts = Array.isArray(state.history) ? state.history.length % WORKOUTS_PER_STAGE : 0;
    } else {
      state.stageWorkouts = Number(state.stageWorkouts) % WORKOUTS_PER_STAGE;
    }
    state.dayIndex = ((Number(state.dayIndex) || 0) % 3 + 3) % 3;
  }

  function applySavedUserProfileFromState() {
    if (state.userProfile && typeof state.userProfile === 'object') {
      const up = state.userProfile;
      if (up.userName) profile.userName = String(up.userName);
      if (up.gender === 'male' || up.gender === 'female') {
        profile.gender = up.gender;
        document.documentElement.setAttribute('data-theme', up.gender);
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', up.gender === 'female' ? '#0E0B10' : '#0B0D10');
      }
      if (Array.isArray(up.inventory) && up.inventory.length > 0) {
        profile.inventory = up.inventory.slice();
      }
      if (Array.isArray(up.contraindications)) {
        profile.contraindications = up.contraindications.slice();
      }
      if (up.guiltyPleasure && typeof up.guiltyPleasure === 'object') {
        profile.guiltyPleasure = { ...up.guiltyPleasure };
      }
    }
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = {
          ...state,
          ...parsed,
          settings: { ...state.settings, ...(parsed.settings || {}) }
        };
      }
      applySavedUserProfileFromState();
      normalizeStateValues();
    } catch (e) {
      console.warn('Local state parse failed:', e);
    }
  }

  async function saveState(syncRemote = true, showManualStatus = false) {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }

    if (syncRemote && apiClient && apiClient.isConfigured() && apiClient.getSession()) {
      try {
        const res = await apiClient.patchProfile({
          displayName: profile.userName || 'Атлет',
          gender: profile.gender === 'female' ? 'female' : 'male',
          level: state.level,
          goal: state.goal,
          stage: state.stage,
          stageWorkouts: state.stageWorkouts,
          dayIndex: state.dayIndex,
          inventory: Array.isArray(profile.inventory) && profile.inventory.length > 0 ? profile.inventory : ['bodyweight'],
          settings: state.settings
        });
        if (showManualStatus) {
          setFeedback(res.ok ? 'Данные синхронизированы с сервером в РФ.' : 'Сохранено локально (сервер недоступен).');
        }
      } catch (e) {
        if (showManualStatus) setFeedback('Сохранено локально (сервер недоступен).');
      }
    } else if (showManualStatus) {
      setFeedback('Сохранено на устройстве.');
    }
  }

  let vkCallbackInFlight = false;
  async function handleVkCallback(customSearch) {
    if (!apiClient || !apiClient.isConfigured() || vkCallbackInFlight) return false;
    const fb = byId('auth-modal-feedback');
    const authModal = byId('modal-auth');
    const hasPendingHint = Boolean(
      (typeof customSearch === 'string' && (customSearch.includes('code=') || customSearch.includes('error='))) ||
      (window.__VK_PENDING_QUERY__ && (String(window.__VK_PENDING_QUERY__).includes('code=') || String(window.__VK_PENDING_QUERY__).includes('error='))) ||
      (window.location.search && (window.location.search.includes('code=') || window.location.search.includes('error='))) ||
      (window.AndroidVkAuth && typeof window.AndroidVkAuth.consumePendingVkQuery === 'function')
    );
    if (!hasPendingHint) return false;

    vkCallbackInFlight = true;
    showPreloader('Выполняем вход через VK ID…');
    try {
      const cb = await apiClient.completeVkIdCallbackIfPresent(undefined, customSearch);
      if (!cb) return false;
      if (fb) fb.textContent = 'Завершаем вход через VK ID…';
      if (cb.ok) {
        // QA-защита: если гость успел выполнить 1-ю тренировку до входа — сначала переносим её на сервер,
        // чтобы bootstrap() не затёр локальный результат пустым профилем.
        if (Array.isArray(state.history) && state.history.length > 0 && apiClient.migrateLocal) {
          await apiClient.migrateLocal(state.history, state.measurements || []).catch(() => {});
        }
        await apiClient.flushSyncQueue().catch(() => {});
        const boot = await apiClient.bootstrap().catch(() => null);
        if (boot && boot.ok && boot.data && boot.data.profile) {
          const bp = boot.data.profile;
          const nextName = bp.display_name && bp.display_name !== 'Атлет' ? bp.display_name : profile.userName;
          const nextGender = bp.gender === 'female' ? 'female' : (bp.gender === 'male' ? 'male' : profile.gender);
          if (nextName) profile.userName = nextName;
          if (nextGender) profile.gender = nextGender;
          state.userProfile = {
            ...(state.userProfile || {}),
            userName: profile.userName || 'Атлет',
            gender: profile.gender === 'female' ? 'female' : 'male'
          };
          if (boot.data.subscription) state.subscription = boot.data.subscription;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
          applyProfileTheme();
          await hydrateFromBackend(bp);
        }
        refreshUserBranding();
        if (fb) fb.textContent = '';
        if (authModal) authModal.classList.add('hidden');
        if (!state.onboardingCompleted) {
          openOnboarding();
        } else {
          byId('welcome-screen').classList.add('hidden');
          byId('onboarding-screen').classList.add('hidden');
          byId('main-layout').classList.remove('hidden');
          renderAll();
        }
        return true;
      }
      if (fb) fb.textContent = cb.message || 'Не удалось завершить вход через VK ID.';
      if (authModal) authModal.classList.remove('hidden');
    } catch (err) {
      if (fb) fb.textContent = (err && err.message) ? `Ошибка входа VK ID: ${err.message}` : 'Не удалось завершить вход через VK ID.';
      if (authModal) authModal.classList.remove('hidden');
    } finally {
      vkCallbackInFlight = false;
      hidePreloader();
    }
    return false;
  }

  async function hydrateFromBackend(bootProfile) {
    if (!apiClient || !apiClient.getSession()) return;
    if (bootProfile) {
      if (Number(bootProfile.stage) >= 1 && Number(bootProfile.stage) <= 3) state.stage = Number(bootProfile.stage);
      if (bootProfile.onboarding_done === true && Array.isArray(state.history) && state.history.length > 0) {
        state.onboardingCompleted = true;
      }
      if (bootProfile.stage_workouts !== undefined && bootProfile.stage_workouts !== null && Number.isFinite(Number(bootProfile.stage_workouts))) {
        state.stageWorkouts = Number(bootProfile.stage_workouts) % WORKOUTS_PER_STAGE;
      }
      if (typeof bootProfile.day_index === 'number') state.dayIndex = bootProfile.day_index;
    }
    if (!apiClient.getAnalytics) return;
    const an = await apiClient.getAnalytics().catch(() => null);
    if (!an || !an.ok || !an.data) return;

    const remoteWorkouts = Array.isArray(an.data.workouts) ? an.data.workouts : [];
    if (remoteWorkouts.length > 0) {
      const mapped = remoteWorkouts
        .map((w) => ({
          clientUuid: w.client_uuid,
          date: String(w.performed_date || '').slice(0, 10),
          hour: typeof w.performed_hour === 'number' ? w.performed_hour : 12,
          title: w.title || 'Тренировка',
          stage: Number(w.stage) || 1,
          level: w.level || 'Опытный',
          durationMin: Number(w.duration_min) || 30,
          kcal: Number(w.burned_kcal) || 0,
          plannedKcal: w.planned_kcal != null ? Number(w.planned_kcal) : (Number(w.burned_kcal) || 0),
          skippedCount: Number(w.skipped_count) || 0,
          skippedNames: Array.isArray(w.skipped_names) ? w.skipped_names : []
        }))
        .sort((a, b) => a.date.localeCompare(b.date));
      state.history = mapped;

      // Надёжная синхронизация прогресса этапа (7 из 12 / 11 из 12) даже если stage_workouts пришёл строкой или 0
      const bpStageWorkouts = bootProfile && bootProfile.stage_workouts !== undefined && bootProfile.stage_workouts !== null
        ? Number(bootProfile.stage_workouts)
        : NaN;
      const inCurrentStage = mapped.filter((w) => (Number(w.stage) || 1) === (Number(state.stage) || 1)).length;
      if (Number.isFinite(bpStageWorkouts) && bpStageWorkouts > 0) {
        state.stageWorkouts = bpStageWorkouts % WORKOUTS_PER_STAGE;
      } else if (inCurrentStage > 0) {
        state.stageWorkouts = inCurrentStage % WORKOUTS_PER_STAGE;
      }
    }

    const remoteMeasures = Array.isArray(an.data.measurements) ? an.data.measurements : [];
    if (remoteMeasures.length > 0) {
      state.measurements = remoteMeasures.map((m) => ({
        date: String(m.measured_date || '').slice(0, 10),
        weight: m.weight_kg != null ? Number(m.weight_kg) : null,
        waist: m.waist_cm != null ? Number(m.waist_cm) : null,
        chest: m.chest_cm != null ? Number(m.chest_cm) : null,
        hips: m.hips_cm != null ? Number(m.hips_cm) : null
      }));
    }

    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    renderAll();
  }

  async function initBackendSync() {
    if (!apiClient || !apiClient.isConfigured()) return;
    const handledVk = await handleVkCallback();
    if (handledVk) return;
    if (!apiClient.getSession()) return;
    try {
      await apiClient.flushSyncQueue();
      const boot = await apiClient.bootstrap();
      if (boot && boot.ok && boot.data) {
        const bp = boot.data.profile;
        if (bp) {
          const nextName = bp.display_name && bp.display_name !== 'Атлет' ? bp.display_name : profile.userName;
          const nextGender = bp.gender === 'female' ? 'female' : (bp.gender === 'male' ? 'male' : profile.gender);
          if (nextName) profile.userName = nextName;
          if (nextGender) profile.gender = nextGender;
          state.userProfile = {
            ...(state.userProfile || {}),
            userName: profile.userName || 'Атлет',
            gender: profile.gender === 'female' ? 'female' : 'male'
          };
          applyProfileTheme();
          refreshUserBranding();
        }
        if (boot.data.subscription) {
          state.subscription = boot.data.subscription;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
          updateTrialHint();
        }
        await hydrateFromBackend(bp);
      }
    } catch (e) {
      console.warn('Backend sync skipped:', e);
    }
  }

  async function exportJsonBackup() {
    let payload = state;
    if (apiClient && apiClient.isConfigured() && apiClient.getSession()) {
      const remote = await apiClient.exportAccount();
      if (remote && remote.ok && remote.data) {
        payload = remote.data;
      }
    }
    const jsonStr = JSON.stringify(payload, null, 2);
    const filename = `tvoy-ritm-${profile.id || 'backup'}-${todayIso()}.json`;
    try {
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setFeedback(`Файл ${filename} сформирован для скачивания.`);
    } catch (e) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(jsonStr).then(() => {
          setFeedback('JSON скопирован в буфер обмена.');
        }).catch(() => {
          setFeedback('Не удалось выгрузить файл в этом WebView.');
        });
      }
    }
  }

  function getCurrentWorkoutData() {
    return catalog.buildWorkoutForGoal({
      goalId: state.goal,
      stage: state.stage,
      level: state.level,
      dayIndex: state.dayIndex,
      inventory: profile.inventory,
      contraindications: profile.contraindications || [],
      gender: profile.gender
    });
  }

  function renderWorkoutTab() {
    const data = getCurrentWorkoutData();

    byId('workout-program-meta').textContent =
      `ЭТАП ${state.stage} ИЗ 3 · ${data.goal.shortLabel.toUpperCase()} · ${data.lvlCfg.label.toUpperCase()}`;
    byId('workout-title').textContent = data.title;

    const inStage = Array.isArray(state.history)
      ? state.history.filter((w) => (Number(w.stage) || 1) === (Number(state.stage) || 1)).length % WORKOUTS_PER_STAGE
      : 0;
    const doneInStage = Math.min(WORKOUTS_PER_STAGE, Number(state.stageWorkouts) > 0 ? Number(state.stageWorkouts) : inStage);
    const stagePct = Math.round((doneInStage / WORKOUTS_PER_STAGE) * 100);
    const progressTextEl = byId('workout-stage-progress-text');
    const progressPctEl = byId('workout-stage-progress-pct');
    const progressFillEl = byId('workout-stage-progress-fill');
    if (progressTextEl) {
      progressTextEl.textContent = `Прогресс этапа ${state.stage}: ${doneInStage} из ${WORKOUTS_PER_STAGE} тренировок`;
    }
    if (progressPctEl) {
      progressPctEl.textContent = `${stagePct}%`;
    }
    if (progressFillEl) {
      progressFillEl.style.width = `${stagePct}%`;
    }

    byId('workout-muscles').innerHTML = data.musclesSummary
      .map((m) => `<span class="tag-chip">${m}</span>`)
      .join('');

    byId('workout-gear').innerHTML = data.gearList
      .map((g) => `<span class="gear-chip">${g}</span>`)
      .join('');

    byId('metric-exercises').textContent = data.exercises.length;
    byId('metric-duration').textContent = `~${data.estDurationMin} мин`;
    byId('metric-kcal').textContent = `~${data.estKcal}`;

    const toggleBtn = byId('btn-toggle-exercises');
    const listEl = byId('exercise-preview-list');
    toggleBtn.textContent = exercisesExpanded ? '🙈 Скрыть упражнения' : '👁 Смотреть упражнения';
    listEl.classList.toggle('hidden', !exercisesExpanded);

    listEl.innerHTML = data.exercises
      .map((ex, idx) => {
        const gearText = catalog && typeof catalog.getExerciseGearText === 'function'
          ? catalog.getExerciseGearText(ex, profile.inventory)
          : 'Без инвентаря';
        const weightHint = catalog && typeof catalog.getRecommendedWeightHint === 'function'
          ? catalog.getRecommendedWeightHint(ex, state.level, profile.inventory)
          : '';
        const normText = getExerciseNorm(ex, data.setsPerExercise);
        return `
          <div class="exercise-row" data-ex-id="${escapeHtml(ex.id)}">
            <div class="exercise-row-main">
              <div class="exercise-row-title">${idx + 1}. ${escapeHtml(ex.name)}</div>
              <div class="exercise-row-sub">${escapeHtml(normText)}</div>
              <div class="exercise-row-gear">🎒 Инвентарь: ${escapeHtml(gearText)}</div>
              ${weightHint ? `<div class="exercise-row-weight">${escapeHtml(weightHint)}</div>` : ''}
              <div class="exercise-row-muscles">Мышцы: ${escapeHtml((ex.muscles || []).join(', '))}</div>
            </div>
            <span class="btn-ghost-sm">Схема</span>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('.exercise-row').forEach((row) => {
      row.addEventListener('click', () => {
        const ex = catalog.EXERCISES[row.dataset.exId];
        if (ex) openExerciseModal(ex);
      });
    });
  }

  function drawAchievementCardCanvas(ach) {
    const canvas = byId('ach-share-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    const styles = getComputedStyle(document.documentElement);
    const accentPrimary = (styles.getPropertyValue('--accent-lime') || '#C8FF00').trim();
    const accentSecondary = (styles.getPropertyValue('--accent-coral') || '#FF5A36').trim();

    const paint = (badgeImg) => {
      ctx.clearRect(0, 0, w, h);

      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#10141C');
      bgGrad.addColorStop(0.55, '#0B0D10');
      bgGrad.addColorStop(1, '#14111A');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const glow1 = ctx.createRadialGradient(w * 0.5, h * 0.36, 20, w * 0.5, h * 0.36, 280);
      glow1.addColorStop(0, `${accentPrimary}33`);
      glow1.addColorStop(1, 'transparent');
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, w, h);

      const glow2 = ctx.createRadialGradient(w * 0.8, h * 0.15, 10, w * 0.8, h * 0.15, 200);
      glow2.addColorStop(0, `${accentSecondary}24`);
      glow2.addColorStop(1, 'transparent');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = `${accentPrimary}66`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(36, 36, w - 72, h - 72, 36);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = accentPrimary;
      ctx.font = '800 28px system-ui, -apple-system, sans-serif';
      ctx.fillText('ТВОЙ РИТМ', w / 2, 118);

      ctx.fillStyle = '#9AA4B2';
      ctx.font = '700 18px system-ui, -apple-system, sans-serif';
      ctx.fillText(ach.unlocked ? 'ДОСТИЖЕНИЕ ОТКРЫТО' : 'ЦЕЛЬ В ПРОЦЕССЕ', w / 2, 154);

      if (badgeImg) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(w / 2 - 140, 195, 280, 280, 36);
        ctx.clip();
        if (!ach.unlocked) ctx.filter = 'grayscale(1) opacity(0.45)';
        ctx.drawImage(badgeImg, w / 2 - 140, 195, 280, 280);
        ctx.restore();
      }

      ctx.fillStyle = '#F5F7FA';
      ctx.font = '800 40px system-ui, -apple-system, sans-serif';
      ctx.fillText(ach.title, w / 2, 540);

      ctx.fillStyle = '#C8D0DC';
      ctx.font = '500 24px system-ui, -apple-system, sans-serif';
      const words = formatAchHeadline(ach).split(' ');
      let line = '';
      let y = 595;
      for (let i = 0; i < words.length; i++) {
        const testLine = line ? `${line} ${words[i]}` : words[i];
        if (ctx.measureText(testLine).width > w - 140) {
          ctx.fillText(line, w / 2, y);
          line = words[i];
          y += 34;
        } else {
          line = testLine;
        }
      }
      if (line) ctx.fillText(line, w / 2, y);

      const totalKcal = state.history.reduce((sum, item) => sum + (Number(item.kcal) || 0), 0);
      ctx.fillStyle = '#181E29';
      ctx.beginPath();
      ctx.roundRect(100, 725, w - 200, 72, 36);
      ctx.fill();

      ctx.fillStyle = accentPrimary;
      ctx.font = '700 22px system-ui, -apple-system, sans-serif';
      ctx.fillText(
        `Всего тренировок: ${state.history.length} · ${totalKcal} ккал`,
        w / 2,
        769
      );

      ctx.fillStyle = '#8592A6';
      ctx.font = '600 18px system-ui, -apple-system, sans-serif';
      ctx.fillText('ТВОЙ РИТМ · Доступно в RuStore', w / 2, 838);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => paint(img);
    img.onerror = () => paint(null);
    img.src = getAchievementIconPath(ach.icon);
  }

  function openAchievementModal(ach) {
    selectedAchievement = ach;
    byId('ach-modal-title').textContent = ach.title;
    byId('ach-modal-progress').textContent = ach.progressLabel;
    byId('ach-share-status').textContent = ach.unlocked
      ? 'Карточка готова к отправке в Telegram, VK или Stories.'
      : 'Достижение ещё не открыто, но карточку уже можно посмотреть.';
    drawAchievementCardCanvas(ach);
    byId('modal-achievement-card').classList.remove('hidden');
  }

  async function canvasToPngFile(filename) {
    const canvas = byId('ach-share-canvas');
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) return resolve(null);
        resolve(new File([blob], filename, { type: 'image/png' }));
      }, 'image/png');
    });
  }

  async function shareAchievementImage() {
    if (!selectedAchievement) return;
    const filename = `ritm-${selectedAchievement.id}.png`;
    const statusEl = byId('ach-share-status');
    const canvas = byId('ach-share-canvas');

    // 1. НАТИВНЫЙ ШЕРИНГ ВНУТРИ ANDROID APK (CAPACITOR)
    const cap = window.Capacitor;
    const isNative = Boolean(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
    if (isNative && cap.Plugins && cap.Plugins.Filesystem && cap.Plugins.Share) {
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const base64Data = dataUrl.split(',')[1];

        const saved = await cap.Plugins.Filesystem.writeFile({
          path: filename,
          data: base64Data,
          directory: 'CACHE'
        });

        await cap.Plugins.Share.share({
          title: `ТВОЙ РИТМ · ${selectedAchievement.title}`,
          text: formatAchHeadline(selectedAchievement),
          url: saved.uri,
          dialogTitle: 'Поделиться достижением'
        });

        statusEl.textContent = 'Картинка передана в системное меню!';
        return;
      } catch (e) {
        if (e && (e.name === 'AbortError' || String(e).includes('canceled') || String(e).includes('cancelled'))) {
          return;
        }
        console.warn('Native share error:', e);
      }
    }

    // 2. ВЕБ-ШЕРИНГ (SAFARI IPHONE / CHROME ANDROID)
    const file = await canvasToPngFile(filename);
    try {
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `ТВОЙ РИТМ · ${selectedAchievement.title}`,
          text: formatAchHeadline(selectedAchievement),
          files: [file]
        });
        statusEl.textContent = 'Картинка отправлена!';
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }

    // 3. ЗАПАСНОЙ ВАРИАНТ (ДЕСКТОП)
    downloadAchievementImage();
    statusEl.textContent = 'Прямой шеринг картинки не поддержан — файл PNG сохранён на устройство.';
  }

  async function downloadAchievementImage() {
    if (!selectedAchievement) return;
    const filename = `ritm-${selectedAchievement.id}.png`;
    const statusEl = byId('ach-share-status');
    const canvas = byId('ach-share-canvas');
    const dataUrl = canvas.toDataURL('image/png');
    const base64Data = dataUrl.split(',')[1];

    // 1. НАТИВНОЕ СОХРАНЕНИЕ ВНУТРИ ANDROID APK (CAPACITOR)
    const cap = window.Capacitor;
    const isNative = Boolean(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
    if (isNative && cap.Plugins && cap.Plugins.Filesystem) {
      const fsPlugin = cap.Plugins.Filesystem;
      const targets = [
        { directory: 'EXTERNAL_STORAGE', path: `Pictures/TvoyRitm/${filename}`, label: 'Галерею (Pictures/TvoyRitm)' },
        { directory: 'DOCUMENTS', path: `TvoyRitm/${filename}`, label: 'Документы/TvoyRitm' }
      ];
      for (const t of targets) {
        try {
          await fsPlugin.writeFile({
            path: t.path,
            data: base64Data,
            directory: t.directory,
            recursive: true
          });
          if (statusEl) statusEl.textContent = `✓ Сохранено в ${t.label}!`;
          return;
        } catch (err) {
          console.warn('Gallery save attempt failed:', t.directory, err);
        }
      }
      // Запасной нативный путь: системное меню «Поделиться / Сохранить»
      if (cap.Plugins.Share) {
        try {
          const saved = await fsPlugin.writeFile({ path: filename, data: base64Data, directory: 'CACHE' });
          await cap.Plugins.Share.share({
            title: `Сохранить · ${selectedAchievement.title}`,
            url: saved.uri,
            dialogTitle: 'Сохранить в галерею'
          });
          if (statusEl) statusEl.textContent = 'Выберите «Сохранить изображение» в открывшемся меню.';
          return;
        } catch (_) {}
      }
    }

    // 2. ВЕБ / ДЕСКТОП
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (statusEl) statusEl.textContent = '✓ Карточка PNG сохранена на устройство!';
  }

  function wrapCanvasText(ctx, text, x, startY, maxWidth, lineHeight, maxLines = 3) {
    const clean = String(text || '').replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return startY;
    const words = clean.split(' ');
    let line = '';
    let y = startY;
    let linesDrawn = 0;

    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        linesDrawn += 1;
        if (linesDrawn >= maxLines) {
          ctx.fillText(`${line.replace(/[.,;:!?…]+$/, '')}…`, x, y);
          return y + lineHeight;
        }
        ctx.fillText(line, x, y);
        line = words[i];
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, y);
      y += lineHeight;
    }
    return y;
  }

  function drawWorkoutResultCardCanvas(summary) {
    const canvas = byId('workout-share-canvas');
    if (!canvas || !summary) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const styles = getComputedStyle(document.documentElement);
    const accentPrimary = (styles.getPropertyValue('--accent-lime') || '#C8FF00').trim();
    const accentSecondary = (styles.getPropertyValue('--accent-coral') || '#FF5A36').trim();
    const bgBase = (styles.getPropertyValue('--bg-base') || '#0B0D10').trim();
    const isFemale = document.documentElement.getAttribute('data-theme') === 'female';

    ctx.clearRect(0, 0, w, h);

    // Фон карточки в палитре активной темы
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, isFemale ? '#171019' : '#10141C');
    bgGrad.addColorStop(0.55, bgBase);
    bgGrad.addColorStop(1, isFemale ? '#1B1117' : '#14111A');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const glow1 = ctx.createRadialGradient(w * 0.5, h * 0.34, 24, w * 0.5, h * 0.34, 300);
    glow1.addColorStop(0, `${accentPrimary}30`);
    glow1.addColorStop(1, 'transparent');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, w, h);

    const glow2 = ctx.createRadialGradient(w * 0.82, h * 0.14, 12, w * 0.82, h * 0.14, 210);
    glow2.addColorStop(0, `${accentSecondary}28`);
    glow2.addColorStop(1, 'transparent');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, w, h);

    // Внешняя рамка
    ctx.strokeStyle = `${accentPrimary}66`;
    ctx.lineWidth = 3;
    drawRoundedRectPath(ctx, 36, 36, w - 72, h - 72, 36);
    ctx.stroke();

    // Шапка бренда
    ctx.textAlign = 'center';
    ctx.fillStyle = accentPrimary;
    ctx.font = '800 30px system-ui, -apple-system, sans-serif';
    ctx.fillText('ТВОЙ РИТМ', w / 2, 114);

    const topSubtitle = summary.stageLeveledUp
      ? `ЭТАП ${summary.stage} ПРОЙДЕН НА 100%`
      : 'ТРЕНИРОВКА ЗАВЕРШЕНА';
    ctx.fillStyle = '#9AA4B2';
    ctx.font = '700 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(topSubtitle, w / 2, 150);

    // Центральная векторная эмблема (без зависимости от сети и сторонних иконок)
    const cx = w / 2;
    const cy = 248;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx.fillStyle = `${accentPrimary}1F`;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = `${accentPrimary}88`;
    ctx.stroke();

    if (summary.stageLeveledUp) {
      // Звезда закрытия этапа
      ctx.fillStyle = accentPrimary;
      ctx.font = '800 54px system-ui, -apple-system, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText('★', cx, cy + 2);
    } else {
      // Галочка завершения
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy + 2);
      ctx.lineTo(cx - 6, cy + 20);
      ctx.lineTo(cx + 26, cy - 16);
      ctx.strokeStyle = accentPrimary;
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
    ctx.restore();
    ctx.textBaseline = 'alphabetic';

    // Главный заголовок
    const mainTitle = summary.stageLeveledUp
      ? `Этап ${summary.stage} закрыт!`
      : `Этап ${summary.stage} · День ${summary.dayNumber}`;
    ctx.fillStyle = '#F5F7FA';
    ctx.font = '800 44px system-ui, -apple-system, sans-serif';
    ctx.fillText(mainTitle, w / 2, 378);

    const goalObj = catalog && catalog.GOALS ? catalog.GOALS[state.goal] : null;
    const subTag = summary.stageLeveledUp
      ? `Открыт Этап ${summary.nextStage}`
      : (goalObj && goalObj.name ? goalObj.name : 'Системный прогресс');
    ctx.fillStyle = '#B8C2D0';
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    wrapCanvasText(ctx, subTag, w / 2, 418, w - 140, 28, 1);

    // Две карточки статистики (~ккал и ~мин)
    const kcalVal = Math.max(0, Math.round(Number(summary.kcal) || 0));
    const durVal = Math.max(0, Math.round(Number(summary.durationMin) || 0));
    const cardW = 286;
    const cardH = 128;
    const gap = 24;
    const leftX = (w - (cardW * 2 + gap)) / 2;
    const cardsY = 462;

    // Плитка калорий
    ctx.fillStyle = '#151A24';
    drawRoundedRectPath(ctx, leftX, cardsY, cardW, cardH, 24);
    ctx.fill();
    ctx.strokeStyle = `${accentPrimary}44`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#9AA4B2';
    ctx.font = '600 18px system-ui, -apple-system, sans-serif';
    ctx.fillText('Сожжено (ориент.)', leftX + cardW / 2, cardsY + 42);
    ctx.fillStyle = accentPrimary;
    ctx.font = '800 40px system-ui, -apple-system, sans-serif';
    ctx.fillText(`~${kcalVal} ккал`, leftX + cardW / 2, cardsY + 94);

    // Плитка времени
    const rightX = leftX + cardW + gap;
    ctx.fillStyle = '#151A24';
    drawRoundedRectPath(ctx, rightX, cardsY, cardW, cardH, 24);
    ctx.fill();
    ctx.strokeStyle = `${accentSecondary}44`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#9AA4B2';
    ctx.font = '600 18px system-ui, -apple-system, sans-serif';
    ctx.fillText('Время в ритме', rightX + cardW / 2, cardsY + 42);
    ctx.fillStyle = '#F5F7FA';
    ctx.font = '800 40px system-ui, -apple-system, sans-serif';
    ctx.fillText(`~${durVal} мин`, rightX + cardW / 2, cardsY + 94);

    // Честная пометка при пропусках (без негатива и без PII)
    if (summary.skippedCount > 0 && summary.totalCount > 0) {
      ctx.fillStyle = '#1C222E';
      drawRoundedRectPath(ctx, 180, 616, w - 360, 44, 22);
      ctx.fill();
      ctx.fillStyle = '#C8D0DC';
      ctx.font = '600 18px system-ui, -apple-system, sans-serif';
      ctx.fillText(`Выполнено ${summary.completedCount} из ${summary.totalCount} упр.`, w / 2, 644);
    }

    // Прогресс-бар этапа
    const doneInStage = Math.max(0, Math.min(WORKOUTS_PER_STAGE, Number(summary.stageWorkoutsDone) || 0));
    const ratio = summary.stageLeveledUp ? 1 : (doneInStage / WORKOUTS_PER_STAGE);
    const barX = 96;
    const barW = w - 192;
    const barY = 696;
    const barH = 14;

    ctx.fillStyle = '#1E2532';
    drawRoundedRectPath(ctx, barX, barY, barW, barH, 7);
    ctx.fill();

    if (ratio > 0) {
      const fillGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
      fillGrad.addColorStop(0, accentPrimary);
      fillGrad.addColorStop(1, accentSecondary);
      ctx.fillStyle = fillGrad;
      drawRoundedRectPath(ctx, barX, barY, Math.max(14, barW * ratio), barH, 7);
      ctx.fill();
    }

    ctx.fillStyle = '#C8D0DC';
    ctx.font = '600 20px system-ui, -apple-system, sans-serif';
    const stageProgText = summary.stageLeveledUp
      ? `Этап ${summary.stage}: ${WORKOUTS_PER_STAGE} из ${WORKOUTS_PER_STAGE} тренировок`
      : `Этап ${summary.stage}: ${doneInStage} из ${WORKOUTS_PER_STAGE} тренировок`;
    ctx.fillText(stageProgText, w / 2, 742);

    // Нейтральный мотивационный слоган (Zero-PII: без имени пользователя)
    const slogan = summary.stageLeveledUp
      ? 'Дисциплина сильнее настроения. Новый этап уже открыт!'
      : 'Шаг за шагом к своей лучшей форме. Ритм держится!';
    ctx.fillStyle = '#9AA4B2';
    ctx.font = '500 21px system-ui, -apple-system, sans-serif';
    wrapCanvasText(ctx, slogan, w / 2, 788, w - 150, 28, 2);

    // Подвал
    ctx.fillStyle = '#8592A6';
    ctx.font = '600 18px system-ui, -apple-system, sans-serif';
    ctx.fillText('ТВОЙ РИТМ · Доступно в RuStore', w / 2, 842);
  }

  async function cleanupOldWorkoutShareCache(fsPlugin, keepFilename) {
    if (!fsPlugin || typeof fsPlugin.readdir !== 'function' || typeof fsPlugin.deleteFile !== 'function') return;
    try {
      const res = await fsPlugin.readdir({ path: '', directory: 'CACHE' });
      const files = Array.isArray(res && res.files) ? res.files : [];
      for (const entry of files) {
        const name = typeof entry === 'string' ? entry : (entry && entry.name ? entry.name : '');
        if (/^ritm-workout-\d+\.png$/.test(name) && name !== keepFilename) {
          try {
            await fsPlugin.deleteFile({ path: name, directory: 'CACHE' });
          } catch (_) {}
        }
      }
    } catch (_) {}
  }

  async function shareWorkoutResultImage() {
    if (!lastWorkoutSummaryData) return;
    const canvas = byId('workout-share-canvas');
    const shareBtn = byId('btn-complete-share');
    const statusEl = byId('complete-share-status');
    if (!canvas) return;

    const showStatus = (msg) => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.toggle('hidden', !msg);
    };

    if (shareBtn) shareBtn.disabled = true;
    try {
      drawWorkoutResultCardCanvas(lastWorkoutSummaryData);
      const filename = `ritm-workout-${Date.now()}.png`;
      const text = lastWorkoutSummaryShareText || 'Тренировка выполнена в приложении ТВОЙ РИТМ!';

      // 1. НАТИВНЫЙ ШЕРИНГ ВНУТРИ ANDROID APK (CAPACITOR, только CACHE)
      const cap = window.Capacitor;
      const isNative = Boolean(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
      if (isNative && cap.Plugins && cap.Plugins.Filesystem && cap.Plugins.Share) {
        try {
          const dataUrl = canvas.toDataURL('image/png');
          const base64Data = dataUrl.split(',')[1];
          const saved = await cap.Plugins.Filesystem.writeFile({
            path: filename,
            data: base64Data,
            directory: 'CACHE'
          });
          cleanupOldWorkoutShareCache(cap.Plugins.Filesystem, filename);
          await cap.Plugins.Share.share({
            title: 'ТВОЙ РИТМ',
            text,
            url: saved.uri,
            dialogTitle: 'Поделиться результатом'
          });
          showStatus('Картинка передана в меню «Поделиться»!');
          return;
        } catch (e) {
          const msg = String(e || '').toLowerCase();
          if (e && (e.name === 'AbortError' || msg.includes('cancel'))) {
            return;
          }
          console.warn('Native workout share error:', e);
        }
      }

      // 2. ВЕБ-ШЕРИНГ (SAFARI IPHONE / CHROME ANDROID)
      const file = await new Promise((resolve) => {
        canvas.toBlob((blob) => {
          if (!blob) return resolve(null);
          resolve(new File([blob], filename, { type: 'image/png' }));
        }, 'image/png');
      });

      try {
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'ТВОЙ РИТМ',
            text,
            files: [file]
          });
          showStatus('Картинка отправлена!');
          return;
        }
      } catch (e) {
        const msg = String(e || '').toLowerCase();
        if (e && (e.name === 'AbortError' || msg.includes('cancel'))) return;
      }

      // 3. ЗАПАСНОЙ ВАРИАНТ (ДЕСКТОП) — скачиваем PNG-карточку
      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showStatus('Картинка PNG сохранена на устройство!');
    } finally {
      if (shareBtn) shareBtn.disabled = false;
    }
  }

  function renderAchievements() {
    const grid = byId('achievements-grid');
    const counter = byId('achievements-counter');
    if (!grid || !counter) return;

    const items = ACHIEVEMENT_DEFS.map((def) => {
      const checkRes = def.check(state.history);
      return {
        ...def,
        unlocked: checkRes.unlocked,
        progressLabel: checkRes.progressLabel,
        pct: checkRes.pct || 0,
        metaLabel: checkRes.metaLabel || ''
      };
    });

    const unlockedCount = items.filter((i) => i.unlocked).length;
    counter.textContent = `${unlockedCount} / ${items.length}`;

    grid.innerHTML = items.map((ach, idx) => `
      <button type="button" class="ach-tile ${ach.unlocked ? 'unlocked' : 'locked'}" data-ach-idx="${idx}">
        <div class="ach-img-wrap">
          <img src="${getAchievementIconPath(ach.icon)}" alt="${ach.title}" />
        </div>
        <div class="ach-tile-title">${ach.title}</div>
        ${ach.isCumulative ? `
          <div class="ach-level-bar">
            <div class="ach-level-fill" style="width:${ach.pct}%;"></div>
          </div>
          <div class="ach-level-meta">${ach.metaLabel}</div>
        ` : (!ach.unlocked && ach.progressLabel ? `
          <div class="ach-level-meta">${String(ach.progressLabel).replace('Выполнено: ', '').replace(' тренировок', '')}</div>
        ` : '')}
      </button>
    `).join('');

    grid.querySelectorAll('.ach-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ach = items[Number(btn.dataset.achIdx)];
        if (ach) openAchievementModal(ach);
      });
    });
  }

  function startModalAutoplay() {
    clearInterval(modalAutoId);
    modalAutoId = setInterval(() => {
      if (!activeModalExercise || !modalAutoplay) return;
      const modalEl = byId('modal-exercise');
      if (!modalEl || modalEl.classList.contains('hidden')) return;
      activeModalPhase = (activeModalPhase + 1) % 3;
      renderModalPhase();
    }, 1700);
  }

  function stopModalAutoplay() {
    clearInterval(modalAutoId);
    modalAutoId = null;
  }

  function openExerciseModal(ex) {
    pausePlayerForModal();
    activeModalExercise = ex;
    activeModalPhase = 0;
    modalAutoplay = true;

    const autoBtn = byId('btn-modal-phase-autoplay');
    if (autoBtn) autoBtn.classList.add('active');

    byId('modal-ex-title').textContent = ex.name;
    const normEl = byId('modal-ex-norm');
    if (normEl) {
      const wData = getCurrentWorkoutData();
      const setsCount = player.active && player.mode === 'workout'
        ? player.totalSets
        : (wData ? wData.setsPerExercise : 0);
      normEl.textContent = getExerciseNorm(ex, setsCount);
    }
    byId('modal-ex-muscles').textContent = (ex.muscles || []).join(', ');

    const gearEl = byId('modal-ex-gear');
    if (gearEl) {
      gearEl.textContent = catalog && typeof catalog.getExerciseGearText === 'function'
        ? catalog.getExerciseGearText(ex, profile.inventory)
        : 'Без инвентаря';
    }

    const weightHint = catalog && typeof catalog.getRecommendedWeightHint === 'function'
      ? catalog.getRecommendedWeightHint(ex, state.level, profile.inventory)
      : '';
    byId('modal-ex-tips').textContent = weightHint ? `${weightHint}. ${ex.tips}` : ex.tips;
    byId('modal-youtube-btn').href = ex.youtubeUrl || 'https://rutube.ru';

    renderModalPhase();
    byId('modal-exercise').classList.remove('hidden');
    startModalAutoplay();
  }

  function renderModalPhase() {
    if (!activeModalExercise || !activeModalExercise.phases) return;
    const phaseObj = activeModalExercise.phases[activeModalPhase] || activeModalExercise.phases[0];
    byId('modal-svg-stage').innerHTML = phaseObj.svg;
    byId('modal-phase-desc').textContent = phaseObj.caption;
    document.querySelectorAll('.modal-phase-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.mphase) === activeModalPhase);
    });
  }

  function openSwapExerciseModal() {
    if (player.mode === 'warmup') return;
    const curEx = player.exercises[player.exIndex];
    if (!curEx) return;
    pausePlayerForModal();
    const modal = byId('modal-swap-exercise');
    const listEl = byId('swap-alternatives-list');
    if (!modal || !listEl) return;

    const alts = catalog && typeof catalog.getAlternativesForExercise === 'function'
      ? catalog.getAlternativesForExercise(curEx.id, profile.inventory, profile.contraindications || [])
      : [];

    listEl.innerHTML = '';
    if (alts.length === 0) {
      listEl.innerHTML = '<p class="muted-hint">Для текущего инвентаря нет подходящих альтернатив.</p>';
    } else {
      alts.forEach((alt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swap-option-card';
        const gearTxt = catalog.getExerciseGearText(alt, profile.inventory);
        const normTxt = getExerciseNorm(alt, 0);
        btn.innerHTML = `
          <div class="swap-option-name">${escapeHtml(alt.name)}</div>
          <div class="swap-option-meta">${escapeHtml(normTxt)} · 🎒 ${escapeHtml(gearTxt)}</div>
          <div class="swap-option-meta">Мышцы: ${escapeHtml((alt.muscles || []).join(', '))}</div>
        `;
        btn.addEventListener('click', () => {
          const prevEx = player.exercises[player.exIndex];
          player.exercises[player.exIndex] = alt;
          if (player.mode === 'workout' && player.sessionLog[player.exIndex]) {
            const log = player.sessionLog[player.exIndex];
            const meta = player.workoutMeta || {};
            log.replacedFrom = log.replacedFrom || (prevEx ? prevEx.name : null);
            log.id = alt.id;
            log.name = alt.name;
            log.isTimed = Boolean(alt.isTimed);
            log.completedSets = 0;
            log.completedSec = 0;
            log.skipped = false;
            log.kcalPlanned = calcExKcal(alt, {
              level: meta.level || state.level,
              sets: log.plannedSets,
              gender: meta.gender || profile.gender,
              goalId: meta.goalId || state.goal,
              stage: meta.stage || state.stage
            });
            log.kcalEarned = 0;
          }
          player.setIndex = 1;
          player.side = 1;
          player.phase = 'prepare';
          player.paused = false;
          playerPausedBeforeModal = false;
          player.totalSeconds = 20;
          player.secondsLeft = 20;
          const pauseBtn = byId('btn-player-pause');
          if (pauseBtn) pauseBtn.textContent = 'Пауза';
          modal.classList.add('hidden');
          renderPlayer('beforeNextExercise');
          startPlayerTimer();
        });
        listEl.appendChild(btn);
      });
    }

    modal.classList.remove('hidden');
  }

  function buildCoachPhrase(contextType) {
    const phrases = profile.restPhrases || {};
    const curEx = player.exercises[player.exIndex];
    const prevEx = player.exIndex > 0 ? player.exercises[player.exIndex - 1] : null;
    const remaining = Math.max(1, player.totalSets - player.setIndex + 1);
    const setsWord = pluralize(remaining, 'подход', 'подхода', 'подходов');
    const userName = profile.userName || 'Атлет';

    let template = '';
    if (contextType === 'beforeFirstSet') {
      template = pickRandom(phrases.beforeFirstSet);
    } else if (contextType === 'beforeNextExercise' && prevEx && curEx) {
      template = pickRandom(phrases.beforeNextExercise);
    } else {
      template = pickRandom(phrases.betweenSets);
    }

    return template
      .replace(/\{name\}/g, userName)
      .replace(/\{currentExercise\}/g, curEx ? curEx.name : '')
      .replace(/\{prevExercise\}/g, prevEx ? prevEx.name : '')
      .replace(/\{nextExercise\}/g, curEx ? curEx.name : '')
      .replace(/\{remaining\}/g, String(remaining))
      .replace(/\{setsWord\}/g, setsWord);
  }

  function updateTimerRing() {
    const ringEl = byId('player-timer-ring-progress');
    if (!ringEl) return;

    const total = Math.max(1, player.totalSeconds || 1);
    const ratio = Math.max(0, Math.min(1, player.secondsLeft / total));
    const offset = RING_CIRCUMFERENCE * (1 - ratio);

    ringEl.style.strokeDasharray = `${RING_CIRCUMFERENCE.toFixed(2)}`;
    ringEl.style.strokeDashoffset = `${offset.toFixed(2)}`;
    ringEl.style.stroke = player.mode === 'warmup' ? 'var(--accent-lime)' : 'var(--accent-coral)';
  }

  function getExerciseWorkSeconds(ex) {
    if (!ex || !ex.isTimed) return 0;
    if (catalog && typeof catalog.getExerciseWorkSec === 'function') {
      return catalog.getExerciseWorkSec(ex, state.level);
    }
    const byLvl = ex.workSecByLevel || {};
    if (byLvl[state.level]) return Number(byLvl[state.level]);
    if (state.level === 'beginner') return 30;
    if (state.level === 'expert') return 60;
    return 45;
  }

  function formatDurationLabel(sec) {
    const total = Math.max(0, Math.round(Number(sec) || 0));
    if (total < 60) return `${total} сек`;
    const mins = Math.floor(total / 60);
    const rem = total % 60;
    return rem > 0 ? `${mins} мин ${rem} с` : `${mins} мин`;
  }

  function calcExKcal(ex, opts) {
    if (catalog && typeof catalog.estimateExerciseKcal === 'function') {
      return catalog.estimateExerciseKcal(ex, opts);
    }
    return 0;
  }

  function startSession(mode) {
    clearInterval(player.timerId);

    const workoutData = getCurrentWorkoutData();
    player.active = true;
    player.mode = mode;
    player.paused = false;
    player.exIndex = 0;
    player.setIndex = 1;

    if (mode === 'warmup') {
      player.exercises = catalog.WARMUP_STEPS;
      player.sessionLog = [];
      player.workoutMeta = null;
      player.totalSets = 1;
      player.phase = 'work';
      player.totalSeconds = player.exercises[0].durationSec;
      player.secondsLeft = player.totalSeconds;
    } else {
      player.exercises = workoutData.exercises.slice();
      player.totalSets = workoutData.setsPerExercise;
      player.workoutMeta = {
        level: state.level,
        gender: profile.gender === 'female' ? 'female' : 'male',
        goalId: state.goal,
        stage: state.stage,
        dayNumber: workoutData.dayNumber,
        title: workoutData.title,
        levelLabel: workoutData.lvlCfg.label,
        plannedDurationMin: workoutData.estDurationMin,
        plannedKcal: workoutData.estKcal
      };
      player.sessionLog = player.exercises.map((ex) => ({
        id: ex.id,
        name: ex.name,
        isTimed: Boolean(ex.isTimed),
        replacedFrom: null,
        plannedSets: workoutData.setsPerExercise,
        completedSets: 0,
        completedSec: 0,
        skipped: false,
        kcalPlanned: calcExKcal(ex, {
          level: state.level,
          sets: workoutData.setsPerExercise,
          gender: player.workoutMeta.gender,
          goalId: state.goal,
          stage: state.stage
        }),
        kcalEarned: 0
      }));
      player.phase = 'prepare';
      player.side = 1;
      player.totalSeconds = 20;
      player.secondsLeft = 20;
    }

    const pauseBtn = byId('btn-player-pause');
    if (pauseBtn) pauseBtn.textContent = 'Пауза';

    byId('player-overlay').classList.remove('hidden');
    byId('player-mode-badge').textContent =
      mode === 'warmup' ? 'РАЗМИНКА' : `ЭТАП ${state.stage} · ДЕНЬ ${workoutData.dayNumber}`;

    updateWakeLock(true);
    playSignal();
    renderPlayer();
    startPlayerTimer();
  }

  function startPlayerTimer() {
    clearInterval(player.timerId);
    player.timerId = setInterval(() => {
      if (!player.active || player.paused) return;

      const curEx = player.exercises[player.exIndex];
      const isTimedWork = player.phase === 'work' && curEx && curEx.isTimed;

      if (player.mode === 'warmup') {
        player.secondsLeft -= 1;
        if (player.secondsLeft <= 0) {
          playSignal();
          advanceStep();
          return;
        }
      } else if (player.phase === 'prepare' || player.phase === 'rest') {
        player.secondsLeft -= 1;
        if (player.secondsLeft <= 0) {
          playSignal();
          beginWorkSet();
          return;
        }
      } else if (player.phase === 'switch_side') {
        player.secondsLeft -= 1;
        if (player.secondsLeft <= 0) {
          playSignal();
          beginWorkSet(2);
          return;
        }
      } else if (isTimedWork) {
        player.secondsLeft -= 1;
        if (player.secondsLeft <= 0) {
          playSignal();
          advanceStep();
          return;
        }
      }

      byId('player-timer-display').textContent = formatTime(player.secondsLeft);
      updateTimerRing();
    }, 1000);
  }

  function beginWorkSet(sideNum = 1) {
    player.phase = 'work';
    player.side = sideNum;
    const curEx = player.exercises[player.exIndex];
    if (curEx && curEx.isTimed) {
      const workSec = getSideWorkSeconds(curEx);
      player.totalSeconds = workSec;
      player.secondsLeft = workSec;
    }
    renderPlayer();
  }

  function advanceStep() {
    if (player.mode === 'warmup') {
      if (player.exIndex + 1 < player.exercises.length) {
        player.exIndex += 1;
        player.totalSeconds = player.exercises[player.exIndex].durationSec;
        player.secondsLeft = player.totalSeconds;
        renderPlayer();
      } else {
        finishSession(false);
      }
      return;
    }

    if (player.phase === 'prepare') {
      playSignal();
      beginWorkSet(1);
      return;
    }

    if (player.phase === 'switch_side') {
      playSignal();
      beginWorkSet(2);
      return;
    }

    if (player.phase === 'work') {
      const curEx = player.exercises[player.exIndex];
      const log = player.sessionLog[player.exIndex];

      // Для двусторонних таймерных (боковая планка): после 1-й стороны — 5 сек на смену
      if (curEx && isBothSidesTimed(curEx) && player.side === 1) {
        if (log && player.workoutMeta) {
          const elapsed = Math.max(1, (player.totalSeconds || 0) - Math.max(0, player.secondsLeft || 0));
          log.completedSec += elapsed;
        }
        const switchSec = Number(curEx.sideSwitchSec) || 5;
        playSignal();
        player.phase = 'switch_side';
        player.side = 2;
        player.totalSeconds = switchSec;
        player.secondsLeft = switchSec;
        renderPlayer();
        return;
      }

      if (curEx && log && player.workoutMeta) {
        log.completedSets = Math.min(log.plannedSets, log.completedSets + 1);
        if (curEx.isTimed) {
          const elapsed = Math.max(1, (player.totalSeconds || 0) - Math.max(0, player.secondsLeft || 0));
          log.completedSec += elapsed;
          log.kcalEarned = calcExKcal(curEx, {
            level: player.workoutMeta.level,
            sets: log.completedSets,
            completedSec: log.completedSec,
            gender: player.workoutMeta.gender,
            goalId: player.workoutMeta.goalId,
            stage: player.workoutMeta.stage
          });
        } else {
          log.kcalEarned = calcExKcal(curEx, {
            level: player.workoutMeta.level,
            sets: log.completedSets,
            gender: player.workoutMeta.gender,
            goalId: player.workoutMeta.goalId,
            stage: player.workoutMeta.stage
          });
        }
      }

      playSignal();
      const lvlCfg = catalog.LEVEL_CONFIGS[state.level] || catalog.LEVEL_CONFIGS.experienced;
      const restDuration = Math.max(15, Math.round(state.settings.restSec * lvlCfg.restMultiplier));

      if (player.setIndex < player.totalSets) {
        player.setIndex += 1;
        player.side = 1;
        player.phase = 'rest';
        player.totalSeconds = restDuration;
        player.secondsLeft = restDuration;
        renderPlayer('betweenSets');
      } else if (player.exIndex + 1 < player.exercises.length) {
        player.exIndex += 1;
        player.setIndex = 1;
        player.side = 1;
        player.phase = 'prepare';
        player.totalSeconds = restDuration;
        player.secondsLeft = restDuration;
        renderPlayer('beforeNextExercise');
      } else {
        finishSession(true);
      }
      return;
    }

    if (player.phase === 'rest') {
      playSignal();
      beginWorkSet(1);
    }
  }

  function renderPlayer(phraseContext) {
    const curEx = player.exercises[player.exIndex];
    if (!curEx) return;

    const totalSteps = player.exercises.length;
    const pct = Math.round(((player.exIndex + (player.setIndex - 1) / player.totalSets) / totalSteps) * 100);
    byId('player-progress-fill').style.width = `${Math.min(100, pct)}%`;

    byId('player-step-meta').textContent =
      player.mode === 'warmup'
        ? `Разминка ${player.exIndex + 1} из ${totalSteps}`
        : `Упражнение ${player.exIndex + 1} из ${totalSteps} · Подход ${player.setIndex} из ${player.totalSets}`;

    byId('player-title').textContent = curEx.name;

    const swapBtn = byId('btn-swap-exercise');
    if (swapBtn) {
      swapBtn.classList.toggle('hidden', player.mode === 'warmup');
    }

    const gearEl = byId('player-exercise-gear');
    if (gearEl) {
      gearEl.textContent = catalog && typeof catalog.getExerciseGearText === 'function'
        ? catalog.getExerciseGearText(curEx, profile.inventory)
        : 'Без инвентаря';
    }

    byId('btn-youtube-link').href = curEx.youtubeUrl || 'https://rutube.ru';

    const coachBox = byId('player-coach-box');
    const coachText = byId('player-coach-text');
    const stateLabel = byId('player-state-label');
    const ringWrap = byId('player-timer-ring-wrap');
    const timerDisplay = byId('player-timer-display');
    const timerSub = byId('player-timer-sub');
    const repsDisplay = byId('player-reps-display');
    const primaryBtn = byId('btn-player-primary');
    const lvlCfg = catalog.LEVEL_CONFIGS[state.level] || catalog.LEVEL_CONFIGS.experienced;
    const workSec = curEx.isTimed ? getExerciseWorkSeconds(curEx) : 0;
    const sideSec = curEx.isTimed ? getSideWorkSeconds(curEx) : 0;
    const workLabel = workSec ? formatDurationLabel(workSec) : '';
    const sideWorkLabel = sideSec ? formatDurationLabel(sideSec) : '';
    const sideShort = getExerciseSideShort(curEx);
    const shortReps = (lvlCfg.reps || '').replace(/\s*повторени[яй]/i, '').trim();
    const compactRepsLabel = sideShort && !curEx.isTimed
      ? `по ${shortReps} ${sideShort}`
      : lvlCfg.reps;
    const compactTimedLabel = isBothSidesTimed(curEx)
      ? `по ${sideWorkLabel}/бок (смена 5 с)`
      : (curEx.sideMode === 'timed_4_ways' ? `${workLabel} (4 напр.)` : workLabel);

    if (player.mode === 'warmup') {
      coachBox.classList.add('hidden');
      stateLabel.textContent = 'РАЗМИНКА · ТАЙМЕР';
      if (ringWrap) ringWrap.classList.remove('hidden');
      timerDisplay.textContent = formatTime(player.secondsLeft);
      if (timerSub) timerSub.textContent = 'осталось';
      updateTimerRing();
      repsDisplay.classList.add('hidden');
      primaryBtn.textContent = 'Следующий блок ➔';
    } else if (player.phase === 'prepare') {
      const ctx = phraseContext || (player.exIndex === 0 ? 'beforeFirstSet' : 'beforeNextExercise');
      coachText.textContent = buildCoachPhrase(ctx);
      coachBox.classList.remove('hidden');

      stateLabel.textContent = 'ПОДГОТОВКА ПЕРЕД 1-М ПОДХОДОМ';
      if (ringWrap) ringWrap.classList.remove('hidden');
      timerDisplay.textContent = formatTime(player.secondsLeft);
      if (timerSub) timerSub.textContent = 'старт через';
      updateTimerRing();
      repsDisplay.classList.remove('hidden');
      repsDisplay.textContent = curEx.isTimed ? `Цель: ${compactTimedLabel}` : `Цель: ${compactRepsLabel}`;
      primaryBtn.textContent = '▶ Начать 1-й подход';
    } else if (player.phase === 'switch_side') {
      coachBox.classList.add('hidden');
      stateLabel.textContent = `СМЕНА СТОРОНЫ · ПРАВЫЙ БОК (${player.setIndex}/${player.totalSets})`;
      if (ringWrap) ringWrap.classList.remove('hidden');
      timerDisplay.textContent = formatTime(player.secondsLeft);
      if (timerSub) timerSub.textContent = 'перевернись';
      updateTimerRing();
      repsDisplay.classList.remove('hidden');
      repsDisplay.textContent = `Далее: правый бок (${sideWorkLabel})`;
      primaryBtn.textContent = '▶ Начать правый бок';
    } else if (player.phase === 'rest') {
      coachText.textContent = buildCoachPhrase('betweenSets');
      coachBox.classList.remove('hidden');

      stateLabel.textContent = 'ОТДЫХ МЕЖДУ ПОДХОДАМИ';
      if (ringWrap) ringWrap.classList.remove('hidden');
      timerDisplay.textContent = formatTime(player.secondsLeft);
      if (timerSub) timerSub.textContent = 'отдых';
      updateTimerRing();
      repsDisplay.classList.remove('hidden');
      repsDisplay.textContent = curEx.isTimed
        ? `Далее: ${player.setIndex}/${player.totalSets} (${compactTimedLabel})`
        : `Далее: ${player.setIndex}/${player.totalSets} (${compactRepsLabel})`;
      primaryBtn.textContent = '▶ Начать подход сейчас';
    } else if (curEx.isTimed) {
      coachBox.classList.add('hidden');
      if (isBothSidesTimed(curEx)) {
        const sideTitle = player.side === 2 ? 'ПРАВЫЙ БОК' : 'ЛЕВЫЙ БОК';
        stateLabel.textContent = `${sideTitle} · ПОДХОД ${player.setIndex} ИЗ ${player.totalSets}`;
      } else if (curEx.sideMode === 'timed_4_ways') {
        stateLabel.textContent = `4 НАПРАВЛЕНИЯ · ПОДХОД ${player.setIndex} ИЗ ${player.totalSets}`;
      } else {
        stateLabel.textContent = `РАБОТА ПО ТАЙМЕРУ · ПОДХОД ${player.setIndex} ИЗ ${player.totalSets}`;
      }
      if (ringWrap) ringWrap.classList.remove('hidden');
      timerDisplay.textContent = formatTime(player.secondsLeft);
      if (timerSub) timerSub.textContent = 'осталось';
      updateTimerRing();
      repsDisplay.classList.remove('hidden');
      repsDisplay.textContent = isBothSidesTimed(curEx)
        ? `Бок ${player.side}/2 · ${sideWorkLabel}`
        : `Держи темп (${workLabel})`;
      if (isBothSidesTimed(curEx) && player.side === 1) {
        primaryBtn.textContent = '✓ Смена стороны → 5 сек';
      } else {
        primaryBtn.textContent =
          player.setIndex < player.totalSets ? '✓ Завершить раньше → Отдых' : '✓ Упражнение закрыто';
      }
    } else {
      coachBox.classList.add('hidden');
      const sideTag = sideShort ? ` · ${sideShort.toUpperCase()}` : '';
      stateLabel.textContent = `РАБОТА · ПОДХОД ${player.setIndex} ИЗ ${player.totalSets}${sideTag}`;
      if (ringWrap) ringWrap.classList.add('hidden');
      repsDisplay.classList.remove('hidden');
      repsDisplay.textContent = sideShort ? `по ${shortReps} ${sideShort}` : `${shortReps} повт.`;
      primaryBtn.textContent =
        player.setIndex < player.totalSets ? '✓ Подход выполнен → Отдых' : '✓ Упражнение закрыто';
    }
  }

  function getPersonalizedFinishPhrase(summary) {
    const isFemale = profile.gender === 'female';
    const genderKey = isFemale ? 'female' : 'male';
    const customPool = Array.isArray(profile.finishPhrases) && profile.finishPhrases.length > 0
      ? profile.finishPhrases
      : (isFemale ? FINISH_PHRASES_FEMALE : FINISH_PHRASES_MALE);
    const userName = profile.userName || (isFemale ? 'Красавица' : 'Атлет');

    if (summary && summary.allSkipped) {
      return `${userName}, сегодня получилось заглянуть ненадолго — ничего страшного, главное не терять ритм!`;
    }

    let recentMap = {};
    try {
      recentMap = JSON.parse(localStorage.getItem(RECENT_FINISH_PHRASES_KEY) || '{}') || {};
    } catch (_) {
      recentMap = {};
    }
    const recent = Array.isArray(recentMap[genderKey]) ? recentMap[genderKey] : [];
    const maxRecent = Math.min(15, Math.max(0, customPool.length - 1));
    let candidates = [];
    for (let i = 0; i < customPool.length; i++) {
      if (!recent.includes(i)) candidates.push(i);
    }
    if (candidates.length === 0) {
      candidates = customPool.map((_, i) => i);
    }
    const chosenIdx = candidates[Math.floor(Math.random() * candidates.length)];
    recentMap[genderKey] = [...recent.filter((i) => i !== chosenIdx), chosenIdx].slice(-maxRecent);
    try {
      localStorage.setItem(RECENT_FINISH_PHRASES_KEY, JSON.stringify(recentMap));
    } catch (_) {}

    const raw = customPool[chosenIdx] || customPool[0] || '{name}, отличная тренировка!';
    return raw.replace(/\{name\}/g, userName);
  }

  function stopCompleteAnimations() {
    if (completeConfettiRaf) {
      cancelAnimationFrame(completeConfettiRaf);
      completeConfettiRaf = null;
    }
    completeCountRafs.forEach((id) => cancelAnimationFrame(id));
    completeCountRafs = [];
    const canvas = byId('complete-confetti-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function prefersReducedMotion() {
    try {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {
      return false;
    }
  }

  function animateCompleteNumber(el, target, formatFn, durationMs = 800) {
    if (!el) return;
    const endVal = Math.max(0, Math.round(Number(target) || 0));
    if (endVal === 0 || prefersReducedMotion()) {
      el.textContent = formatFn(endVal);
      return;
    }
    const startTime = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatFn(Math.round(endVal * eased));
      if (t < 1) {
        completeCountRafs.push(requestAnimationFrame(tick));
      } else {
        el.textContent = formatFn(endVal);
      }
    };
    el.textContent = formatFn(0);
    completeCountRafs.push(requestAnimationFrame(tick));
  }

  function startCompleteConfetti() {
    const canvas = byId('complete-confetti-canvas');
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const styles = getComputedStyle(document.documentElement);
    const palette = [
      styles.getPropertyValue('--accent-lime').trim() || '#C8FF00',
      styles.getPropertyValue('--accent-coral').trim() || '#FF5A36',
      styles.getPropertyValue('--text-primary').trim() || '#F5F7FA'
    ];

    const count = 46;
    const originX = width / 2;
    const originY = Math.min(height * 0.28, 220);
    const particles = Array.from({ length: count }, (_, i) => {
      const angle = (Math.random() * Math.PI * 1.35) - Math.PI * 1.175;
      const speed = 3.2 + Math.random() * 6.8;
      return {
        x: originX + (Math.random() - 0.5) * 40,
        y: originY,
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : 0.85),
        vy: Math.sin(angle) * speed - Math.random() * 2.5,
        size: 5 + Math.random() * 6,
        color: palette[i % palette.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        shape: i % 3 === 0 ? 'circle' : 'rect'
      };
    });

    const startTime = performance.now();
    const maxDuration = 2600;
    const renderFrame = (now) => {
      const elapsed = now - startTime;
      if (elapsed > maxDuration) {
        ctx.clearRect(0, 0, width, height);
        completeConfettiRaf = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const fade = elapsed > 1800 ? Math.max(0, 1 - (elapsed - 1800) / 800) : 1;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.985;
        p.rot += p.vrot;

        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size * 0.28, p.size, p.size * 0.56);
        }
        ctx.restore();
      });

      completeConfettiRaf = requestAnimationFrame(renderFrame);
    };

    completeConfettiRaf = requestAnimationFrame(renderFrame);
  }

  function openWorkoutCompleteOverlay(summary) {
    const overlay = byId('workout-complete-overlay');
    if (!overlay) return;

    stopCompleteAnimations();

    const gp = getGuiltyPleasureConfig();
    const pieces = summary.kcal / gp.kcalPerUnit;
    const formattedPieces = pieces.toFixed(1).replace('.', ',');
    const personalPhrase = getPersonalizedFinishPhrase(summary);

    byId('complete-stage-title').textContent = `Этап ${summary.stage} · День ${summary.dayNumber} закрыт`;
    byId('complete-stage-sub').textContent = summary.stageLeveledUp
      ? `🎉 Этап ${summary.stage} пройден на 100%! Открыт Этап ${summary.nextStage}.`
      : `Прогресс этапа ${summary.stage}: ${summary.stageWorkoutsDone} из ${WORKOUTS_PER_STAGE} тренировок`;

    const nextHintEl = byId('complete-next-hint');
    if (nextHintEl) {
      const nextData = getCurrentWorkoutData();
      const done = Array.isArray(state.history) ? state.history.length : 0;
      const sub = state.subscription || {};
      const isPaid = sub.planId === 'lifetime' || sub.status === 'active';
      const trialPart = isPaid
        ? ''
        : (done < FREE_TRIAL_WORKOUTS
            ? ` · Бесплатно осталось: ${FREE_TRIAL_WORKOUTS - done} из ${FREE_TRIAL_WORKOUTS}`
            : ' · Бесплатные 3 тренировки использованы');
      nextHintEl.textContent = `Дальше по плану: ${nextData.title}${trialPart}`;
      nextHintEl.classList.remove('hidden');
    }

    byId('complete-personal-phrase').textContent = personalPhrase;
    animateCompleteNumber(byId('complete-kcal-val'), summary.kcal, (v) => `~${v} ккал`, 850);
    animateCompleteNumber(byId('complete-duration-val'), summary.durationMin, (v) => `~${v} мин`, 650);

    const kcalSubEl = byId('complete-kcal-sub');
    if (kcalSubEl) {
      if (summary.skippedCount > 0 && summary.plannedKcal > summary.kcal) {
        kcalSubEl.textContent = `из ~${summary.plannedKcal} ккал по плану`;
        kcalSubEl.classList.remove('hidden');
      } else {
        kcalSubEl.textContent = '';
        kcalSubEl.classList.add('hidden');
      }
    }

    const skipNoteEl = byId('complete-skip-note');
    if (skipNoteEl) {
      if (summary.skippedCount > 0) {
        const names = (summary.skippedNames || []).slice(0, 4).join(', ');
        const tail = summary.skippedNames && summary.skippedNames.length > 4
          ? ` и ещё ${summary.skippedNames.length - 4}`
          : '';
        skipNoteEl.textContent = `Выполнено ${summary.completedCount} из ${summary.totalCount} · Пропущено (${summary.skippedCount}): ${names}${tail}. За пропущенные подходы калории не начислены.`;
        skipNoteEl.classList.remove('hidden');
      } else {
        skipNoteEl.textContent = '';
        skipNoteEl.classList.add('hidden');
      }
    }

    renderGuiltyIcon(byId('complete-dessert-emoji'), gp);
    const dessertTextEl = byId('complete-dessert-text');
    if (dessertTextEl) {
      dessertTextEl.textContent = `+${formattedPieces} ${gp.unitGenitive} в копилку`;
    }

    const skipShareTail = summary.skippedCount > 0
      ? ` (выполнено ${summary.completedCount} из ${summary.totalCount})`
      : '';
    // Zero-PII: в шаринге только обезличенные итоги тренировки
    lastWorkoutSummaryShareText = summary.stageLeveledUp
      ? `ТВОЙ РИТМ: Этап ${summary.stage} пройден на 100%! Открыт Этап ${summary.nextStage}. ~${summary.kcal} ккал за ~${summary.durationMin} мин${skipShareTail}.`
      : `ТВОЙ РИТМ: Этап ${summary.stage} · День ${summary.dayNumber} закрыт! ~${summary.kcal} ккал за ~${summary.durationMin} мин${skipShareTail}.`;
    lastWorkoutSummaryData = summary.allSkipped ? null : Object.assign({}, summary);

    const shareBtnEl = byId('btn-complete-share');
    const shareStatusEl = byId('complete-share-status');
    if (shareBtnEl) {
      shareBtnEl.classList.toggle('hidden', Boolean(summary.allSkipped));
      shareBtnEl.disabled = false;
    }
    if (shareStatusEl) {
      shareStatusEl.textContent = '';
      shareStatusEl.classList.add('hidden');
    }
    if (lastWorkoutSummaryData) {
      drawWorkoutResultCardCanvas(lastWorkoutSummaryData);
    }

    overlay.classList.remove('is-animating');
    overlay.classList.remove('hidden');
    // Перезапускаем CSS-анимацию при каждом открытии
    void overlay.offsetWidth;
    overlay.classList.add('is-animating');
    startCompleteConfetti();
  }

  function buildSessionSummaryStats(data) {
    const log = Array.isArray(player.sessionLog) ? player.sessionLog : [];
    if (log.length === 0) {
      return {
        kcal: data.estKcal,
        plannedKcal: data.estKcal,
        durationMin: data.estDurationMin,
        completedCount: data.exercises.length,
        totalCount: data.exercises.length,
        skippedCount: 0,
        skippedNames: [],
        swappedCount: 0,
        allSkipped: false
      };
    }

    const totalCount = log.length;
    const totalPlannedSets = log.reduce((s, item) => s + (item.plannedSets || 0), 0);
    const totalCompletedSets = log.reduce((s, item) => s + (item.completedSets || 0), 0);
    const plannedKcal = Math.round(log.reduce((s, item) => s + (item.kcalPlanned || 0), 0));
    const burnedKcal = Math.round(log.reduce((s, item) => s + (item.kcalEarned || 0), 0));
    const skippedItems = log.filter((item) => item.skipped);
    const skippedNames = skippedItems.map((item) => item.name);
    const completedCount = log.filter((item) => item.completedSets > 0 && !item.skipped).length;
    const swappedCount = log.filter((item) => Boolean(item.replacedFrom)).length;
    const setRatio = totalPlannedSets > 0 ? totalCompletedSets / totalPlannedSets : 0;
    const durationMin = totalCompletedSets === 0
      ? 0
      : Math.max(1, Math.round(data.estDurationMin * setRatio));

    return {
      kcal: burnedKcal,
      plannedKcal: plannedKcal || data.estKcal,
      durationMin,
      completedCount,
      totalCount,
      skippedCount: skippedItems.length,
      skippedNames,
      swappedCount,
      allSkipped: totalCompletedSets === 0
    };
  }

  async function recordCompletedWorkout(customEntry, showCompleteScreen = false) {
    const data = getCurrentWorkoutData();
    const completedStage = state.stage;
    const completedDayNumber = data.dayNumber;
    const stats = customEntry
      ? {
          kcal: Number(customEntry.kcal) || data.estKcal,
          plannedKcal: Number(customEntry.plannedKcal || customEntry.kcal) || data.estKcal,
          durationMin: Number(customEntry.durationMin) || data.estDurationMin,
          completedCount: data.exercises.length,
          totalCount: data.exercises.length,
          skippedCount: 0,
          skippedNames: [],
          swappedCount: 0,
          allSkipped: false
        }
      : buildSessionSummaryStats(data);
    const burnedKcal = stats.kcal;
    const durationMin = stats.durationMin;

    const historyEntry = customEntry || {
      date: todayIso(),
      hour: new Date().getHours(),
      title: data.title,
      stage: completedStage,
      level: data.lvlCfg.label,
      durationMin,
      kcal: burnedKcal,
      plannedKcal: stats.plannedKcal,
      completedCount: stats.completedCount,
      totalCount: stats.totalCount,
      skippedCount: stats.skippedCount,
      skippedNames: stats.skippedNames,
      swappedCount: stats.swappedCount
    };

    state.history.push(historyEntry);

    state.dayIndex = (state.dayIndex + 1) % 3;

    state.stageWorkouts = (state.stageWorkouts || 0) + 1;
    let stageLeveledUp = false;
    let nextStage = state.stage;

    if (state.stageWorkouts >= WORKOUTS_PER_STAGE) {
      stageLeveledUp = true;
      state.stage = state.stage >= 3 ? 1 : state.stage + 1;
      nextStage = state.stage;
      state.stageWorkouts = 0;
      state.dayIndex = 0;

      const banner = byId('stage-up-banner');
      const bannerText = byId('stage-up-text');
      if (banner && bannerText) {
        bannerText.textContent =
          `12 тренировок Этапа ${completedStage} выполнены! Открыт Этап ${state.stage} с новым набором упражнений.`;
        banner.classList.remove('hidden');
      }
    }

    await saveState(true, false);
    renderAll();

    if (showCompleteScreen) {
      openWorkoutCompleteOverlay({
        stage: completedStage,
        dayNumber: completedDayNumber,
        kcal: burnedKcal,
        plannedKcal: stats.plannedKcal,
        durationMin,
        completedCount: stats.completedCount,
        totalCount: stats.totalCount,
        skippedCount: stats.skippedCount,
        skippedNames: stats.skippedNames,
        allSkipped: stats.allSkipped,
        stageWorkoutsDone: stageLeveledUp ? WORKOUTS_PER_STAGE : state.stageWorkouts,
        stageLeveledUp,
        nextStage
      });
    }
  }

  async function finishSession(saveWorkoutRecord) {
    clearInterval(player.timerId);
    player.active = false;
    updateWakeLock(false);
    byId('player-overlay').classList.add('hidden');

    if (saveWorkoutRecord) {
      await recordCompletedWorkout(null, true);
      switchTab('workout');
    }
  }

  function renderAnalytics() {
    const totalWorkouts = state.history.length;
    const totalKcal = state.history.reduce((acc, item) => acc + (Number(item.kcal) || 0), 0);

    byId('stat-total-workouts').textContent = totalWorkouts;
    byId('stat-total-kcal').textContent = totalKcal;

    const gp = getGuiltyPleasureConfig();
    const pieces = totalKcal / gp.kcalPerUnit;
    const formattedCount = formatGuiltyUnits(pieces, gp);

    const titleEl = byId('napoleon-title');
    if (titleEl) titleEl.textContent = gp.titleLabel;

    renderGuiltyIcon(byId('napoleon-emoji'), gp);
    byId('napoleon-count').textContent = `${formattedCount} (по ${gp.kcalPerUnit} ккал)`;

    let joke = gp.jokes.zero || 'Первая тренировка откроет вкусный счёт сожжённым калориям!';
    if (pieces >= 5) {
      joke = gp.jokes.high || `Уже ${formattedCount} переплавлено в чистую энергию и форму!`;
    } else if (pieces >= 2) {
      joke = gp.jokes.medium || 'Больше двух порций уже отработано на тренировках. Отличный темп!';
    } else if (pieces > 0) {
      joke = gp.jokes.started || 'Счёт открыт — продолжаем в своём ритме без угрызений совести!';
    }
    byId('napoleon-joke').textContent = joke;

    renderAchievements();
    renderMeasurements();
    renderCalendar();
  }

  function drawMetricSparkline(canvas, points, color) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(200, Math.floor(rect.width || 280));
    const height = Math.max(80, Math.floor(rect.height || 104));
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    if (!points.length) return;

    const padX = 24;
    const padY = 20;

    if (points.length === 1) {
      const cx = width / 2;
      const cy = height / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fillStyle = `${color}2E`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      return;
    }

    const values = points.map((p) => p.value);
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const span = maxVal - minVal || 1;

    const coords = points.map((pt, idx) => {
      const x = padX + (idx / (points.length - 1)) * (width - padX * 2);
      const norm = (pt.value - minVal) / span;
      const y = height - padY - norm * (height - padY * 2);
      return { x, y, pt };
    });

    ctx.beginPath();
    ctx.moveTo(coords[0].x, height - 8);
    coords.forEach((c) => ctx.lineTo(c.x, c.y));
    ctx.lineTo(coords[coords.length - 1].x, height - 8);
    ctx.closePath();
    ctx.fillStyle = `${color}22`;
    ctx.fill();

    ctx.beginPath();
    coords.forEach((c, idx) => {
      if (idx === 0) ctx.moveTo(c.x, c.y);
      else ctx.lineTo(c.x, c.y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    coords.forEach((c) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#0B0D10';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = color;
      ctx.stroke();
    });
  }

  function renderMetricCharts() {
    const container = byId('metrics-charts-list');
    if (!container) return;

    const metricDefs = [
      { key: 'weight', label: 'Вес', unit: 'кг' },
      { key: 'waist', label: 'Талия (см)', unit: 'см' },
      { key: 'chest', label: 'Грудь (см)', unit: 'см' },
      { key: 'hips', label: 'Бёдра (см)', unit: 'см' }
    ];

    const accentColor = (getComputedStyle(document.documentElement).getPropertyValue('--accent-lime') || '#C8FF00').trim();

    container.innerHTML = metricDefs.map((m) => {
      const pts = state.measurements
        .filter((item) => item[m.key] !== '' && item[m.key] !== null && item[m.key] !== undefined && !Number.isNaN(Number(item[m.key])))
        .map((item) => ({ date: item.date, value: Number(item[m.key]) }));

      let statusText = 'Нет данных';
      let emptyClass = 'empty';
      if (pts.length === 1) {
        statusText = `${pts[0].value} ${m.unit} (Первый замер)`;
        emptyClass = '';
      } else if (pts.length > 1) {
        const first = pts[0].value;
        const last = pts[pts.length - 1].value;
        const diff = Number((last - first).toFixed(1));
        const sign = diff > 0 ? '+' : '';
        statusText = `${last} ${m.unit} (${sign}${diff} ${m.unit})`;
        emptyClass = '';
      }

      return `
        <div class="metric-chart-card" data-metric-key="${m.key}">
          <div class="metric-chart-header">
            <span class="metric-chart-name">${m.label}</span>
            <span class="metric-chart-status ${emptyClass}">${statusText}</span>
          </div>
          ${pts.length ? `<div class="metric-chart-canvas-wrap"><canvas data-metric-canvas="${m.key}"></canvas></div>` : ''}
        </div>
      `;
    }).join('');

    requestAnimationFrame(() => {
      metricDefs.forEach((m) => {
        const pts = state.measurements
          .filter((item) => item[m.key] !== '' && item[m.key] !== null && item[m.key] !== undefined && !Number.isNaN(Number(item[m.key])))
          .map((item) => ({ date: item.date, value: Number(item[m.key]) }));
        const canvas = container.querySelector(`canvas[data-metric-canvas="${m.key}"]`);
        if (canvas && pts.length) {
          drawMetricSparkline(canvas, pts, accentColor);
        }
      });
    });
  }

  function renderMeasurements() {
    renderMetricCharts();
    const list = byId('measurements-list');
    if (!list) return;
    if (!state.measurements.length) {
      list.innerHTML = '';
      return;
    }
    list.innerHTML = state.measurements
      .slice()
      .reverse()
      .map((m) => `
        <div class="measure-item">
          <b>${m.date}</b> · Вес: ${m.weight || '—'} кг · Талия: ${m.waist || '—'} см · Грудь: ${m.chest || '—'} см · Бёдра: ${m.hips || '—'} см
        </div>
      `)
      .join('');
  }

  function renderCalendar() {
    const year = calendarCursor.getFullYear();
    const month = calendarCursor.getMonth();
    const monthNames = [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ];
    byId('cal-month-label').textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const byDate = {};
    state.history.forEach((h) => {
      if (!byDate[h.date]) byDate[h.date] = [];
      byDate[h.date].push(h);
    });

    const grid = byId('calendar-grid');
    let html = '';
    for (let i = 0; i < startOffset; i++) html += `<div class="cal-cell empty"></div>`;

    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const records = byDate[iso];
      if (records && records.length > 0) {
        html += `<div class="cal-cell done" data-date="${iso}">${d}</div>`;
      } else {
        html += `<div class="cal-cell">${d}</div>`;
      }
    }
    grid.innerHTML = html;

    grid.querySelectorAll('.cal-cell.done').forEach((cell) => {
      cell.addEventListener('click', () => {
        openDayDetailModal(cell.dataset.date, byDate[cell.dataset.date] || []);
      });
    });
  }

  function openDayDetailModal(isoDate, records) {
    byId('modal-day-date').textContent = `Отчёт за ${isoDate}`;
    const bodyEl = byId('modal-day-body');
    bodyEl.innerHTML = '';
    records.forEach((r) => {
      const block = document.createElement('div');
      block.className = 'modal-info-block';

      const lbl = document.createElement('div');
      lbl.className = 'modal-block-label';
      lbl.textContent = `Этап ${r.stage || 1} · ${r.level || 'Опытный'}`;

      const title = document.createElement('div');
      title.className = 'modal-block-text';
      title.style.fontWeight = '700';
      title.style.marginBottom = '4px';
      title.textContent = r.title || 'Тренировка';

      const meta = document.createElement('div');
      meta.className = 'muted-hint';
      const kcalTxt = `${r.kcal || 0} ккал`;
      const planTail = r.plannedKcal && r.skippedCount > 0 ? ` (план ${r.plannedKcal})` : '';
      meta.textContent = `Длительность: ~${r.durationMin || 0} мин · Сожжено: ${kcalTxt}${planTail}`;

      block.appendChild(lbl);
      block.appendChild(title);
      block.appendChild(meta);

      if (r.skippedCount > 0) {
        const skipEl = document.createElement('div');
        skipEl.className = 'day-skip-note';
        const names = Array.isArray(r.skippedNames) && r.skippedNames.length > 0
          ? r.skippedNames.join(', ')
          : `${r.skippedCount} упр.`;
        skipEl.textContent = `Пропущено (${r.skippedCount}): ${names}`;
        block.appendChild(skipEl);
      }

      bodyEl.appendChild(block);
    });
    byId('modal-day-detail').classList.remove('hidden');
  }

  function renderSettings() {
    const goalCfg = catalog.GOALS[state.goal] || catalog.GOALS.toning;
    const lvlCfg = catalog.LEVEL_CONFIGS[state.level] || catalog.LEVEL_CONFIGS.experienced;
    const inStage = Array.isArray(state.history)
      ? state.history.filter((w) => (Number(w.stage) || 1) === (Number(state.stage) || 1)).length % WORKOUTS_PER_STAGE
      : 0;
    const doneInStage = Math.min(WORKOUTS_PER_STAGE, Number(state.stageWorkouts) > 0 ? Number(state.stageWorkouts) : inStage);
    const statusEl = byId('settings-current-program-status');
    if (statusEl) {
      statusEl.textContent =
        `Активно: Этап ${state.stage} (${doneInStage}/${WORKOUTS_PER_STAGE} тр.) · ${goalCfg.shortLabel} · ${lvlCfg.label}`;
    }

    byId('setting-goal-select').value = state.goal;
    byId('setting-level-select').value = state.level;
    byId('setting-rest-time').value = String(state.settings.restSec);
    byId('setting-wakelock').checked = Boolean(state.settings.wakeLock);
    byId('setting-sound-enabled').checked = Boolean(state.settings.soundEnabled);
    byId('setting-sound-theme').value = state.settings.soundTheme || 'kinetic_chord';
  }

  function renderAll() {
    refreshUserBranding();
    renderWorkoutTab();
    renderAnalytics();
    renderSettings();
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach((el) => {
      el.classList.toggle('hidden', el.id !== `tab-${tabName}`);
    });
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    if (tabName === 'analytics') {
      renderAnalytics();
    } else if (tabName === 'settings') {
      renderSettings();
    } else if (tabName === 'workout') {
      renderWorkoutTab();
    }
  }

  function openOnboarding() {
    tempOnboarding.level = state.level;
    tempOnboarding.goal = state.goal;

    const nameInput = byId('onb-name-input');
    if (nameInput) nameInput.value = profile.userName || '';

    const gVal = profile.gender === 'female' ? 'female' : 'male';
    document.querySelectorAll('#onb-gender-selector .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.gender === gVal);
    });

    const curInv = new Set(Array.isArray(profile.inventory) && profile.inventory.length > 0 ? profile.inventory : ['bodyweight']);
    document.querySelectorAll('#onb-inventory-selector .onb-chip').forEach((chip) => {
      chip.classList.toggle('active', curInv.has(chip.dataset.gear));
    });

    const curContra = Array.isArray(profile.contraindications) && profile.contraindications.length > 0
      ? new Set(profile.contraindications.filter((x) => x && x !== 'none'))
      : new Set();
    document.querySelectorAll('#onb-contra-selector .onb-chip').forEach((chip) => {
      const id = chip.dataset.contra;
      chip.classList.toggle('active', id === 'none' ? curContra.size === 0 : curContra.has(id));
    });

    document.querySelectorAll('#onb-level-selector .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.level === tempOnboarding.level);
    });
    document.querySelectorAll('#onb-goal-selector .onb-goal-btn, #onb-goal-selector .goal-card, .onb-goal-btn, .goal-card').forEach((btn) => {
      const isSelected = btn.dataset.goal === tempOnboarding.goal;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    byId('welcome-screen').classList.add('hidden');
    byId('main-layout').classList.add('hidden');
    byId('onboarding-screen').classList.remove('hidden');
  }

  function applyGoalAndLevel(newGoal, newLevel, resetStageByGoal = true) {
    state.goal = VALID_GOALS.includes(newGoal) ? newGoal : 'toning';
    state.level = catalog.LEVEL_CONFIGS[newLevel] ? newLevel : 'experienced';
    if (resetStageByGoal) {
      const goalCfg = catalog.GOALS[state.goal] || catalog.GOALS.toning;
      state.stage = goalCfg.defaultStage || 1;
      state.stageWorkouts = 0;
      state.dayIndex = 0;
    }
    exercisesExpanded = false;
  }

  function init() {
    loadLocalState();
    applyProfileTheme();

    refreshUserBranding();
    byId('welcome-subtitle').textContent =
      pickRandom(WELCOME_SUBTITLES) || profile.welcomeSubtitle || 'Твоё тело — главный проект. Начни с одного подхода прямо сейчас.';

    const enterMainOrOnboarding = () => {
      playSignal();
      if (!state.onboardingCompleted) {
        openOnboarding();
      } else {
        byId('welcome-screen').classList.add('hidden');
        byId('onboarding-screen').classList.add('hidden');
        byId('main-layout').classList.remove('hidden');
        renderAll();
      }
    };

    byId('btn-enter-app').addEventListener('click', enterMainOrOnboarding);

    const welcomeVkBtn = byId('btn-welcome-vkid');
    if (welcomeVkBtn) {
      welcomeVkBtn.addEventListener('click', () => {
        const fb = byId('auth-modal-feedback');
        if (fb) fb.textContent = '';
        byId('modal-auth').classList.remove('hidden');
      });
    }

    const welcomeSkipBtn = byId('btn-welcome-skip');
    if (welcomeSkipBtn) {
      welcomeSkipBtn.addEventListener('click', enterMainOrOnboarding);
    }

    const onboardingEl = byId('onboarding-screen');
    if (onboardingEl) {
      onboardingEl.addEventListener('click', (e) => {
        const levelBtn = e.target.closest('#onb-level-selector .seg-btn');
        if (levelBtn) {
          tempOnboarding.level = levelBtn.dataset.level;
          onboardingEl.querySelectorAll('#onb-level-selector .seg-btn').forEach((b) => {
            b.classList.toggle('active', b === levelBtn);
          });
          return;
        }

        const goalBtn = e.target.closest('#onb-goal-selector .onb-goal-btn, #onb-goal-selector .goal-card, .onb-goal-btn, .goal-card');
        if (goalBtn && goalBtn.dataset.goal) {
          tempOnboarding.goal = goalBtn.dataset.goal;
          onboardingEl.querySelectorAll('#onb-goal-selector .onb-goal-btn, #onb-goal-selector .goal-card, .onb-goal-btn, .goal-card').forEach((b) => {
            const selected = b === goalBtn;
            b.classList.toggle('active', selected);
            b.setAttribute('aria-pressed', selected ? 'true' : 'false');
          });
        }
      });
    }

    const finishOnbBtn = byId('btn-finish-onboarding');
    if (finishOnbBtn) {
      finishOnbBtn.addEventListener('click', async () => {
        try {
          const nameInput = byId('onb-name-input');
          const pickedName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '';
          const activeGenderBtn = document.querySelector('#onb-gender-selector .seg-btn.active');
          const pickedGender = activeGenderBtn ? activeGenderBtn.dataset.gender : (profile.gender || 'male');
          const pickedInv = Array.from(document.querySelectorAll('#onb-inventory-selector .onb-chip.active'))
            .map((el) => el.dataset.gear)
            .filter(Boolean);
          const pickedContra = Array.from(document.querySelectorAll('#onb-contra-selector .onb-chip.active'))
            .map((el) => el.dataset.contra)
            .filter((x) => x && x !== 'none');
          const guiltyMap = {
            cake: { name: 'Кусок торта', emoji: '🍰', kcalPerUnit: 400, titleLabel: 'Торт в копилке', unitNominative: 'кусок торта', unitGenitive: 'порции торта', unitPlural: 'кусков торта' },
            coffee: { name: 'Кофе с десертом', emoji: '☕', kcalPerUnit: 250, titleLabel: 'Кофе с десертом', unitNominative: 'чашка с десертом', unitGenitive: 'чашки с десертом', unitPlural: 'чашек с десертом' },
            pizza: { name: 'Кусок пиццы', emoji: '🍕', kcalPerUnit: 300, titleLabel: 'Пицца в копилке', unitNominative: 'кусок пиццы', unitGenitive: 'кусочка пиццы', unitPlural: 'кусков пиццы' },
            burger: { name: 'Бургер', emoji: '🍔', kcalPerUnit: 500, titleLabel: 'Бургеры в копилке', unitNominative: 'бургер', unitGenitive: 'бургера', unitPlural: 'бургеров' },
            chocolate: { name: 'Плитка шоколада', emoji: '🍫', kcalPerUnit: 540, titleLabel: 'Шоколад в копилке', unitNominative: 'плитка шоколада', unitGenitive: 'плитки шоколада', unitPlural: 'плиток шоколада' }
          };
          const guiltySel = byId('onb-guilty-select');
          const pickedGuilty = profile.guiltyPleasure && profile.guiltyPleasure.name
            ? profile.guiltyPleasure
            : (guiltySel && guiltyMap[guiltySel.value] ? guiltyMap[guiltySel.value] : null);

          if (pickedName) profile.userName = pickedName;
          if (pickedGender === 'male' || pickedGender === 'female') {
            profile.gender = pickedGender;
            document.documentElement.setAttribute('data-theme', pickedGender);
            const metaTheme = document.querySelector('meta[name="theme-color"]');
            if (metaTheme) metaTheme.setAttribute('content', pickedGender === 'female' ? '#0E0B10' : '#0B0D10');
          }
          if (pickedInv.length > 0) profile.inventory = pickedInv;
          profile.contraindications = pickedContra;
          if (pickedGuilty) profile.guiltyPleasure = pickedGuilty;

          // Сохраняем персонализацию в state / localStorage (переживает перезапуск приложения!)
          state.userProfile = {
            userName: profile.userName || 'Атлет',
            gender: profile.gender === 'female' ? 'female' : 'male',
            inventory: Array.isArray(profile.inventory) && profile.inventory.length > 0 ? profile.inventory.slice() : ['bodyweight'],
            contraindications: pickedContra.slice(),
            guiltyPleasure: profile.guiltyPleasure ? { ...profile.guiltyPleasure } : undefined
          };

          const hasHistory = Array.isArray(state.history) && state.history.length > 0;
          applyGoalAndLevel(tempOnboarding.goal, tempOnboarding.level, !hasHistory);
          if (hasHistory && !(Number(state.stageWorkouts) > 0)) {
            const inStage = state.history.filter((w) => (Number(w.stage) || 1) === (Number(state.stage) || 1)).length;
            state.stageWorkouts = inStage % WORKOUTS_PER_STAGE;
          }
          state.onboardingCompleted = true;

          // Отправляем онбординг в российский бэкенд, если пользователь вошёл
          if (window.RitmApi && window.RitmApi.isConfigured() && window.RitmApi.getSession()) {
            window.RitmApi.saveOnboarding({
              displayName: profile.userName || 'Атлет',
              gender: profile.gender === 'female' ? 'female' : 'male',
              level: state.level,
              goal: state.goal,
              inventory: Array.isArray(profile.inventory) && profile.inventory.length > 0 ? profile.inventory : ['bodyweight'],
              excludedModes: pickedContra.slice(),
              guiltyPleasure: pickedGuilty || undefined
            }).catch(() => {});
          }

          byId('onboarding-screen').classList.add('hidden');
          byId('welcome-screen').classList.add('hidden');
          byId('main-layout').classList.remove('hidden');
          switchTab('workout');

          renderAll();
          await saveState(true, false);

          // После онбординга показываем красивый экран тарифов с 3 бесплатными тренировками
          if (!state.subscription || !state.subscription.isProActive) {
            const pw = byId('modal-paywall');
            if (pw) pw.classList.remove('hidden');
          }
        } catch (err) {
          console.error('Onboarding finish error:', err);
          byId('onboarding-screen').classList.add('hidden');
          byId('main-layout').classList.remove('hidden');
          switchTab('workout');
          renderAll();
        }
      });
    }

    // Расширенные переключатели коммерческого онбординга (пол/тема и инвентарь)
    document.querySelectorAll('#onb-gender-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#onb-gender-selector .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const g = btn.dataset.gender === 'female' ? 'female' : 'male';
        document.documentElement.setAttribute('data-theme', g);
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', g === 'female' ? '#0E0B10' : '#0B0D10');
      });
    });

    document.querySelectorAll('#onb-inventory-selector .onb-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const gear = chip.dataset.gear;
        if (gear === 'bodyweight') {
          document.querySelectorAll('#onb-inventory-selector .onb-chip').forEach((c) => c.classList.remove('active'));
          chip.classList.add('active');
        } else {
          chip.classList.toggle('active');
          const bwChip = document.querySelector('#onb-inventory-selector .onb-chip[data-gear="bodyweight"]');
          const anyActive = document.querySelectorAll('#onb-inventory-selector .onb-chip.active').length > 0;
          if (bwChip) bwChip.classList.toggle('active', !anyActive);
        }
      });
    });

    document.querySelectorAll('#onb-contra-selector .onb-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const cid = chip.dataset.contra;
        if (cid === 'none') {
          document.querySelectorAll('#onb-contra-selector .onb-chip').forEach((c) => c.classList.remove('active'));
          chip.classList.add('active');
        } else {
          chip.classList.toggle('active');
          const noneChip = document.querySelector('#onb-contra-selector .onb-chip[data-contra="none"]');
          const anyActive = Array.from(document.querySelectorAll('#onb-contra-selector .onb-chip.active'))
            .some((c) => c.dataset.contra !== 'none');
          if (noneChip) noneChip.classList.toggle('active', !anyActive);
        }
      });
    });

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    byId('btn-toggle-exercises').addEventListener('click', () => {
      exercisesExpanded = !exercisesExpanded;
      renderWorkoutTab();
    });

    byId('btn-switch-day').addEventListener('click', async () => {
      state.dayIndex = (state.dayIndex + 1) % 3;
      await saveState(false, false);
      renderWorkoutTab();
    });

    const dismissStageBtn = byId('btn-dismiss-stage-banner');
    if (dismissStageBtn) {
      dismissStageBtn.addEventListener('click', () => {
        byId('stage-up-banner').classList.add('hidden');
      });
    }

    byId('setting-goal-select').addEventListener('change', async (e) => {
      applyGoalAndLevel(e.target.value, state.level, true);
      await saveState(true, false);
      renderAll();
      setFeedback(`Цель обновлена: ${catalog.GOALS[state.goal]?.label}. Тренировка пересобрана.`);
    });

    byId('setting-level-select').addEventListener('change', async (e) => {
      applyGoalAndLevel(state.goal, e.target.value, false);
      await saveState(true, false);
      renderAll();
      setFeedback(`Уровень обновлён: ${catalog.LEVEL_CONFIGS[state.level]?.label}.`);
    });

    byId('btn-reopen-onboarding').addEventListener('click', () => openOnboarding());

    byId('btn-cycle-stage').addEventListener('click', async () => {
      state.stage = state.stage >= 3 ? 1 : state.stage + 1;
      state.stageWorkouts = 0;
      state.dayIndex = 0;
      await saveState(true, false);
      renderAll();
      setFeedback(`Переключено на Этап ${state.stage}. Счётчик тренировок этапа сброшен (0/12).`);
    });

    byId('btn-start-warmup').addEventListener('click', () => startSession('warmup'));
    byId('btn-start-workout').addEventListener('click', () => {
      const done = Array.isArray(state.history) ? state.history.length : 0;
      // Гостю разрешаем 1-ю бесплатную тренировку без входа; со 2-й просим войти для сохранения прогресса
      if (!isUserSignedIn() && apiClient && apiClient.isConfigured() && done >= 1) {
        const fb = byId('auth-modal-feedback');
        if (fb) fb.textContent = 'Войдите, чтобы сохранить результат первой тренировки и продолжить.';
        byId('modal-auth').classList.remove('hidden');
        return;
      }
      // После 3 бесплатных тренировок открываем экран тарифов
      if (!hasProOrFreeWorkoutAccess()) {
        if (typeof window.__updatePaywallState === 'function') window.__updatePaywallState();
        byId('modal-paywall').classList.remove('hidden');
        return;
      }
      startSession('workout');
    });

    byId('btn-player-skip').addEventListener('click', () => {
      if (player.mode === 'workout' && player.sessionLog[player.exIndex]) {
        player.sessionLog[player.exIndex].skipped = true;
      }
      if (player.exIndex + 1 < player.exercises.length) {
        player.exIndex += 1;
        player.setIndex = 1;
        if (player.mode === 'warmup') {
          player.totalSeconds = player.exercises[player.exIndex].durationSec;
          player.secondsLeft = player.totalSeconds;
          renderPlayer();
        } else {
          player.phase = 'prepare';
          player.totalSeconds = 20;
          player.secondsLeft = 20;
          renderPlayer('beforeNextExercise');
        }
      } else {
        finishSession(player.mode === 'workout');
      }
    });

    byId('btn-player-close').addEventListener('click', () => {
      if (player.mode === 'workout' && player.active) {
        if (!window.confirm('Завершить текущую тренировку без сохранения результата?')) return;
      }
      finishSession(false);
    });

    byId('btn-player-pause').addEventListener('click', (e) => {
      player.paused = !player.paused;
      e.target.textContent = player.paused ? 'Продолжить' : 'Пауза';
    });

    byId('btn-player-primary').addEventListener('click', () => advanceStep());

    const openTechModalBtn = byId('btn-open-tech-modal');
    if (openTechModalBtn) {
      openTechModalBtn.addEventListener('click', () => {
        const curEx = player.exercises[player.exIndex];
        if (curEx) openExerciseModal(curEx);
      });
    }

    const swapExBtn = byId('btn-swap-exercise');
    if (swapExBtn) {
      swapExBtn.addEventListener('click', openSwapExerciseModal);
    }

    const completeCloseBtn = byId('btn-complete-close');
    if (completeCloseBtn) {
      completeCloseBtn.addEventListener('click', () => {
        stopCompleteAnimations();
        const ov = byId('workout-complete-overlay');
        if (ov) {
          ov.classList.remove('is-animating');
          ov.classList.add('hidden');
        }
      });
    }

    const completeShareBtn = byId('btn-complete-share');
    if (completeShareBtn) {
      completeShareBtn.addEventListener('click', () => shareWorkoutResultImage());
    }

    document.querySelectorAll('.modal-phase-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalAutoplay = false;
        const autoBtn = byId('btn-modal-phase-autoplay');
        if (autoBtn) autoBtn.classList.remove('active');
        activeModalPhase = Number(btn.dataset.mphase);
        renderModalPhase();
      });
    });

    const modalAutoBtn = byId('btn-modal-phase-autoplay');
    if (modalAutoBtn) {
      modalAutoBtn.addEventListener('click', (e) => {
        modalAutoplay = !modalAutoplay;
        e.target.classList.toggle('active', modalAutoplay);
        if (modalAutoplay) {
          startModalAutoplay();
        } else {
          stopModalAutoplay();
        }
      });
    }

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.closeModal;
        if (targetId === 'modal-exercise') {
          stopModalAutoplay();
          resumePlayerAfterModal();
        } else if (targetId === 'modal-swap-exercise') {
          resumePlayerAfterModal();
        }
        byId(targetId).classList.add('hidden');
      });
    });

    byId('cal-prev').addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
      renderCalendar();
    });
    byId('cal-next').addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
      renderCalendar();
    });

    byId('btn-open-measure').addEventListener('click', () => {
      byId('modal-measure').classList.remove('hidden');
    });
    byId('btn-save-measure').addEventListener('click', async () => {
      const weight = (byId('inp-weight').value || '').trim();
      const waist = (byId('inp-waist').value || '').trim();
      const chest = (byId('inp-chest').value || '').trim();
      const hips = (byId('inp-hips').value || '').trim();
      if (!weight && !waist && !chest && !hips) return;
      state.measurements.push({
        date: todayIso(),
        weight,
        waist,
        chest,
        hips
      });
      byId('modal-measure').classList.add('hidden');
      await saveState(true, false);
      renderMeasurements();
    });

    byId('btn-share-ach-image').addEventListener('click', shareAchievementImage);
    byId('btn-download-ach-image').addEventListener('click', downloadAchievementImage);

    byId('setting-rest-time').addEventListener('change', (e) => {
      state.settings.restSec = Number(e.target.value);
      saveState(true, false);
    });
    byId('setting-wakelock').addEventListener('change', (e) => {
      state.settings.wakeLock = e.target.checked;
      saveState(true, false);
    });
    byId('setting-sound-enabled').addEventListener('change', (e) => {
      state.settings.soundEnabled = e.target.checked;
      saveState(true, false);
    });
    byId('setting-sound-theme').addEventListener('change', (e) => {
      state.settings.soundTheme = e.target.value;
      saveState(true, false);
      playSignal(e.target.value);
    });
    byId('btn-test-sound').addEventListener('click', () => {
      playSignal(byId('setting-sound-theme').value);
    });

    byId('btn-sync-now').addEventListener('click', () => saveState(true, true));
    byId('btn-export-json').addEventListener('click', exportJsonBackup);

    // Коммерческие модалки: VK ID / вход, Paywall, юр. документы (152-ФЗ), удаление аккаунта
    const openAuthBtn = byId('btn-open-auth-modal');
    if (openAuthBtn) {
      openAuthBtn.addEventListener('click', () => {
        const fb = byId('auth-modal-feedback');
        if (fb) fb.textContent = '';
        byId('modal-auth').classList.remove('hidden');
      });
    }

    const updatePaywallState = () => {
      const eyebrow = byId('paywall-eyebrow');
      const headline = byId('paywall-headline');
      const subline = byId('paywall-subline');
      const tryFreeBtn = byId('btn-paywall-try-free');
      const ctaBtn = byId('btn-paywall-cta');
      const list = byId('paywall-tariffs-list');
      const sub = state.subscription || {};
      const done = Array.isArray(state.history) ? state.history.length : 0;
      const left = Math.max(0, FREE_TRIAL_WORKOUTS - done);

      if (hasActivePaidPro()) {
        if (eyebrow) eyebrow.textContent = '⭐ ДОСТУП PRO АКТИВЕН';
        if (headline) headline.textContent = 'У тебя уже открыты все возможности «ТВОЙ РИТМ»';
        if (subline) subline.textContent = sub.planId === 'lifetime' ? 'Тариф: Навсегда. Спасибо, что ты с нами!' : 'Подписка PRO активна. Продолжай в своём ритме!';
        if (list) list.classList.add('hidden');
        if (ctaBtn) ctaBtn.classList.add('hidden');
        if (tryFreeBtn) tryFreeBtn.textContent = 'Закрыть';
        return;
      }
      if (list) list.classList.remove('hidden');
      if (ctaBtn) ctaBtn.classList.remove('hidden');
      if (left > 0) {
        if (eyebrow) eyebrow.textContent = `🔥 ОСТАЛОСЬ ${left} ИЗ ${FREE_TRIAL_WORKOUTS} БЕСПЛАТНЫХ ТРЕНИРОВОК`;
        if (headline) headline.textContent = 'Твоя программа готова — держи ритм без границ';
        if (subline) subline.textContent = `Попробуй ещё ${left} ${left === 1 ? 'тренировку' : 'тренировки'} бесплатно, затем выбери удобный тариф.`;
        if (tryFreeBtn) tryFreeBtn.textContent = 'Продолжить бесплатно';
      } else {
        if (eyebrow) eyebrow.textContent = '⚡ 3 БЕСПЛАТНЫЕ ТРЕНИРОВКИ ПОЗАДИ';
        if (headline) headline.textContent = 'Сохрани темп и прогресс — открой PRO';
        if (subline) subline.textContent = 'История, достижения и разминка всегда остаются бесплатными.';
        if (tryFreeBtn) tryFreeBtn.textContent = 'Закрыть (к истории и разминке)';
      }
    };
    window.__updatePaywallState = updatePaywallState;

    const openPaywallBtn = byId('btn-open-paywall');
    if (openPaywallBtn) {
      openPaywallBtn.addEventListener('click', () => {
        updatePaywallState();
        byId('modal-paywall').classList.remove('hidden');
      });
    }

    const restorePaywallBtn = byId('btn-paywall-restore');
    if (restorePaywallBtn) {
      restorePaywallBtn.addEventListener('click', async () => {
        const note = byId('paywall-status-note');
        if (!window.RitmApi || !window.RitmApi.getSession()) {
          if (note) note.textContent = 'Войдите в аккаунт, чтобы проверить и восстановить покупки.';
          return;
        }
        if (note) note.textContent = 'Проверяем статус доступа на сервере…';
        const res = await window.RitmApi.getBillingStatus().catch(() => null);
        if (res && res.ok && res.data) {
          state.subscription = res.data;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
          updatePaywallState();
          updateTrialHint();
          if (note) {
            note.textContent = (res.data.planId === 'lifetime' || res.data.status === 'active')
              ? '✓ Доступ PRO успешно восстановлен!'
              : 'Активных покупок на этом аккаунте пока не найдено.';
          }
        } else if (note) {
          note.textContent = 'Не удалось связаться с сервером. Проверьте интернет и попробуйте позже.';
        }
      });
    }

    // Интерактивный выбор тарифа на экране Paywall
    let selectedPlanId = 'yearly_1490';
    let selectedPlanCta = 'Выбрать Год PRO · 1 490 ₽';
    const paywallCtaBtn = byId('btn-paywall-cta');
    document.querySelectorAll('#paywall-tariffs-list .tariff-card').forEach((card) => {
      card.addEventListener('click', () => {
        document.querySelectorAll('#paywall-tariffs-list .tariff-card').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedPlanId = card.dataset.plan || selectedPlanId;
        selectedPlanCta = card.dataset.cta || selectedPlanCta;
        if (paywallCtaBtn) paywallCtaBtn.textContent = selectedPlanCta;
      });
    });

    if (paywallCtaBtn) {
      paywallCtaBtn.addEventListener('click', async () => {
        const note = byId('paywall-status-note');
        const setNote = (msg) => {
          if (note) note.textContent = msg;
        };

        if (!window.RitmApi || typeof window.RitmApi.createYooKassaPayment !== 'function') {
          setNote('Сервис оплаты недоступен. Попробуйте обновить приложение.');
          return;
        }
        const session = window.RitmApi.getSession ? window.RitmApi.getSession() : null;
        if (!session || !session.accessToken) {
          setNote('Чтобы оформить подписку, сначала войдите в аккаунт (VK ID или email).');
          return;
        }

        const prevText = paywallCtaBtn.textContent;
        paywallCtaBtn.disabled = true;
        paywallCtaBtn.textContent = 'Создаём платёж…';
        try {
          const isNative = Boolean(
            window.Capacitor &&
            typeof window.Capacitor.isNativePlatform === 'function' &&
            window.Capacitor.isNativePlatform()
          );
          const returnUrl = isNative
            ? 'https://gergertvadim-ai.github.io/tvoy-ritm/'
            : `${window.location.origin}${window.location.pathname}`;
          const res = await window.RitmApi.createYooKassaPayment(selectedPlanId, returnUrl);
          if (res && res.confirmationUrl) {
            setNote('Открываем защищённую страницу оплаты ЮKassa…');
            window.open(res.confirmationUrl, '_blank', 'noopener,noreferrer') ||
              (window.location.href = res.confirmationUrl);
          } else {
            setNote('Не удалось получить ссылку на оплату. Попробуйте чуть позже.');
          }
        } catch (err) {
          const code = err && (err.code || err.error || (err.data && err.data.error));
          if (code === 'yookassa_not_configured') {
            const done = Array.isArray(state.history) ? state.history.length : 0;
            const left = Math.max(0, FREE_TRIAL_WORKOUTS - done);
            setNote(
              left > 0
                ? `Оплата через ЮKassa скоро заработает (заявка на проверке). Пока у тебя ещё ${left} из ${FREE_TRIAL_WORKOUTS} бесплатных тренировок!`
                : 'Оплата через ЮKassa скоро заработает (заявка на проверке). История, достижения и разминка остаются бесплатными.'
            );
          } else {
            setNote((err && err.message) || 'Ошибка при создании платежа. Проверьте интернет и попробуйте снова.');
          }
        } finally {
          paywallCtaBtn.disabled = false;
          paywallCtaBtn.textContent = prevText || selectedPlanCta;
        }
      });
    }

    // При возврате пользователя из браузера после оплаты автоматически обновляем статус подписки
    document.addEventListener('visibilitychange', async () => {
      if (document.visibilityState !== 'visible') return;
      if (!window.RitmApi || typeof window.RitmApi.getBillingStatus !== 'function') return;
      const session = window.RitmApi.getSession ? window.RitmApi.getSession() : null;
      if (!session || !session.accessToken) return;
      try {
        const res = await window.RitmApi.getBillingStatus();
        if (res && res.planId) {
          state.subscription = res;
          saveState();
          updatePaywallState();
        }
      } catch (_) {}
    });

    const paywallTryFreeBtn = byId('btn-paywall-try-free');
    if (paywallTryFreeBtn) {
      paywallTryFreeBtn.addEventListener('click', () => {
        byId('modal-paywall').classList.add('hidden');
      });
    }

    const LEGAL_TEXTS = {
      privacy: {
        title: 'Политика конфиденциальности (152-ФЗ)',
        body: 'Оператор: Гергерт Вадим Андреевич (самозанятый, ИНН 420551632828, email: Stimul-0911@yandex.ru). Персональные данные пользователей «ТВОЙ РИТМ» хранятся на серверах на территории РФ (Москва, Amvera). Мы обрабатываем только имя/ник для обращения, параметры программы тренировок, историю тренировок, замеры и технический идентификатор входа (VK ID или email). Вы можете в любой момент экспортировать данные (JSON) или полностью удалить аккаунт и все данные в разделе «Настройки».'
      },
      terms: {
        title: 'Пользовательское соглашение / Оферта',
        body: 'Исполнитель: Гергерт Вадим Андреевич (самозанятый, ИНН 420551632828, email: Stimul-0911@yandex.ru). Приложение предоставляет доступ к программам домашних тренировок и аналитике. Новым пользователям доступны первые 3 тренировки бесплатно; история тренировок, достижения и разминка всегда бесплатны. Далее доступ возможен по тарифам на экране оплаты (299 ₽/мес, 1 490 ₽/год или 3 490 ₽ навсегда). Чек формируется по 422-ФЗ. По вопросам отмены и возврата: Stimul-0911@yandex.ru (ответ до 10 рабочих дней).'
      },
      medical: {
        title: 'Отказ от медицинской ответственности',
        body: 'Программы «ТВОЙ РИТМ» носят информационно-оздоровительный характер и не являются медицинской услугой. Расчёт калорий и времени ориентировочный. При наличии хронических заболеваний, травм, беременности или болевых ощущений проконсультируйтесь с врачом перед началом занятий. Немедленно прекратите упражнение при острой боли или головокружении. Контакты: Stimul-0911@yandex.ru.'
      }
    };

    const showLegalDoc = (key) => {
      const doc = LEGAL_TEXTS[key];
      if (!doc) return;
      byId('modal-legal-title').textContent = doc.title;
      byId('modal-legal-body').textContent = doc.body;
      byId('modal-legal-info').classList.remove('hidden');
    };
    const privBtn = byId('btn-open-privacy');
    const termsBtn = byId('btn-open-terms');
    const medBtn = byId('btn-open-medical');
    if (privBtn) privBtn.addEventListener('click', () => showLegalDoc('privacy'));
    if (termsBtn) termsBtn.addEventListener('click', () => showLegalDoc('terms'));
    if (medBtn) medBtn.addEventListener('click', () => showLegalDoc('medical'));

    const updateAccountStatusLabel = () => {
      const statusEl = byId('settings-account-status');
      if (!statusEl) return;
      const api = window.RitmApi;
      if (api && api.getSession()) {
        statusEl.textContent = 'Аккаунт подключён · синхронизация с сервером в РФ активна';
      } else if (api && !api.isConfigured()) {
        statusEl.textContent = 'Автономный режим (сервер подключается после запуска Amvera)';
      } else {
        statusEl.textContent = 'Автономный режим (войдите через VK ID для сохранения в облаке)';
      }
    };
    updateAccountStatusLabel();

    const getConsents = () => {
      const p = byId('auth-consent-privacy');
      const t = byId('auth-consent-terms');
      const pWrap = p ? p.closest('.consent-check') : null;
      const tWrap = t ? t.closest('.consent-check') : null;
      if (pWrap) pWrap.classList.remove('consent-error');
      if (tWrap) tWrap.classList.remove('consent-error');
      if (!p || !t || !p.checked || !t.checked) {
        if (p && !p.checked && pWrap) { void pWrap.offsetWidth; pWrap.classList.add('consent-error'); }
        if (t && !t.checked && tWrap) { void tWrap.offsetWidth; tWrap.classList.add('consent-error'); }
        return null;
      }
      return { privacyAccepted: true, termsAccepted: true, medicalAccepted: true };
    };

    const logoutBtn = byId('btn-logout-account');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        if (!window.confirm('Выйти из аккаунта? Локальные данные будут очищены (на сервере всё сохранится).')) return;
        if (window.RitmApi) {
          await window.RitmApi.logout().catch(() => {});
          if (window.RitmApi.clearLocalCaches) window.RitmApi.clearLocalCaches();
        }
        try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
        window.location.reload();
      });
    }

    document.querySelectorAll('[data-open-legal]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        showLegalDoc(btn.dataset.openLegal);
      });
    });

    const toggleAltAuthBtn = byId('btn-toggle-alt-auth');
    const altAuthPanel = byId('auth-alt-panel');
    if (toggleAltAuthBtn && altAuthPanel) {
      toggleAltAuthBtn.addEventListener('click', () => {
        const isHidden = altAuthPanel.classList.toggle('hidden');
        toggleAltAuthBtn.setAttribute('aria-expanded', String(!isHidden));
        toggleAltAuthBtn.textContent = isHidden ? 'Другие варианты входа' : 'Скрыть другие варианты';
      });
    }

    const vkidBtn = byId('btn-vkid-login');
    if (vkidBtn) {
      vkidBtn.addEventListener('click', () => {
        const fb = byId('auth-modal-feedback');
        const consents = getConsents();
        if (!consents) {
          if (fb) fb.textContent = 'Отметьте оба согласия с документами перед входом.';
          return;
        }
        if (!window.RitmApi || !window.RitmApi.isConfigured()) {
          if (fb) fb.textContent = 'Сервер ещё не подключён — приложение продолжает работать офлайн.';
          return;
        }
        showPreloader('Открываем VK ID…');
        window.RitmApi.startVkIdLogin(consents);
      });
    }

    const emailLoginBtn = byId('btn-email-login');
    if (emailLoginBtn) {
      emailLoginBtn.addEventListener('click', async () => {
        const fb = byId('auth-modal-feedback');
        const email = (byId('auth-email-input').value || '').trim();
        const password = byId('auth-password-input').value || '';
        if (!email || !password) {
          if (fb) fb.textContent = 'Введите email и пароль.';
          return;
        }
        if (!window.RitmApi || !window.RitmApi.isConfigured()) {
          if (fb) fb.textContent = 'Сервер ещё не подключён — приложение продолжает работать офлайн.';
          return;
        }
        const res = await window.RitmApi.loginWithEmail(email, password);
        if (res.ok) {
          byId('modal-auth').classList.add('hidden');
          updateAccountStatusLabel();
          initBackendSync();
        } else if (fb) {
          fb.textContent = res.message || 'Не удалось войти.';
        }
      });
    }

    const emailRegBtn = byId('btn-email-register');
    if (emailRegBtn) {
      emailRegBtn.addEventListener('click', async () => {
        const fb = byId('auth-modal-feedback');
        const consents = getConsents();
        if (!consents) {
          if (fb) fb.textContent = 'Отметьте оба согласия с документами перед регистрацией.';
          return;
        }
        const email = (byId('auth-email-input').value || '').trim();
        const password = byId('auth-password-input').value || '';
        if (!email || password.length < 8) {
          if (fb) fb.textContent = 'Укажите email и пароль не короче 8 символов.';
          return;
        }
        if (!window.RitmApi || !window.RitmApi.isConfigured()) {
          if (fb) fb.textContent = 'Сервер ещё не подключён — приложение продолжает работать офлайн.';
          return;
        }
        const res = await window.RitmApi.registerWithEmail(email, password, profile.userName || 'Атлет', consents);
        if (res.ok) {
          byId('modal-auth').classList.add('hidden');
          updateAccountStatusLabel();
          initBackendSync();
        } else if (fb) {
          fb.textContent = res.message || 'Не удалось зарегистрироваться.';
        }
      });
    }

    const openDelBtn = byId('btn-open-delete-account');
    if (openDelBtn) {
      openDelBtn.addEventListener('click', () => {
        byId('modal-delete-account').classList.remove('hidden');
      });
    }

    const confirmDelBtn = byId('btn-confirm-delete-account');
    if (confirmDelBtn) {
      confirmDelBtn.addEventListener('click', async () => {
        if (window.RitmApi && window.RitmApi.isConfigured() && window.RitmApi.getSession()) {
          const res = await window.RitmApi.deleteAccount();
          if (!res || !res.ok) {
            window.alert('Не удалось подтвердить удаление на сервере. Проверьте интернет и попробуйте снова.');
            return;
          }
        } else if (window.RitmApi) {
          window.RitmApi.saveSession(null);
          if (window.RitmApi.clearLocalCaches) window.RitmApi.clearLocalCaches();
        }
        try {
          localStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem('tvoy_ritm_recent_finish_phrases_v1');
        } catch (_) {}
        byId('modal-delete-account').classList.add('hidden');
        window.location.reload();
      });
    }

    window.addEventListener('vkAuthCallback', (e) => {
      if (e && e.detail) handleVkCallback(e.detail);
    });

    window.addEventListener('focus', () => {
      handleVkCallback();
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) handleVkCallback();
    });

    window.addEventListener('online', () => {
      if (apiClient && apiClient.isConfigured() && apiClient.getSession()) {
        apiClient.flushSyncQueue().catch(() => {});
      }
    });

    // КАСТОМНАЯ «ЛЮБИМАЯ ВКУСНЯШКА» + 100 ИКОНОК (онбординг + настройки)
    const GUILTY_100_EMOJIS = [
      '🍰','🎂','🧁','🥧','🍮','🍩','🍪','🍫','🍬','🍭',
      '🍯','🥐','🥨','🥖','🍞','🥞','🧇','🥯','🧈','🧀',
      '🍕','🍔','🍟','🌭','🥪','🌮','🌯','🥙','🧆','🥟',
      '🍜','🍝','🍛','🍣','🍱','🍚','🍙','🍘','🍢','🍤',
      '🍦','🍧','🍨','🍿','🥜','🌰','🍓','🍒','🍑','🥭',
      '🍍','🍌','🍎','🍏','🍐','🍊','🍋','🍉','🍇','🫐',
      '🥝','🍈','🥥','🥑','🍅','🥕','🌽','🥦','🥗','🍳',
      '🥓','🥩','🍗','🍖','🦴','🌭','🍔','🍟','🍕','🥪',
      '☕','🍵','🧋','🥤','🧃','🥛','🍼','🍫','🍺','🍷',
      '🍸','🍹','🥂','🍾','🧊','🥄','🍽','🔥','⭐','💚'
    ];
    // Убеждаемся, что ровно 100 иконок без повторов в видимом списке
    const GUILTY_EMOJIS_UNIQUE = Array.from(new Set([
      ...GUILTY_100_EMOJIS,
      '🥧','🍰','🧇','🥞','🍇','🍓','🍒','🍊','🍋','🍌','🍍','🥭','🍎','🍐','🍑','🍈','🥝','🍅','🥥','🍆',
      '🥔','🥒','🥬','🌶','🫑','🧄','🧅','🍄','🥐','🍞','🥖','🫓','🥨','🥯','🧀','🥚','🍳','🧈','🥞','🧇',
      '🥓','🥩','🍗','🍖','🌭','🍔','🍟','🍕','🥪','🥙','🧆','🌮','🌯','🫔','🥗','🥘','🫕','🥫','🍝','🍜',
      '🍲','🍛','🍣','🍱','🥟','🦪','🍤','🍙','🍚','🍘','🍥','🥠','🥮','🍢','🍡','🍧','🍨','🍦','🧁','🎂',
      '🍰','🍮','🍭','🍬','🍫','🍿','🍩','🍪','🌰','🥜','🍯','🥛','☕','🫖','🍵','🧃','🥤','🧋','🍶','🍺',
      '🥂','🍷','🥃','🍸','🍹','🧉','🍾','🧊','🍓','🍑'
    ])).slice(0, 100);
    const GUILTY_PRESET_LIST = [
      { id: 'cake', emoji: '🍰', name: 'Кусок торта', kcalPerUnit: 400, unitGenitive: 'куска торта' },
      { id: 'coffee', emoji: '☕', name: 'Кофе с десертом', kcalPerUnit: 250, unitGenitive: 'кофе с десертом' },
      { id: 'pizza', emoji: '🍕', name: 'Кусок пиццы', kcalPerUnit: 300, unitGenitive: 'куска пиццы' },
      { id: 'burger', emoji: '🍔', name: 'Бургер', kcalPerUnit: 500, unitGenitive: 'бургера' },
      { id: 'chocolate', emoji: '🍫', name: 'Плитка шоколада', kcalPerUnit: 540, unitGenitive: 'плитки шоколада' },
      { id: 'donut', emoji: '🍩', name: 'Пончик', kcalPerUnit: 280, unitGenitive: 'пончика' },
      { id: 'icecream', emoji: '🍦', name: 'Мороженое', kcalPerUnit: 220, unitGenitive: 'порции мороженого' },
      { id: 'sushi', emoji: '🍣', name: 'Порция роллов', kcalPerUnit: 380, unitGenitive: 'порции роллов' }
    ];
    let selectedCustomEmoji = (profile.guiltyPleasure && profile.guiltyPleasure.emoji) || '🍰';

    const updateGuiltyPreviews = () => {
      const gp = (state.userProfile && state.userProfile.guiltyPleasure) || profile.guiltyPleasure || GUILTY_PRESET_LIST[0];
      const onbPrev = byId('onb-guilty-preview');
      const setPrev = byId('settings-guilty-preview');
      if (onbPrev) onbPrev.textContent = `${gp.emoji || '🍰'} ${gp.name || 'Вкусняшка'} · ${gp.kcalPerUnit || 300} ккал`;
      if (setPrev) setPrev.textContent = `${gp.emoji || '🍰'} ${gp.kcalPerUnit || 300} ккал`;
    };
    updateGuiltyPreviews();

    const applyGuiltyChoice = async (gpObj) => {
      profile.guiltyPleasure = { ...gpObj };
      state.userProfile = { ...(state.userProfile || {}), guiltyPleasure: { ...gpObj } };
      updateGuiltyPreviews();
      const modal = byId('modal-guilty-picker');
      if (modal) modal.classList.add('hidden');
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
      renderAll();
      if (window.RitmApi && window.RitmApi.isConfigured() && window.RitmApi.getSession()) {
        window.RitmApi.patchProfile({ guiltyPleasure: profile.guiltyPleasure }).catch(() => {});
      }
    };

    const renderGuiltyPicker = () => {
      const presetsBox = byId('guilty-presets-panel');
      const emojiGrid = byId('guilty-emoji-grid');
      const curGp = (state.userProfile && state.userProfile.guiltyPleasure) || profile.guiltyPleasure || GUILTY_PRESET_LIST[0];
      if (presetsBox) {
        presetsBox.innerHTML = '';
        GUILTY_PRESET_LIST.forEach((p) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `guilty-preset-btn${curGp.name === p.name ? ' active' : ''}`;
          btn.innerHTML = `<span>${p.emoji} ${p.name}</span><span class="guilty-preset-kcal">${p.kcalPerUnit} ккал</span>`;
          btn.addEventListener('click', () => applyGuiltyChoice(p));
          presetsBox.appendChild(btn);
        });
      }
      if (emojiGrid && emojiGrid.children.length === 0) {
        GUILTY_EMOJIS_UNIQUE.forEach((em) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = `guilty-emoji-btn${em === selectedCustomEmoji ? ' active' : ''}`;
          b.textContent = em;
          b.addEventListener('click', () => {
            selectedCustomEmoji = em;
            const prev = byId('guilty-selected-emoji');
            if (prev) prev.textContent = em;
            emojiGrid.querySelectorAll('.guilty-emoji-btn').forEach((x) => x.classList.toggle('active', x.textContent === em));
          });
          emojiGrid.appendChild(b);
        });
      }
      const nameInp = byId('inp-guilty-name');
      const kcalInp = byId('inp-guilty-kcal');
      const emPrev = byId('guilty-selected-emoji');
      if (nameInp && !nameInp.value && curGp.name) nameInp.value = curGp.name;
      if (kcalInp && !kcalInp.value && curGp.kcalPerUnit) kcalInp.value = String(curGp.kcalPerUnit);
      if (emPrev) emPrev.textContent = selectedCustomEmoji;
    };

    const openGuiltyPicker = () => {
      renderGuiltyPicker();
      const modal = byId('modal-guilty-picker');
      if (modal) modal.classList.remove('hidden');
    };
    const onbGuiltyBtn = byId('btn-onb-pick-guilty');
    const setGuiltyBtn = byId('btn-settings-pick-guilty');
    if (onbGuiltyBtn) onbGuiltyBtn.addEventListener('click', openGuiltyPicker);
    if (setGuiltyBtn) setGuiltyBtn.addEventListener('click', openGuiltyPicker);

    document.querySelectorAll('#guilty-mode-tabs .seg-btn').forEach((tab) => {
      tab.addEventListener('click', () => {
        const mode = tab.dataset.guiltyTab;
        document.querySelectorAll('#guilty-mode-tabs .seg-btn').forEach((t) => t.classList.toggle('active', t === tab));
        const pPanel = byId('guilty-presets-panel');
        const cPanel = byId('guilty-custom-panel');
        if (pPanel) pPanel.classList.toggle('hidden', mode !== 'presets');
        if (cPanel) cPanel.classList.toggle('hidden', mode !== 'custom');
      });
    });

    const saveCustomGuiltyBtn = byId('btn-save-custom-guilty');
    if (saveCustomGuiltyBtn) {
      saveCustomGuiltyBtn.addEventListener('click', () => {
        const name = (byId('inp-guilty-name')?.value || '').trim();
        const kcal = Number(byId('inp-guilty-kcal')?.value || 0);
        const fb = byId('guilty-custom-feedback');
        if (!name || name.length < 2) {
          if (fb) fb.textContent = 'Введите название вкусняшки (хотя бы 2 буквы).';
          return;
        }
        if (!Number.isFinite(kcal) || kcal < 10 || kcal > 5000) {
          if (fb) fb.textContent = 'Укажите калорийность от 10 до 5000 ккал.';
          return;
        }
        if (fb) fb.textContent = '';
        applyGuiltyChoice({
          emoji: selectedCustomEmoji || '🍰',
          name: name.slice(0, 40),
          kcalPerUnit: Math.round(kcal),
          unitGenitive: name.slice(0, 40).toLowerCase()
        });
      });
    }

    // БЫСТРОЕ РЕДАКТИРОВАНИЕ ИНВЕНТАРЯ И ФИЛЬТРА ДВИЖЕНИЙ В НАСТРОЙКАХ
    const quickGearBtn = byId('btn-settings-quick-gear');
    const quickGearModal = byId('modal-quick-gear');
    const saveQuickGearBtn = byId('btn-save-quick-gear');
    if (quickGearBtn && quickGearModal) {
      quickGearBtn.addEventListener('click', () => {
        const curInv = new Set(Array.isArray(profile.inventory) && profile.inventory.length ? profile.inventory : ['bodyweight']);
        quickGearModal.querySelectorAll('#quick-inventory-selector .onb-chip').forEach((chip) => {
          chip.classList.toggle('active', curInv.has(chip.dataset.gear));
        });
        const curContra = new Set(Array.isArray(profile.contraindications) ? profile.contraindications.filter((x) => x && x !== 'none') : []);
        quickGearModal.querySelectorAll('#quick-contra-selector .onb-chip').forEach((chip) => {
          const id = chip.dataset.contra;
          chip.classList.toggle('active', id === 'none' ? curContra.size === 0 : curContra.has(id));
        });
        quickGearModal.classList.remove('hidden');
      });

      quickGearModal.addEventListener('click', (e) => {
        const invChip = e.target.closest('#quick-inventory-selector .onb-chip');
        if (invChip) {
          invChip.classList.toggle('active');
          const activeCount = quickGearModal.querySelectorAll('#quick-inventory-selector .onb-chip.active').length;
          if (activeCount === 0) invChip.classList.add('active');
          return;
        }
        const contraChip = e.target.closest('#quick-contra-selector .onb-chip');
        if (contraChip) {
          const id = contraChip.dataset.contra;
          if (id === 'none') {
            quickGearModal.querySelectorAll('#quick-contra-selector .onb-chip').forEach((c) => c.classList.toggle('active', c.dataset.contra === 'none'));
          } else {
            contraChip.classList.toggle('active');
            const noneBtn = quickGearModal.querySelector('#quick-contra-selector .onb-chip[data-contra="none"]');
            const anyOther = quickGearModal.querySelectorAll('#quick-contra-selector .onb-chip.active:not([data-contra="none"])').length > 0;
            if (noneBtn) noneBtn.classList.toggle('active', !anyOther);
          }
        }
      });
    }
    if (saveQuickGearBtn && quickGearModal) {
      saveQuickGearBtn.addEventListener('click', async () => {
        const nextInv = Array.from(quickGearModal.querySelectorAll('#quick-inventory-selector .onb-chip.active')).map((c) => c.dataset.gear).filter(Boolean);
        const nextContra = Array.from(quickGearModal.querySelectorAll('#quick-contra-selector .onb-chip.active'))
          .map((c) => c.dataset.contra)
          .filter((x) => x && x !== 'none');
        profile.inventory = nextInv.length > 0 ? nextInv : ['bodyweight'];
        profile.contraindications = nextContra;
        state.userProfile = {
          ...(state.userProfile || {}),
          inventory: profile.inventory.slice(),
          contraindications: nextContra.slice()
        };
        quickGearModal.classList.add('hidden');
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
        renderAll();
        if (window.RitmApi && window.RitmApi.isConfigured() && window.RitmApi.getSession()) {
          window.RitmApi.patchProfile({
            inventory: profile.inventory,
            excludedModes: nextContra
          }).catch(() => {});
        }
        setFeedback('Инвентарь и фильтр движений обновлены — тренировка пересобрана.');
      });
    }

    try {
      renderAll();
    } finally {
      hidePreloader();
    }
    initBackendSync();
  }

  document.addEventListener('DOMContentLoaded', init);
})();