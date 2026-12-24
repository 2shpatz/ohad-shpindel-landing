/* ==================== SITE CONTENT ====================
 *
 * This is the ONLY file you need to edit to change the site.
 * Everything the visitor reads lives here. No HTML editing required.
 *
 * Anything marked TODO_ is a placeholder - replace it.
 *
 * Quick guide:
 *   meta      - your name, tagline, photo, contact details
 *   about     - the "About me" tab
 *   projects  - the "My projects" tab (each array item becomes a sub-tab)
 *   support   - the "Support me" tab
 *   contact   - the "Contact me" tab + the form
 *
 * Hebrew text goes in quotes as-is. To add a line break inside a paragraph,
 * just start a new string in the array - each string is its own paragraph.
 * ==================================================== */

const SITE_CONTENT = {

  /* ---------- Identity & contact details ---------- */
  meta: {
    name: 'אוהד שפינדל',
    // The wordmark shown in the header and as the hero title (set in Orbitron
    // 900). `name` is still used for the footer, alt text and the page title.
    brand: 'ShpatzAppZ',
    // Short line under your name in the hero. Keep it punchy.
    tagline: 'בעיקר פה בשביל לעשות לכם את החיים פשוטים יותר.',
    // Rotating words in the hero, shown as: "<prefix> <word>".
    // Keep the words grammatically interchangeable so every combination reads well.
    rotatingPrefix: 'אני',
    rotatingWords: ['אוהד שפינדל', 'מפתח', 'פותר בעיות', 'בונה אוטומציות', 'נדלק משטויות', 'איש משפחה', 'אשכולית אדומה'],
    // Your photo: drop a file in public/assets/img/ and put the path here.
    // Leave as null to show your initials in a gradient circle instead.
    photo: 'assets/img/ohad_logo.webp',

    // How the photo sits inside the blob shape:
    //   'cover'   - fills the whole shape, crops the edges. Best for a square
    //               photo, or any photo where the face is centered with room around it.
    //   'contain' - shows the entire image, no cropping. Best for a cut-out or
    //               logo on a flat background (the shape fills with `photoBg`).
    photoFit: 'contain',
    photoBg: '#000',

    initials: 'א״ש',

    // A speech bubble under the logo. It points at the arcade layer's remote
    // button, so it is shown only while that layer is actually on - under
    // "reduced motion", or with `arcade.enabled: false` below, there is no
    // button and no bubble. Set to null to hide it anyway.
    //
    // `:joy:` draws the joystick icon that is on that button, inline in the text.
    photoBubble: 'יותר מדי בלגן בעיניים?\nלחיצה על כפתור הארקייד :joy: תעלים את הדמויות',

    // No personal WhatsApp number here on purpose - contact goes through the
    // form, the email below, or a per-app WhatsApp group (see `contact.whatsapp`).
    email: 'shpatz.apps@gmail.com',

    // Optional social links. Delete any line you don't want shown.
    socials: [
      // { label: 'LinkedIn', url: 'https://linkedin.com/in/TODO', icon: 'linkedin' },
      // { label: 'GitHub',   url: 'https://github.com/TODO',      icon: 'github'   },
      // { label: 'Instagram', url: 'https://instagram.com/TODO',  icon: 'instagram' },
    ],
  },

  /* ---------- Tab: About me ---------- */
  about: {
    greeting: 'אהלן!',

    // Each string here is one paragraph. Add as many as you like.
    // Write like you talk - this is the part that makes people feel they know you.
    // Use \n inside a string for a line break without starting a new paragraph.
    // For a link, write [the clickable text](https://the-url.com).
    paragraphs: [
      '\nאיזה כיף לכם שהגעתם, אתם במקום הנכון...\nאם אתם פה סימן שכמוני, אתם מחפשים איך לעשות את החיים שלכם פשוטים יותר (וכמובן בלי לקרוע את הכיס 😉)',
      'אז מה מוצאים פה?\nאפליקציות, אוטומציות, קישורים לחיים קלים, הפתעות, ייעוץ ואוזן קשבת.',
      'עוד קצת...\nנשוי לתדהר, מדריכת הורים ויועצת שינה\n (מי שמכיר מכיר... ומי שלא [ללחוץ כאן מיד!](https://www.instagram.com/tidharlevy.parenting))\nאבא לאמרי, נטע וברוס 🧒👩🐕\nמהנדס תשתיות תוכנה, DevOps באפלייד מטריאלס (מוזמנים לשלוח קו"ח)',
    ],

    // Cards with a short list inside. icon can be any emoji.
    // Use `items: [...]` for a bullet list, or `text: '...'` for a paragraph.
    highlights: [
      {
        icon: '❤️',
        title: 'אוהב',
        items: [
          'משפחתיות',
          'כנות ושקיפות',
          'טבע',
          'בירה',
          'ולפעמים לשבור חוקים (בשביל זה יש לכם פטיש איפשהו בדף)',
        ],
      },
      {
        icon: '🙄',
        title: 'פחות מחבב',
        items: [
          'רשתות שיווק',
          'אנשי ועד',
          'לקנות בארץ מוצרים סינים',
          'אעצור כאן כי אם אמשיך ייתכן ואאבד לקוחות',
        ],
      },
    ],

    /* A pile of photos at the foot of the tab, browsed by dragging the top one
     * aside - or clicking it, or the button under it. The first one in the list
     * is the one on top. `alt` is what a screen reader reads out, so describe
     * the picture. Delete the whole array to hide the pile.
     *
     * The cards are all one shape, so a photo is cropped to fit. `focus` moves
     * which part survives the crop ('center 65%' keeps faces that sit low in
     * the frame); leave it out for the middle. */
    photos: [
      { src: 'assets/img/photo-vineyard.webp', alt: 'אני כורע ברך בכרם עם אמרי ונטע, גפנים ואשכולות ענבים ברקע', focus: 'center 40%' },
      { src: 'assets/img/photo-stream.webp', alt: 'אני חוצה מפל קטן בנחל עם נטע על הגב בכיסא טיולים', focus: 'center 45%' },
      { src: 'assets/img/photo-desert.webp', alt: 'סלפי שלי ושל תדהר על רקע מטע תמרים ומצוקי המדבר', focus: 'center 70%' },
      { src: 'assets/img/photo-deadsea.webp', alt: 'אני ותדהר בטיול מעל ים המלח, המים והמצוקים ברקע', focus: 'center 55%' },
      { src: 'assets/img/photo-family.webp', alt: 'סלפי של תדהר עם אמרי ונטע בבית' },
    ],
    // Your timeline. Newest first reads best. Delete the whole array to hide it.
    timeline: [],
  },

  /* ---------- Tab: My projects ----------
   * Each object here becomes a card AND a sub-tab with its own page.
   * To add a project: copy one block, change the id, done.
   *
   *   id       - unique, English, no spaces. Becomes the link (#projects/my-id)
   *   image    - path under assets/img/, or null for a gradient placeholder
   *   imageFit - 'cover' (default, fills and crops) or 'contain' (whole image,
   *              no cropping - right for a logo or any artwork with edges)
   *   imageBg  - background behind a 'contain' image
   *   tags     - small labels on the card
   *   body     - the full description, one string per paragraph
   *   download - the install file. See the block below; leave `file: null`
   *              and the button shows as "בקרוב" instead of a dead link.
   *   links    - buttons on the project page
   *   href     - optional. A project that has its own standalone page: the
   *              card opens this address instead of #projects/<id>, and the
   *              fields above that only feed the detail view can be left out.
   * -------------------------------------- */
  projects: [
    {
      // Has its own page (public/wild-events.html, the app's paper look), so
      // the card links there instead of opening a detail view.
      id: 'events-app',
      title: 'אירוע פרוע\n\nהבית של כל האירועים שלכם',
      blurb: 'אתר אירועים פרטי משלכם, בחינם: עמוד אורחים מעוצב, אלבומי תמונות משותפים עם האורחים, אישורי הגעה, סידור הושבה וכל ניהול האירוע במקום אחד.',
      tags: ['אתר אינטרנט', 'אירועים', 'חינם'],
      image: 'assets/img/events-app/logo-hero.webp?v=2',
      imageFit: 'contain',
      imageBg: '#f6efe6',
      href: '/wild-events',
    },
    {
      id: 'spill-it-out',
      // Blank line = subtitle break; the single newline splits the headline
      // itself over two lines so the Hebrew and Latin names each get one.
      title: 'שפכו ת\'לב\nSpill It Out\n\nלמדריכות הורים ויועצות שינה',
      blurb: 'ניהול משפחות בתהליך הדרכת הורים וייעוץ שינה, תמלול הפגישה והנפקת תוצרים בצ\'יק.\nיומן שינה חכם, הזנת תיעוד באופן אוטמטי באמצעות הודעות וואטסאפ, כן גם הודעות קוליות! או באמצעות קובץ מסודר, דוחות אינטרקטיבים, המון גרפים ובשילוב בינה מלאכותית כמובן...',
      tags: ['Windows', 'תוכנת מחשב', 'הורות ושינה'],
      image: 'assets/img/logo-spill-it-out.webp',
      imageFit: 'contain',

      /* A coverflow strip of app screenshots, rendered under the title and above
       * the gold download button. Clicking a shot opens it full-size.
       *
       * TWO files per shot on purpose. `src` (760px wide) is what the carousel
       * shows - all eight of those together are 156KB. `full` (1600px wide) is
       * only fetched when the lightbox opens, so the page does not pay 452KB for
       * images most visitors never enlarge. Both are WebP resized from the
       * 2557px PNG exports, which now live in `sources/spill-it-out-screenshots/`
       * outside `public/` (they were 10MB and would otherwise have deployed).
       *
       * To re-export: drop the new PNGs in that folder and re-run the resize -
       * 760/q74 and 1600/q78. The frame is 16/9 with `object-fit: cover`, so a
       * shot wider than that loses a few percent off the sides.
       *
       * `caption` shows under the active shot and doubles as the img alt text.
       * Delete the whole `gallery` block to hide the carousel. */
      gallery: {
        title: 'הצצה לאפליקציה',
        hint: 'לחצו על תמונה להגדלה',
        items: [
          { src: 'assets/img/spill-it-out/home.webp', full: 'assets/img/spill-it-out/home-full.webp', caption: 'מסך הבית - כל המשפחות, המפגשים הקרובים והמשימות במקום אחד' },
          // Padded from 1.41:1 to 16/9 before export - see the note on the frame
          // above. Its own margins are a blurred blow-up of itself, so it drops
          // into the strip at the same shape as the rest without being cropped.
          { src: 'assets/img/spill-it-out/transcript-upload.webp', full: 'assets/img/spill-it-out/transcript-upload-full.webp', caption: 'הוספה מתקדמת - מעלים את תמלול המפגש, והאפליקציה מחלצת ממנו את התוצרים' },
          { src: 'assets/img/spill-it-out/meeting-board.webp', full: 'assets/img/spill-it-out/meeting-board-full.webp', caption: 'לוח המפגש - קשיים, דגשים, מטלות והצלחות, עם תיוג נושאים' },
          { src: 'assets/img/spill-it-out/parenting-charts.webp', full: 'assets/img/spill-it-out/parenting-charts-full.webp', caption: 'גרפי הורות - דינמיקת הקשיים לאורך התהליך ומדד המעורבות ההורית' },
          { src: 'assets/img/spill-it-out/family-card.webp', full: 'assets/img/spill-it-out/family-card-full.webp', caption: 'כרטיס המשפחה - ציון השינה והמגמה השבועית במבט אחד' },
          // ?v=2 because this shot was REPLACED in place after the first version
          // was already served. public/_headers caches /assets/img/* for a week,
          // so the same filename keeps serving the old picture to anyone who has
          // loaded the page before. Bumping the query is enough to make it a new
          // URL. Do this every time a screenshot is swapped without renaming it.
          { src: 'assets/img/spill-it-out/sleep-timeline.webp?v=2', full: 'assets/img/spill-it-out/sleep-timeline-full.webp?v=2', caption: 'ציר הזמן של השינה - כל לילה כעמודה, עם פירוט מלא של הלילה שנבחר' },
          { src: 'assets/img/spill-it-out/sleep-charts.webp', full: 'assets/img/spill-it-out/sleep-charts-full.webp', caption: 'גרפי שינה - מגמת ההירדמות ואיכות השינה לאורך התקופה' },
          { src: 'assets/img/spill-it-out/hall-of-fame.webp', full: 'assets/img/spill-it-out/hall-of-fame-full.webp', caption: 'היכל התהילה - אוסף התודות שההורים שולחים בסוף התהליך' },
        ],
      },

      summary: 'בקיצור...\nזמן הוא משאב חשוב ביותר ואין לנו הרבה ממנו!\n מטרת האפליקציה היא לחסוך לך זמן בכל מה שמעבר למפגשי הטיפול.\nניהול ותיעוד התהליך, הפקת דוחות ויזואליים להגברת המוערבות והמוטיבציה של ההורים,\nמציגה לך תמונת מצב באמצעות מגוון גרפים\nומכינה אותך למפגש הבא בלחיצת כפתור.\nמעניקה שכבת בסיס נדיבה ביותר\n\n לגמרי בחינם!\nאהה... ומה תעשי עם הזמן שתרוויחי? תשקיעי אותו במשפחה, בלקוחות, בפיתוח העסק או בעצמך, זה כבר בידיים שלך.',
      body: [
        'לא בקיצור...\nהאפליקציה נולדה מצורך אמתי של מדריכות הורים ויועצות שינה.\nאת מקבלת עשרות הודעות וואטסאפ והקלטות קוליות מכל משפחה, ואז צריכה איכשהו להפוך את הכל ליומן מסודר ולתמונת מצב, לסכם כל מפגש ולפנק את ההורים עם דוחות עדכניים.\nבואי לא נשכח שיש גם חיים פרטיים, משפחה, ילדים, מטלות, סידורים, בישולים, ועוד ועוד...',
        'שפכו ת\'לב -  Spill It Out\nעוזרת לך לעשות את זה במהירות, בקלות ובאופן מרהיב!\nנותנת לך תמונה מלאה על התהליך באמצעות גרפים, מכינה אותך למפגש הבא ושומרת אותך תמיד בעניינים.',
        'מדריכת הורים\n🗓️ נהלי יומן מפגשים מסודר עבור כל משפחה, עם תקצירים ותוצרים, ידנית או באמצעות תמלול המפגשים ושימוש בכלי בינה מלאכותית שיוסיף עוד המון ערך לתהליך, ערך שאולי עד היום היה חסר.\n🎯 הכיני את עצמך למפגש הבא עם המשפחה בלחיצת כפתור.\n🫡 שמרי על מוטיבציית ההורים ועל מחויבותם לתהליך ע"י דו"חות מפגשים אינטרקטיבים, אפשרי להם לחיות את התהליך ולהמשיך לדווח אירועים לקראת המפגש הבא באמצעות הודעות קוליות או טקסט לוואטסאפ בקבוצה המשותפת או בדוח עצמו שנשלח להורים.\n📊 כל המידע שנאסף מוצג על מגוון גרפים שמסייעים בהבנת התהליך.\n🤖 אפשרות חדשה של סוכן בינה מלאכותית אישי המספק תובנות על התהליך של כל משפחה.',
        'יועצת שינה\n🛏️ נהלי יומן שינה מסודר עבור כל משפחה, עם גרפים, דוחות שינה אינטרקטיביים.\n📱 דיווחי מחזורי שינה באמצעות קובץ אקסל קלאסי או משותף דרך Google Sheets, דיווחי טקסט או קוליים מקבוצת הוואטסאפ המקושרת, הכל מתורגם לגרפים מלאי מידע.\n📄 ולקינוח, הנפקת דוח להורים על המצב בטון מחזק ומעודד, בסיוע בינה מלאכותית עם גרפים אינטרקטיביים הניתנים לבחירה.. ',
        // The free/paid sentence that used to close this paragraph now lives in
        // the `plans` table below, in full - no point saying it twice.
        '🖥️ התוכנה בעברית ובאנגלית, מתואמת למערכת הפעלה ווינדווס Windows.\n🔒 מותקנת מקומית על המחשב (ולא ברשת), עם אפשרות שימוש במנוע בינה מלאכותית (AI) מקומי או חיצוני עם הסתרה של פרטי הלקוחות לשמירה מקסימלית על חיסיון המידע של התהליכים.',
        '🤗 אז... מה שנותר להורים לעשות זה פשוט לשפוך את אשר על לבם',
      ],

      /* The free/paid split, copied from the app's own terms (legal/terms-he.md
       * §3), which state it "for version 2.0" with a promise that a later change
       * won't apply retroactively - so it is a contractual list, not marketing
       * copy. If the app's split changes, change it there first and copy again.
       * Delete the whole `plans` block to hide the table. */
      plans: {
        title: 'מה חינם ומה בתשלום',
        intro: 'החלוקה נכונה לגרסה האחרונה ויכולה להשתנות, היא נדיבה בכוונה!',
        columns: [
          {
            id: 'free',
            label: 'ליבה חופשית',
            badge: 'חינם',
            emoji: '🎁',            // the card's big glyph
            bullet: '✅',           // repeats before every item in this column
            tagline: 'בלי רישיון! בלי הגבלת זמן! בלי חשבון!',
            // A price on both cards, so the two read as one comparison rather
            // than as a feature list next to an offer.
            price: '0 ₪',
            priceUnit: 'לתמיד! עם בקשה אישית',
            personalNoteLink: true,
            items: [
              'ניהול המשפחות, כמה משפחות שתרצו',
              'תמלול הקלטות המפגשים וחילוץ תוצרים',
              'כל התרשימים, המדדים והגרפים',
              'סנכרון יומן שינה מ- Google Sheets\nאו ייבוא מ- Excel',
              'חילוץ בעזרת AI - גם מקומי (Ollama) וגם Gemini',
              'הזנה ידנית ומתקדמת של יומני ההורות והשינה',
              'סט סרטוני הדרכה',
              'גישה לקבוצת הוואטסאפ הכללית של האפליקציה לשיחה משותפת',
              'ועוד הפתעות',
            ],
          },
          {
            id: 'pro',
            label: 'עם רישיון',
            badge: 'בתשלום',
            featured: true,
            emoji: '🔑',
            bullet: '⭐',
            // Says the thing the two columns side by side don't: the paid tier
            // is the free one plus, never instead of.
            tagline: 'כל מה שבחינם ובנוסף:',
            price: '460 ₪',
            priceUnit: 'לשנה ללא כל התחייבות',
            items: [
              'חיבור קבוצת וואטסאפ משותפת עם ההורים למשיכת דיווחים במהירות ונוחות,\nשליחת תזכורות ומדליות עבור היישגים בקבוצה זו',
              'תמלול מקומי וללא הגבלה של דיווחים קוליים',
              'הפקת דוחות להורים - במסלולי הדרכת ההורים והשינה, בהתאמה למותג שלך',
              'גישה לקבוצת הוואטסאפ הפרטית עם מענה מהיר לכל בעיה',
              'הפניות והרעיונות לשיפור שלכן מטופלות בעדיפות!\nאפליקציה שמתפתחת יחד איתכן!',
            ],
          },
        ],
        noteEmoji: '🎁',
        noteTitle: '30\nימי ניסיון\nעם כל היכולות',
        note: 'בסיומם (גם בלי רישיון), האפליקציה ממשיכה לעבוד בליבה החופשית וכל הנתונים שלכם נשארים נגישים במלואם.',
      },

      // The installer. Drop the file in public/assets/files/ and put its path
      // in `file` - until then the page shows `soonLabel` on a dead button
      // rather than a link that 404s.
      download: {
        file: 'assets/files/installers/SpillItOut-Web-Setup.exe',
        label: 'הורדה למחשב',
        soonLabel: 'ההורדה תיפתח כאן בקרוב',
        meta: '',
        note: '',
      },

      noteEmoji: '💲',
      noteTitle: 'מחיר קבוע\nלתמיד',
      note: 'המחיר ישתנה בהתאם לביקוש, אך ישאר קבוע עבורך לפי ערכו בזמן הרכישה, כל עוד נשמר הרצף.',
      licenseNoteEmoji: '🖥️',
      licenseNoteTitle: 'מחשב אחד\nרישיון אחד',
      licenseNote: 'כל רשיון שנרכש הוא עבור מחשב אחד בלבד\nולא ניתן להעברה.',
      reportSamples: [
        {
          label: 'הורות',
          file: 'assets/files/reports/parenting-report-example.html',
          description: 'דוח לדוגמה להדרכת הורים',
        },
        {
          label: 'שינה',
          file: 'assets/files/reports/sleep-report-example.html',
          description: 'דוח לדוגמה לייעוץ שינה',
        },
      ],
      launchNote: 'אני רוצה חינם!\nמבצע מיוחד להשקת התוכנה!\n כל משתמשת חדשה שתביאי שתתקין ותשתמש באפליקציה תזכה אותך בחודש רשיון נוסף\nהבאת עשרה חדשות? קיבלת שנת רישיון חינם!!!',
      personalNote: 'בקשה אישית, מאוהד (זה אני)...\nאני באמת מאמין ביכולות של האפליקציה לסייע לך בניהול התהליכים מול ההורים, לתת הרבה יותר ערך והכי חשוב לחסוך לך זמן על כל מה שמסביב לטיפול.\nאם הצלחתי לשפר, לפנות לך זמן להשקעה במשפחה הפרטית שלך, להקל בכל צורה או אפילו להעלות לך חיוך קטן בעזרת האפליקציה, אעריך ביותר כל תמיכה מהאפשרויות הקיימות [כאן](#support)\nתודה 🫀',

            links: [
        // הקוד עצמו בריפו פרטי, אז אין כאן קישור אליו.
      ],
    },
    {
      id: 'shpatz',
      title: 'שפאץ!\nניהול העסק, מעקב לקוחות והנפקת חשבוניות',
      blurb: 'לקוחות, סדרות טיפולים וחשבוניות במקום אחד: מפיקים מסמך, שולחים במייל, וממשיכים לעבוד.',
      tags: ['אפליקציית דפדפן', 'לקוחות וחשבוניות', 'בקרוב'],
      // No artwork yet - null shows the gradient placeholder rather than a
      // broken image. Drop a logo in assets/img/ and point here when there is one.
      image: null,
      body: [
        'מטפלים, מאמנים ובעלי עסק קטן מבזבזים חצי מהיום על הצד המנהלי: מי הלקוח, איזה מפגש בסדרה, מה סוכם, ומי עוד לא קיבל חשבונית. שפאץ! אוסף את כל זה למקום אחד.',
        'ניהול לקוחות מלא - פרטי קשר, היסטוריית טיפולים והערות לכל מפגש - לצד מעקב אחרי סדרות טיפולים, מפגש אחר מפגש.',
        'ההפקה מתאימה את עצמה לסוג העוסק שלכם: עוסק פטור או עוסק מורשה, והאפליקציה מציעה את סוגי המסמכים הנכונים - חשבונית מס, חשבונית עסקה או קבלה. כל מסמך יוצא כ‑PDF מקצועי ומוכן להדפסה, ונשלח ללקוח במייל ישירות מהאפליקציה.',
        'לוח בקרה מרכזי לכל המסמכים שהופקו: חיפוש, סינון, עדכון סטטוס תשלום, ארכיון וייצוא של כמה מסמכים יחד ל‑ZIP. אפשר להגדיר את פרטי העסק, להעלות לוגו ולהתאים את המלל שמופיע על המסמכים.',
        'רץ בדפדפן, במחשב ובנייד. התחברות מאובטחת עם חשבון גוגל, והנתונים שמורים ב‑Firebase.',
      ],

      // A web app, so there is nothing to download: the same block carries the
      // "not yet" button. When it goes live, the address belongs in `links`
      // below as a normal button - not in `file`, which renders a download.
      download: {
        file: null,
        label: 'כניסה לאפליקציה',
        soonLabel: 'האפליקציה תיפתח כאן בקרוב',
        meta: 'אפליקציית דפדפן · מחשב ונייד',
        note: 'עדיין בעבודה 🛠️ רוצים לדעת ברגע שזה עולה? שלחו לי הודעה ואעדכן אתכם.',
      },

      links: [
        // הקוד עצמו בריפו פרטי, אז אין כאן קישור אליו.
      ],
    },
  ],

  /* ---------- Tab: Support me ----------
   * kind: 'link'   - a normal button that opens a URL
   *       'handle' - a phone number / handle to copy, for anything with no
   *                  working web link at all
   *
   * logo   - the platform's real app icon, under assets/img/. It becomes the
   *          card's tile as-is (own colour, own rounded corners).
   * icon   - fallback glyph from the ICONS map in render.js, drawn in `accent`.
   *          Only used when there is no `logo`.
   * accent - tints the card border, glow and QR frame. Set it to a colour from
   *          the logo so the two agree.
   * qr     - optional scannable code, for links that only open in an app.
   *          Must be 984px / 41 modules; see the .qr-box note in views.css.
   * amounts- optional. With it, the button opens a small amount picker instead
   *          of going straight to `url`. Without it, nothing changes.
   * -------------------------------------- */
  support: {
    intro: 'תמיכה טכנית זה בלשונית הבאה...\nאם משהו כאן עזר לך, שימח אותך, או פשוט חסך לך זמן - \nאפשר להגיד תודה בכל אחת מהדרכים הבאות.',
    note: 'כל תמיכה, גדולה או קטנה, הולכת ישירות לזמן שמושקע בפרויקטים הבאים או לבירה. 🍺\nאוהבים לתמוך כמו פעם? מוזמנים לבוא אלי הביתה, לכבד, כמו שצריך ולהביא לי ביד 💵',
    options: [
      {
        id: 'paypal',
        kind: 'link',
        platform: 'PayPal',
        label: 'תמיכה דרך PayPal',
        url: '/pay',
        // No `qr` here on purpose: PayPal's codes live in the amount picker
        // below, one per sum, so the card stays a single button.
        logo: 'assets/img/logo-paypal.webp',
        icon: 'paypal',
        // PayPal Blue, not the icon's navy - the accent tints the card border and
        // glow, and #003087 all but disappears against the dark background.
        accent: '#0070e0',
        /* The amount picker. `urlTemplate` is what a choice turns into -
         * {amount} is replaced by the number, and PayPal.Me reads the currency
         * code that follows it (.../50ILS). Delete this whole block and the
         * button goes back to being a plain link to `url`.
         *
         * Only PayPal has one: bit's and PayBox's links open their app on the
         * profile and have no documented way to carry an amount.
         *
         * Both links are /pay, our own path, NOT paypal.me - see public/_redirects
         * for why. Short version: the PayPal app claims every paypal.me path as
         * an app link, so a direct link never reaches the web page on a phone;
         * it opens the app, which drops the amount. Going through a 302 keeps
         * the navigation in the browser, where the amount does work. */
        amounts: {
          title: 'כמה בא לך לתמוך?',
          symbol: '₪',
          presets: [20, 50, 100],
          defaultAmount: 50,
          customLabel: 'סכום אחר',
          customPlaceholder: 'סכום בשקלים',
          submit: 'מעבר ל‑PayPal',
          urlTemplate: '/pay/{amount}ILS',
          /* Optional: a code per choice, shown under the button. Keys are the
           * preset numbers, plus `custom` for the "סכום אחר" chip - that one has
           * no fixed sum, so it points at the bare profile and the payer types
           * the amount on PayPal's side. A preset with no entry here simply
           * shows no code.
           *
           * Four separate files rather than one image swapped in place:
           * `_headers` caches images for a week, so a code that changes meaning
           * under the same filename keeps sending returning visitors to the old
           * destination. Change what a code encodes -> give it a new filename. */
          qr: {
            20: 'assets/img/paypal-qr-20ils.webp',
            50: 'assets/img/paypal-qr-50ils.webp',
            100: 'assets/img/paypal-qr-100ils.webp',
            custom: 'assets/img/paypal-qr-any.webp',
          },
          qrNote: 'או סריקה מהנייד',
        },
      },
      {
        id: 'bmc',
        kind: 'link',
        platform: 'Buy Me a Coffee',
        label: 'קנו לי קפה',
        note: 'הדרך הכי נחמדה להגיד תודה. באמת שותה את זה.',
        url: 'TODO_BMC_URL', // e.g. 'https://buymeacoffee.com/ohadshpindel'
        logo: 'assets/img/logo-bmc.webp',
        icon: 'coffee',
        accent: '#ffdd00',
      },
      // Bit has no public profile page, but the app's share sheet produces a
      // bitpay.co.il/app/me/... link. On a phone it opens the app straight on
      // my name; on a desktop there is nothing for it to open, which is what
      // `qrOn` below is for.
      {
        id: 'bit',
        kind: 'link',
        platform: 'BIT',
        label: 'תשלום בביט',
        url: 'https://www.bitpay.co.il/app/me/5421115B-39D5-0DD1-5573-D9C63823AB33FB2E',
        qr: 'assets/img/bit-qr.webp',
        qrAlt: 'קוד QR לתשלום בביט לאוהד שפינדל',
        /* Where the code is shown. 'desktop' keeps it off the card and puts it
         * behind the button: on a phone the button stays an ordinary link and
         * opens the app, on a desktop the click opens the code in a dialog
         * instead. Leave `qrOn` out and the code renders on the card, as
         * before. `qrIntro` is the line above it in that dialog. */
        qrOn: 'desktop',
        qrIntro: 'במחשב אין אפליקציה שתיפתח. סרקו את הקוד מהטלפון וביט ייפתח ישירות על השם שלי.',
        logo: 'assets/img/logo-bit.webp',
        icon: 'bit',
        accent: '#44e2ed', // the cyan of bit's own wordmark
      },
      // A public PayBox group, so this is a join link rather than my number.
      // No `qr` here, unlike Bit: PayBox's own landing page already shows a
      // code to scan when it is opened on a desktop, so ours would be a second
      // code for the same thing.
      {
        id: 'paybox',
        kind: 'link',
        platform: 'PayBox',
        label: 'הצטרפות לקבוצה',
        url: 'https://links.payboxapp.com/VLnsA59Rv5b',
        logo: 'assets/img/logo-paybox.webp',
        icon: 'paybox',
        accent: '#009ceb', // PayBox's own blue, from the app icon
      },
    ],
  },

  /* ---------- Tab: Contact me ---------- */
  contact: {
    intro: 'שאלות? תמיכה טכנית? רעיונות?\nאני פה בשבילך ובמגוון דרכים.',
    responseNote: 'בדרך כלל אני חוזר תוך יום-יומיים.',

    // Get a free key in 30 seconds at https://web3forms.com - no account needed,
    // just type your email and they send you the key. Paste it here.
    // Until you do, the form shows a friendly notice instead of failing silently.
    web3formsKey: '394d57e8-328e-43c4-9831-28ae84fa03e3',

    // Subject line of the email that lands in your inbox.
    emailSubject: 'הודעה חדשה מהאתר האישי',

    form: {
      name: { label: 'איך קוראים לך?', placeholder: 'השם שלך' },
      email: { label: 'אימייל', placeholder: 'you@example.com' },
      phone: { label: 'טלפון', placeholder: '', optional: true },
      message: { label: 'מה בא לך לספר לי?', placeholder: 'עדיף בחרוזים' },
      // A line under the form for anyone who wants to send files: the form
      // itself has no attachments, so it points at meta.email instead.
      // `{email}` becomes a mailto link to that address. Set to null to hide it.
      filesNote: 'רוצה לצרף קבצים? שלחו מייל ישירות ל-{email} וצרפו אותם שם.',
      submit: 'שליחה',
      sending: 'שולח…',
      success: 'ההודעה נשלחה. תודה - אחזור אליך בקרוב.',
      error: 'משהו השתבש בשליחה. אפשר לנסות שוב, או לפנות אליי ישירות:',
    },

    /* Per-app WhatsApp groups, instead of a link to my personal number.
     * Each app gets its own group, so questions land where the other users of
     * that app already are - and the answer helps all of them at once.
     *
     * Add an app by adding a line: `app` is the name shown, `note` is the small
     * grey line under it (optional), `url` is the chat.whatsapp.com join link.
     * A line with an empty `url` is simply not rendered, so it's fine to park
     * an app here before its group exists.
     *
     * An app whose groups were split by profession gets a nested `groups: []`
     * instead of a single link: the outer `url` is then the WhatsApp *community*
     * join link, and each nested entry is one group inside that community.
     * Nested entries use the same `app`/`note`/`url` shape. */
    whatsapp: {
      title: 'רוצה דרך וואטסאפ?',
      text: 'לכל אפליקציה יש קבוצה משלה\nהצטרפו לזו שרלוונטית לכם ושאלו שם.\nאני עונה בקבוצה, וגם שאר המשתמשים.',
      groups: [
        {
          app: 'קהילת\nשפכו ת׳לב - Spill It Out',
          url: 'https://chat.whatsapp.com/CcnQR0DD4xy81YP12dwhiR',
          groups: [
            {
              app: 'הדרכת הורים - Spill It Out',
              url: 'https://chat.whatsapp.com/CHx6bfl2jOeB7fxq0DMJdC',
            },
            {
              app: 'ייעוץ שינה - Spill It Out',
              url: 'https://chat.whatsapp.com/E02rdy9iOjl0yidufWtlpx',
            },
          ],
        },
        {
          app: 'קהילת\nאירוע פרוע',
          // TODO: the community join link. Until it is set, the card shows only
          // the group below (render.js skips the lead link when `url` is empty).
          url: '',
          groups: [
            {
              app: 'תמיכה - אירוע פרוע',
              url: 'https://chat.whatsapp.com/HrTyFwViafZ1pIJ2VYwChJ',
            },
          ],
        },
        {
          app: 'שפאץ!',
          note: 'ניהול העסק, מעקב לקוחות והנפקת חשבוניות',
          url: '',
        },
      ],
    },

    // A closing picture at the foot of the tab. Set `image` to null to hide it.
    // `alt` is what a screen reader reads out, so it describes the picture;
    // `caption` is optional visible text under it - leave it empty for none.
    image: 'assets/img/contact-devops.webp',
    imageAlt: 'איור בסגנון קריקטורה: אני יושב מול מסכים שמציגים "Deployment Failed", שרתים בוערים מסביב, ומפתח ברגים ביד',
    imageCaption: '',
  },

  /* ---------- Navigation labels ---------- */
  nav: [
    { id: 'about', label: 'קצת עלי', icon: 'user' },
    { id: 'projects', label: 'הפרויקטים שלי', icon: 'grid' },
    { id: 'support', label: 'תמיכה', icon: 'heart' },
    { id: 'contact', label: 'דברו איתי', icon: 'mail' },
  ],

  footer: {
    text: '"גדול יותר זה לא תמיד טוב יותר,\nאבל זה תמיד גדול יותר."\nפומבה [שם,שם]\n[הצהרת פרטיות · privacy-policy](privacy-policy.html)',
  },

  /* ---------- The retro arcade layer ----------
   * דמויות פיקסל שמסתובבות בעמוד, מציצות מאחורי לשוניות וכרטיסים,
   * ונופלות לאט מלמעלה. בנוסף יש פטיש ששובר מילים לפיקסלים.
   *
   * enabled - false מכבה את כל השכבה לגמרי.
   * density - כמה דמויות יכולות להופיע בו-זמנית:
   *           'calm' = 2, 'normal' = 4, 'busy' = 6  (במובייל תמיד פחות)
   *
   * הערה: מי שהגדיר במערכת ההפעלה "הפחתת תנועה" לא יראה את השכבה בכלל,
   * וגם לא את הכפתורים - כל הרעיון כאן הוא תנועה.
   * -------------------------------------------- */
  arcade: {
    enabled: true,
    density: 'normal',
    labels: {
      cast: 'דמויות',
      castOn: 'הדמויות פעילות - לחצו לכיבוי',
      castOff: 'הדמויות כבויות - לחצו להפעלה',
      hammer: 'פטיש',
      hammerOn: 'הפטיש פעיל - לחצו כדי להחזיר הכול',
    },

    // A speech bubble beside the hammer button, shown each time the hammer is
    // picked up. It goes away when the hammer is put down, after a few seconds,
    // or when clicked - and a click means "don't show me this again". Set to
    // null for no bubble at all.
    hammerBubble: 'כשאתם מסיימים עם הפטיש תחזירו אותו למקום!\nאין לי כח לאסוף אחריכם כל היום',
  },
};
