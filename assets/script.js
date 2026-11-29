document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    // Translations dictionary
    const translations = {
        uk: {
            nav_home: "Головна",
            nav_about: "Про нас",
            nav_services: "Меню",
            nav_gallery: "Галерея",
            nav_contacts: "Контакти",
            hero_badge: "Первомайськ • Вулиця Шевченка, 17",
            hero_title: "Кав'ярня ТОК у Первомайську — затишна атмосфера та смачна кава в середмісті",
            hero_subtitle: "Назва «ТОК» символізує підзарядку та енергію, яку кожен відвідувач може отримати упродовж дня за чашкою ароматної кави.",
            btn_menu: "Переглянути меню",
            btn_contacts: "Як нас знайти",
            features_title: "Чому обирають «ТОК»",
            features_subtitle: "Атмосфера, що надихає, та напої, що заряджають енергією.",
            feat_1_title: "Понад 20 видів кави",
            feat_1_desc: "Великий вибір класичних та екзотичних чайних і кавових напоїв для справжніх поціновувачів.",
            feat_2_title: "Екзотичні чаї",
            feat_2_desc: "Спробуйте пуер, матча, синій чай, ройбуш, ханібуш та наші фірмові авторські фруктові чаї.",
            feat_3_title: "Центр міста",
            feat_3_desc: "Зручне розташування на самісінькій центральній площі Первомайська (вул. Шевченка, 17).",
            feat_4_title: "Затишок та події",
            feat_4_desc: "Творчі вечори, майстер-класи та ідеальне місце для зустрічей з друзями чи читання книг.",
            cta_title: "Завітайте до нас за новою порцією енергії!",
            cta_text: "Ми чекаємо на вас з серпня 2022 року та щодня раді дарувати гарний настрій.",
            cta_btn: "Контакти та адреса",
            footer_desc: "Затишна кав'ярня в середмісті Первомайська.",
            footer_nav: "Навігація",
            footer_socials: "Соціальні мережі",
            rights: "Усі права захищено.",
            about_page_title: "Про кав'ярню «ТОК»",
            about_page_subtitle: "Ваш затишний куточок у середмісті Первомайська",
            about_h2: "Історія та атмосфера",
            about_p1: "Кав'ярня «ТОК» розташована у самісінькому центрі Первомайська, на центральній площі (вулиця Шевченка, 17), та запрошує мешканців і гостей міста насолодитися приємною атмосферою й відпочити за чашкою улюбленого напою. Заклад відкрився у серпні 2022 року й швидко став улюбленим місцем для багатьох містян завдяки затишку та гостинній атмосфері.",
            about_p2: "Назва «ТОК» символізує підзарядку та енергію, яку кожен відвідувач може отримати упродовж дня за чашкою ароматної кави. У меню представлено понад 20 різновидів кави, а також великий вибір екзотичних чайних і кавових напоїв, зокрема пуер, матча, синій чай, ройбуш, ханібуш та авторські фруктові чаї.",
            about_p3: "Окрім чудових напоїв, кав'ярня славиться смачними десертами, тістечками та затишною обстановкою, де приємно зустрічатися з друзями, читати книгу або просто насолоджуватися моментом. Тут часто проводяться творчі вечори, майстер-класи та теплі зустрічі для всієї родини.",
            about_info_title: "Головні факти",
            fact_loc: "Локація:",
            fact_open: "Відкриття:",
            fact_concept: "Концепція:",
            fact_events: "Події:",
            menu_page_title: "Наше меню",
            menu_page_subtitle: "Понад 20 різновидів кави, екзотичні чаї та смачні десерти",
            cat_coffee: "Кавові напої",
            cat_coffee_desc: "Понад 20 різновидів кави, приготованих професійно та з любов'ю.",
            cat_tea: "Чай та екзотичні напої",
            cat_tea_desc: "Великий вибір чайних та незвичних екзотичних позицій.",
            cat_desserts: "Десерти та смаколики",
            cat_desserts_desc: "Свіжі тістечка та випічка ідеально доповнять ваш улюблений напій.",
            gallery_page_title: "Фотогалерея",
            gallery_page_subtitle: "Атмосферні моменти та затишні куточки нашої кав'ярні",
            no_photos: "Фотографії закладу незабаром з'являться на сайті.",
            contacts_page_title: "Контакти",
            contacts_page_subtitle: "Чекаємо на вас у центрі Первомайська",
            contacts_h2: "Наша адреса",
            c_addr: "Адреса:",
            c_hours: "Графік роботи:",
            c_hours_val: "Пн-Нд: за розкладом закладу",
            c_socials: "Ми в соцмережах:",
            map_btn: "Відкрити на Google Maps",
            map_desc: "Заклад розташований на центральній площі міста Первомайськ.",
            map_link_text: "Переглянути на карті Google"
        },
        ru: {
            nav_home: "Главная",
            nav_about: "О нас",
            nav_services: "Меню",
            nav_gallery: "Галерея",
            nav_contacts: "Контакты",
            hero_badge: "Первомайск • Улица Шевченко, 17",
            hero_title: "Кофейня ТОК в Первомайске — уютная атмосфера и вкусный кофе в центре города",
            hero_subtitle: "Название «ТОК» символизирует подзарядку и энергию, которую каждый посетитель может получить в течение дня за чашкой ароматного кофе.",
            btn_menu: "Посмотреть меню",
            btn_contacts: "Как нас найти",
            features_title: "Почему выбирают «ТОК»",
            features_subtitle: "Вдохновляющая атмосфера и напитки, заряжающие энергией.",
            feat_1_title: "Более 20 видов кофе",
            feat_1_desc: "Большой выбор классических и экзотических чайных и кофейных напитков для истинных ценителей.",
            feat_2_title: "Экзотические чаи",
            feat_2_desc: "Попробуйте пуэр, матча, синий чай, ройбуш, ханибуш и наши фирменные авторские фруктовые чаи.",
            feat_3_title: "Центр города",
            feat_3_desc: "Удобное расположение на самой центральной площади Первомайска (ул. Шевченко, 17).",
            feat_4_title: "Уют и события",
            feat_4_desc: "Творческие вечера, мастер-классы и идеальное место для встреч с друзьями или чтения книг.",
            cta_title: "Приходите к нам за новой порцией энергии!",
            cta_text: "Мы ждем вас с августа 2022 года и ежедневно рады дарить хорошее настроение.",
            cta_btn: "Контакты и адрес",
            footer_desc: "Уютная кофейня в центре Первомайска.",
            footer_nav: "Навигация",
            footer_socials: "Социальные сети",
            rights: "Все права защищены.",
            about_page_title: "О кофейне «ТОК»",
            about_page_subtitle: "Ваш уютный уголок в центре Первомайска",
            about_h2: "История и атмосфера",
            about_p1: "Кофейня «ТОК» расположена в самом центре Первомайска, на центральной площади (улица Шевченко, 17), и приглашает жителей и гостей города насладиться приятной атмосферой и отдохнуть за чашкой любимого напитка. Заведение открылось в августе 2022 года и быстро стало любимым местом для многих горожан благодаря уюту и гостеприимной атмосфере.",
            about_p2: "Название «ТОК» символизирует подзарядку и энергию, которую каждый посетитель может получить в течение дня за чашкой ароматного кофе. В меню представлено более 20 разновидностей кофе, а также большой выбор экзотических чайных и кофейных напитков, в частности пуэр, матча, синий чай, ройбуш, ханибуш и авторские фруктовые чаи.",
            about_p3: "Кроме великолепных напитков, кофейня славится вкусными десертами, пирожными и уютной обстановкой, где приятно встречаться с друзьями, читать книгу или просто наслаждаться моментом. Здесь часто проводятся творческие вечера, мастер-классы и теплые встречи для всей семьи.",
            about_info_title: "Главные факты",
            fact_loc: "Локация:",
            fact_open: "Открытие:",
            fact_concept: "Концепция:",
            fact_events: "События:",
            menu_page_title: "Наше меню",
            menu_page_subtitle: "Более 20 разновидностей кофе, экзотические чаи и вкусные десерты",
            cat_coffee: "Кофейные напитки",
            cat_coffee_desc: "Более 20 разновидностей кофе, приготовленных профессионально и с любовью.",
            cat_tea: "Чай и экзотические напитки",
            cat_tea_desc: "Большой выбор чайных и необычных экзотических позиций.",
            cat_desserts: "Десерты и сладости",
            cat_desserts_desc: "Свежие пирожные и выпечка идеально дополнят ваш любимый напиток.",
            gallery_page_title: "Фотогалерея",
            gallery_page_subtitle: "Атмосферные моменты и уютные уголки нашей кофейни",
            no_photos: "Фотографии заведения скоро появятся на сайте.",
            contacts_page_title: "Контакты",
            contacts_page_subtitle: "Ждем вас в центре Первомайска",
            contacts_h2: "Наш адрес",
            c_addr: "Адрес:",
            c_hours: "График работы:",
            c_hours_val: "Пн-Вс: по расписанию заведения",
            c_socials: "Мы в соцсетях:",
            map_btn: "Открыть на Google Maps",
            map_desc: "Заведение расположено на центральной площади города Первомайск.",
            map_link_text: "Посмотреть на карте Google"
        },
        en: {
            nav_home: "Home",
            nav_about: "About",
            nav_services: "Menu",
            nav_gallery: "Gallery",
            nav_contacts: "Contacts",
            hero_badge: "Pervomaisk • Shevchenko Street, 17",
            hero_title: "TOK Coffee Shop in Pervomaisk — cozy atmosphere and delicious coffee in the city center",
            hero_subtitle: "The name 'TOK' symbolizes recharge and energy that every visitor can get throughout the day with a cup of aromatic coffee.",
            btn_menu: "View Menu",
            btn_contacts: "Find Us",
            features_title: "Why Choose TOK",
            features_subtitle: "An inspiring atmosphere and energizing drinks.",
            feat_1_title: "Over 20 coffee types",
            feat_1_desc: "A wide selection of classical and exotic tea and coffee drinks for true connoisseurs.",
            feat_2_title: "Exotic teas",
            feat_2_desc: "Try puerh, matcha, blue tea, rooibos, honeybush and our signature fruit teas.",
            feat_3_title: "City Center",
            feat_3_desc: "Convenient location right on the central square of Pervomaisk (17 Shevchenko St.).",
            feat_4_title: "Cozy & Events",
            feat_4_desc: "Creative evenings, master classes, and an ideal place to meet friends or read books.",
            cta_title: "Visit us for a new recharge of energy!",
            cta_text: "We have been welcoming you since August 2022 and are happy to bring good mood every day.",
            cta_btn: "Contacts & Address",
            footer_desc: "Cozy coffee shop in the center of Pervomaisk.",
            footer_nav: "Navigation",
            footer_socials: "Social Media",
            rights: "All rights reserved.",
            about_page_title: "About TOK Coffee Shop",
            about_page_subtitle: "Your cozy corner in the center of Pervomaisk",
            about_h2: "History & Atmosphere",
            about_p1: "TOK Coffee Shop is located right in the center of Pervomaisk, on the central square (17 Shevchenko Street), inviting residents and guests of the city to enjoy a pleasant atmosphere and relax with a cup of their favorite drink. The establishment opened in August 2022 and quickly became a favorite spot for many citizens due to its coziness and welcoming atmosphere.",
            about_p2: "The name 'TOK' symbolizes the recharge and energy that every visitor can receive during the day with a cup of aromatic coffee. The menu features over 20 varieties of coffee, as well as a large selection of exotic tea and coffee drinks, including puerh, matcha, blue tea, rooibos, honeybush, and signature fruit teas.",
            about_p3: "In addition to wonderful drinks, the coffee shop is famous for delicious desserts, pastries, and a cozy environment where it's pleasant to meet friends, read a book, or simply enjoy the moment. Creative evenings, master classes, and warm meetings for the whole family are often held here.",
            about_info_title: "Key Facts",
            fact_loc: "Location:",
            fact_open: "Opened:",
            fact_concept: "Concept:",
            fact_events: "Events:",
            menu_page_title: "Our Menu",
            menu_page_subtitle: "Over 20 coffee varieties, exotic teas, and delicious desserts",
            cat_coffee: "Coffee Drinks",
            cat_coffee_desc: "Over 20 varieties of coffee prepared professionally and with love.",
            cat_tea: "Tea & Exotic Drinks",
            cat_tea_desc: "A large selection of tea and unusual exotic items.",
            cat_desserts: "Desserts & Treats",
            cat_desserts_desc: "Fresh pastries and cakes will perfectly complement your favorite drink.",
            gallery_page_title: "Photo Gallery",
            gallery_page_subtitle: "Atmospheric moments and cozy corners of our coffee shop",
            no_photos: "Photos of the establishment will appear on the site soon.",
            contacts_page_title: "Contacts",
            contacts_page_subtitle: "We are waiting for you in the center of Pervomaisk",
            contacts_h2: "Our Address",
            c_addr: "Address:",
            c_hours: "Working Hours:",
            c_hours_val: "Mon-Sun: according to schedule",
            c_socials: "Social Media:",
            map_btn: "Open on Google Maps",
            map_desc: "The establishment is located on the central square of Pervomaisk.",
            map_link_text: "View on Google Map"
        }
    };

    const langBtns = document.querySelectorAll('.lang-btn');
    
    function setLanguage(lang) {
        if (!translations[lang]) return;
        localStorage.setItem('tok_lang', lang);
        
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
    }

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    const savedLang = localStorage.getItem('tok_lang') || 'uk';
    setLanguage(savedLang);
});