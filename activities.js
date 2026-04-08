// Данные активностей — The Company Words Keep
const activities = [

// ─── CHAPTER 1: In the Beginning ─────────────────────────────

{
  id: 1,
  title: "A First Lesson",
  tagline: "Начало с нуля — уже с чанками",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner"],
  durationKey: "short",
  durationLabel: "~15 минут",
  purpose: "Учащихся с первого урока приучают использовать естественные лексические чанки (эллипсис, краткие формы) вместо полных грамматических предложений.",
  procedure: [
    "Спросите нескольких учеников: «What's your name?» — продолжайте, пока все не поймут.",
    "Поощряйте краткие ответы: просто имя — Paul, Hania — а не «I'm Paul».",
    "Практикуйте «And you?» и «You?» до хорошего интонационного контроля.",
    "Дайте каждому чистый лист — задача: записать имена всех в группе, используя выученные вопросы.",
    "Все ходят по классу, вы тоже участвуете.",
    "Наблюдайте: если после первых пар ученики всё ещё говорят полную форму, мягко переключайте на «And you?» или «You?»",
    "По окончании — запишите на доске: «What's your name?» и «And you?»"
  ],
  examples: [
    "What's your name? → просто имя",
    "And you? / You? → в роли вопроса",
    "Yeah, grandma's house. (без глагола — полноценный ответ)"
  ],
  possibilities: "Подходит для любого уровня как icebreaker. Сравните с родным языком: «Как это звучит по-русски?» Обсудите, что устная и письменная речь — это разные жанры.",
  tags: ["эллипсис", "устная речь", "первый урок", "уверенность"]
},

{
  id: 2,
  title: "Real Classroom Routines",
  tagline: "Превратите Can I ask you something? в привычку",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner"],
  durationKey: "short",
  durationLabel: "~10 минут",
  purpose: "Показать важность метаязыка и создать игровой, но ненасильственный метод коррекции: ученики учатся задавать вопросы по-настоящему.",
  procedure: [
    "Ждите, пока ученик скажет «I have a question».",
    "Объясните (на родном языке, если нужно): это технически верно, но звучит слишком прямолинейно для реального английского.",
    "Напишите на доске: «Can I just ask you something?»",
    "Попросите ученика начать заново с правильной фразой.",
    "При необходимости — быстрый дриллинг.",
    "Когда произношение приемлемо, ответьте: «Of course» — и продолжайте урок.",
    "Впредь каждый раз, когда ученик задаёт вопрос «в лоб» — не отвечайте, пока не услышите правильный чанк."
  ],
  examples: [
    "Can I just ask you something? → «Of course»",
    "Don't take him seriously (vs. «Don't take seriously what he says»)"
  ],
  possibilities: "Этот приём можно использовать как стандартную технику обратной связи. Когда ученик говорит «неестественно» — попросите переформулировать в более вероятный чанк.",
  tags: ["рутина", "коррекция", "метаязык", "устная речь"]
},

{
  id: 3,
  title: "Chunks in Your Head",
  tagline: "Сколько чанков уже сидит в голове?",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "~15 минут",
  purpose: "Поднять осознанность: у учеников уже есть чанки в голове на разных уровнях. Показать, что чанк может быть от одного до семи слов.",
  procedure: [
    "Принесите строительные кубики или блоки разного размера.",
    "Приведите несколько примеров чанков — каждый раз ставьте блок на стол (чем длиннее чанк, тем больше блок).",
    "Когда у вас 5–6 примеров — укажите на блок и попросите учеников повторить чанк.",
    "Уберите со стола всё. Теперь ученики сами предлагают слова и чанки, вы обозначаете их блоками нужного размера.",
    "Собирайте группами по 5–6, затем повторяйте. Останавливайтесь на ~20 чанках.",
    "Обсудите: чанк может быть одним словом, двумя — и до семи."
  ],
  examples: [
    "Hello (1 слово) → Nice to meet you (4 слова) → How do you do? (4 слова) → I don't know what to say (6 слов)"
  ],
  possibilities: "Можно сначала сделать на родном языке, затем — на английском. Хорошо показывает концепцию переноса навыка из L1.",
  tags: ["осознанность", "длина чанков", "кинестетика"]
},

{
  id: 4,
  title: "Answers to Questions",
  tagline: "Реальные ответы не совпадают с учебником",
  chapter: "Глава 1: Learner Awareness",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Показать, что «неполнота» в речи нормальна: ответы — это чанки, а не зеркало вопроса. Ученики видят длину чанков в реальной речи.",
  procedure: [
    "Попросите учеников снова и снова задавать вам один вопрос: «When were you born?»",
    "Каждый раз давайте ДРУГОЙ (но правдивый) ответ — записывайте на доске: on the 21st, in February, last century...",
    "Обратите внимание: ответы — это чанки, а не полные предложения.",
    "Затем: пусть ученики ходят по классу с вопросом «Where do you live?» — каждый раз новый ответ, записанный на листке.",
    "Соберите ответы на доске: от однословных к длинным."
  ],
  examples: [
    "on the 21st / on a Monday / in the morning / in the fifties / I am not telling you",
    "Madrid / in Spain / in a flat / on the top floor / near the centre of town"
  ],
  possibilities: "Повторите с другими вопросами: Who is she? How old are you? Who is your best friend? Или привязать к грамматике — вопросы в Present Continuous.",
  tags: ["длина ответа", "аутентичность", "разговорная речь"]
},

{
  id: 5,
  title: "'Brain Sludge'",
  tagline: "Играем с клише из нашей памяти",
  chapter: "Глава 1: Learner Awareness",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Показать, что устойчивые выражения (клише) хранятся в мозге даже не осознанно. Поработать с интонацией через диалог из цитат.",
  procedure: [
    "Напишите широко известную цитату: «All you need is love» или «To be or not to be».",
    "Попросите учеников выкрикивать похожие фразы из фильмов, книг, песен. Записывайте на доске.",
    "Остановитесь на 12–20 примерах.",
    "В группах по 4–6: составить диалог, включив как минимум 6 из выписанных клише.",
    "Разрешается использовать другой язык для связки, но 6 клише — обязательно.",
    "10–15 минут на подготовку и репетицию, затем каждая группа представляет диалог."
  ],
  examples: [
    "Frankly, my dear, I don't give a damn.",
    "Hasta la vista, baby.",
    "It was the best of times, it was the worst of times.",
    "Once upon a time..."
  ],
  possibilities: "После — ученики могут укорачивать или удлинять чанки. Это классическое упражнение из курсбука All's Well.",
  tags: ["клише", "интонация", "творчество", "B2-C1"]
},

{
  id: 6,
  title: "How Many Words?",
  tagline: "Слушаем — и считаем слова в чанке",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Сформировать навык замечать чанки при слушании/чтении — и осознать, что они бывают разной длины.",
  procedure: [
    "Каждый складывает лист A4 трижды — получается 8 колонок.",
    "Слушают (или читают) текст — записывают замеченные чанки: каждое слово в отдельной колонке.",
    "Обмен результатами, обсуждение.",
    "Идеально для коротких видео — например, Creature Comforts."
  ],
  examples: [
    "well / looked after / make yourself comfortable / don't get bored / get out"
  ],
  possibilities: "На экзаменах gap-fill — нужно замечать контекст вокруг пропуска. Этот навык напрямую готовит к таким заданиям. Также: попросить самостоятельно перечитать дома.",
  tags: ["слушание", "чтение", "длина чанков", "экзамены"]
},

{
  id: 7,
  title: "International Words",
  tagline: "Они уже знают больше, чем думают",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "С первых уроков показать: из слов, которые ученики уже знают, можно строить чанки. Это придаёт уверенность и сразу вводит принцип чанкования.",
  procedure: [
    "Запишите ~20 интернациональных слов на доске (или сначала мозговой штурм).",
    "Пример: taxi, computer, hamburger, football, pizza, cinema, restaurant...",
    "Покажите расширение: tennis → play tennis / tennis match / tennis player",
    "В парах: расширить как можно больше слов из списка.",
    "Проверка и запись на доске."
  ],
  examples: [
    "taxi → yellow taxis / taxi driver / take a taxi",
    "computer → computer game / laptop computer / computer science",
    "football → play football / football match / football player"
  ],
  possibilities: "С этого урока — правило: в тетради только чанки, а не одиночные слова. Также: попросить «сокращать» — phone вместо telephone, burger вместо hamburger.",
  tags: ["словарный запас", "уверенность", "beginner", "первые уроки"]
},

{
  id: 8,
  title: "One-Word Conversations",
  tagline: "Целый разговор — и ни слова лишнего",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Показать, что одно слово — тоже чанк. Развить интонацию, понять лексическую плотность устной речи.",
  procedure: [
    "Объясните: каждая реплика диалога — строго одно слово.",
    "В парах: написать диалог из одних слов.",
    "Зачитать вслух — важна интонация.",
    "Пример из литературы (James Saunders «After Liverpool»): Hey! / Hm? / Catch! / Thanks. / Eat! / Catch. / Thanks. / Eat."
  ],
  examples: [
    "— I... / — No. / — Mm. / — Please. / — Oh. / — Yes? / — Well. / — Thanks."
  ],
  possibilities: "Вместо выступлений перед классом — ученики ходят по кругу и читают диалоги парами. Это даёт больше практики интонации.",
  tags: ["интонация", "слово-чанк", "устная речь", "beginner"]
},

{
  id: 9,
  title: "Three or Five... or More",
  tagline: "No, no, no — сколько смыслов в повторении?",
  chapter: "Глава 1: Learner Awareness",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Изучить повторение как риторический приём. Показать: нечётные числа предпочтительны в устной речи. Работать с интонацией и смыслом.",
  procedure: [
    "Напишите на доске: No / No, no / No, no, no / No, no, no, no, no / и т.д.",
    "Попросите прочитать. Как меняется смысл?",
    "Дайте односложные слова: well, wait, right, yeah, stop, mad, sure, please.",
    "В парах: эксперименты — сколько раз можно повторить? Как меняется интонация и смысл?",
    "Мини-разговоры: Wait! Wait! Wait! / Yeah, yeah, yeah."
  ],
  examples: [
    "No, no, no → категоричный отказ",
    "Well, well, well → удивление / сарказм",
    "Please. Please. Please. → мольба"
  ],
  possibilities: "Вариант: в кругу — учитель идёт к ученику, тот должен сказать Well, well, well до того, как учитель дойдёт. Постепенно усложнять — больше слов в цепочке.",
  tags: ["повторение", "интонация", "риторика", "устная речь"]
},

{
  id: 10,
  title: "Listening for Chunks",
  tagline: "Слушаем песню — ловим чанки",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "long",
  durationLabel: "30–45 минут",
  purpose: "Научить замечать чанки при прослушивании аутентичного текста, включая неформальные и «разговорные» соединения слов.",
  procedure: [
    "Объявите: сейчас будем слушать песню и записывать выражения, которые услышим.",
    "Первое прослушивание: записывают приблизительно — правописание не важно.",
    "Обсуждение и запись на доске.",
    "Второе прослушивание: добавить новые, отметить уже знакомые.",
    "Третье прослушивание: ещё больше чанков.",
    "Раздать текст — ученики находят свои чанки и обводят.",
    "Какие новые чанки стоит запомнить?"
  ],
  examples: [
    "omigod (oh my god), woudja (would you), gonna (going to), kinda (kind of)"
  ],
  possibilities: "Вместо песни: видео диалог или короткий документальный фрагмент. Одноминутный выпуск новостей BBC — идеально.",
  tags: ["аудирование", "песня", "аутентичность", "все уровни"]
},

{
  id: 11,
  title: "Reading for Chunks",
  tagline: "Найди слово, которое НЕ является частью чанка",
  chapter: "Глава 1: Learner Awareness",
  levels: ["intermediate", "advanced"],
  durationKey: "long",
  durationLabel: "30–45 минут",
  purpose: "Показать: в любом тексте почти каждое слово входит в чанк. Ученики переходят от «выделения чанков» к «поиску слов вне чанков».",
  procedure: [
    "Раздайте текст (из курсбука или аутентичный).",
    "Задание: найти любое слово, которое НЕ является частью чанка.",
    "Несколько минут самостоятельной работы, затем — обсуждение.",
    "Когда ученик предлагает «одиночное» слово — кто-то из группы, как правило, найдёт чанк с ним.",
    "Вывод: почти каждое слово имеет партнёров → пишем в тетрадь только чанками."
  ],
  examples: [
    "Слово «in» одиноко? Нет: in the morning / come in / believe in / in addition to...",
    "Слово «great» одиноко? Нет: great idea / great deal / that's great / of great importance..."
  ],
  possibilities: "Повтор с другим текстом — ученики проверяют сомнительные слова в корпусном словаре (Macmillan). Сравнить список слов в конце учебника — одиночные слова или чанки?",
  tags: ["чтение", "осознанность", "словарь", "B1-C1"]
},

{
  id: 12,
  title: "Pass the Chunk",
  tagline: "Цепочка чанков — передаём по кругу",
  chapter: "Глава 1: Learner Awareness",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "10–15 минут",
  purpose: "Показать, что одно слово из чанка — это ключ к следующему чанку. Активизировать словарный запас и построить ассоциативные цепочки.",
  procedure: [
    "Ученики стоят в кругу.",
    "Первый произносит чанк: my mother's cat.",
    "Следующий берёт любое слово из предыдущего чанка и говорит новый чанк: cats and dogs.",
    "Продолжают по кругу.",
    "Ошибка или «ступор» → выбывание (опционально)."
  ],
  examples: [
    "at home → home alone → home sweet home → short and sweet → sweet sixteen → sweet and sour"
  ],
  possibilities: "Письменный вариант: по кругу передают листок — каждый добавляет чанк. В конце — лист возвращается к первому автору. Можно повесить результаты на стену.",
  tags: ["словарный запас", "ассоциации", "игра", "активизация"]
},

{
  id: 13,
  title: "Chunking Around a Word",
  tagline: "Всё о цвете — и это только начало",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20 минут",
  purpose: "Показать: вокруг любого ключевого слова можно собрать целую коллекцию чанков. Работаем с цветами как архетипом.",
  procedure: [
    "Разделите класс на группы по 4–5, каждой — воздушный шар.",
    "Держат шар в воздухе — называют цвета на английском (каждый раз новый).",
    "Стоп — добавьте слова к одному цвету: dark blue, navy blue, light blue...",
    "Смена цвета.",
    "Итог на доске: все найденные чанки."
  ],
  examples: [
    "blue joke / deep blue / black and blue / faded blue / blue moon / blue movie / the blues / feel blue"
  ],
  possibilities: "Работает с любым набором слов: животные, части тела, еда. На высоком уровне: обменяться списками и расширить чужие чанки.",
  tags: ["словарные сети", "игра", "активизация", "цвета"]
},

{
  id: 14,
  title: "Nice and Easy",
  tagline: "Бинамиалы — самый частый вид идиом",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Познакомить с бинамиалами (необратимыми фиксированными выражениями с 'and') — самой распространённой формой идиом в английском.",
  procedure: [
    "Мозговой штурм: любимые еда и напитки на доске.",
    "Рамка: «nice and...» — дайте пример: coffee → nice and hot / nice and strong.",
    "В группах: придумать «nice and + прилагательное» для остальных слов.",
    "Мини-диалоги в парах: — How's your coffee? — Mmm... nice and strong."
  ],
  examples: [
    "nice and cold / nice and tasty / bed and breakfast / hide and seek / now or never / naughty but nice",
    "wine, women and song / cool, calm and collected (тринамиалы)"
  ],
  possibilities: "Ищите в Википедии «Siamese twins (linguistics)» — огромные списки. Составить matching exercise: boys and... / Mr and... / ladies and...",
  tags: ["бинамиалы", "идиомы", "фиксированные выражения", "beginner"]
},

{
  id: 15,
  title: "Chunking Around a Theme",
  tagline: "«Почти десять» — вагуэнесс в реальном времени",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "Научить выражать время «неточно» — так, как это делают носители. Ввести концепцию vagueness (неопределённости) в разговорной речи.",
  procedure: [
    "Напишите на доске набор слов: past, to, a, at, almost, nearly, quarter, half, just gone, about, one-twelve, five-twenty-five...",
    "Попросите составить «временные» чанки только из этих слов.",
    "Запишите варианты: half past two / just gone five past six / almost ten / about a quarter to five",
    "Персонализация: I get up at half past seven."
  ],
  examples: [
    "just gone ten past four",
    "almost a quarter to five",
    "about half past eight"
  ],
  possibilities: "Тест: напишите числа (4:08) — ученики вербализуют: «almost ten past four». Повторить с другими темами: шоппинг, путешествия, классные выражения.",
  tags: ["время", "вагуэнесс", "аутентичная речь", "beginner"]
},

{
  id: 16,
  title: "Chunks in the Picture",
  tagline: "Картинки — отправная точка для чанков",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Экспериментировать с чанками, замечать порядок слов; подготовка к говорению и письму. Создание мини-корпуса класса.",
  procedure: [
    "Разложите фото/картинки на столах — одна на пару.",
    "Каждый получает 10 слайпов. Ходим от картинки к картинке — записываем одиночные слова на слайпы (red, woman, big).",
    "Когда слайпы кончились — снова обходим и добавляем ОДНО слово к каждому: red hair, young woman.",
    "Следующий обход — добавить ещё одно слово: big red car (порядок важен).",
    "Итоговое обсуждение."
  ],
  examples: [
    "red → red hair → long red hair",
    "car → big car → big red car (не red big car!)"
  ],
  possibilities: "Продолжение: написать или рассказать о картинке, используя найденные чанки.",
  tags: ["порядок слов", "картинки", "словарный запас", "beginner"]
},

{
  id: 17,
  title: "Get This!",
  tagline: "Глагол get — и сколько у него масок",
  chapter: "Глава 1: Learner Awareness",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Тренировать просмотр текста в поиске делексикализованных глаголов (get, make, take, do) и строить простой корпус из учебника.",
  procedure: [
    "Разделите класс на группы, каждой — один глагол (make, get, take, do, come, set, have).",
    "Ищут в последних пройденных юнитах учебника 5–8 чанков с этим глаголом.",
    "Лист: слева — чанки на английском, справа — перевод на родной язык.",
    "Листы передаются группам — видна только правая (переводная) сторона. Нужно угадать глагол.",
    "Проверка."
  ],
  examples: [
    "get tired / get angry / get out / get married / get bored / get promoted"
  ],
  possibilities: "Вместо делексикализованных глаголов — предлоги или существительные. Это хорошая подготовка к созданию корпуса.",
  tags: ["делексикализация", "корпус", "глаголы", "B1-C1"]
},

{
  id: 18,
  title: "Be a Sport",
  tagline: "Что хранит современный словарь?",
  chapter: "Глава 1: Learner Awareness",
  levels: ["intermediate", "advanced"],
  durationKey: "long",
  durationLabel: "40–45 минут",
  purpose: "Показать разницу между старыми и корпусными словарями. Убедить использовать современные — они дают чанки и контекст.",
  procedure: [
    "Выберите простое слово — когнат в родном языке ученика. Например: sport.",
    "В тройках: запишите все значения и чанки, которые знаете.",
    "Запись на доске: группируйте схожие.",
    "Раздайте словари (старые и корпусные) — исследуйте слово.",
    "Добавьте находки к уже написанным.",
    "Обсудите: какой словарь лучше показывает чанки и контекст?"
  ],
  examples: [
    "to make sport of (смеяться над) / a good sport / spoilsport / sports car / sporting chance"
  ],
  possibilities: "Разные группы — разные слова → обмен результатами, плакаты. Заодно: ввести термины corpus, concordance, word partnership.",
  tags: ["словари", "корпус", "осознанность", "B1-C2"]
},

{
  id: 19,
  title: "Urban Dictionary Online",
  tagline: "Подростки против традиционных словарей",
  chapter: "Глава 1: Learner Awareness",
  levels: ["intermediate", "advanced"],
  durationKey: "extended",
  durationLabel: "2 урока (20+20 мин + дз)",
  purpose: "Сравнить регистры: традиционный словарь vs. вики-словарь от подростков. Работа с цветами как темой, исследование в интернете.",
  procedure: [
    "Урок 1: ученики выбирают любимый цвет (карточки), обсуждают в группе ассоциации и значения в своём языке.",
    "Домашнее задание: половина — исследует цвет в urbandictionary.com; другая — в корпусном словаре. Нужно принести 2–3 чанка.",
    "Урок 2: пары сравнивают результаты, затем — в больших группах.",
    "Обсуждение: как отличается взгляд на одно слово в разных словарях?"
  ],
  examples: [
    "green (обычный словарь): green thumb, green with envy, give the green light",
    "green (Urban Dictionary): совсем другой контекст, сленг"
  ],
  possibilities: "Urbandictionary содержит откровенный контент — предупредите или адаптируйте для нужного возраста.",
  tags: ["интернет", "регистр", "словари", "подростки", "B1-C1"]
},

{
  id: 20,
  title: "Translate That!",
  tagline: "«That» — и 16 разных значений",
  chapter: "Глава 1: Learner Awareness",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Изучить деиксис (указательные слова) через перевод. Показать: «that» в чанках почти никогда не переводится буквально.",
  procedure: [
    "Диктуйте чанки с «that» один за одним — ученики переводят на родной язык как можно естественнее:",
    "Thank you for that / This and that / How about that / It's not that... / It's that simple / That's just it...",
    "В тройках: сравните переводы.",
    "Вопрос: сколько раз прямой перевод слова «that» оказался лучшим?"
  ],
  examples: [
    "That's the thing. / That's that. / That's it, then. / Not that again.",
    "There's something in that. / It's as simple as that."
  ],
  possibilities: "Работает в одноязычных и многоязычных группах. Можно сравнить переводы разных языков. Вариант с «it» или «this».",
  tags: ["деиксис", "перевод", "фиксированные выражения", "B2-C1"]
},

{
  id: 21,
  title: "Bilingual Dictionaries Online",
  tagline: "Не просто перевод слова — перевод чанка",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "long",
  durationLabel: "35–40 минут",
  purpose: "Научить использовать онлайн двуязычные словари эффективно — замечая и выбирая чанки, а не просто переводить одиночные слова.",
  procedure: [
    "Разделите на группы — каждой даётся слово на родном языке (дом, время, жизнь...).",
    "Ищут в выбранном онлайн-словаре. Записывают чанки с этим словом на листе A4.",
    "Передают лист следующей группе — только переводная сторона видна. Те переводят обратно на английский.",
    "Обсудите: чанк переводится чанком или одним словом?"
  ],
  examples: [
    "dom (польск.) → house/home: the White House / go home / there's no place like home / old people's home"
  ],
  possibilities: "Ученики могут продолжать расширять список в интернете — новые группы добавляют чанки на следующем круге.",
  tags: ["двуязычный словарь", "перевод", "онлайн", "все уровни"]
},

{
  id: 22,
  title: "Vocabulary Lists",
  tagline: "Список слов → список чанков",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "Трансформировать стандартный список слов из учебника в коллекцию чанков. Думать в чанках с первого взгляда на новое слово.",
  procedure: [
    "Возьмите список слов из конца пройденного юнита.",
    "В парах: для каждого слова — до 5 разных чанков разной длины (включая целые рутинные фразы).",
    "Записать → проверить по учебнику или словарю.",
    "Обмен с другой парой → добавление.",
    "Обсуждение: в каких ситуациях и с какой интонацией?"
  ],
  examples: [
    "busy → Sorry, I'm busy / have a busy life / a busy day / busy schedule"
  ],
  possibilities: "До нового юнита: список + чанки = подготовка к говорению и аудированию. Курсбук Outcomes даёт хороший пример «vocabulary builder».",
  tags: ["словарь", "учебник", "чанки", "все уровни"]
},

{
  id: 23,
  title: "A Class Concordance",
  tagline: "Сколько чанков со словом «at»?",
  chapter: "Глава 1: Learner Awareness",
  levels: ["beginner"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Создать классный конкорданс (выравнивание по ключевому слову). Показать: ученики знают гораздо больше, чем думают.",
  procedure: [
    "Напишите слово по центру доски: at",
    "Дайте 2–3 примера, попросите добавить.",
    "В парах — мозговой штурм чанков с «at».",
    "Объединитесь в группы, сравните.",
    "Запишите на доске в выровненном виде: at home / at five o'clock / looking at me...",
    "Повторите с другим словом (существительное или глагол)."
  ],
  examples: [
    "at home / at five o'clock / looking at me / good at French / at noon sharp / at the moment"
  ],
  possibilities: "Ученики часто недооценивают свои знания. Попросите в начале сделать прогноз — в конце сравнить. Плакаты — в класс!",
  tags: ["конкорданс", "словарный запас", "уверенность", "beginner"]
},

{
  id: 24,
  title: "Learner Concordances",
  tagline: "Исследуем слово thing вместе",
  chapter: "Глава 1: Learner Awareness",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Ввести или повторить концепцию конкорданса и выравнивания. Осознать: ключевое слово может стоять в начале, середине или конце чанка.",
  procedure: [
    "Напомните/покажите, как выглядит конкорданс.",
    "Дайте слово (например: thing) — ученики вспоминают и ищут в учебнике выражения с ним.",
    "Записывают только те предложения, где видна разница (не нужно полных предложений без необходимости).",
    "Составьте конкорданс на доске — ключевое слово по центру:",
    "give me that thing / What a thing to say! / the right thing to do / How are things? / a thing of the past"
  ],
  examples: [
    "one thing led to another",
    "The thing is that...",
    "It's not my thing.",
    "a thing of the past"
  ],
  possibilities: "Продолжение: проверить чанки в корпусном словаре. Выбрать слова из нескольких грамматических категорий.",
  tags: ["конкорданс", "BNC", "C1-C2", "исследование"]
},

// ─── CHAPTER 2: In the Coursebook ────────────────────────────

{
  id: 25,
  title: "Draw a Chunk",
  tagline: "Нарисуй — угадай — запомни",
  chapter: "Глава 2: In the Coursebook (Games)",
  levels: ["intermediate"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "Повторить лексику из учебника через игру с визуальным элементом. Особенно эффективно для визуалов.",
  procedure: [
    "Выберите чанк: run a successful business.",
    "Нарисуйте на доске по одному элементу (run, business, success...) — класс угадывает.",
    "Когда угадают — попросите добавить другие чанки со словом run.",
    "Ученик занимает место у доски — рисует следующий чанк.",
    "Класс угадывает."
  ],
  examples: [
    "run a successful business / business class / business trip / business card"
  ],
  possibilities: "Предварительно: ученики просматривают юниты и выбирают 5–8 чанков. Можно как соревнование между командами.",
  tags: ["игра", "визуальность", "повторение", "учебник"]
},

{
  id: 26,
  title: "A Chunky Board Game",
  tagline: "Бросил кубик — скажи чанк",
  chapter: "Глава 2: In the Coursebook (Games)",
  levels: ["intermediate"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Повторить и расширить словарный запас через настольную игру. Ученики сами оценивают правильность — это развивает критическое мышление.",
  procedure: [
    "Подготовьте поле с ключевыми словами в клетках.",
    "В группах по 3–4: бросают кубик, попадают на клетку — должны сказать чанк с этим словом.",
    "Остальные в группе решают: правильно или нет. При споре — зовут учителя.",
    "Ошибка — откат на 3 клетки назад. Побеждает тот, кто добирается до финиша первым."
  ],
  examples: [
    "GET → get ready / get married / get bored / get used to",
    "MAKE → make a decision / make sense / make friends / make the most of"
  ],
  possibilities: "Ученики сами могут заполнять поля словами → обменяться с другой группой. Усложнить: нужно 5 чанков, а не один.",
  tags: ["игра", "соревнование", "повторение", "B1-B2"]
},

{
  id: 27,
  title: "Mime a Chunk",
  tagline: "Покажи пантомимой — угадай слова",
  chapter: "Глава 2: In the Coursebook (Games)",
  levels: ["intermediate"],
  durationKey: "medium",
  durationLabel: "20 минут",
  purpose: "Запомнить чанки через кинестетику — некоторые ученики лучше запоминают через движение. Повторение ранее услышанного аудиозаписи.",
  procedure: [
    "Включите ранее пройденную запись для напоминания.",
    "Раздайте слайпы с чанками из записи — каждому по одному.",
    "В парах: один показывает пантомимой, второй угадывает.",
    "Обмен слайпами. Новые пары. Снова пантомима.",
    "Финал: расставьтесь в порядке появления чанков в тексте.",
    "Проверка — снова запись."
  ],
  examples: [
    "make a phone call / answer the phone / leave a message / hang up"
  ],
  possibilities: "Ученики сами выбирают чанки из транскрипта. Можно с песней или текстом.",
  tags: ["кинестетика", "игра", "пантомима", "B1-B2"]
},

{
  id: 28,
  title: "Recycling a Dialogue",
  tagline: "Те же слова — новый диалог",
  chapter: "Глава 2: In the Coursebook (Dialogues)",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Глубоко поработать с чанками из учебного диалога: выбрать нужные и создать новый текст только из них.",
  procedure: [
    "Ученики перечитывают диалог из учебника.",
    "В парах: подчеркнуть 10–12 полезных чанков/рутин.",
    "Написать новый диалог (6–8 реплик) только из выбранных чанков — без изменений, без добавлений.",
    "Они могут использовать их в любом порядке, не обязательно все.",
    "Обмен диалогами или представление классу с интонацией."
  ],
  examples: [
    "Look! Hurray. / And the winners are...! / That's incredible! / Lucky you. / Me too."
  ],
  possibilities: "Усложнение: разрешить небольшие изменения в чанках — но тогда менее интересно, и меньше работы с интонацией.",
  tags: ["учебник", "диалог", "чанки", "все уровни"]
},

{
  id: 29,
  title: "Conversational Manoeuvres",
  tagline: "«Excuse me!» — а сколько у него значений?",
  chapter: "Глава 2: In the Coursebook (Dialogues)",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "Осознать: один чанк может использоваться в разных ситуациях с разной интонацией. Отработка интонации.",
  procedure: [
    "Напишите на доске чанк из недавно пройденного диалога: Excuse me!",
    "Спросите: в каких ситуациях можно это сказать?",
    "Запишите ответы: вы налетели на кого-то / привлекаете внимание / не расслышали / отрицаете обвинение...",
    "В парах: произнесите «Excuse me!» с разными интонациями.",
    "Выступление перед классом — угадайте ситуацию."
  ],
  examples: [
    "Sorry / Well / Cheers — все работают в этом же упражнении",
    "Excuse me! (с удивлением) vs. Excuse me? (переспрос) vs. Excuse ME! (возмущение)"
  ],
  possibilities: "Ученики по кругу вытаскивают слайпы с выражениями из коробки — произносят с нужной интонацией. Одиночные слова тоже работают.",
  tags: ["интонация", "прагматика", "многозначность", "B1-C1"]
},

{
  id: 30,
  title: "Reduction",
  tagline: "Зачеркни лишнее — смысл останется",
  chapter: "Глава 2: In the Coursebook (Dialogues)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Показать: в устной речи грамматика «сжимается». Ключевые чанки несут смысл без полных предложений.",
  procedure: [
    "Выберите диалог (желательно тот, что «слишком официален» для реальной речи).",
    "На доске: первая реплика → зачеркните всё, что можно убрать.",
    "Например: So what are your plans for today? → Plans for today? или So... today?",
    "Ученики делают то же самое с остальными репликами.",
    "Сравнить варианты в парах → выбрать лучшую редукцию.",
    "Читают вслух — работа с интонацией."
  ],
  examples: [
    "I would like to know if you are free tonight. → Free tonight?",
    "Could you tell me the time? → Time?"
  ],
  possibilities: "Если текст в Word и проектор — ученики приходят и удаляют слова на экране. Красиво! Расширение: обменяться редуцированными текстами — восстановить оригинал.",
  tags: ["редукция", "устная речь", "интонация", "B2-C1"]
},

{
  id: 31,
  title: "Expansion",
  tagline: "Добавь головы и хвосты — оживи диалог",
  chapter: "Глава 2: In the Coursebook (Dialogues)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Показать, как сделать диалог из учебника более естественным, добавляя «heads» и «tails» — черты настоящей устной речи.",
  procedure: [
    "Покажите диалог → напишите первую реплику на доске.",
    "Попросите расширить, добавив чанки до или после: It's a beautiful day, isn't it? A bit of exercise? How about going for a walk, you and me?",
    "Пары расширяют весь диалог письменно.",
    "Вывешивают на стены — другие ходят и читают вслух.",
    "Практика интонации."
  ],
  examples: [
    "How are you? → Honestly, how are you? You look tired.",
    "See you tomorrow. → See you tomorrow, then. Bright and early!"
  ],
  possibilities: "В Word + проектор — ученики добавляют прямо на экране, класс обсуждает.",
  tags: ["расширение", "устная речь", "heads and tails", "B1-C1"]
},

{
  id: 32,
  title: "Shadow Thinking",
  tagline: "Что они думают за этими словами?",
  chapter: "Глава 2: In the Coursebook (Dialogues)",
  levels: ["intermediate", "advanced"],
  durationKey: "long",
  durationLabel: "35–45 минут",
  purpose: "Драматическое упражнение: «теневые мысли» показывают скрытый смысл диалога, используя эллипсис и чанки.",
  procedure: [
    "Группы по 4: двое (A и B) сидят лицом друг к другу и читают диалог. Двое (C и D) сидят позади — это их «тени».",
    "C и D вместе придумывают «внутренний монолог» для своего говорящего.",
    "Репетиция. Затем выступление: A говорит → C произносит внутреннюю мысль → B говорит → D...",
    "Класс слушает оба слоя."
  ],
  examples: [
    "A: «Hello, my dear.» / Тень: «Oh no, little miss stupid.»",
    "B: «Nice to see you.» / Тень: «This is going to be difficult.»"
  ],
  possibilities: "Можно голосованием выбрать лучший диалог. Видеозапись — ученики с удовольствием смотрят на себя.",
  tags: ["драма", "прагматика", "устная речь", "B2-C1"]
},

{
  id: 33,
  title: "Chunk for Chunk",
  tagline: "Замени чанк — сохрани смысл",
  chapter: "Глава 2: In the Coursebook (Dialogues)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Показать: одно значение можно выразить разными чанками. Это синонимия на уровне чанков, а не слов.",
  procedure: [
    "Выберите текст из учебника (лучше аудио).",
    "В парах: переписать текст, заменяя чанки на синонимичные — «chunk for chunk».",
    "Поощряйте значительные замены: iron your trousers → press your pants; grow in confidence → overcome shyness.",
    "Выставите тексты → ученики ходят и сравнивают.",
    "Попробуйте восстановить оригинал по памяти."
  ],
  examples: [
    "requires little attention → is low maintenance",
    "lose interest in → grow tired of",
    "two days ago → the day before yesterday"
  ],
  possibilities: "Три похожих текста по одной теме → каждая пара выбирает один, переписывает в тайне. Другие угадывают, какой был оригинал.",
  tags: ["синонимия", "чанки", "письмо", "B2-C1"]
},

{
  id: 34,
  title: "L1-L2 Translation",
  tagline: "По-русски «скрещивают пальцы» — не «держат»",
  chapter: "Глава 2: In the Coursebook (Dialogues)",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Через перевод осознать, что чанки в разных языках концептуально разные — прямой перевод не работает.",
  procedure: [
    "Выберите 10–15 чанков из недавно пройденного текста.",
    "Переведите их на родной язык, сохранив порядок.",
    "В парах: ученики переводят обратно на английский — не подглядывая.",
    "Объединиться в четвёрки — сравнить.",
    "Открыть книгу → найти оригиналы → сравнить. Особое внимание — мелким словам."
  ],
  examples: [
    "keep my fingers crossed (EN) ≠ «держу большой палец» (PL: trzymam kciuki)",
    "come to light vs. come to the light",
    "rings a bell vs. rings the bell"
  ],
  possibilities: "В разных языках получится разный результат — выбирайте самые «коварные» чанки для своей аудитории.",
  tags: ["перевод", "L1", "межъязыковые различия", "все уровни"]
},

{
  id: 35,
  title: "Mischunking",
  tagline: "Где заканчивается один чанк и начинается другой?",
  chapter: "Глава 2: In the Coursebook (Dialogues)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Исправить неверное разбиение текста на чанки при чтении вслух — навык, важный для произношения и понимания.",
  procedure: [
    "Напишите предложение: In addition to this Brazil has the most beautiful stadium.",
    "Покажите «неправильное» и «правильное» деление: In addition to this Brazil / (✗) vs. In addition to this / Brazil has (✓)",
    "Раздайте заранее собранные примеры (реальные ошибки учеников при чтении вслух).",
    "Ученики находят, где можно «промахнуться», и где должна стоять правильная граница.",
    "Ставят / между чанками. Читают вслух."
  ],
  examples: [
    "It was a long hike up / the mountain. (✗)",
    "It was a long hike / up the mountain. (✓)"
  ],
  possibilities: "Начните проект: ученики сами собирают примеры «мисчанкинга» при чтении. Чтение вслух — недооценённая техника, помогающая диагностировать проблемы.",
  tags: ["произношение", "чтение вслух", "мисчанкинг", "B2-C1"]
},

{
  id: 36,
  title: "Building Around a Chunk",
  tagline: "От «at» до полного предложения",
  chapter: "Глава 2: In the Coursebook (Exercises)",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "Осознать, где начинается и заканчивается чанк. Подготовка к gap-fill и multiple-choice заданиям.",
  procedure: [
    "Просмотрите учебник → найдите набор длинных чанков с одним ключевым словом (например: предлог «at» или «to»).",
    "Дайте ученикам усечённые версии: at university / at noon / at French.",
    "Ученики расширяют: study at university / at noon sharp / be good at French.",
    "Обсуждение — пишут предложения с выбранными чанками."
  ],
  examples: [
    "to my mind / came to my mind",
    "look forward to going there",
    "seems to have forgotten"
  ],
  possibilities: "Применить к фразовым глаголам: make up → make up before a party / kiss and make up / make up a story. Затем — короткий текст с тремя чанками.",
  tags: ["расширение чанков", "предлоги", "grammar", "все уровни"]
},

{
  id: 37,
  title: "Chunks First, Then Grammar",
  tagline: "Сначала чанк — потом грамматика",
  chapter: "Глава 2: In the Coursebook (Exercises)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Показать естественный порядок мышления: сначала лексика (чанк), потом грамматика. Противоположность большинства учебников.",
  procedure: [
    "Ключевое слово (тема юнита): relationship.",
    "Ученики по отдельности придумывают 5 прилагательных: stormy, casual, sexual, three-year...",
    "Мозговой штурм — отбор «вероятных» сочетаний.",
    "Добавляют глаголы: have / be in / enjoy / want...",
    "Строят предложение по модели: Subject + verb + article + adj. + relationship + adverbial.",
    "They started a stormy relationship in the summer."
  ],
  examples: [
    "stormy relationship / casual relationship / three-year relationship",
    "have a relationship / be in a relationship / enjoy a relationship"
  ],
  possibilities: "С темой «внешность»: ключевые слова hair или clothes → цепочка adjective + noun. Хорошая предзадача к говорению и письму.",
  tags: ["lexis before grammar", "словарный запас", "построение предложений", "B1-C1"]
},

{
  id: 38,
  title: "Everything is Right",
  tagline: "У правильного ответа всегда есть контекст",
  chapter: "Глава 2: In the Coursebook (Exercises)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–30 минут",
  purpose: "Развить понимание: «правильный» ответ зависит от контекста. Ученики придумывают альтернативы — с обоснованием.",
  procedure: [
    "Дайте matching exercise из учебника. Ученики выполняют по ключу.",
    "Объясните: ответы в ключе — самые вероятные, но не единственные.",
    "Задание 2: найти ДРУГОЙ возможный ответ для каждого вопроса.",
    "В парах: проверка и объяснение контекста.",
    "Система очков: 1 балл за «ключевой» ответ, 2 за альтернативный, 4 за ещё один."
  ],
  examples: [
    "Why don't you do it? → Not just now, thanks. (= «не сейчас» или «я уже сделал»)",
    "Would you like coffee? → I'd like them if you can get them. (необычный, но возможный контекст)"
  ],
  possibilities: "Усложнение: 8 групп, 8 вопросов, 8 ответов — каждая группа придумывает контекст для всех 8 комбинаций своего вопроса.",
  tags: ["упражнения", "контекст", "критическое мышление", "B2-C2"]
},

{
  id: 39,
  title: "Tolerating Ambiguity",
  tagline: "Одно предложение — два правильных ответа",
  chapter: "Глава 2: In the Coursebook (Exercises)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Вместо «исправь порядок слов» — найди ВСЕ возможные значения фразы. Развить толерантность к неопределённости.",
  procedure: [
    "Найдите в учебнике упражнение «исправь порядок слов».",
    "Перепишите инструкцию: вместо «правильно» → «найди 2 варианта порядка слов, каждый со своим значением».",
    "Пример: You'll have I think to have your hair cut → You'll have to have your hair cut, I think / I think you'll have to have your hair cut.",
    "Читают вслух — слышат разницу."
  ],
  examples: [
    "These days in a car it's not far to drive. → These days, it's not far to drive in a car. / In a car, these days, it's not far to drive."
  ],
  possibilities: "Альтернатива: не менять порядок слов, а работать с интонацией — чтобы каждая версия звучала осмысленно.",
  tags: ["двусмысленность", "порядок слов", "интонация", "B2-C1"]
},

{
  id: 40,
  title: "Tests with a Twist",
  tagline: "Угадай тест — перед тем как его пройти",
  chapter: "Глава 2: In the Coursebook (Exercises)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Помочь ученикам понять логику multiple-choice через предугадывание чанков с каждым вариантом ответа.",
  procedure: [
    "Напишите на доске четыре варианта ответа (без вопроса): A. place  B. world  C. earth  D. space",
    "В парах: придумать чанки с каждым словом (не производные, а чанки!).",
    "Запись на доске и обсуждение.",
    "Теперь покажите исходное предложение с пропуском.",
    "Угадали ли они нужный чанк среди придуманных?",
    "Повторить для нескольких пунктов → потом завершить тест обычно."
  ],
  examples: [
    "It opened up his eyes to a whole new _____ . (world: a world of imagination / out of this world)",
    "worlds apart / come into the world / he means the world to me"
  ],
  possibilities: "Можно использовать и для multiple cloze тестов.",
  tags: ["экзамены", "multiple choice", "стратегия", "B2-C2"]
},

{
  id: 41,
  title: "Gaps with a Twist",
  tagline: "Три предложения — одно слово",
  chapter: "Глава 2: In the Coursebook (Exercises)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Подготовка к gapped sentences (CAE/CPE): понять, сколько разных чанков живёт вокруг одного частотного слова.",
  procedure: [
    "В парах: каждой — ключевое слово из пройденных юнитов.",
    "Ищут в учебнике 3 предложения с этим словом в разных чанках.",
    "Копируют предложения на слайп, оставив пробел вместо ключевого слова.",
    "Слайпы ходят по кругу — другие пары угадывают слово и записывают.",
    "Обсуждение в конце."
  ],
  examples: [
    "I was there at ___ o'clock. / This is a ___-man job. / She had some ___-to-one lessons. (ответ: ONE)"
  ],
  possibilities: "Ученики сами могут выбирать ключевые слова. Дать подсказку: юнит или страница. Отличная подготовка к CAE/CPE.",
  tags: ["CAE", "CPE", "gapped sentences", "C1-C2"]
},

{
  id: 42,
  title: "Gapped Sentences DIY",
  tagline: "Создай экзамен сам — и проверь одноклассников",
  chapter: "Глава 2: In the Coursebook (Exercises)",
  levels: ["advanced"],
  durationKey: "long",
  durationLabel: "35–45 минут",
  purpose: "Ученики сами составляют gapped sentences tasks. Это понимание логики экзаменатора повышает уверенность.",
  procedure: [
    "Мозговой штурм чанков со словом «red».",
    "В парах: выбрать одно ключевое слово, составить 3 предложения разной сложности.",
    "Убрать ключевое слово → скопировать для других пар.",
    "Слайпы ходят по кругу — другие угадывают.",
    "Финальное обсуждение про стратегию экзаменатора."
  ],
  examples: [
    "red tape / see red / paint the town red / be in the red / red letter day / red alert"
  ],
  possibilities: "Если несколько классов одного уровня — один класс составляет для другого. Соревнование!",
  tags: ["CAE", "CPE", "самостоятельная работа", "C1-C2"]
},

// ─── CHAPTER 3: In Action ─────────────────────────────────────

{
  id: 43,
  title: "The Class Blues",
  tagline: "Пишем блюз — класс поёт",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Практиковать чанки разной длины, фокус на ударении, интонации и позиции внутри чанка. Весело и запоминается!",
  procedure: [
    "Рамка для каждой строки: «This blues is a ___ blues.»",
    "В парах: написать 2–3 строки на отдельных слайпах — количество слов в пропуске любое.",
    "Собрать все слайпы → класс расставляет в нужном порядке → записать на доске.",
    "Все вместе поют! (с гитарой или хлопками)"
  ],
  examples: [
    "This blues is a miss you blues.",
    "This blues is a nothing to write home about blues.",
    "This blues is a my mother is angry with me blues."
  ],
  possibilities: "Если нет музыканта — ритмичные хлопки. Можно использовать OHP/проектор вместо доски.",
  tags: ["творчество", "интонация", "чанки", "B1-C1"]
},

{
  id: 44,
  title: "A 'Likely' Wife",
  tagline: "Как длинным может быть noun phrase?",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Построить всё более длинные noun phrases вокруг ключевого слова. Осознать: чанк-существительное может растянуться до ~7 слов.",
  procedure: [
    "Рамка: «a ___ wife».",
    "Ученики предлагают прилагательные: lovable, jealous, plain...",
    "Расширяют: a very inquisitive wife / a spoilt unfaithful ex-wife / a stay-at-home wife.",
    "Произносят — слышат, как длинные фразы «сжимаются» в одно ударение.",
    "Обсуждение коннотаций."
  ],
  examples: [
    "a rather stubborn but orderly and lovable wife",
    "a stay at home with the kids wife"
  ],
  possibilities: "Исследование в интернете: как носители пишут — с дефисом или без? Сравнить с ответами реальных носителей.",
  tags: ["noun phrase", "расширение", "произношение", "B2-C1"]
},

{
  id: 45,
  title: "Mind the Gap",
  tagline: "Песня звучит как одно слово — почему?",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "Развить стратегии слушания: узнавать чанки и предугадывать количество пропущенных слов в песне.",
  procedure: [
    "Подготовьте текст песни с пропусками вместо целых чанков (2–3+ слова).",
    "Задание 1: в парах — только предсказать КОЛИЧЕСТВО пропущенных слов (не сами слова).",
    "Сравнить с другой парой.",
    "Первое прослушивание: записать количество слов.",
    "В парах: обсудить. Второе прослушивание: заполнить пропуски.",
    "Обсуждение."
  ],
  examples: [
    "Erase and rewind → звучит как «eraseandrewind» (The Cardigans)",
    "gonna / wanna / kinda — compressed chunks"
  ],
  possibilities: "Вместо песни — подкаст (например, Guardian). Вариант попроще: угадывать само слово, а не количество.",
  tags: ["аудирование", "песня", "произношение", "стратегии"]
},

{
  id: 46,
  title: "7-1 Dialogues",
  tagline: "Семь слов, шесть, пять... один",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Развить лексическую плотность и эллипсис в устной речи через искусственное, но результативное ограничение.",
  procedure: [
    "Нарисуйте лестницу на доске: 7 → 6 → 5 → 4 → 3 → 2 → 1.",
    "В парах: написать диалог, где первая реплика = 7 слов, вторая = 6... до одного.",
    "Читают вслух другим парам."
  ],
  examples: [
    "What are you going to do tonight? (7) / I'm going to see a film. (6) / Which film and what time? (5) / Harry Potter at seven. (4) / Can I come? (3) / Of course. (2) / Great. (1)"
  ],
  possibilities: "Продолжение: A-Z диалог — каждая реплика начинается с очередной буквы алфавита. Нарастающий эллипсис — очень естественный результат.",
  tags: ["эллипсис", "лексическая плотность", "говорение", "B1-C1"]
},

{
  id: 47,
  title: "Dense Dialogues",
  tagline: "90 секунд — и ни одного лишнего слова",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Практиковать лексическую плотность и эллипсис в реальном разговоре с ограничением по времени.",
  procedure: [
    "Два добровольца + тема → 90 секунд разговора.",
    "Класс слушает очень внимательно.",
    "Повторить с другой парой → 60 секунд.",
    "Повторить → 45, 30, 15 секунд.",
    "Задача: не ускорять темп, а убирать лишние слова.",
    "Обсуждение: какие диалоги звучали естественнее и почему?"
  ],
  examples: [
    "— How is it going, then? (5 слов) / — Fine thanks. You? (3 слова)"
  ],
  possibilities: "Вместо учителя-таймера: контроллер сам называет число слов. Или: кубик определяет количество слов для следующей реплики.",
  tags: ["лексическая плотность", "эллипсис", "устная речь", "B2-C1"]
},

{
  id: 48,
  title: "Conversation Countdown",
  tagline: "Контроллер называет число — говоришь столько слов",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Ещё один способ развить лексическую плотность — через «контроллера», который задаёт ограничения.",
  procedure: [
    "Тройки: двое говорят, один — контроллер.",
    "Говорящие сидят друг напротив друга.",
    "Контроллер называет число от 1 до 5 — первый говорящий должен ответить именно столько слов: How is it going, then? (если 5).",
    "Контроллер снова называет число — второй отвечает соответственно.",
    "90 секунд → смена ролей."
  ],
  examples: [
    "5 → How is it going, then? / 3 → Fine thanks. You? / 2 → Pretty good."
  ],
  possibilities: "Контроллер может также задавать слово, которое надо использовать. Парный вариант с кубиком вместо контроллера (Activity Theatre, Vienna).",
  tags: ["устная речь", "лексическая плотность", "игровой формат", "B2-C1"]
},

{
  id: 49,
  title: "Incomplete Grammar",
  tagline: "Выбери 8 кубиков — построй предложение",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Практиковать неполноту и вероятностную грамматику (probabilistic grammar) через ограничение частей речи.",
  procedure: [
    "Каждый цвет кубика = часть речи: orange=местоимение, red=глагол, blue=артикль, green=существительное...",
    "Учитель строит предложение из кубиков — класс запоминает код.",
    "В парах: выбрать 8 кубиков вслепую → построить предложение из этих частей речи.",
    "Зачитать вслух — с интонацией."
  ],
  examples: [
    "3 noun + 3 conjunction + 1 adjective + 1 verb → «Mary... and... and... John find swimming enjoyable.» или «But... driver or passenger are hurt... Ambulance!»"
  ],
  possibilities: "Вдохновение для «вероятностной грамматики»: не искать «правильный» ответ, а то, что звучит осмысленно. Изобретено Тадеушем Воляричуком.",
  tags: ["вероятностная грамматика", "творчество", "C1-C2", "кинестетика"]
},

{
  id: 50,
  title: "Grammar from Chunks",
  tagline: "Сначала чанк — потом структура предложения",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Построить предложение «от лексики к грамматике»: сначала ключевое слово → чанки → структура.",
  procedure: [
    "Ключевое слово в теме: operation (для медицинского ESP).",
    "Столбцы: subject | verb | adj. | noun | preposition | object | adv.",
    "В парах: строят реалистичные предложения с вероятными комбинациями.",
    "Запись → проверка → выставить на обсуждение."
  ],
  examples: [
    "The team carried out an emergency operation on the crash victim in the downstairs theatre.",
    "The patient had a routine operation on his cyst in the surgery."
  ],
  possibilities: "Подходит для любой темы ESP/EAP. Держите готовые чанки — при работе над говорением или письмом они уже будут «наготове».",
  tags: ["ESP", "EAP", "grammar from lexis", "B2-C2"]
},

{
  id: 51,
  title: "Creative Chunks",
  tagline: "Используй те же слова — но в новом порядке",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Показать, как из ограниченного набора слов рождается множество чанков и смыслов.",
  procedure: [
    "Напишите предложение: I am so happy. I like my work but I work too much.",
    "Задача: использовать только эти слова — без добавления новых — в любом порядке.",
    "Разрешается менять пунктуацию.",
    "Читают вслух с нужной интонацией."
  ],
  examples: [
    "I so like my work. Too much, but I am happy.",
    "I work, like, too much. Am I happy too?",
    "I am my work. But too much? I like work. Happy?"
  ],
  possibilities: "Для вдохновения — The Uncertainty of the Poet by Wendy Cope (1992).",
  tags: ["творчество", "чанки", "ограничения", "B1-C1"]
},

{
  id: 52,
  title: "Skilful Monologue",
  tagline: "Замени «nice views» на «breathtaking scenery»",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Активировать чанки, которые ученики знают но «забывают» в речи. Повысить уровень устного выражения.",
  procedure: [
    "Доброволец — монолог 2 минуты на свободную тему (например, Life in the country).",
    "Вы записываете замеченные чанки ниже его уровня.",
    "Стоп → запишите на доске чанки без комментария «это ошибка».",
    "Мозговой штурм: какими более продвинутыми чанками можно заменить?",
    "Следующий доброволец с новой темой — теперь весь класс берёт заметки."
  ],
  examples: [
    "nice views → rolling hills / breathtaking views",
    "tasty food → mouth-watering / a delight to the palate",
    "peace and quiet → tranquillity / away from the rat race"
  ],
  possibilities: "Запись монолога для последующего разбора. Анонимно — монолог из другого класса. Применить и к письму.",
  tags: ["устная речь", "C1-C2", "чанки", "продвинутый уровень"]
},

{
  id: 53,
  title: "Rapid Repairs",
  tagline: "I live on... er... I live at...",
  chapter: "Глава 3: In Action (Practice)",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Научить «ремонтировать» речь на ходу — это нормальная стратегия носителей. Уверенность при потере нити.",
  procedure: [
    "В парах: один говорит, второй записывает дословно (с хезитациями).",
    "Учитель диктует начало: I live on... / I live in... / I live at...",
    "Говорящий продолжает максимально быстро — меняет план по ходу.",
    "Стоп → проверка записей, обсуждение реформуляций.",
    "Повторить с: I got there on/in/at... / I work on/in/at..."
  ],
  examples: [
    "I live on... er... Westerplatte Street.",
    "I live at... 36 Westerplatte Street... in Sopot."
  ],
  possibilities: "Собирайте примеры реальных «ремонтов» из речи учеников — используйте как материал для урока.",
  tags: ["repair strategies", "говорение", "fluency", "B1-C1"]
},

{
  id: 54,
  title: "Small Change, Big Difference",
  tagline: "«Drinking problem» vs. «problem drinking»",
  chapter: "Глава 3: In Action (Priming)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Показать, как маленькое изменение в чанке полностью меняет его значение (priming).",
  procedure: [
    "Напишите на доске: It's not the man in your life that's important, it's the life in your man. (Mae West)",
    "Обсудите. Затем ещё один пример: It's nice to be important but it's more important to be nice.",
    "Раздайте пары: drinking problem / problem drinking; open a letter / an open letter; take over / overtake.",
    "В группах: объяснить разницу в значении.",
    "Обсуждение."
  ],
  examples: [
    "drinking problem → alcoholism / problem drinking → физическая проблема с глотанием",
    "role play / play a role",
    "carpark / park a car"
  ],
  possibilities: "Углублённый вариант: one blue and white one vs. one blue one and a white one. Have you seen a dog? vs. Have you seen the dog?",
  tags: ["priming", "значение", "порядок слов", "B2-C1"]
},

{
  id: 55,
  title: "Restricted Access",
  tagline: "Почему «to my mind» — да, а «to his mind» — нет?",
  chapter: "Глава 3: In Action (Priming)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Изучить ограничения в использовании чанков — грамматические и контекстные. Развить «inner criteria».",
  procedure: [
    "Раздайте примеры неверного использования чанков учениками (из ваших записей или примеры ниже).",
    "*To his mind it is important / *warm as toast outside / *up to a certain extent (правильно: to some extent)",
    "В парах/тройках: найти ошибку и исправить — с использованием словарей/интернета.",
    "Обсуждение: грамматическое или контекстуальное ограничение?"
  ],
  examples: [
    "*Entertainment is a lion's share in his life. → plays a lion's share in",
    "*I am tired in my book. → in my opinion",
    "*The president is the cat's whiskers in the US. → используется только о людях в близком окружении"
  ],
  possibilities: "Собрать «буквальные переводы идиом» из L1 — часть правильные, часть неправильные. Угадать которые.",
  tags: ["ограничения", "ошибки", "priming", "B2-C2"]
},

{
  id: 56,
  title: "Grammar in Chunks",
  tagline: "get + past participle — и почему 80% негативные?",
  chapter: "Глава 3: In Action (Priming)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Изучить грамматическую структуру «get + past participle» через подсчёт позитивных/негативных значений.",
  procedure: [
    "Дайте примеры: get lost / get tired / get annoyed.",
    "В парах: придумать ровно 10 примеров структуры «get + past participle».",
    "Мини-математика: сколько % негативных? нейтральных? позитивных?",
    "Сравнить результаты класса.",
    "Обсуждение: почему преобладают негативные?",
    "Перевести несколько в письменный английский: get burgled → my house was burgled."
  ],
  examples: [
    "get promoted (позитивный) / get fired (негативный) / get confused (негативный)",
    "'cause' → почти всегда негативный: cause problems / cause accidents"
  ],
  possibilities: "Другие грамматически «окрашенные» структуры: «tend to be + adj.» (часто негативные), «provide» (обычно позитивный).",
  tags: ["грамматика", "priming", "get", "B2-C1"]
},

{
  id: 57,
  title: "Real-Life Responses",
  tagline: "«It's not my day» — что ответят носители?",
  chapter: "Глава 3: In Action (Pragmatics)",
  levels: ["intermediate", "advanced"],
  durationKey: "extended",
  durationLabel: "2 урока + дз (30 мин + 20 мин)",
  purpose: "Исследовать реальные ответы носителей на фиксированную реплику. Показать: ответы не грамматически симметричны.",
  procedure: [
    "Урок 1: введите фразу «It's not my day today». Объясните значение.",
    "Каждый ученик — ДЗ: использовать фразу в разговоре с носителем (или продвинутым) и записать ответ.",
    "Урок 2: собрать все ответы. Обсуждение: есть ли «грамматически правильный» ответ?"
  ],
  examples: [
    "— It's not my day today. / — Oh dear... / — Hangover? / — Would you like to talk about it? / — Make it your day!"
  ],
  possibilities: "Вариант: попросить нон-нэйтивов. Сравнить. На родном языке: ответы на «Как дела?» — записать и сравнить с английским.",
  tags: ["прагматика", "аутентичность", "домашнее задание", "B2-C1"]
},

{
  id: 58,
  title: "Gossip, Not Communication",
  tagline: "yeah / mm / I know — 5% языка!",
  chapter: "Глава 3: In Action (Pragmatics)",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "Изучить back-channelling и response tokens. Понять: «слушать» — это тоже речь. Укрепить эмпатию в группе.",
  procedure: [
    "Напишите на доске: yeah / mm... mm / I know / you know.",
    "Объясните, как они «смазывают» разговор.",
    "Тройки: двое сплетничают о третьем (который сидит спиной). 1 минута.",
    "Смена ролей. Каждый побывает в роли «объекта сплетен».",
    "Обсуждение: помогали ли «mm» и «yeah» течению разговора?"
  ],
  examples: [
    "yeah / mm / I know / you know → вместе ~5% разговорного английского (Top 20 words BNC)"
  ],
  possibilities: "Связать с Top 20 words (BNC). Также хорошо готовит к разговорной части экзамена.",
  tags: ["back-channelling", "устная речь", "прагматика", "все уровни"]
},

{
  id: 59,
  title: "Fixed Expression Rituals",
  tagline: "It's a funny old world — зачем это говорить?",
  chapter: "Глава 3: In Action (Pragmatics)",
  levels: ["advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Показать прагматическую функцию фиксированных выражений в ритуальном общении и «bonding».",
  procedure: [
    "Напишите на доске: It's a funny old world. / Who would have thought it? / There's nowt so queer as folk. / Well, well, well.",
    "Ученики предлагают ситуацию, где все четыре могут прозвучать подряд.",
    "Обсуждение: это «ритуальная пауза» — сигнал для принятия прагматического решения (продолжить или разойтись).",
    "Сравнение с L1: есть ли аналоги?"
  ],
  examples: [
    "В пабе в конце разговора: Who would have thought it? / There's nowt so queer as folk. / It's a funny old world, isn't it?"
  ],
  possibilities: "Углублённо: три человека у стола (2 коллеги + босс). Кто говорит I'll have / I'd like / I'm going to have — и кому?",
  tags: ["ритуал", "bonding", "прагматика", "C1-C2"]
},

{
  id: 60,
  title: "What Was the Question?",
  tagline: "Угадай вопрос по семи ответам",
  chapter: "Глава 3: In Action (Pragmatics)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Показать: понимание в разговоре часто опирается на общий контекст, а не только на грамматику. Работа с chunk-ответами.",
  procedure: [
    "В учительской / среди знакомых носителей: задайте один вопрос и запишите 7 разных ответов (от самого загадочного к очевидному).",
    "Напишите первый ответ: Unfortunately.",
    "Ученики угадывают вопрос.",
    "Добавляете второй ответ: Yes, 20 years ago.",
    "И так до последнего или пока не угадают."
  ],
  examples: [
    "Unfortunately. / Yes, 20 years ago. / I am too embarrassed to say. / That's what they tell me. / Let's have a look! / I take after him, don't I? → Вопрос: Is that your father in the photo?"
  ],
  possibilities: "Культурный элемент: другой вопрос — о Королевской семье. Ответы носителей удивляют. Ученики сами задают вопросы друзьям-носителям.",
  tags: ["прагматика", "общий контекст", "разговор", "B2-C1"]
},

{
  id: 61,
  title: "Old versus Young",
  tagline: "«Beyond the pale» — кто так говорит?",
  chapter: "Глава 3: In Action (Pragmatics)",
  levels: ["advanced"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "Осознанность в использовании «красочных» выражений: они связаны с возрастом, полом и эпохой.",
  procedure: [
    "Раздайте список идиом и клише — старомодные и современные вперемешку.",
    "Ученики делят на 4 группы: Говорят пожилые / Говорит молодёжь / Все / Не уверены.",
    "Обсуждение в классе. Нет единого правильного ответа — но много интересного."
  ],
  examples: [
    "Keep right on to the end of the road (старое) / They is mad, innit? (молодёжный сленг) / No way (нейтральное) / Beyond the pale (устаревшее)"
  ],
  possibilities: "Углублённо: делить по гендеру. Oh my god — больше женщины? Данные из сериалов типа Friends.",
  tags: ["регистр", "возраст", "идиомы", "C1-C2"]
},

{
  id: 62,
  title: "Colourful Clichés",
  tagline: "Twisted clichés — игра с устойчивым",
  chapter: "Глава 3: In Action (Pragmatics)",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Продвинутые ученики переиспользуют идиомы слишком буквально. Показать: носители «скручивают» клише для юмора и шока.",
  procedure: [
    "Worksheet 1: классические клише — обсудите значение, частоту использования.",
    "Worksheet 2: примеры из реальных британских СМИ с «twisted» версиями.",
    "Обсуждение концепции «twisted cliché».",
    "Ученики придумывают собственные «скрученные» версии известных клише."
  ],
  examples: [
    "It's not rocket science → It's not rocket surgery.",
    "Thinking outside the box → Make sure you know the box before you go out of it.",
    "Raining cats and dogs → Raining kittens and puppies (о мелком дождике)"
  ],
  possibilities: "Ученики собирают twisted clichés для следующего урока. Применить схему: «The words that spring to mind are...» + клише.",
  tags: ["twisted clichés", "юмор", "идиомы", "C1-C2"]
},

{
  id: 63,
  title: "From Culture to Culture",
  tagline: "Save face, lose face — и что это значит для вас",
  chapter: "Глава 3: In Action (Pragmatics)",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Исследовать вежливость и «face» (репутацию) через лексику. Понять: чанки вежливости зависят от культуры.",
  procedure: [
    "Найдите в словаре чанки со словом «face»: save face / lose face / put on a brave face...",
    "Смоделируйте ситуацию: узкий коридор, двое коллег говорят, третий проходит мимо.",
    "Раздайте выражения — кто что скажет?",
    "Ученики делят на: positive politeness (включить) / negative politeness (не вторгаться).",
    "Кто вероятнее произносит каждую фразу?"
  ],
  examples: [
    "Don't let me disturb you. / Come and join us. / Must rush. / Got a moment? / Hope to catch you later."
  ],
  possibilities: "Продвинутый уровень: overbearing / keeps a low profile / puts you at ease / a bit pushy — выбрать, что описывает слишком позитивную / слишком негативную вежливость.",
  tags: ["вежливость", "культура", "прагматика", "B2-C1"]
},

// ─── CHAPTER 4: In Authentic Contexts ───────────────────────

{
  id: 64,
  title: "Cut It Out!",
  tagline: "Кухня и ванная — настоящая учебная среда",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "extended",
  durationLabel: "2 урока (15 мин + 10 мин)",
  purpose: "Ученики замечают английские чанки в своей повседневной жизни — упаковки, рекламы, вывески.",
  procedure: [
    "Урок 1: принесите вырезки из упаковок с чанками. Покажите — прикрепите на доску/стену.",
    "Домашнее задание: принести свои вырезки — только чанки, не одиночные слова. Кухня/ванная — хорошее место.",
    "Урок 2: добавить к коллекции. Обсуждение."
  ],
  examples: [
    "Ready in 20 minutes / Open 24 hours a day / Bargain basement upstairs / One hour photos"
  ],
  possibilities: "Система очков: 2-словный чанк = 1 балл, 3-словный = 2, 4-словный = 4... Это мотивирует замечать длинные чанки. Соревнование мальчики vs. девочки.",
  tags: ["аутентичность", "окружающая среда", "реальная жизнь", "все уровни"]
},

{
  id: 65,
  title: "Signs and Notices",
  tagline: "Сколько английских вывесок вокруг вас?",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Превратить «скрытое» знание вывесок в осознанное изучение. Обсудить: что в контексте реального английского?",
  procedure: [
    "Мозговой штурм: какие английские чанки ученики видят ежедневно?",
    "Написать на доске — обсудить: вероятны ли они в англоязычной стране?",
    "Раздать заранее собранный список (исследуйте свой город: легко набрать 40+ примеров).",
    "Индивидуально / в парах: насколько вероятен каждый в международном контексте?",
    "Домашнее задание: собрать свои примеры."
  ],
  examples: [
    "night shop → маловероятно в Британии (неанглийский чанк)",
    "passenger airbag → вероятный международный чанк",
    "Black and White (pub) → попытка британскости, но неаутентично"
  ],
  possibilities: "Командное соревнование: каждая команда — свой район (аэропорт, торговый центр...) → самое интересное в конце.",
  tags: ["аутентичность", "вывески", "международный English", "B1-C2"]
},

{
  id: 66,
  title: "Going Shopping",
  tagline: "Что рассказывает чек о человеке?",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Изучить «суперрыночный язык» — аббревиатуры, сокращения. Детективная работа по чеку.",
  procedure: [
    "Ученики пишут свой список покупок на английском.",
    "Сравнивают с соседом.",
    "Раздайте настоящие чеки из английских супермаркетов.",
    "Ищут свои товары в чеках.",
    "Детективное задание: кто этот покупатель? (возраст / день недели / сезон / профессия)."
  ],
  examples: [
    "WARBTN SEDED BTC (= Warburton's seeded batch loaf) / CP ORVIETG CLSS (= cup of Orvieto classic wine)"
  ],
  possibilities: "Скачать странные находки с foundmagazine.com. Сочинить историю вокруг списка. Дизайн «чека 2150 года»!",
  tags: ["аутентичность", "шоппинг", "чеки", "B1-C1"]
},

{
  id: 67,
  title: "'To Do' Lists",
  tagline: "Угадай ситуацию по списку дел",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Пополнить чанки вокруг конкретной темы, практиковать чтение с конкретной целью.",
  procedure: [
    "Попросите записать дела «перед летним отпуском» → мозговой штурм.",
    "В парах: карточка с секретной ситуацией (перед Рождеством / перед вечеринкой / перед генеральной уборкой...).",
    "Список дел на листе — без названия ситуации.",
    "Листы ходят по кругу — другие угадывают ситуацию."
  ],
  examples: [
    "buy wrapping paper / write cards / book table for Christmas dinner / get the tree / call relatives → угадывают: ПЕРЕД РОЖДЕСТВОМ"
  ],
  possibilities: "Странные ситуации: перед арестом преступника / перед тем как убедить партнёра навестить маму. Чеки будущего с foundmagazine.com.",
  tags: ["аутентичность", "шоппинг", "игра", "B1-C1"]
},

{
  id: 68,
  title: "Textspeak",
  tagline: "LOL / BTW / BRB — расшифруй и напиши",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Познакомиться с жанром текстовых сообщений на английском: акронимы, удаление гласных, сокращения.",
  procedure: [
    "Мозговой штурм: что ученики знают о texting на английском?",
    "Раздайте таблицу: текстспик слева, перевод справа — сложите пополам.",
    "Ученики расшифровывают левую колонку (не видя правую).",
    "Проверка → обсуждение особенностей жанра.",
    "В парах: написать обмен сообщениями с этими выражениями."
  ],
  examples: [
    "U2 (you too) / BRB (be right back) / BTW (by the way) / LOL (laughing out loud) / TTFN (ta-ta for now)"
  ],
  possibilities: "Телефоны в шляпу → все анонимно переписываются. Найти ещё примеры в интернете.",
  tags: ["textspeak", "жанр", "аутентичность", "B1-B2"]
},

{
  id: 69,
  title: "Advanced Txtspk",
  tagline: "Расшифруй «My smmr hols wr CWOT»",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Глубже исследовать жанр текстспика — через целые тексты, написанные в этом стиле.",
  procedure: [
    "Разогрев: расшифруйте образец (i fot ur rticl w z rly gd...)",
    "Разделить на две группы: Text A / Text B.",
    "В парах: расшифровать → сравнить внутри группы.",
    "Группы A и B обмениваются расшифровками → пишут обратно на txtspk.",
    "Сравнение с оригиналом."
  ],
  examples: [
    "My smmr hols wr CWOT = My summer holidays were a complete waste of time",
    "AAR8, my Ps wr :-) = At any rate, my parents were happy"
  ],
  possibilities: "Домашнее задание: найти ещё тексты в Google. Все пишут на txtspk → отправляют анонимному партнёру из списка.",
  tags: ["textspeak", "жанр", "C1-C2", "технологии"]
},

{
  id: 70,
  title: "Headline Collage",
  tagline: "Коллаж из чанков газетных заголовков",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Замечать и коллекционировать чанки в аутентичных источниках — газетных заголовках.",
  procedure: [
    "Старые газеты/журналы + ножницы + клей + A3 лист.",
    "Ищут интересные чанки в заголовках → вырезают → приклеивают на коллаж.",
    "Выставка коллажей → ходят и сравнивают.",
    "Обсуждение: что нового узнали?"
  ],
  examples: [
    "take the heat off / under fire / fall from grace / ring the changes / at the helm"
  ],
  possibilities: "Онлайн вариант: интернет-версия с копированием + вставкой → распечатать. Копировать заголовки — без вырезания газет.",
  tags: ["газеты", "заголовки", "аутентичность", "B1-C1"]
},

{
  id: 71,
  title: "Old Words, New Partnerships",
  tagline: "74% языка — это первые 1000 слов",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Показать: нужно не учить новые слова — нужно учить НОВЫЕ СОЧЕТАНИЯ уже известных слов.",
  procedure: [
    "Выдайте рекламный или другой аутентичный текст.",
    "Задача: выделить маркером все слова, которые знают.",
    "Посчитать процент → сравнить с соседом.",
    "Покажите статистику: первые 1000 слов = 74.1% языка!",
    "Обсуждение: одно слово появляется в разных чанках → нужно изучать контексты, не новые слова."
  ],
  examples: [
    "make a decision / make sense / make the bed / make do / make headway — всё с «make»"
  ],
  possibilities: "Купите современный словарь — каждое слово живёт в десятках чанков! Это убедительный аргумент в пользу чанков.",
  tags: ["частотность", "словарный запас", "осознанность", "все уровни"]
},

{
  id: 72,
  title: "Chunks in the News",
  tagline: "Встань — когда услышишь «свой» чанк",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate", "advanced"],
  durationKey: "long",
  durationLabel: "40–45 минут",
  purpose: "Работа с новостным текстом: найти, перефразировать и отреагировать на чанки при прослушивании.",
  procedure: [
    "Раздайте чистую копию статьи → самостоятельно найти чанки.",
    "Обсуждение с классом.",
    "Раздайте версию с подчёркнутыми чанками → сравнить свои и учительские.",
    "В парах: перефразируйте подчёркнутые чанки.",
    "Раздайте список синонимичных чанков (в случайном порядке) → соедините с оригиналами.",
    "Читайте статью вслух: ученики встают когда слышат «свой» чанк."
  ],
  examples: [
    "launch an investigation → открыть расследование",
    "at the helm → во главе",
    "call for change → призвать к переменам"
  ],
  possibilities: "Онлайн вариант: ученики сами находят статьи. «Пауза перед чанком» — класс произносит то, что идёт дальше.",
  tags: ["новости", "аутентичность", "аудирование", "B2-C1"]
},

{
  id: 73,
  title: "Speculative Summaries",
  tagline: "Угадай статью по 15 чанкам",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate", "advanced"],
  durationKey: "long",
  durationLabel: "40–45 минут",
  purpose: "Извлечь и активно использовать чанки из аутентичного текста для создания «спекулятивного резюме».",
  procedure: [
    "Ученики выбирают тему (слабая / экзаменационная) → ищут статью ~800 слов.",
    "Выбирают 15 чанков разной длины → записывают на лист.",
    "Передают список другой паре.",
    "Другая пара по чанкам пишет, как им кажется, о чём статья.",
    "Сравнение с оригинальной статьёй."
  ],
  examples: [
    "heavy duty / reusable / one size fits both / a must for emergency car repair / great for sporting events → угадать: emergency raincoat"
  ],
  possibilities: "Учитель даёт список «загадочных» чанков — ученики угадывают тему. Создать свои загадки для других.",
  tags: ["аутентичность", "газеты", "письмо", "B2-C1"]
},

{
  id: 74,
  title: "Twisted Chunks",
  tagline: "Newspaper headlines играют с клише",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Заголовки СМИ часто «скручивают» устойчивые выражения. Продвинутые ученики учатся замечать и понимать этот приём.",
  procedure: [
    "Подготовьте заголовки с «twisted chunks» (из реальных СМИ).",
    "Ученики: угадать оригинальное выражение и понять «скрученную» версию.",
    "Обсудить: что даёт этот приём? (юмор, ирония, новый смысл)"
  ],
  examples: [
    "Заголовок: «Bride and Prejudice» → оригинал: Pride and Prejudice",
    "«Barking up the right tree» → оригинал: barking up the wrong tree"
  ],
  possibilities: "Сбор примеров: ученики на неделю становятся «охотниками за twisted chunks» в СМИ.",
  tags: ["газеты", "заголовки", "twisted clichés", "C1-C2"]
},

{
  id: 75,
  title: "Howzaboutit?",
  tagline: "Чанки из художественных книг",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Использовать художественную прозу как источник чанков. Отметить: в хорошей прозе много черт устной речи.",
  procedure: [
    "Подберите фрагмент романа с живой разговорной речью.",
    "Ученики: найти чанки (в диалогах — особенно).",
    "Добавить к коллекции класса.",
    "Обсудить регистр и контекст."
  ],
  examples: [
    "«Howzaboutit?» (How about it?) — разговорное сокращение из литературы"
  ],
  possibilities: "Связать с Reduction activity: как автор сокращает реплики до чанков.",
  tags: ["художественная литература", "чанки", "аутентичность", "B1-C1"]
},

{
  id: 76,
  title: "Literature through Textspeak",
  tagline: "Ромео и Джульетта в SMS",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Творческое использование двух жанров — классическая литература + textspeak — для осознания особенностей обоих.",
  procedure: [
    "Дайте короткий отрывок из классики.",
    "Задача: переписать ключевые реплики на txtspk.",
    "Презентация в классе.",
    "Обсуждение: что теряется и что сохраняется?"
  ],
  examples: [
    "To be or not to be → 2b or nt 2b",
    "Shall I compare thee to a summer's day? → Shll I cmpr u 2 a smmr dy?"
  ],
  possibilities: "Обратное: дать txtspk — восстановить «классику». Сравнение с LD (lexical density) в обоих жанрах.",
  tags: ["литература", "textspeak", "жанр", "C1-C2"]
},

{
  id: 77,
  title: "Kiss the Sky",
  tagline: "Поём — и замечаем чанки",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20 минут",
  purpose: "Через любимые песни поднять осознанность к чанкам в музыке. «Kiss the sky» — намеренно неправильный монадеграф.",
  procedure: [
    "Ученики вспоминают любимые песни на английском.",
    "Какие чанки они помнят? Записать на доске.",
    "Обсудить: «mondegreens» — как часто мы неправильно слышим чанки в песнях.",
    "Привести пример: «Kiss the sky» vs. «Kiss this guy» (Hendrix — «Purple Haze»)."
  ],
  examples: [
    "All you need is love / Yesterday / Don't stop me now / Somebody that I used to know"
  ],
  possibilities: "Для продвинутых: анализ чанков в трёх разных песнях жанра. Сравнить с Listening for Chunks activity.",
  tags: ["песни", "осознанность", "mondegreen", "все уровни"]
},

{
  id: 78,
  title: "Songs in Your Head",
  tagline: "Что сидит в мозге — и почему там",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Показать: «brain sludge» из песен — это и есть нативный способ запоминания чанков.",
  procedure: [
    "Мозговой штурм: какие английские чанки из песен сразу приходят на ум?",
    "Записать на доске (2–3 минуты).",
    "Обсудить: почему именно эти? Как мы их запомнили?",
    "Связать с концепцией priming — чанки «заряжаются» значением от повторения."
  ],
  examples: [
    "We are the champions / We will rock you / Let it be / All you need is love"
  ],
  possibilities: "Ученики приносят «свои» чанки из песен к следующему уроку. Исследуют, насколько они частотны в BNC.",
  tags: ["brain sludge", "песни", "память", "все уровни"]
},

{
  id: 79,
  title: "Song Titles (and Brackets)",
  tagline: "Что в скобках у названия — это тоже чанк",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15–20 минут",
  purpose: "Исследовать грамматику и лексику названий песен — особенно скобки и подзаголовки.",
  procedure: [
    "Соберите названия песен в скобках: (I Can't Get No) Satisfaction / Dancing Queen (What a Scene)...",
    "Обсуждение грамматики: почему в скобках?",
    "Ученики находят свои примеры на телефоне или по памяти.",
    "Какие чанки в названиях наиболее выразительны?"
  ],
  examples: [
    "(I Can't Get No) Satisfaction",
    "Hey Jude (Don't Make It Bad)",
    "Roxanne (You Don't Have to Put On the Red Light)"
  ],
  possibilities: "Продолжение: Film titles — то же самое для названий фильмов.",
  tags: ["песни", "названия", "грамматика", "B1-C1"]
},

{
  id: 80,
  title: "Film Titles",
  tagline: "Gone with the Wind — чанк или нет?",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Исследовать названия фильмов как источник чанков и культурных отсылок.",
  procedure: [
    "Напишите несколько знаменитых названий фильмов.",
    "Обсуждение: какие из них — устойчивые выражения? Какие — чанки?",
    "Ученики придумывают: какое название-чанк придумали бы для своего фильма?"
  ],
  examples: [
    "The Sound of Music / Gone with the Wind / No Country for Old Men / Kill Bill"
  ],
  possibilities: "Связать с Twisted Chunks: переделать название фильма в «twisted» версию.",
  tags: ["кино", "аутентичность", "культура", "B1-C1"]
},

{
  id: 81,
  title: "Chunk in Cheek",
  tagline: "Юмор языковой игры",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Понять: язык часто используется иронически и игриво — через «tongue in cheek» и другие примеры.",
  procedure: [
    "Объясните «tongue in cheek».",
    "Дайте примеры языковой игры с чанками (рекламы, названия магазинов).",
    "Ученики ищут свои примеры."
  ],
  examples: [
    "Curl up and dry (парикмахерская — twist: «curl up and die»)",
    "A fish called Wanda (фильм-twist идиомы)"
  ],
  possibilities: "Создать классный «банк юмористических чанков» — пополнять в течение курса.",
  tags: ["юмор", "языковая игра", "C1-C2", "идиомы"]
},

{
  id: 82,
  title: "From English to L1",
  tagline: "Переведи чанк — и объясни почему",
  chapter: "Глава 4: Authentic Contexts",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Использовать L1 как ресурс при переводе чанков — замечая, что прямой перевод часто невозможен.",
  procedure: [
    "Дайте 10 английских чанков.",
    "Ученики переводят на родной язык — как можно естественнее.",
    "Обсуждение: когда прямой перевод работает? Когда нет?",
    "Поиск ближайшего аналога в L1."
  ],
  examples: [
    "break a leg → «Ни пуха, ни пера!»",
    "it's raining cats and dogs → «льёт как из ведра»"
  ],
  possibilities: "Обратное задание: From L1 to English — дать чанки на родном языке, найти эквивалент.",
  tags: ["перевод", "L1", "все уровни", "межъязыковое"]
},

// ─── CHAPTER 5: In Data ───────────────────────────────────────

{
  id: 83,
  title: "Very High Frequency: Chunk Champion",
  tagline: "BNC — у кого больше очков?",
  chapter: "Глава 5: In Data",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Ввести Британский национальный корпус (BNC) и показать, как проверить частотность чанка.",
  procedure: [
    "Объясните, что такое BNC (200 млн слов современного английского).",
    "Соревнование: кто предложит самый частотный чанк из списка?",
    "Ученики выдвигают кандидатов — все угадывают числа.",
    "Проверка через BNC (сайт или распечатки)."
  ],
  examples: [
    "talking about → 5,385 / at the moment → 5,114",
    "raining cats and dogs → только 2 раза в BNC!"
  ],
  possibilities: "Связать с Opinion vs Data: учеников удивляет разница между тем, что «кажется частым», и реальной статистикой.",
  tags: ["BNC", "корпус", "частотность", "C1-C2"]
},

{
  id: 84,
  title: "Chunk Quest",
  tagline: "Исследование с BNC",
  chapter: "Глава 5: In Data",
  levels: ["advanced"],
  durationKey: "long",
  durationLabel: "35–45 минут",
  purpose: "Научить использовать BNC для самостоятельного исследования чанков. Data Driven Learning.",
  procedure: [
    "Объясните интерфейс BNC simple search.",
    "Каждый ученик выбирает слово для исследования.",
    "Ищут: частотность, контексты, окружение.",
    "Составляют мини-отчёт: самые частые чанки с этим словом.",
    "Презентация классу."
  ],
  examples: [
    "have a bath (145 раз в BNC) vs. take a bath (26 раз)",
    "have a shower vs. take a shower → самостоятельно проверить!"
  ],
  possibilities: "Домашнее задание: Googlefight — сравнить два чанка. Быстрое и убедительное доказательство частотности.",
  tags: ["BNC", "DDL", "корпус", "C1-C2"]
},

{
  id: 85,
  title: "Fight It Out!",
  tagline: "Googlefight: have a shower vs. take a shower",
  chapter: "Глава 5: In Data",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Использовать Google как корпус для быстрого сравнения частотности двух чанков.",
  procedure: [
    "Объясните Googlefight или простой поиск с кавычками.",
    "Вопрос: have a bath или take a bath? Ученики выдвигают гипотезы.",
    "Проверка (have a bath: 55 млн vs. take a bath: 23 млн).",
    "В парах: придумать другие спорные пары и проверить."
  ],
  examples: [
    "have a bath vs. take a bath",
    "make a decision vs. take a decision",
    "do homework vs. make homework"
  ],
  possibilities: "«Fight for culture»: сравнить культурные отличия — British vs. American English.",
  tags: ["Google", "частотность", "DDL", "B2-C2"]
},

{
  id: 86,
  title: "Chunk Bingo",
  tagline: "BINGO — если угадал чанк!",
  chapter: "Глава 5: In Data",
  levels: ["intermediate"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Повторить чанки через игру в бинго — с данными из BNC или учебника.",
  procedure: [
    "Каждый ученик заполняет карточку бинго (3×3 или 4×4) чанками из изученного материала.",
    "Учитель называет определение или контекст — ученик вычёркивает чанк.",
    "BINGO — полная строка/колонка.",
    "Победитель называет свои чанки — проверка."
  ],
  examples: [
    "«Используется когда говоришь по-своему» → in my opinion",
    "«Делать что-то бесполезно» → barking up the wrong tree"
  ],
  possibilities: "Можно сделать онлайн версию. Ученики сами составляют карточки для другой группы.",
  tags: ["игра", "повторение", "bingo", "B1-B2"]
},

{
  id: 87,
  title: "Top 20 Words",
  tagline: "Yeah, mm, know — 5% языка",
  chapter: "Глава 5: In Data",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Показать: самые частые слова английского — часто не те, что учат в учебниках. Осознанность через данные.",
  procedure: [
    "Раздайте список Top 20 наиболее частых слов из BNC.",
    "Обсуждение: удивило ли что-то?",
    "Найти все чанки с каждым словом из списка.",
    "yeah / mm / know — вместе около 5% разговорного языка!"
  ],
  examples: [
    "Top words: the / of / and / to / a / in / that / it / is / I / for / you / know / yeah / mm"
  ],
  possibilities: "Связать с Gossip activity. Попросить найти в корпусе типичное окружение слов: yeah — in what position? What before and after?",
  tags: ["BNC", "частотность", "осознанность", "B2-C1"]
},

{
  id: 88,
  title: "Opinion versus Data",
  tagline: "Что вы думали — и что говорит BNC",
  chapter: "Глава 5: In Data",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Развить умение принимать корпусные данные, даже если они противоречат интуиции. Практика DDL.",
  procedure: [
    "Запишите на доске 5–6 чанков.",
    "Ученики угадывают: какой встречается чаще? Голосование.",
    "Проверка через BNC или Google.",
    "Обсуждение: почему интуиция ошибается?"
  ],
  examples: [
    "raining cats and dogs (2 раза в BNC) vs. at the moment (5,114 раз)",
    "I think so vs. I suppose so — угадайте который чаще"
  ],
  possibilities: "Связать с Fight it Out и Chunk Champion. Создать «банк сюрпризов» — самые удивительные результаты.",
  tags: ["BNC", "DDL", "данные", "C1-C2"]
},

{
  id: 89,
  title: "Complete the Collocation",
  tagline: "Заполни пропуск — из данных корпуса",
  chapter: "Глава 5: In Data",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Практиковать коллокации с опорой на корпус. Сформировать умение искать «вероятное» сочетание.",
  procedure: [
    "Раздайте предложения с пропусками (глаголы / прилагательные из корпуса).",
    "В парах: выбрать наиболее вероятное слово.",
    "Проверка через словарь или BNC.",
    "Обсуждение: одинаково ли «правильны» альтернативы?"
  ],
  examples: [
    "make / take / do / have a decision → которое самое вероятное?",
    "a ____ smile: warm / wide / big / broad → что говорит корпус?"
  ],
  possibilities: "Ученики составляют свои «пропуски» для других — отличная подготовка к экзамену.",
  tags: ["коллокации", "корпус", "экзамены", "B2-C2"]
},

{
  id: 90,
  title: "Friendly Facilities",
  tagline: "Создай свой мини-корпус по теме",
  chapter: "Глава 5: In Data",
  levels: ["intermediate", "advanced"],
  durationKey: "long",
  durationLabel: "35–40 минут",
  purpose: "Создать тематический мини-корпус чанков из аутентичных источников. Практика DDL.",
  procedure: [
    "Выберите тему (путешествия / спорт / еда / технологии).",
    "В группах: собрать 15–20 чанков из разных источников (сайты, газеты, реклама).",
    "Записать в согласованном формате.",
    "Создать «классный словарь» по теме — добавлять постепенно."
  ],
  examples: [
    "travel: check in / board the flight / fasten seatbelt / overhead locker / window/aisle seat"
  ],
  possibilities: "Онлайн корпус класса — общий документ, который пополняется весь курс.",
  tags: ["мини-корпус", "DDL", "тематика", "B1-C1"]
},

{
  id: 91,
  title: "Google the Chunk",
  tagline: "Google — твой корпус на миллиард слов",
  chapter: "Глава 5: In Data",
  levels: ["intermediate", "advanced"],
  durationKey: "short",
  durationLabel: "15 минут",
  purpose: "Научить использовать Google как инструмент проверки чанков. Быстро, доступно, убедительно.",
  procedure: [
    "Объясните: поиск в кавычках даёт точный чанк.",
    "Дайте сомнительные чанки — ученики быстро проверяют на телефонах.",
    "Обсуждение результатов.",
    "Развить привычку: «не уверен — гугли чанк»."
  ],
  examples: [
    "\"have a bath\" → 55,400,000 / \"take a bath\" → 23,600,000",
    "\"make a mistake\" vs. \"do a mistake\" → огромная разница!"
  ],
  possibilities: "Googlefight.com — сравнивать два чанка визуально.",
  tags: ["Google", "частотность", "DDL", "B1-C2"]
},

{
  id: 92,
  title: "From Chunks to Sentences",
  tagline: "Чанк → предложение → абзац",
  chapter: "Глава 5: In Data",
  levels: ["beginner", "intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "20–25 минут",
  purpose: "Тренировать движение от готового чанка к полному предложению — природный процесс построения речи.",
  procedure: [
    "Дайте список чанков по теме.",
    "Задача: построить предложения → связать в абзац.",
    "Обсудить: насколько легче писать, когда чанки уже «готовы»?"
  ],
  examples: [
    "beer → nice cold beer → I'm going to have a nice cold beer after the lesson.",
    "go shopping → go shopping on Saturday → We often go shopping on Saturday mornings."
  ],
  possibilities: "Обратное: дать предложения — выделить чанки. Затем использовать чанки в новом контексте.",
  tags: ["письмо", "чанки", "построение предложений", "все уровни"]
},

{
  id: 93,
  title: "Going for a Song",
  tagline: "Создаём учебный конкорданс из учебника",
  chapter: "Глава 5: In Data",
  levels: ["intermediate", "advanced"],
  durationKey: "long",
  durationLabel: "35–40 минут",
  purpose: "Создать классный конкорданс из текстов учебника — «лексический подход» к работе с курсбуком.",
  procedure: [
    "Выберите ключевое слово (из пройденной темы).",
    "Каждый просматривает разные части учебника и записывает предложения с этим словом.",
    "Составьте конкорданс на доске/стене — ключевое слово по центру.",
    "Обсудите: что заметили о значениях и контекстах?"
  ],
  examples: [
    "Слово «work»: work hard / work late / work out / work on / work together / out of work / work of art"
  ],
  possibilities: "Интернет: найти это же слово в BNC → сравнить с учебником.",
  tags: ["конкорданс", "учебник", "DDL", "B1-C1"]
},

{
  id: 94,
  title: "The Tip of the Iceberg",
  tagline: "Ты знаешь верхушку — а что под водой?",
  chapter: "Глава 5: In Data",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Осознать: для каждого слова в словаре — огромное количество чанков, о которых ученики ещё не знают.",
  procedure: [
    "Возьмите простое слово (make / take / run).",
    "Ученики записывают все знакомые чанки за 2 минуты.",
    "Сравните с корпусным словарём: сколько ещё страниц примеров!",
    "Это «верхушка айсберга» — вот почему чанки важно изучать систематически."
  ],
  examples: [
    "make: известные (make a mistake) / неизвестные (make headway / make do / make of something / make the grade)"
  ],
  possibilities: "Упражнение «айсберг»: нарисовать айсберг — наверху то, что знают, под водой — ещё столько же.",
  tags: ["метафора", "осознанность", "корпус", "C1-C2"]
},

{
  id: 95,
  title: "Dictionary versus Dictionary",
  tagline: "Cobuild vs. старый словарь — почувствуй разницу",
  chapter: "Глава 5: In Data",
  levels: ["intermediate", "advanced"],
  durationKey: "medium",
  durationLabel: "25–30 минут",
  purpose: "Сравнить старые и корпусные словари на конкретном примере. Убедить инвестировать в современный словарь.",
  procedure: [
    "Дайте несколько словарей — старые и корпусные.",
    "Все ищут одно слово: take / get / make.",
    "Сравнивают: количество чанков, контексты, частотность.",
    "Какой словарь даёт больше для понимания реального языка?"
  ],
  examples: [
    "Старый словарь: take → взять, принять, взять (несколько значений)",
    "Cobuild: take → 30+ страниц чанков в контексте!"
  ],
  possibilities: "Онлайн словари: Macmillan / Cambridge / Longman — сравнить интерфейсы.",
  tags: ["словари", "корпус", "осознанность", "B2-C1"]
},

{
  id: 96,
  title: "Picture This!",
  tagline: "Картинки + BNC = визуальный корпус",
  chapter: "Глава 5: In Data",
  levels: ["beginner", "intermediate"],
  durationKey: "medium",
  durationLabel: "20 минут",
  purpose: "Использовать картинки как отправную точку для корпусного исследования чанков.",
  procedure: [
    "Покажите картинку — ученики записывают связанные чанки.",
    "Проверяют частотность в BNC или Google.",
    "Добавляют новые чанки из корпуса, которые подходят к картинке.",
    "Используют для говорения или письма."
  ],
  examples: [
    "Картинка пляжа: sandy beach / golden sand / crash of waves / sun-bather / wave goodbye"
  ],
  possibilities: "Связать с Chunks in the Picture (Chapter 1) — но теперь с корпусной верификацией.",
  tags: ["картинки", "корпус", "визуальный", "A2-B2"]
},

{
  id: 97,
  title: "Picture Dictionaries Online",
  tagline: "Тематический словарь как источник чанков",
  chapter: "Глава 5: In Data",
  levels: ["beginner"],
  durationKey: "medium",
  durationLabel: "20 минут",
  purpose: "Использовать онлайн картинные словари для построения чанков вокруг тематической лексики.",
  procedure: [
    "Выберите тему: кухня / транспорт / одежда.",
    "Используйте онлайн картинный словарь.",
    "Для каждого предмета: записать 3–5 чанков.",
    "Обмен и проверка."
  ],
  examples: [
    "kitchen: chop vegetables / boil water / frying pan / kitchen sink / wash up"
  ],
  possibilities: "Ученики сами создают картинный мини-словарь по теме — с чанками вместо отдельных слов.",
  tags: ["картинный словарь", "beginner", "тематика", "A1-B1"]
},

{
  id: 98,
  title: "Word Sketch",
  tagline: "Sketch Engine — профессиональный инструмент",
  chapter: "Глава 5: In Data",
  levels: ["advanced"],
  durationKey: "long",
  durationLabel: "40–45 минут",
  purpose: "Ввести Sketch Engine — инструмент лексикографов. Показать, как выглядит «портрет слова» в данных.",
  procedure: [
    "Объясните: Sketch Engine показывает типичные коллокаты слова из огромного корпуса.",
    "Демонстрация на примере: введите слово → word sketch → статистические таблицы.",
    "Ученики исследуют своё слово.",
    "Сравнение: что ожидали? Что удивило?"
  ],
  examples: [
    "strong: strong coffee / strong wind / strong argument / strong economy — и НЕ strong tea (в BrE чаще)"
  ],
  possibilities: "Sketch Engine — бесплатный период для преподавателей. Комбинировать с Chunk Quest и DDL activities.",
  tags: ["Sketch Engine", "DDL", "лексикография", "C1-C2"]
},

{
  id: 99,
  title: "Your Last Chance",
  tagline: "Можно ли сказать это иначе?",
  chapter: "Глава 5: In Data",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Финальное упражнение: проверить, насколько учащиеся научились оценивать вероятность чанков.",
  procedure: [
    "Раздайте набор чанков — часть вероятные, часть нет.",
    "Ученики по одному проверяют в BNC или Google.",
    "Обсуждение: почему одни вероятны, другие нет?"
  ],
  examples: [
    "unlikely: *a large importance / *very importantly speaking",
    "likely: of great importance / importantly"
  ],
  possibilities: "Итоговое задание: ученики создают собственный «тест» для других — 10 вероятных и 5 невероятных чанков.",
  tags: ["BNC", "финальное", "вероятность", "C1-C2"]
},

{
  id: 100,
  title: "Questions, Queries and Quibbles",
  tagline: "BNC как арбитр в споре о языке",
  chapter: "Глава 5: In Data",
  levels: ["advanced"],
  durationKey: "medium",
  durationLabel: "25 минут",
  purpose: "Показать: BNC решает спорные вопросы о языке объективно — на основе данных.",
  procedure: [
    "Соберите «спорные» вопросы от учеников: что правильно?",
    "Проверяйте по BNC или Google вместе.",
    "Обсуждение: доверяем ли мы данным или интуиции?"
  ],
  examples: [
    "have a bath vs. take a bath → данные решают спор",
    "different from / different to / different than → что чаще в BrE?"
  ],
  possibilities: "Создать «книгу вопросов» — в течение курса каждый записывает сомнения → в конце курса проверить все с BNC.",
  tags: ["BNC", "спорные вопросы", "DDL", "C1-C2"]
}

]; // end activities array
