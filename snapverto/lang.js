(function () {
    'use strict';

    var translations = {
        en: {
            'meta.title': 'SnapVerto – Photo & Screen Text Translator for Android',
            'meta.description': 'SnapVerto translates text from photos and screen captures on Android. Take a photo or capture your screen, select the text, and read the translation on your device.',
            'meta.ogTitle': 'SnapVerto – Photo & Screen Text Translator for Android',
            'meta.ogDescription': 'SnapVerto translates text from photos and screen captures on Android. Take a photo or capture your screen, select the text, and read the translation on your device.',
            'meta.ogLocale': 'en_US',

            'a11y.skip': 'Skip to content',
            'nav.aria': 'Main navigation',
            'nav.uses': 'Use cases',
            'nav.how': 'How it works',
            'nav.features': 'Features',
            'nav.privacy': 'Privacy',
            'nav.faq': 'FAQ',
            'nav.langLabel': 'Language selection',
            'brand.home': 'SnapVerto – back to top',
            'brand.logoAlt': 'SnapVerto app icon',

            'hero.eyebrow': 'Android · Photo & screen translation',
            'hero.title1': 'Translate what you see.',
            'hero.title2': 'Read it in your language.',
            'hero.lead': 'SnapVerto translates text from photos and screen captures in many languages. Take a photo of a book page or capture text from an app screen to read it without retyping. Select an area of the screen or take a photo, and SnapVerto reads and translates the text on your device.',
            'play.get': 'Get it on',
            'hero.secondary': 'See how it works',
            'hero.micro': 'Android app · No account required · May show ads',

            'trust.photo': 'Photo translation',
            'trust.screen': 'Screen translation',
            'trust.mlkit': 'Google ML Kit on device',
            'trust.copy': 'Copy to clipboard',

            'demo.photo': 'Photo',
            'demo.translation': 'Translation',
            'demo.copy': 'Copy',
            'demo.screenLabel': 'Screen text',
            'demo.menuResult': 'Menu of the day',
            'demo.updateResult': 'Update available',
            'demo.chip': 'Photo → text',
            'demo.caption': 'Illustrative example of the translation flow. The app interface may differ.',

            'uses.eyebrow': 'Use cases',
            'uses.title': 'Two ways to translate what is in front of you.',
            'uses.lead': 'Use SnapVerto on a photo you take, or on text captured from your phone screen. Both flows use Google ML Kit to recognise and translate text on your device.',
            'uses.photoKicker': 'From a photo',
            'uses.photoTitle': 'Translate a menu, a book page or a sign',
            'uses.photoDesc': 'Point the camera at a restaurant menu, a page in a book or a notice on a board. Take the photo, and SnapVerto reads the text and translates it on your device.',
            'uses.photoTag1': 'Restaurant menu',
            'uses.photoTag2': 'Book page',
            'uses.photoTag3': 'Sign or board',
            'uses.screenKicker': 'From your screen',
            'uses.screenTitle': 'Translate text on your phone screen',
            'uses.screenDesc': 'Start a screen capture and approve Android’s screen-sharing prompt. Select the area with the text — for example a message in a foreign-language app — and read the translation.',
            'uses.screenTag1': 'Messages in apps',
            'uses.screenTag2': 'Screen captures',
            'uses.screenTag3': 'On-screen text',
            'uses.note': 'Translation runs on your device using Google ML Kit. A language model may be downloaded from Google when it is needed.',

            'how.eyebrow': 'How it works',
            'how.title': 'From a photo or screen to a translation.',
            'how.lead': 'Three short steps. The exact screen may vary with your Android version and the app you are translating.',
            'how.step1Title': 'Take a photo or capture your screen',
            'how.step1Desc': 'Use the camera to photograph text, or start a screen capture and approve Android’s screen-sharing prompt.',
            'how.step2Title': 'Frame or select the text',
            'how.step2Desc': 'Keep the text in the camera frame, or select the area on the captured screen that you want to read.',
            'how.step3Title': 'Read and copy the translation',
            'how.step3Desc': 'SnapVerto recognises the text, detects the language and translates it on your device. Tap Copy to put the translation on the Android clipboard.',
            'how.note': 'A translation model may be downloaded from Google when a language needs it. Google ML Kit may also contact Google for updates or device compatibility information and send usage and performance metrics.',

            'features.eyebrow': 'Features',
            'features.title': 'A focused translator for photos and screens.',
            'features.lead': 'The tools behind SnapVerto’s photo and screen translation, in one simple app.',
            'features.photoTitle': 'Photo input',
            'features.photoDesc': 'Use the camera preview and take a photo of the text you want to read.',
            'features.screenTitle': 'Screen capture',
            'features.screenDesc': 'Capture your phone screen after approving Android’s screen-sharing prompt.',
            'features.selectTitle': 'Text area selection',
            'features.selectDesc': 'Select the part of the screen capture that contains the text to read.',
            'features.langTitle': 'Language detection',
            'features.langDesc': 'Google ML Kit detects the language of the recognised text.',
            'features.ondeviceTitle': 'On-device translation',
            'features.ondeviceDesc': 'Google ML Kit translates the text on your device during processing.',
            'features.copyTitle': 'Clipboard copy',
            'features.copyDesc': 'Copy the translation and paste it into another app.',

            'screenshots.eyebrow': 'Gallery',
            'screenshots.title': 'Screenshots',
            'screenshots.lead': 'See the home screen, text selection and a finished translation in SnapVerto.',
            'screenshots.hint': 'Tap a screenshot to enlarge it.',
            'screenshots.alt1': 'SnapVerto home screen with screen and camera translation switches, Start and Stop buttons and Portuguese selected as the translation language.',
            'screenshots.alt2': 'Selecting a text area on a captured screen in SnapVerto, with a yellow selection around the sentence about automatic source language detection.',
            'screenshots.alt3': 'Translation result in SnapVerto showing English translated into Portuguese, with the translated sentence and a Copy button.',
            'screenshots.close': 'Close preview',
            'screenshots.previous': 'Previous screenshot',
            'screenshots.next': 'Next screenshot',

            'privacy.eyebrow': 'Privacy',
            'privacy.title': 'Your captures stay on your device.',
            'privacy.lead': 'SnapVerto uses Google ML Kit to recognise and translate text on your device. According to the privacy policy, screen captures, photos, recognised text and translations are not sent to the developer, Google’s servers or the advertising SDK during this processing.',
            'privacy.point1': 'No account required',
            'privacy.point2': 'Captures and translations are processed on your device',
            'privacy.point3': 'A translation model may be downloaded from Google when needed',
            'privacy.point4': 'Ads may be shown through Google AdMob',
            'privacy.link': 'Read the privacy policy',
            'privacy.note': 'The full privacy policy is available in English.',
            'privacy.note2': 'The privacy policy explains how Google services, advertising and downloaded models are handled.',

            'faq.eyebrow': 'FAQ',
            'faq.title': 'Questions, answered.',
            'faq.lead': 'A few quick answers about photos, screen captures, translation and the privacy policy.',
            'faq.q1': 'Do I need an account?',
            'faq.a1': 'No. SnapVerto works without creating an account.',
            'faq.q2': 'What can I translate?',
            'faq.a2': 'Text from a photo — such as a menu, a book page or a sign — and text from a capture of your phone screen.',
            'faq.q3': 'Is my photo or screen capture sent to a server?',
            'faq.a3': 'According to the privacy policy, screen captures, photos, recognised text and translations stay on your device during processing. They are not sent to the developer, Google’s servers or the advertising SDK. Google ML Kit may contact Google for updates or device compatibility information and send usage and performance metrics.',
            'faq.q4': 'Does SnapVerto need to download anything?',
            'faq.a4': 'A translation model may be downloaded from Google when a language needs it. Downloaded models may remain on your device for reuse.',
            'faq.q5': 'Can I copy the translation?',
            'faq.a5': 'Yes. Tap Copy to put the translation on the Android clipboard, then paste it into another app.',
            'faq.q6': 'Does SnapVerto show ads?',
            'faq.a6': 'SnapVerto may display ads through Google AdMob, as described in the privacy policy.',

            'cta.eyebrow': 'Get the app',
            'cta.title': 'Translate the text you see.',
            'cta.lead': 'SnapVerto for Android is available on Google Play.',
            'cta.note': 'Available on Google Play',

            'footer.tagline': 'Photo and screen text translation for Android.',
            'footer.explore': 'Explore',
            'footer.information': 'Information',
            'footer.uses': 'Use cases',
            'footer.how': 'How it works',
            'footer.privacy': 'Privacy',
            'footer.policy': 'Privacy policy',
            'footer.play': 'Google Play',
            'footer.contact': 'Contact',
            'footer.rights': 'All rights reserved.',
            'footer.trademark': 'Google Play and the Google Play logo are trademarks of Google LLC.'
        },

        pl: {
            'meta.title': 'SnapVerto – tłumacz tekstu ze zdjęć i ekranu na Androida',
            'meta.description': 'SnapVerto tłumaczy tekst ze zdjęć i zrzutów ekranu na Androidzie. Zrób zdjęcie lub przechwyć ekran, zaznacz tekst i przeczytaj tłumaczenie na swoim urządzeniu.',
            'meta.ogTitle': 'SnapVerto – tłumacz tekst ze zdjęć i ekranu telefonu',
            'meta.ogDescription': 'SnapVerto tłumaczy tekst ze zdjęć i zrzutów ekranu na Androidzie. Zrób zdjęcie lub przechwyć ekran, zaznacz tekst i przeczytaj tłumaczenie na swoim urządzeniu.',
            'meta.ogLocale': 'pl_PL',

            'a11y.skip': 'Przejdź do treści',
            'nav.aria': 'Nawigacja główna',
            'nav.uses': 'Zastosowania',
            'nav.how': 'Jak to działa',
            'nav.features': 'Funkcje',
            'nav.privacy': 'Prywatność',
            'nav.faq': 'FAQ',
            'nav.langLabel': 'Wybór języka',
            'brand.home': 'SnapVerto – początek strony',
            'brand.logoAlt': 'Ikona aplikacji SnapVerto',

            'hero.eyebrow': 'Android · Tłumaczenie zdjęć i ekranu',
            'hero.title1': 'Tłumacz to, co widzisz.',
            'hero.title2': 'Czytaj w swoim języku.',
            'hero.lead': 'SnapVerto tłumaczy tekst ze zdjęć i zrzutów ekranu na wiele języków. Zrób zdjęcie strony książki albo użyj zrzutu ekranu z aplikacji, żeby przeczytać tekst bez ręcznego przepisywania. Zaznacz obszar ekranu lub zrób zdjęcie, a SnapVerto odczyta i przetłumaczy tekst na Twoim urządzeniu.',
            'play.get': 'Pobierz z',
            'hero.secondary': 'Zobacz, jak to działa',
            'hero.micro': 'Aplikacja na Androida · Bez konta · Może wyświetlać reklamy',

            'trust.photo': 'Tłumaczenie zdjęć',
            'trust.screen': 'Tłumaczenie ekranu',
            'trust.mlkit': 'Google ML Kit na urządzeniu',
            'trust.copy': 'Kopiowanie do schowka',

            'demo.photo': 'Zdjęcie',
            'demo.translation': 'Tłumaczenie',
            'demo.copy': 'Kopiuj',
            'demo.screenLabel': 'Tekst z ekranu',
            'demo.menuResult': 'Menu dnia',
            'demo.updateResult': 'Aktualizacja dostępna',
            'demo.chip': 'Zdjęcie → tekst',
            'demo.caption': 'Ilustracyjny przykład przebiegu tłumaczenia. Wygląd aplikacji może się różnić.',

            'uses.eyebrow': 'Zastosowania',
            'uses.title': 'Dwa sposoby, aby przetłumaczyć to, co masz przed sobą.',
            'uses.lead': 'Użyj SnapVerto na zdjęciu, które zrobisz, albo na tekście przechwyconym z ekranu telefonu. W obu przypadkach Google ML Kit rozpoznaje i tłumaczy tekst na Twoim urządzeniu.',
            'uses.photoKicker': 'Ze zdjęcia',
            'uses.photoTitle': 'Tłumaczenie menu, strony książki lub napisu',
            'uses.photoDesc': 'Skieruj aparat na menu w restauracji, stronę książki albo napis na tablicy. Zrób zdjęcie, a SnapVerto odczyta tekst i przetłumaczy go na Twoim urządzeniu.',
            'uses.photoTag1': 'Menu w restauracji',
            'uses.photoTag2': 'Strona książki',
            'uses.photoTag3': 'Napis lub tablica',
            'uses.screenKicker': 'Z ekranu telefonu',
            'uses.screenTitle': 'Tłumaczenie tekstu z ekranu telefonu',
            'uses.screenDesc': 'Rozpocznij przechwytywanie ekranu i zatwierdź prośbę Androida o udostępnianie ekranu. Zaznacz obszar z tekstem — na przykład komunikat w obcojęzycznej aplikacji — i przeczytaj tłumaczenie.',
            'uses.screenTag1': 'Komunikaty w aplikacjach',
            'uses.screenTag2': 'Zrzuty ekranu',
            'uses.screenTag3': 'Tekst na ekranie',
            'uses.note': 'Tłumaczenie odbywa się na urządzeniu z użyciem Google ML Kit. Model języka może zostać pobrany z Google, gdy będzie potrzebny.',

            'how.eyebrow': 'Jak to działa',
            'how.title': 'Od zdjęcia lub ekranu do tłumaczenia.',
            'how.lead': 'Trzy krótkie kroki. Dokładny wygląd ekranu może zależeć od wersji Androida i aplikacji, której tekst tłumaczysz.',
            'how.step1Title': 'Zrób zdjęcie lub przechwyć ekran',
            'how.step1Desc': 'Użyj aparatu, aby sfotografować tekst, albo rozpocznij przechwytywanie ekranu i zatwierdź prośbę Androida o udostępnianie ekranu.',
            'how.step2Title': 'Ustaw kadr lub zaznacz tekst',
            'how.step2Desc': 'Utrzymaj tekst w kadrze aparatu albo zaznacz obszar na przechwyconym ekranie, który chcesz odczytać.',
            'how.step3Title': 'Przeczytaj i skopiuj tłumaczenie',
            'how.step3Desc': 'SnapVerto rozpoznaje tekst, wykrywa język i tłumaczy go na Twoim urządzeniu. Kliknij Kopiuj, aby przenieść tłumaczenie do schowka Androida.',
            'how.note': 'Model tłumaczenia może zostać pobrany z Google, gdy dany język będzie potrzebny. Google ML Kit może też kontaktować się z Google w sprawie aktualizacji lub zgodności urządzenia oraz wysyłać metryki użycia i wydajności.',

            'features.eyebrow': 'Funkcje',
            'features.title': 'Skupiony tłumacz zdjęć i ekranów.',
            'features.lead': 'Narzędzia, które stoją za tłumaczeniem zdjęć i ekranu w SnapVerto — w jednej prostej aplikacji.',
            'features.photoTitle': 'Zdjęcia',
            'features.photoDesc': 'Użyj podglądu aparatu i zrób zdjęcie tekstu, który chcesz odczytać.',
            'features.screenTitle': 'Przechwytywanie ekranu',
            'features.screenDesc': 'Przechwyć ekran telefonu po zatwierdzeniu prośby Androida o udostępnianie ekranu.',
            'features.selectTitle': 'Zaznaczanie obszaru tekstu',
            'features.selectDesc': 'Zaznacz część zrzutu ekranu, która zawiera tekst do odczytania.',
            'features.langTitle': 'Wykrywanie języka',
            'features.langDesc': 'Google ML Kit wykrywa język rozpoznanego tekstu.',
            'features.ondeviceTitle': 'Tłumaczenie na urządzeniu',
            'features.ondeviceDesc': 'Google ML Kit tłumaczy tekst na Twoim urządzeniu podczas przetwarzania.',
            'features.copyTitle': 'Kopiowanie do schowka',
            'features.copyDesc': 'Skopiuj tłumaczenie i wklej je w innej aplikacji.',

            'screenshots.eyebrow': 'Galeria',
            'screenshots.title': 'Zrzuty ekranu',
            'screenshots.lead': 'Zobacz ekran główny, zaznaczanie tekstu i gotowe tłumaczenie w SnapVerto.',
            'screenshots.hint': 'Dotknij zrzutu, aby go powiększyć.',
            'screenshots.alt1': 'Ekran główny SnapVerto z przełącznikami tłumaczenia ekranu i aparatu, przyciskami Start i Stop oraz portugalskim jako językiem tłumaczenia.',
            'screenshots.alt2': 'Zaznaczanie obszaru tekstu na przechwyconym ekranie w SnapVerto, z żółtym zaznaczeniem wokół zdania o automatycznym wykrywaniu języka źródłowego.',
            'screenshots.alt3': 'Wynik tłumaczenia w SnapVerto pokazujący angielski przetłumaczony na portugalski, z przetłumaczonym zdaniem i przyciskiem Kopiuj.',
            'screenshots.close': 'Zamknij podgląd',
            'screenshots.previous': 'Poprzedni zrzut ekranu',
            'screenshots.next': 'Następny zrzut ekranu',

            'privacy.eyebrow': 'Prywatność',
            'privacy.title': 'Twoje przechwycenia zostają na urządzeniu.',
            'privacy.lead': 'SnapVerto używa Google ML Kit do rozpoznawania i tłumaczenia tekstu na Twoim urządzeniu. Zgodnie z polityką prywatności zrzuty ekranu, zdjęcia, rozpoznany tekst i tłumaczenia nie są wysyłane do dewelopera, na serwery Google ani do zestawu SDK reklam podczas tego przetwarzania.',
            'privacy.point1': 'Bez konta',
            'privacy.point2': 'Przechwycenia i tłumaczenia są przetwarzane na urządzeniu',
            'privacy.point3': 'Model tłumaczenia może zostać pobrany z Google, gdy będzie potrzebny',
            'privacy.point4': 'Reklamy mogą być wyświetlane przez Google AdMob',
            'privacy.link': 'Przeczytaj politykę prywatności',
            'privacy.note': 'Pełna polityka prywatności jest dostępna w języku angielskim.',
            'privacy.note2': 'Polityka prywatności wyjaśnia, jak obsługiwane są usługi Google, reklamy i pobrane modele.',

            'faq.eyebrow': 'FAQ',
            'faq.title': 'Pytania i odpowiedzi.',
            'faq.lead': 'Krótkie odpowiedzi o zdjęciach, zrzutach ekranu, tłumaczeniu i polityce prywatności.',
            'faq.q1': 'Czy potrzebuję konta?',
            'faq.a1': 'Nie. SnapVerto działa bez tworzenia konta.',
            'faq.q2': 'Co mogę tłumaczyć?',
            'faq.a2': 'Tekst ze zdjęcia — np. menu, strony książki lub napisu — oraz tekst z przechwyconego ekranu telefonu.',
            'faq.q3': 'Czy moje zdjęcie lub zrzut ekranu są wysyłane na serwer?',
            'faq.a3': 'Zgodnie z polityką prywatności zrzuty ekranu, zdjęcia, rozpoznany tekst i tłumaczenia pozostają na urządzeniu podczas przetwarzania. Nie są wysyłane do dewelopera, na serwery Google ani do zestawu SDK reklam. Google ML Kit może kontaktować się z Google w sprawie aktualizacji lub zgodności urządzenia oraz wysyłać metryki użycia i wydajności.',
            'faq.q4': 'Czy SnapVerto musi coś pobierać?',
            'faq.a4': 'Model tłumaczenia może zostać pobrany z Google, gdy dany język będzie potrzebny. Pobrane modele mogą pozostać na urządzeniu do ponownego użycia.',
            'faq.q5': 'Czy mogę skopiować tłumaczenie?',
            'faq.a5': 'Tak. Kliknij Kopiuj, aby przenieść tłumaczenie do schowka Androida, a następnie wklej je w innej aplikacji.',
            'faq.q6': 'Czy SnapVerto wyświetla reklamy?',
            'faq.a6': 'SnapVerto może wyświetlać reklamy przez Google AdMob, zgodnie z polityką prywatności.',

            'cta.eyebrow': 'Pobierz aplikację',
            'cta.title': 'Tłumacz tekst, który widzisz.',
            'cta.lead': 'SnapVerto na Androida jest dostępny w Google Play.',
            'cta.note': 'Dostępne w Google Play',

            'footer.tagline': 'Tłumaczenie tekstu ze zdjęć i ekranu na Androida.',
            'footer.explore': 'Odkrywaj',
            'footer.information': 'Informacje',
            'footer.uses': 'Zastosowania',
            'footer.how': 'Jak to działa',
            'footer.privacy': 'Prywatność',
            'footer.policy': 'Polityka prywatności',
            'footer.play': 'Google Play',
            'footer.contact': 'Kontakt',
            'footer.rights': 'Wszelkie prawa zastrzeżone.',
            'footer.trademark': 'Google Play i logo Google Play są znakami towarowymi Google LLC.'
        }
    };

    var supported = ['pl', 'en'];
    var defaultLang = 'en';
    var storageKey = 'snapverto-lang';
    var currentLang = defaultLang;

    function isSupported(lang) {
        return supported.indexOf(lang) !== -1;
    }

    function readStoredLanguage() {
        try {
            return window.localStorage.getItem(storageKey);
        } catch (error) {
            return null;
        }
    }

    function saveLanguage(lang) {
        try {
            window.localStorage.setItem(storageKey, lang);
        } catch (error) {
            /* Storage can be unavailable in private modes; the page still works. */
        }
    }

    function readUrlLanguage() {
        try {
            return new URLSearchParams(window.location.search).get('lang');
        } catch (error) {
            return null;
        }
    }

    function getLanguageUrl(lang) {
        var url = new URL(window.location.href);
        url.search = '';
        url.hash = '';

        if (lang !== defaultLang) {
            url.searchParams.set('lang', lang);
        }

        return url.toString();
    }

    function updateSeoUrls(lang) {
        var languageUrl;

        try {
            languageUrl = getLanguageUrl(lang);
        } catch (error) {
            return;
        }

        var canonical = document.getElementById('canonical-url') ||
            document.querySelector('link[rel="canonical"]');

        if (canonical) {
            canonical.setAttribute('href', languageUrl);
        }

        var ogUrl = document.getElementById('og-url') ||
            document.querySelector('meta[property="og:url"]');

        if (ogUrl) {
            ogUrl.setAttribute('content', languageUrl);
        }
    }

    function updateUrl(lang) {
        try {
            var url = new URL(window.location.href);

            if (lang === defaultLang) {
                url.searchParams.delete('lang');
            } else {
                url.searchParams.set('lang', lang);
            }

            window.history.replaceState({}, '', url.toString());
        } catch (error) {
            /* Ignore environments where history updates are restricted. */
        }
    }

    function setMeta(selector, value) {
        var element = document.querySelector(selector);
        if (element) {
            element.setAttribute('content', value);
        }
    }

    function applyLanguage(lang, options) {
        if (!isSupported(lang) || !translations[lang]) {
            lang = defaultLang;
        }

        var settings = options || {};
        var dict = translations[lang];
        currentLang = lang;

        document.documentElement.setAttribute('lang', lang);
        document.title = dict['meta.title'];

        setMeta('#meta-description', dict['meta.description']);
        setMeta('#og-title', dict['meta.ogTitle']);
        setMeta('#og-description', dict['meta.ogDescription']);
        setMeta('#og-locale', dict['meta.ogLocale']);
        setMeta('#twitter-title', dict['meta.ogTitle']);
        setMeta('#twitter-description', dict['meta.ogDescription']);

        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            var key = element.getAttribute('data-i18n');
            if (Object.prototype.hasOwnProperty.call(dict, key)) {
                element.textContent = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-aria-label]').forEach(function (element) {
            var key = element.getAttribute('data-i18n-aria-label');
            if (Object.prototype.hasOwnProperty.call(dict, key)) {
                element.setAttribute('aria-label', dict[key]);
            }
        });

        document.querySelectorAll('[data-i18n-alt]').forEach(function (element) {
            var key = element.getAttribute('data-i18n-alt');
            if (Object.prototype.hasOwnProperty.call(dict, key)) {
                element.setAttribute('alt', dict[key]);
            }
        });

        document.querySelectorAll('[data-set-lang]').forEach(function (button) {
            var isActive = button.getAttribute('data-set-lang') === lang;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        updateSeoUrls(lang);

        if (settings.persist !== false) {
            saveLanguage(lang);
        }

        if (settings.updateUrl !== false) {
            updateUrl(lang);
        }
    }

    document.querySelectorAll('[data-set-lang]').forEach(function (button) {
        button.addEventListener('click', function () {
            applyLanguage(button.getAttribute('data-set-lang'));
        });
    });

    var urlLang = readUrlLanguage();
    var storedLang = readStoredLanguage();
    var initialLang = isSupported(urlLang) ? urlLang :
        (isSupported(storedLang) ? storedLang : defaultLang);

    applyLanguage(initialLang, {
        persist: isSupported(storedLang),
        updateUrl: false
    });
})();
