class PageContent {
    constructor() {
        this.initPageContent();
    }

    initPageContent() {
        this.mainContentInside = document.querySelector(
            ".main-content__inside",
        );
        this.mainContentInside.innerHTML = `
        <p>Приглашаем вас провести зимние каникулы в уютной атмосфере книжных гостиных и творческих мастерских. Библиотеки СМИБС
    подготовили разнообразную программу новогодних и рождественских событий, где каждый найдет интересные встречи,
    квесты и мастер-классы для всей семьи. Добро пожаловать в мир зимнего волшебства и добрых историй!</p>
<p> </p>

<div id="anchorDay_0" class="section__anchor">
    <h2>Декабрь</h2><br><br>
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">16 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong>15:00</strong> Творческая мастерская <strong>«Новогоднее
        волшебство»</strong></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">Знакомство с традициями новогоднего маскарада, участие в играх и викторинах, изготовление маскарадной маски под руководством ведущего</span><br/><span
            class="qwen-markdown-text"><span>Центральная городская библиотека имени Крупской</span>, Маяковского, 19</span>
    </div>
    <div class="qwen-markdown-space"> </div>
</div>

<div id="anchorDay_1" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">18 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong>18:00</strong> Концертная программа <strong>«Зимние
        истории»</strong></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">Выступление учащихся ДШИ № 17, интерактивный обзор праздничных книг, чтение отрывков вслух и написание писем Деду Морозу от имени литературного героя</span><br/><span
            class="qwen-markdown-text">Библиотека № 8, Николая Панова, 30</span></div>
    <div class="qwen-markdown-space"> </div>
</div>

<div id="anchorDay_2" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">20 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong>13:00</strong> Лекция-беседа <strong>«Новый год: как это было
        в СССР»</strong></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">Рассказ об особенностях встречи Нового года в СССР: о подготовке, ёлке, традиционных подарках и телевизионных традициях</span><br/><span
            class="qwen-markdown-text">Библиотека № 34, Молодежный переулок, 21</span></div>
    <div class="qwen-markdown-space"> </div>
</div>

<div id="anchorDay_3" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">21 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"><strong>12:00</strong> Творческая мастерская <strong>«Почта Деда Мороза: мастерская писем»</strong></span><br/><span
            class="qwen-markdown-text">Чтение сказки Владимира Сутеева «Ёлка» и практикум по написанию и оформлению письма Деду Морозу в стилизованные конверты</span><br/><span
            class="qwen-markdown-text">Библиотека № 6, Гродненская, 1</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"><strong>12:00</strong> Литературно-игровая программа <strong>«Зимний лес»</strong></span><br/><span
            class="qwen-markdown-text">Чтение зимних сказок и стихов, весёлые игры («Угадай новогоднее чудо», «Снежинка-загадка») и создание открытки с зимним пейзажем в технике аппликации</span><br/><span
            class="qwen-markdown-text">Библиотека № 23, Севастопольская, 53</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"><strong>12:45</strong> Познавательный час <strong>«Волшебство новогодних открыток»</strong></span><br/><span
            class="qwen-markdown-text">Рассказ об истории новогодних персонажей и советских открыток, мастер-класс по созданию новогодней открытки</span><br/><span
            class="qwen-markdown-text">Библиотека № 34, Молодежный переулок, 21</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"><strong>14:00</strong> Литературная гостиная <strong>«Праздник в каждый дом приходит!»</strong></span><br/><span
            class="qwen-markdown-text">Обсуждение того, как авторы передают атмосферу праздника, и создание «календаря маленьких праздников» из книг для семейной аудитории</span><br/><span
            class="qwen-markdown-text">Библиотека № 8, Николая Панова, 30</span></div>
    <div class="qwen-markdown-space"> </div>
</div>

<div id="anchorDay_4" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">22 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"><strong>12:00</strong> Познавательно-игровая программа <strong>«В ожидании чуда»</strong></span><br/><span
            class="qwen-markdown-text">Чтение стихотворений и прозы о зиме, выступление воспитанников школы искусств им. Дунаевского с новогодней программой</span><br/><span
            class="qwen-markdown-text">Библиотека № 23, Севастопольская, 53</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"><strong>12:00</strong> Литературная игра-викторина <strong>«Снежные страницы»</strong></span><br/><span
            class="qwen-markdown-text">Новогодние загадки и игры на основе цитат из произведений о зиме, размышления над фразами из «волшебной шляпы»</span><br/><span
            class="qwen-markdown-text">Библиотека № 6, Гродненская, 1</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span
            class="qwen-markdown-text"><strong>15:00</strong> Концерт <strong>«В ожидании праздника»</strong></span><br/><span
            class="qwen-markdown-text">Лирические новогодние композиции и мелодии в исполнении солистки Самарского академического театра оперы и балета Натальи Бондаревой</span><br/><span
            class="qwen-markdown-text">Библиотека № 11, Аэродромная, 58</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"><strong>15:00</strong> Познавательный час <strong>«Новогодняя игрушка»</strong></span><br/><span
            class="qwen-markdown-text">История обычая украшать ёлку и мастер-класс по изготовлению ёлочных украшений из ваты, бумаги и фольги в стиле СССР</span><br/><span
            class="qwen-markdown-text">Библиотека № 24, Спутника, 10</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"><strong>18:00</strong> Интерактивный обзор <strong>«Обзор книг на новогоднюю тематику для детей и юношества»</strong></span><br/><span
            class="qwen-markdown-text">Презентация книжной выставки «Новогодний карнавал», выполнение заданий у выставки и выбор книг для чтения</span><br/><span
            class="qwen-markdown-text"><span>Центральная городская библиотека имени Крупской</span>, Маяковского, 19</span>
    </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"> </span></div>
</div>

<div id="anchorDay_5" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr" data-spm-anchor-id="a2ty_o01.29997173.0.i60.632ec921d8jn7e"><span
            class="qwen-markdown-text">23 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr" data-spm-anchor-id="a2ty_o01.29997173.0.i60.632ec921d8jn7e">
        <strong><span class="qwen-markdown-strong" dir="auto">11:00</span></strong><span class="qwen-markdown-text"> Беседа с творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Подарки Деда Мороза»</span></strong><br/><span
            class="qwen-markdown-text">Участники побеседуют о традициях празднования Нового года, поразмышляют о важности дарить и принимать подарки, а затем изготовят новогодние сувениры в технике объёмной аппликации.</span><br/><span
            class="qwen-markdown-text">Библиотека № 21, Георгия Димитрова, 7</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Литературно-игровая программа с творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Школа снеговиков»</span></strong><br/><span
            class="qwen-markdown-text">Вместе с героями книг Андрея Усачёва участники заглянут в деревню Дедморозовку, познакомятся с озорными снеговиками, выполнят интерактивные задания и создадут собственного снеговика-персонажа.</span><br/><span
            class="qwen-markdown-text">Библиотека № 8, Николая Панова, 30</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Творческая мастерская </span><strong><span class="qwen-markdown-strong"
                                                                                   dir="ltr">«Мастерская новогодних чудес»</span></strong><br/><span
            class="qwen-markdown-text">Участники своими руками создадут авторские ёлочные игрушки из ярких материалов, которые станут милым подарком для близких или украшением для новогодней ёлки.</span><br/><span
            class="qwen-markdown-text">Библиотека № 22, Транзитная, 71</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Литературная игра-путешествие с мастер-классом </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Путешествие по новогодним сказкам»</span></strong><br/><span
            class="qwen-markdown-text">Участники отправятся в путешествие по страницам волшебных историй, помогут Деду Морозу собрать рассыпавшиеся строчки стихотворений, расшифруют тайное послание и сделают снежинку-закладку.</span><br/><span
            class="qwen-markdown-text">Библиотека № 23, Севастопольская, 53</span></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"> </span></div>
</div>

<div id="anchorDay_6" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">24 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">11:00</span></strong><span
            class="qwen-markdown-text"> Литературная игра-квест </span><strong><span class="qwen-markdown-strong"
                                                                                     dir="ltr">«Маскарад чудес»</span></strong><br/><span
            class="qwen-markdown-text">Маски из русских сказок оживают: участникам предстоит помочь Царевичу отгадать хитрые загадки Василисы Премудрой и рассмешить царевну Несмеяну, чтобы получить волшебный снежок, указывающий путь к подаркам.</span><br/><span
            class="qwen-markdown-text">Библиотека № 6, Гродненская, 1</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Познавательный час с творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Скоро, скоро Новый год!»</span></strong><br/><span
            class="qwen-markdown-text">Ребята познакомятся с историей любимых зимних символов, а затем своими руками создадут праздничные поделки из бумаги: ёлочные игрушки, открытки или нарядные снежинки.</span><br/><span
            class="qwen-markdown-text">Библиотека № 15, Республиканская, 59</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Арт-час с творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Кружево новогодней ёлки»</span></strong><br/><span
            class="qwen-markdown-text">Участники узнают, как кружево и ажурные узоры стали мотивом новогоднего оформления, и создадут собственные ажурные элементы для украшения ёлки, осваивая простые приёмы работы с бумагой.</span><br/><span
            class="qwen-markdown-text">Библиотека № 15, Республиканская, 59</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Музыкальный вечер </span><strong><span class="qwen-markdown-strong" dir="ltr">«Новогоднее настроение»</span></strong><br/><span
            class="qwen-markdown-text">Программа, объединяющая разные эпохи и жанры: от классических новогодних мелодий до ретро-хитов, с возможностью для гостей рассказать, почему та или иная песня вызывает особые чувства.</span><br/><span
            class="qwen-markdown-text">Библиотека № 6, Гродненская, 1</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Литературно-музыкальная программа </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Волшебные мелодии»</span></strong><br/><span
            class="qwen-markdown-text">В исполнении солистки театра оперы и балета Натальи Бондаревой прозвучат проникновенные зимние песни и лирические стихотворения о зиме, согревающие даже в самый холодный день.</span><br/><span
            class="qwen-markdown-text">Библиотека № 23, Севастопольская, 53</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Вечер отдыха с элементами мини-театра </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Волшебный праздник»</span></strong><br/><span
            class="qwen-markdown-text">Вечер отдыха для читателей старшего поколения с импровизированным мини-театром на новогоднюю тему, увлекательными заданиями, беспроигрышной лотереей и общим чаепитием.</span><br/><span
            class="qwen-markdown-text">Библиотека № 10, Фестивальная, 4</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">16:00</span></strong><span
            class="qwen-markdown-text"> Праздничная программа с концертом </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Вот и снова Новый год!»</span></strong><br/><span
            class="qwen-markdown-text">Гостей ждёт участие в новогодней литературной викторине, музыкальном конкурсе «Новогодние хиты» и литературной игре. Завершит мероприятие выступление Академического хора ветеранов труда «Созвучие».</span><br/><span
            class="qwen-markdown-text">Библиотека № 16, Краснодонская, 13</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">17:00</span></strong><span
            class="qwen-markdown-text"> Познавательная программа </span><strong><span class="qwen-markdown-strong"
                                                                                      dir="ltr">«Новый год стоит на пороге»</span></strong><br/><span
            class="qwen-markdown-text">Гостей ждёт знакомство с новогодними традициями, стихотворения и песни о зиме, а также игры, загадки и викторина.</span><br/><span
            class="qwen-markdown-text">Библиотека № 34, Молодежный переулок, 21</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">17:30</span></strong><span
            class="qwen-markdown-text"> Тематическая встреча-беседа с творческим заданием </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Рождественские традиции в Италии и России»</span></strong><br/><span
            class="qwen-markdown-text">Слушатели узнают о рождественских традициях в Италии, сравнят их с российскими, вспомнят главных персонажей и попробуют сочинить свой рождественский рассказ на русском и итальянском языках.</span><br/><span
            class="qwen-markdown-text">Библиотека № 5, Аэродромная, 9</span></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"> </span></div>
</div>

<div id="anchorDay_7" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">25 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">16:00</span></strong><span
            class="qwen-markdown-text"> Литературная игра с викториной и чаепитием </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Время исполнения желаний»</span></strong><br/><span
            class="qwen-markdown-text">Участники совершат путешествие по страницам любимых книг, разгадают зашифрованные послания от сказочных героев, соберут «снежный» пазл из цитат и поговорят о семейных традициях чтения.</span><br/><span
            class="qwen-markdown-text">Библиотека № 30, посёлок Мехзавод, квартал 15, дом 3</span></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"> </span></div>
</div>
    
    <div id="anchorDay_8" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">27 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">11:00</span></strong><span
            class="qwen-markdown-text"> Литературная гостиная с конкурсной программой </span><strong><span
            class="qwen-markdown-strong"
            dir="ltr">«Смехом, шуткой, без забот мы встречаем Новый год»</span></strong><br/><span
            class="qwen-markdown-text">Участники узнают, как отмечали Новый год и Рождество в разные эпохи, вспомнят народные приметы, почитают весёлые зимние рассказы и поучаствуют в конкурсе на лучшее новогоднее поздравление.</span><br/><span
            class="qwen-markdown-text">Библиотека № 5, Аэродромная, 9</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Час досуга с игровыми элементами </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Новый год на планете Земля»</span></strong><br/><span
            class="qwen-markdown-text">Беседа об истории празднования Нового года в разных странах, в том числе на Руси при Петре Великом, и шуточные пожелания для каждого знака зодиака на 2027 год.</span><br/><span
            class="qwen-markdown-text">Библиотека № 26, Симферопольская, 2</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">16:00</span></strong><span
            class="qwen-markdown-text"> Концерт </span><strong><span class="qwen-markdown-strong" dir="ltr">«Праздник в гости к нам приходит»</span></strong><br/><span
            class="qwen-markdown-text">В программе — любимые зимние и новогодние песни из советских мультфильмов и кино, романсы и народная музыка в исполнении студентов и преподавателей СГИКа.</span><br/><span
            class="qwen-markdown-text">Центральная городская библиотека имени Крупской, Маяковского, 19</span></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"> </span></div>
</div>

<div id="anchorDay_9" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">28 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Литературные чтения с играми и викториной </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Литературная ёлка: Новый год в мире книг»</span></strong><br/><span
            class="qwen-markdown-text">Чтение и обсуждение новогодних рассказов и стихов, литературные игры по зимним сказкам и просмотр книжной выставки «Новогодний книговорот».</span><br/><span
            class="qwen-markdown-text">Библиотека № 22, Транзитная, 71</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:45</span></strong><span
            class="qwen-markdown-text"> Беседа с мастер-классом </span><strong><span class="qwen-markdown-strong"
                                                                                     dir="ltr">«Ёлка в стиле ретро»</span></strong><br/><span
            class="qwen-markdown-text">Участники вспомнят о ёлочных украшениях в СССР и сделают ретро-игрушку своими руками.</span><br/><span
            class="qwen-markdown-text">Библиотека № 34, Молодежный переулок, 21</span></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"> </span></div>
</div>
    
    <div id="anchorDay_10" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">29 декабря</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Праздничная программа с конкурсами </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Новогодний огонёк в стиле СССР»</span></strong><br/><span
            class="qwen-markdown-text">Знакомство с традициями празднования Нового года в СССР, участие в музыкальных конкурсах, викторинах и чтение зимних стихотворений.</span><br/><span
            class="qwen-markdown-text">Библиотека № 24, Спутника, 10</span></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"> </span></div>
</div>

<div id="anchorDay_11" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">4 января</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Настольно-ролевая игра </span><strong><span class="qwen-markdown-strong"
                                                                                    dir="ltr">«Домовой, который не хотел перемен»</span></strong><br/><span
            class="qwen-markdown-text">Игрокам предстоит разобраться в странностях кануна Рождества, познакомиться с хранителем дома и найти способ помирить старое с новым в этой камерной истории с диалогами и загадками.</span><br/><span
            class="qwen-markdown-text">Библиотека № 7, Владимирская, 34</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Громкие чтения с викториной и мастер-классом </span><strong><span
            class="qwen-markdown-strong"
            dir="ltr">«Рождественское чудо: читаем Гофмана вместе»</span></strong><br/><span class="qwen-markdown-text">Библиотекарь прочитает отрывок из сказки Гофмана «Щелкунчик», проведёт тематическую викторину, а в финале предложит сделать новогоднюю игрушку «Щелкунчик».</span><br/><span
            class="qwen-markdown-text">Библиотека № 26, Симферопольская, 2</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Интеллектуальная игра-квиз </span><strong><span class="qwen-markdown-strong"
                                                                                        dir="ltr">«Символы и старинные традиции Рождества и Нового года»</span></strong><br/><span
            class="qwen-markdown-text">Вопросы по 6 категориям в порядке возрастания сложности: история праздника, растения-символы, Дед Мороз, угощения, открытки, книги.</span><br/><span
            class="qwen-markdown-text">Библиотека № 33, переулок Ново-Молодёжный, 19</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Беспроигрышная лотерея с заданиями </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Сундук Деда Мороза»</span></strong><br/><span
            class="qwen-markdown-text">Участники выбирают билетики с посланием от Деда Мороза и выполняют различные задания, за правильное выполнение которых получают призы.</span><br/><span
            class="qwen-markdown-text">Библиотека № 8, Николая Панова, 30</span></div>
    <div class="qwen-markdown-space"><strong> </strong></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Литературно-художественная гостиная </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Рождественский свет: слово и образ»</span></strong><br/><span
            class="qwen-markdown-text">Чтение стихов Б. Пастернака, Ф. Тютчева, А. Блока и рассмотрение рождественских сюжетов в картинах З. Серебряковой, А. Корзухина, Ф. Сычкова.</span><br/><span
            class="qwen-markdown-text">Библиотека № 28, Сергея Лазо, 46</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Литературный час (беседа с обсуждением) </span><strong><span
            class="qwen-markdown-strong"
            dir="ltr">«Святки. Святочные гадания в произведениях русских писателей»</span></strong><br/><span
            class="qwen-markdown-text">Материал по старинным рождественским традициям и святочным гаданиям в произведениях Н.В. Гоголя, В.А. Жуковского, А.С. Пушкина и А.А. Фета.</span><br/><span
            class="qwen-markdown-text">Библиотека № 31, Труда, 10</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:30</span></strong><span
            class="qwen-markdown-text"> Театрализованный спектакль </span><strong><span class="qwen-markdown-strong"
                                                                                        dir="ltr">«Сказка сказывается»</span></strong><br/><span
            class="qwen-markdown-text">Спектакль «Снегурочка» по мотивам русской народной сказки и пьесы А.Н. Островского.</span><br/><span
            class="qwen-markdown-text">Библиотека № 9, Ленинградская, 73 А</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Игра-квест по станциям </span><strong><span class="qwen-markdown-strong"
                                                                                    dir="ltr">«Новогоднее приключение: в поисках волшебных снежинок»</span></strong><br/><span
            class="qwen-markdown-text">Участники пройдут несколько станций: отгадают зимние загадки, соберут новогодние пожелания из букв, угадают звериные следы, смастерят праздничные игрушки и поучаствуют в танцевальной минутке.</span><br/><span
            class="qwen-markdown-text">Библиотека № 6, Гродненская, 1</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Выставка-просмотр с экскурсией </span><strong><span class="qwen-markdown-strong"
                                                                                            dir="ltr">«Новогоднее волшебство из прошлого: игрушки, открытки, Дед Мороз»</span></strong><br/><span
            class="qwen-markdown-text">Знакомство с новогодними экспонатами из личных коллекций читателей библиотеки.</span><br/><span
            class="qwen-markdown-text">Библиотека № 28, С. Лазо, 46</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Концерт </span><strong><span class="qwen-markdown-strong" dir="ltr">«К нам приходит Новый год»</span></strong><br/><span
            class="qwen-markdown-text">Новогодний концерт вокально-поэтической группы «Хорошее настроение» Самарского Дворца ветеранов с песнями «А зима белым-бела», «Белая вьюга», «Новогодняя» и др.</span><br/><span
            class="qwen-markdown-text">Библиотека № 16, Краснодонская, 13</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Мастер-класс с образовательной программой </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Козочка рогатая»</span></strong><br/><span
            class="qwen-markdown-text">Знакомство с символикой образа козы в народной культуре и создание игрушки-оберега из картона и крупной пряжи.</span><br/><span
            class="qwen-markdown-text">Библиотека № 9, Ленинградская, 73А</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Литературно-игровая программа с мастер-классом </span><strong><span
            class="qwen-markdown-strong"
            dir="ltr">«Волшебная книга с новогодними приключениями»</span></strong><br/><span
            class="qwen-markdown-text">Громкие чтения отрывков из новогодних сказок, тематические игры и творческий мастер-класс по созданию ёлочной игрушки из бумаги.</span><br/><span
            class="qwen-markdown-text">Библиотека № 15, Республиканская, 59</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Литературная игра-викторина </span><strong><span class="qwen-markdown-strong"
                                                                                         dir="ltr">«В гостях у зимних сказок»</span></strong><br/><span
            class="qwen-markdown-text">На основе зимних сказок «Морозко», «Двенадцать месяцев», «Зимовье зверей» дети примут участие в весёлых литературных конкурсах на развитие внимательности и смекалки.</span><br/><span
            class="qwen-markdown-text">Центральная городская библиотека имени Крупской, Маяковского, 19</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Литературно-музыкальная гостиная с мини-концертом </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Поэзия зимы»</span></strong><br/><span class="qwen-markdown-text">Знакомство со стихами А. Пушкина, С. Есенина, Б. Пастернака и музыкальными произведениями П.И. Чайковского и А. Вивальди. Завершит мероприятие мини-концерт вокального клуба «Голос».</span><br/><span
            class="qwen-markdown-text">Библиотека № 33, переулок Ново-Молодёжный, 19</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Творческая мастерская </span><strong><span class="qwen-markdown-strong"
                                                                                   dir="ltr">«Ангел с заветным желанием»</span></strong><br/><span
            class="qwen-markdown-text">Совместно с мастером участники создадут рождественского ангелочка, узнают о символике образа и вложат внутрь поделки личное заветное желание.</span><br/><span
            class="qwen-markdown-text">Библиотека № 25, проспект Карла Маркса, 452</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Музыкально-поэтическая гостиная </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Музыка стиха, мелодия зимы»</span></strong><br/><span
            class="qwen-markdown-text">Участники прослушают известные новогодние песни, узнают историю их создания, а гости прочитают любимые стихотворения о зиме.</span><br/><span
            class="qwen-markdown-text">Библиотека № 30, посёлок Мехзавод, квартал 15, дом 3</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Чтения с обсуждением и мастер-классом </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Рождественские истории»</span></strong><br/><span
            class="qwen-markdown-text">Чтение и обсуждение произведений из сборника «Вифлеемская звезда» о том, как отмечалось Рождество, и мастер-класс по изготовлению свечей из вощины.</span><br/><span
            class="qwen-markdown-text">Библиотека № 5, Аэродромная, 9</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Литературный квест </span><strong><span class="qwen-markdown-strong" dir="ltr">«Сказочный переполох»</span></strong><br/><span
            class="qwen-markdown-text">Ребята станут отрядом книжных спасателей, разгадают волшебные шифры и загадки от книжных героев и вернут порядок в любимые сказки, которые перепутал злой Морозко.</span><br/><span
            class="qwen-markdown-text">Библиотека № 23, Севастопольская, 53</span></div>
    <div class="qwen-markdown-space"><strong> </strong></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Литературный квест с головоломками </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Новогодний детектив: найди сокровища»</span></strong><br/><span
            class="qwen-markdown-text">Участники отправятся в путешествие по миру любимых зимних историй, где их будут ждать ребусы и загадки. За каждое задание игроки получают фрагмент пазла-карты с сокровищами.</span><br/><span
            class="qwen-markdown-text">Библиотека № 4, Флотская, 17</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Командная игра-соревнование </span><strong><span class="qwen-markdown-strong"
                                                                                         dir="ltr">«Битва новогодних кланов»</span></strong><br/><span
            class="qwen-markdown-text">Участники делятся на кланы и проходят испытания на скорость, логику и креатив: снимают новогодний ролик, расшифровывают послания, разгадывают цепочку загадок и проходят полосу препятствий.</span><br/><span
            class="qwen-markdown-text">Библиотека № 6, Гродненская, 1</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Интерактивный квест </span><strong><span class="qwen-markdown-strong" dir="ltr">«Украденное новогоднее чудо»</span></strong><br/><span
            class="qwen-markdown-text">Интерактивное приключение по мотивам зимних литературных произведений. Участникам предстоит пройти серию испытаний, найти подсказки в фонде библиотеки и собрать страницы волшебной книги.</span><br/><span
            class="qwen-markdown-text">Центральная городская библиотека имени Крупской, Маяковского, 19</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Литературные чтения с творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«В сердце сказки»</span></strong><br/><span
            class="qwen-markdown-text">Чтение произведений Х.К. Андерсена, разговор о чудесах, которые живут рядом, и изготовление своими руками датского рождественского сердечка с добрым пожеланием.</span><br/><span
            class="qwen-markdown-text">Библиотека № 23, Севастопольская, 53</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Настольная игра </span><strong><span class="qwen-markdown-strong" dir="ltr">«Манчкин»</span></strong><br/><span
            class="qwen-markdown-text">Все желающие (старше 10 лет) могут отправиться в подземелье и сразиться с монстрами, чтобы улучшить навыки ведения переговоров и угадывать скрытые намерения.</span><br/><span
            class="qwen-markdown-text">Библиотека № 1, проспект Карла Маркса, 165</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Литературно-музыкальная гостиная с конкурсной программой </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Поэзия русской зимы»</span></strong><br/><span
            class="qwen-markdown-text">Чтение стихотворений русских поэтов о зиме (Ф. Тютчев, А. Пушкин, И. Никитин) и прослушивание музыкальных произведений П. Чайковского, А. Вивальди, Г. Свиридова.</span><br/><span
            class="qwen-markdown-text">Библиотека № 17, Стара-Загора, 106</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Литературно-музыкальная композиция </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Рождественские строки»</span></strong><br/><span
            class="qwen-markdown-text">Знакомство с текстами, где рождественское чудо рождается из повседневной доброты: от «Чудесного доктора» А. Куприна до святочных историй Н. Лескова, в исполнении клуба «Серебряные романтики».</span><br/><span
            class="qwen-markdown-text">Библиотека № 11, Аэродромная, 58</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">16:00</span></strong><span
            class="qwen-markdown-text"> Творческая встреча </span><strong><span class="qwen-markdown-strong" dir="ltr">«Рождественские встречи»</span></strong><br/><span
            class="qwen-markdown-text">Виктория Золотарёва прочитает свои авторские стихотворения, а юный этнограф Иван Золотарёв познакомит гостей с зимними традициями русского народа и сказочными персонажами славян.</span><br/><span
            class="qwen-markdown-text">Библиотека № 30, посёлок Мехзавод, квартал 15, дом 3</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">17:00</span></strong><span
            class="qwen-markdown-text"> Арт-час (беседа с обсуждением) </span><strong><span class="qwen-markdown-strong"
                                                                                            dir="ltr">«Зимняя галерея»</span></strong><br/><span
            class="qwen-markdown-text">Знакомство с самыми известными зимними сюжетами в мировом искусстве, обсуждение живописного сюжета зимы и историко-литературный комментарий о роли зимы в культуре России.</span><br/><span
            class="qwen-markdown-text">Центральная городская библиотека имени Крупской, Маяковского, 19</span></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"> </span></div>
</div>

<div id="anchorDay_12" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">5 января</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Интерактивный обзор книжной выставки </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Новогодний серпантин»</span></strong><br/><span
            class="qwen-markdown-text">Знакомство с книгами о зиме и новогодних праздниках.</span><br/><span
            class="qwen-markdown-text">Библиотека № 14, переулок Футболистов, 3</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Познавательный час (беседа с обсуждением) </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«История празднования Рождества на Руси»</span></strong><br/><span
            class="qwen-markdown-text">История празднования Рождества на Руси в разные эпохи, традиции и обычаи, а также Рождество в русской литературе (Н.В. Гоголь, А.С. Пушкин, А.П. Чехов).</span><br/><span
            class="qwen-markdown-text">Библиотека № 10, Фестивальная, 4</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Игра-квест </span><strong><span class="qwen-markdown-strong" dir="ltr">«Бьют часы двенадцать раз»</span></strong><br/><span
            class="qwen-markdown-text">В библиотеке откроется временной портал в 2027 год. Участники должны выполнить задания: запустить «хронометр праздника», расшифровать послания, собрать «ключ времени» и создать открытку-послание из прошлого.</span><br/><span
            class="qwen-markdown-text">Библиотека № 21, Георгия Димитрова, 7</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Познавательный час с викториной </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Новый год: страницы традиций»</span></strong><br/><span
            class="qwen-markdown-text">Гости узнают, как в России менялись новогодние традиции — от петровских указов до советских открыток, и примут участие в тематической викторине.</span><br/><span
            class="qwen-markdown-text">Библиотека № 34, Молодёжный переулок, 21</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Экспресс-викторина </span><strong><span class="qwen-markdown-strong" dir="ltr">«Загадки Огненной Козы»</span></strong><br/><span
            class="qwen-markdown-text">Экспресс-викторина приглашает читателей проверить эрудицию в новогодней атмосфере: литературные вопросы, лотерейные карточки и динамичный блиц!</span><br/><span
            class="qwen-markdown-text">Библиотека № 2, Ново-Садовая, 287</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Чтения с обсуждением и мастер-классом </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Рождество стучится в дом»</span></strong><br/><span
            class="qwen-markdown-text">Чтение и обсуждение рождественской истории Чарльза Диккенса «Рождественская песня». На мастер-классе участники распишут и украсят бисером деревянного ангела — талисман на 2027 год.</span><br/><span
            class="qwen-markdown-text">Библиотека № 28, Сергея Лазо, 46</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Литературная гостиная с открытым микрофоном </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Новогодний огонёк на книжной полке»</span></strong><br/><span
            class="qwen-markdown-text">Гости увидят, как писатели изображали зиму и Новый год. На открытом микрофоне каждый сможет прочесть любимое стихотворение, а «Книжные предсказания» станут маленьким ориентиром на год вперёд.</span><br/><span
            class="qwen-markdown-text">Библиотека № 29, посёлок Красная Глинка, квартал 2, дом 2</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Познавательный час с мастер-классом </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Свет Рождества»</span></strong><br/><span
            class="qwen-markdown-text">Знакомство с историей возникновения праздника Рождества, его символами и традициями, и изготовление рождественского ангела из бумаги.</span><br/><span
            class="qwen-markdown-text">Библиотека № 18, Фадеева, 67</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Интеллектуальная игра-квиз </span><strong><span class="qwen-markdown-strong"
                                                                                        dir="ltr">«Пять новогодних миров»</span></strong><br/><span
            class="qwen-markdown-text">Участники ответят на вопросы о новогодних традициях разных стран. Игра состоит из 5 блоков вопросов.</span><br/><span
            class="qwen-markdown-text">Библиотека № 33, переулок Ново-Молодёжный, 19</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Театрализованная игровая программа </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Коза, метла и новогодний сюрприз»</span></strong><br/><span
            class="qwen-markdown-text">На празднике детей ждут весёлые встречи с героями: озорной Козой, современной Бабой Ягой, Снегурочкой и Дедом Морозом. Программа включает хороводы, загадки и танцевальные конкурсы.</span><br/><span
            class="qwen-markdown-text">Библиотека № 6, Гродненская, 1</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Арт-час с творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Коза как символ в искусстве»</span></strong><br/><span
            class="qwen-markdown-text">Участники узнают о многогранном образе козы в произведениях живописи и скульптуры, а также изготовят уникальную козу своими руками из смешанных материалов (символ 2027 года).</span><br/><span
            class="qwen-markdown-text">Центральная городская библиотека имени Крупской, Маяковского, 19</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Творческая программа с мастерской и литературной ёлкой </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Путь к Рождеству»</span></strong><br/><span
            class="qwen-markdown-text">Творческая мастерская соединит литературу и художественное творчество: участники создадут уютный зимний «вид из окна» в технике аппликации или коллажа и разместят пожелания на «Литературной ёлке».</span><br/><span
            class="qwen-markdown-text">Библиотека № 11, Аэродромная, 58</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:30</span></strong><span
            class="qwen-markdown-text"> Рождественская встреча с конкурсной программой и мастер-классом </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Чудесный вечер в Рождество»</span></strong><br/><span
            class="qwen-markdown-text">Экскурс в традицию зимних праздников на Руси, конкурс «Зимние загадки», игра в зимние приметы и мастер-класс ёлочной игрушки из картона «Новогодние лошадки и овечки».</span><br/><span
            class="qwen-markdown-text">Библиотека № 12, ХXII Партсъезда, 56</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Беседа с обсуждением книг </span><strong><span class="qwen-markdown-strong"
                                                                                       dir="ltr">«Традиции Нового Года и Рождества»</span></strong><br/><span
            class="qwen-markdown-text">Знакомство с обычаями и традициями празднования Нового Года и Рождества в России и других странах; обсуждение книг с такой тематикой.</span><br/><span
            class="qwen-markdown-text">Библиотека № 19, Демократическая, 33</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Арт-лото (творческая игра) </span><strong><span class="qwen-markdown-strong"
                                                                                        dir="ltr">«Лото-Микс 2027»</span></strong><br/><span
            class="qwen-markdown-text">Рисуем зимний пейзаж по правилам Арт-лото, где каждый раунд и деталь картины определяет случайный бросок кубика. В середине процесса участники обмениваются недописанными холстами.</span><br/><span
            class="qwen-markdown-text">Библиотека № 8, Николая Панова, 30</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Лингвострановедческая мастерская </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Новый год в итальянской мастерской»</span></strong><br/><span
            class="qwen-markdown-text">Участники поговорят о том, как в Италии отмечают Новый год и Рождество, разберут праздничную лексику, потренируют произношение и познакомятся с итальянскими традициями через тексты и аудио.</span><br/><span
            class="qwen-markdown-text">Библиотека № 5, Аэродромная, 9</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:30</span></strong><span
            class="qwen-markdown-text"> Семейная игровая программа с творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Рождественские забавы и мастерская чудес»</span></strong><br/><span
            class="qwen-markdown-text">Дети и их родители окунутся в атмосферу русского Рождества, послушают душевные колядки, проверят сказочную эрудицию в викторине и создадут памятную рождественскую поделку.</span><br/><span
            class="qwen-markdown-text">Библиотека № 12, ХXII Партсъезда, 56</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Краеведческая беседа с обсуждением </span><strong><span
            class="qwen-markdown-strong"
            dir="ltr">«Новогодние традиции дореволюционной Самары»</span></strong><br/><span class="qwen-markdown-text">Ведущий расскажет о том, как справляли праздники в старину. Участники смогут поделиться тем, какие традиции до сих пор сохраняются в их семьях.</span><br/><span
            class="qwen-markdown-text">Библиотека № 1, проспект Карла Маркса, 165</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Интерактивная игра </span><strong><span class="qwen-markdown-strong" dir="ltr">«Зигзаг новогоднего счастья»</span></strong><br/><span
            class="qwen-markdown-text">Интерактивная игра с новогодними приключениями и поиском волшебных снежинок.</span><br/><span
            class="qwen-markdown-text">Библиотека № 6, Гродненская, 1</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Концертная программа </span><strong><span class="qwen-markdown-strong"
                                                                                  dir="ltr">«Все начинается с любви»</span></strong><br/><span
            class="qwen-markdown-text">Концертная программа при участии солистки Самарского академического театра оперы и балета Натальи Бондаревой, исполняющей известные песни, посвящённые любви, дружбе и верности.</span><br/><span
            class="qwen-markdown-text">Библиотека № 15, Республиканская, 59</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Творческая мастерская с литературным погружением </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Аромат зимней книги: саше и открытка»</span></strong><br/><span
            class="qwen-markdown-text">Изготовление авторских ароматических саше и новогодних открыток под аккомпанемент аудиокниги на новогоднюю тематику. </span><em
            class="qwen-markdown-em" dir="ltr">(Платное, 300 руб.)</em><br/><span class="qwen-markdown-text">Центральная городская библиотека имени Крупской, Маяковского, 19</span>
    </div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:30</span></strong><span
            class="qwen-markdown-text"> Творческая мастерская </span><strong><span class="qwen-markdown-strong"
                                                                                   dir="ltr">«Тени зимней сказки»</span></strong><br/><span
            class="qwen-markdown-text">Создание и инсценировка зимней сказки в форме театра теней.</span><br/><span
            class="qwen-markdown-text">Библиотека № 19, Демократическая, 33</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">16:00</span></strong><span
            class="qwen-markdown-text"> Мастер-класс с элементами ролевой игры </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Вкус праздника»</span></strong><br/><span
            class="qwen-markdown-text">Участники «работают» козульщиками, узнают о русской традиции рождественского печенья «Козули», каждый уходит с печеньем и рецептом.</span><br/><span
            class="qwen-markdown-text">Библиотека № 13, Авроры, 202</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">17:00</span></strong><span
            class="qwen-markdown-text"> Литературный разбор с викториной </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Ночь перед Рождеством»</span></strong><br/><span
            class="qwen-markdown-text">Тематический разбор повести Н.В. Гоголя «Ночь перед Рождеством» с подробным лингвистическим комментарием, разговор о быте и традициях. Заключительная часть — викторина «Угадай слово» по диалектизмам.</span><br/><span
            class="qwen-markdown-text">Центральная городская библиотека имени Крупской, Маяковского, 19</span></div>
    <div class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text"> </span></div>
</div>

<div id="anchorDay_13" class="section__anchor">
    <h3 class="qwen-markdown-paragraph" dir="ltr"><span class="qwen-markdown-text">6 января</span></h3>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Литературно-музыкальная композиция </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Рождественские истории»</span></strong><br/><span
            class="qwen-markdown-text">Прозвучат декламации стихотворений на рождественскую тематику, а также музыкальные номера на произведения классиков.</span><br/><span
            class="qwen-markdown-text">Библиотека № 12, ХXII Партсъезда, 56</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Чтения с игровой программой и творческим заданием </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Добрые истории к Рождеству»</span></strong><br/><span
            class="qwen-markdown-text">Чтение рассказа Н. С. Лескова «Неразменный рубль» и стихов о Рождестве, рождественские загадки, игры и творческое задание «Мой неразменный рубль».</span><br/><span
            class="qwen-markdown-text">Библиотека № 22, Транзитная, 71</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Литературный квест с творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«В поисках рождественского чуда»</span></strong><br/><span
            class="qwen-markdown-text">Участники отправятся в путешествие, чтобы собрать фрагменты рождественской истории: угадают произведение по отрывку, заполнят кроссворд и создадут мини-открытку в технике аппликации.</span><br/><span
            class="qwen-markdown-text">Библиотека № 21, Георгия Димитрова, 7</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Литературный квест по станциям </span><strong><span class="qwen-markdown-strong"
                                                                                            dir="ltr">«Зимние забавы с книжных страниц»</span></strong><br/><span
            class="qwen-markdown-text">Участники отправляются в литературное путешествие по страницам известных зимних произведений («Морозко», «Двенадцать месяцев», «Снежная королева»), выполняя задания по сказкам на разных станциях.</span><br/><span
            class="qwen-markdown-text">Библиотека № 30, посёлок Мехзавод, квартал 15, дом 3</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Семейный праздник-квест </span><strong><span class="qwen-markdown-strong"
                                                                                     dir="ltr">«Тайна Снежной Королевы»</span></strong><br/><span
            class="qwen-markdown-text">Семейный новогодний праздник: юные читатели вместе с Библиотекарем отправляются спасать заколдованную библиотеку. В программе: викторины, весёлые игры, встреча со Снежной Королевой и Дедом Морозом.</span><br/><span
            class="qwen-markdown-text">Библиотека № 8, Николая Панова, 30</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Чтения с творческой мастерской </span><strong><span class="qwen-markdown-strong"
                                                                                            dir="ltr">«В поисках рождественского чуда»</span></strong><br/><span
            class="qwen-markdown-text">Чтение добрых рождественских историй и создание нежного ангелочка из органзы — как символ светлого волшебства.</span><br/><span
            class="qwen-markdown-text">Библиотека № 2, Ново-Садовая, 287</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Творческая мастерская </span><strong><span class="qwen-markdown-strong"
                                                                                   dir="ltr">«В праздники мы не скучаем, клеим, лепим, вырезаем»</span></strong><br/><span
            class="qwen-markdown-text">Мастерская по созданию талисмана на 2027 год.</span><br/><span
            class="qwen-markdown-text">Библиотека № 14, переулок Футболистов, 3</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Литературная игра-путешествие с эстафетами </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Путешествие по зимним сказкам»</span></strong><br/><span
            class="qwen-markdown-text">Ребята отправятся в путешествие по страницам зимних историй Н. Гоголя, А. Чехова, С. Маршака и Г.Х. Андерсена, разгадывая хитрые загадки и участвуя в весёлых эстафетах.</span><br/><span
            class="qwen-markdown-text">Библиотека № 29, посёлок Красная Глинка, квартал 2, дом 2</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:00</span></strong><span
            class="qwen-markdown-text"> Познавательно-игровая программа </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Путешествие по новогодним сказкам»</span></strong><br/><span
            class="qwen-markdown-text">Познавательно-игровая программа по новогодним сказкам Г.Х. Андерсена, В. Одоевского и С. Маршака.</span><br/><span
            class="qwen-markdown-text">Библиотека № 31, Труда, 10</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">12:30</span></strong><span
            class="qwen-markdown-text"> Театрализованный спектакль </span><strong><span class="qwen-markdown-strong"
                                                                                        dir="ltr">«Сказка сказывается»</span></strong><br/><span
            class="qwen-markdown-text">Спектакль «Снеговик-почтовик» по мотивам сказки В.Г. Сутеева «Ёлка» о герое, который отправился за новогодним деревом к Деду Морозу.</span><br/><span
            class="qwen-markdown-text">Библиотека № 9, Ленинградская, 73А</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Книжная выставка-загадка с литературной викториной </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Калейдоскоп рождественских историй»</span></strong><br/><span
            class="qwen-markdown-text">Участникам предстоит пройти путь в мир рождественских историй и собрать «осколки» волшебного калейдоскопа, угадывая литературное произведение по краткому описанию.</span><br/><span
            class="qwen-markdown-text">Центральная городская библиотека имени Крупской, Маяковского, 19</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Праздничная программа с квизом </span><strong><span class="qwen-markdown-strong"
                                                                                            dir="ltr">«Рождества волшебные мгновенья»</span></strong><br/><span
            class="qwen-markdown-text">Участники узнают, почему Святки делят на «святые» и «страшные» вечера, споют старинные колядки, заглянут в будущее по книгам классиков и примут участие в зимнем квизе «Кино под ёлку».</span><br/><span
            class="qwen-markdown-text">Библиотека № 16, Краснодонская, 13</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">13:00</span></strong><span
            class="qwen-markdown-text"> Музыкально-игровая программа с элементами громкого чтения </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Сказки под рождественской елкой»</span></strong><br/><span
            class="qwen-markdown-text">Чтение отрывков из сказки Г.Х. Андерсена «Девочка со спичками», загадки о зиме и Рождестве, разучивание рождественского гимна «Тихая ночь» и вырезание ангела и рождественской звезды из бумаги.</span><br/><span
            class="qwen-markdown-text">Библиотека № 12, XXII Партсъезда, 56</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Игра-квест по станциям </span><strong><span class="qwen-markdown-strong"
                                                                                    dir="ltr">«12 новых глав»</span></strong><br/><span
            class="qwen-markdown-text">Вас ждут 12 станций-глав, в каждой — загадка по любимым книгам. Пройдя все станции, участники соберут «секретную фразу», которая оживит новогоднюю магию.</span><br/><span
            class="qwen-markdown-text">Библиотека № 23, Севастопольская, 53</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Акция книгодарения с элементом предсказания </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Что скажет книга?»</span></strong><br/><span
            class="qwen-markdown-text">Новогодняя акция книгодарения: в книги, предназначенные для буккроссинга, вложены шуточные новогодние предсказания, оформленные в виде снежинок.</span><br/><span
            class="qwen-markdown-text">Библиотека № 8, Н. Панова, 30</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">14:00</span></strong><span
            class="qwen-markdown-text"> Интеллектуальная игра «Поля чудес»: </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Наследие Олимпа: зимняя версия»</span></strong><br/><span
            class="qwen-markdown-text">Игра в формате «Поля чудес» с заданиями на тему зимних видов спорта, легендарных чемпионов и городов-организаторов Олимпийских игр.</span><br/><span
            class="qwen-markdown-text">Библиотека № 30, посёлок Мехзавод, квартал 15, дом 3</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Чтения с викториной и творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Зимние истории советских писателей»</span></strong><br/><span
            class="qwen-markdown-text">Чтение зимних рассказов и стихов советских авторов, загадки по сюжетам и создание «снежной» закладки из цветной бумаги.</span><br/><span
            class="qwen-markdown-text">Библиотека № 24, Спутника, 10</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Громкие чтения с обсуждением </span><strong><span class="qwen-markdown-strong"
                                                                                          dir="ltr">«Волшебство в каждой строчке»</span></strong><br/><span
            class="qwen-markdown-text">Чтение вслух произведений русских и зарубежных авторов, знакомство с жанром рождественского рассказа и его традициями, обсуждение главных идей и героев.</span><br/><span
            class="qwen-markdown-text">Библиотека № 25, проспект Карла Маркса, 452</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">15:00</span></strong><span
            class="qwen-markdown-text"> Познавательный час с творческой мастерской </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Крылья добра»</span></strong><br/><span class="qwen-markdown-text">Рассказ об истории праздника, старинных обрядах и символике ангела как одного из главных символов Рождества, а затем создание рождественского ангела в технике «гармошка».</span><br/><span
            class="qwen-markdown-text">Библиотека № 23, Севастопольская, 53</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">16:00</span></strong><span
            class="qwen-markdown-text"> Читательская конференция (обсуждение с презентацией) </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Краткий, книжный, новогодний: обсуждаем рассказы о главном празднике года»</span></strong><br/><span
            class="qwen-markdown-text">Обсуждение рассказов о Новом годе и его аналогах в разных культурах (Зощенко, Достоевский, О. Генри, Брэдбери, Франс, Мопассан, Акутагава).</span><br/><span
            class="qwen-markdown-text">Центральная городская библиотека имени Крупской, Маяковского, 19</span></div>
    <div class="qwen-markdown-space"> </div>
    <div class="qwen-markdown-paragraph" dir="ltr"><strong><span class="qwen-markdown-strong"
                                                                 dir="auto">16:00</span></strong><span
            class="qwen-markdown-text"> Интерактивный обзор книг с мастер-классом </span><strong><span
            class="qwen-markdown-strong" dir="ltr">«Свет Рождественской звезды»</span></strong><br/><span
            class="qwen-markdown-text">Участников ждёт обзор книг о Рождестве, рассказ о традициях и мастер-класс по изготовлению из бумаги ангела и рождественского фонарика.</span><br/><span
            class="qwen-markdown-text">Библиотека № 34, Молодёжный переулок, 21</span></div>
    <p><span class="qwen-markdown-text"> </span></p>
    <div class="qwen-markdown-space"> </div>
</div>
        `;
    }
}

export { PageContent };
