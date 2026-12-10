/* Languway Spanish — privacidad, términos, reembolsos, cookies, soporte, consentimiento y eliminación de datos. */
(function (L) {
  'use strict';
  const { h } = L;
  const MAIL = 'a.20.09.m.lw@gmail.com';
  const SITE = 'https://2009malek11-source.github.io/LanguWay-Spanish/';
  const UPDATED = '2026-12-05';
  const ico = (n) => (L.ico ? L.ico(n) : null);
  const st = () => (L.S && L.S.prog ? L.S.prog.settings : {});
  const lang = () => { try { const l = L.sup.lang(); return l === 'ar' ? 2 : l === 'en' ? 1 : 0; } catch (e) { return 0; } };
  const route = L.route;

  /* ---------------- consentimiento ---------------- */
  const C = (L.consent = {});
  C.get = () => { const c = st().consent; return c && c.v === 1 ? c : null; };
  C.decided = () => !!C.get();
  // Las consultas a Wikipedia/Wiktionary/Wikimedia solo se hacen con consentimiento explícito
  C.online = () => !!(C.get() && C.get().online === true);
  C.stats = () => !!(C.get() && C.get().stats === true);
  C.set = function (online, stats) {
    st().consent = { v: 1, online: !!online, stats: !!stats, ts: Date.now() };
    L.S.markProg && L.S.markProg(); L.U && L.U.save && L.U.save(true);
    const b = document.getElementById('consent-banner'); if (b) b.remove();
    document.dispatchEvent(new CustomEvent('lws:consent'));
  };
  const T = (a) => a[lang()];
  const TXT = {
    title: ['Tu privacidad', 'Your privacy', 'خصوصيتك'],
    body: ['Languway Spanish no usa publicidad ni rastreadores. Las estadísticas anónimas de uso y errores son opcionales y están desactivadas hasta que las permitas. Solo guarda en tu dispositivo lo necesario para que funcione (tu progreso y tus ajustes). Puedes permitir además las consultas en línea a Wikipedia y Wiktionary (fotos reales y búsqueda de palabras), que muestran tu dirección IP a esos servicios.', 'Languway Spanish uses no ads or trackers. Anonymous usage and error statistics are optional and stay off until you allow them. It only stores on your device what is needed to work (your progress and settings). You can also allow online lookups to Wikipedia and Wiktionary (real photos and word search), which show your IP address to those services.', 'لا يستخدم Languway Spanish إعلانات ولا أدوات تتبّع. إحصاءات الاستخدام والأخطاء المجهولة اختيارية ومعطّلة حتى تسمح بها. يحفظ على جهازك فقط ما يلزم لعمله (تقدمك وإعداداتك). ويمكنك أيضاً السماح بالاستعلامات عبر الإنترنت إلى ويكيبيديا وويكاموس (صور حقيقية وبحث الكلمات)، وهذه تُظهر عنوان IP الخاص بك لتلك الخدمات.'],
    reject: ['Solo lo necesario', 'Necessary only', 'الضروري فقط'],
    custom: ['Personalizar', 'Customize', 'تخصيص'],
    accept: ['Permitir consultas en línea', 'Allow online lookups', 'السماح بالاستعلامات عبر الإنترنت'],
    save: ['Guardar mi elección', 'Save my choice', 'حفظ اختياري'],
    nec: ['Necesario: guardar tu progreso y ajustes en este dispositivo (siempre activo)', 'Necessary: store your progress and settings on this device (always on)', 'ضروري: حفظ تقدمك وإعداداتك على هذا الجهاز (مفعّل دائماً)'],
    opt: ['Opcional: fotos reales y búsqueda de palabras en Wikipedia/Wikimedia/Wiktionary', 'Optional: real photos and word lookup on Wikipedia/Wikimedia/Wiktionary', 'اختياري: الصور الحقيقية وبحث الكلمات في ويكيبيديا/ويكيميديا/ويكاموس'],
    stats: ['Opcional: estadísticas anónimas de uso y errores (tipo de dispositivo, navegador, idioma; sin nombre, correo ni IP)', 'Optional: anonymous usage and error statistics (device type, browser, language; no name, e-mail or IP)', 'اختياري: إحصاءات استخدام وأخطاء مجهولة (نوع الجهاز والمتصفح واللغة؛ بلا اسم أو بريد أو IP)'],
    more: ['Más información', 'More information', 'مزيد من المعلومات'],
  };
  function banner() {
    if (C.decided() || document.getElementById('consent-banner')) return;
    let opt = false, sopt = false; const panel = h('div', { class: 'cb-panel', hidden: true });
    const tog = h('input', { type: 'checkbox', id: 'cb-opt', onchange: (e) => { opt = e.target.checked; } });
    panel.append(
      h('label', { class: 'choice' }, h('input', { type: 'checkbox', checked: true, disabled: true }), h('span', null, T(TXT.nec))),
      h('label', { class: 'choice' }, tog, h('span', null, T(TXT.opt))),
      h('label', { class: 'choice' }, h('input', { type: 'checkbox', id: 'cb-stats', onchange: (e) => { sopt = e.target.checked; } }), h('span', null, T(TXT.stats))),
      h('button', { type: 'button', class: 'btn btn-ghost', onclick: () => C.set(opt, sopt) }, T(TXT.save)));
    const el = h('div', { id: 'consent-banner', class: 'consent', role: 'dialog', 'aria-label': T(TXT.title), 'aria-modal': 'false', dir: lang() === 2 ? 'rtl' : 'ltr', 'data-nosup': '1' },
      h('h2', null, T(TXT.title)), h('p', null, T(TXT.body), ' ', h('a', { href: '#/cookies' }, T(TXT.more))), panel,
      h('div', { class: 'row cb-btns' },
        h('button', { type: 'button', class: 'btn btn-ghost', onclick: () => C.set(false) }, T(TXT.reject)),
        h('button', { type: 'button', class: 'btn btn-ghost', 'aria-expanded': 'false', onclick: (e) => { panel.hidden = !panel.hidden; e.currentTarget.setAttribute('aria-expanded', String(!panel.hidden)); } }, T(TXT.custom)),
        h('button', { type: 'button', class: 'btn btn-ghost', onclick: () => C.set(true) }, T(TXT.accept))));
    document.body.appendChild(el);
  }
  C.show = banner; C.reopen = () => { const b = document.getElementById('consent-banner'); if (b) b.remove(); const o = st().consent; st().consent = null; banner(); st().consent = o; };
  C.reset = () => { st().consent = null; L.S.markProg && L.S.markProg(); L.U && L.U.save && L.U.save(true); banner(); };
  let tries = 0;
  function boot() { try { if (L.S && L.S.prog) banner(); else if (tries++ < 20) setTimeout(boot, 400); } catch (e) { /* sin banner */ } }
  window.addEventListener('load', () => setTimeout(boot, 500));

  /* ---------------- textos de las páginas legales (es · en · ar) ---------------- */
  const P = {};
  P.privacidad = {
    title: ['Política de privacidad', 'Privacy policy', 'سياسة الخصوصية'],
    secs: [
      [['Quién es el responsable', 'Who is responsible', 'من المسؤول'], [
        ['Languway Spanish es un proyecto educativo de Languway. Contacto para cualquier asunto de privacidad: ' + MAIL + '.', 'Languway Spanish is an educational project by Languway. Contact for any privacy matter: ' + MAIL + '.', 'Languway Spanish مشروع تعليمي من Languway. للتواصل في أي شأن يخص الخصوصية: ' + MAIL + '.']]],
      [['Qué datos se guardan', 'What data is stored', 'ما البيانات التي تُحفظ'], [
        ['En tu dispositivo (siempre): tu progreso (lecciones, notas, repasos, favoritos, historial de palabras), tus ajustes (idioma, voz, tamaño de letra, metas), tu franja de edad y tu elección de consentimiento. Se guardan en el almacenamiento local del navegador, no en cookies.', 'On your device (always): your progress (lessons, scores, reviews, favorites, word history), your settings (language, voice, text size, goals), your age range and your consent choice. They are kept in the browser’s local storage, not in cookies.', 'على جهازك (دائماً): تقدمك (الدروس والدرجات والمراجعات والمفضلة وسجل الكلمات) وإعداداتك (اللغة والصوت وحجم الخط والأهداف) وفئتك العمرية واختيارك للموافقة. تُحفظ في التخزين المحلي للمتصفح وليس في ملفات تعريف الارتباط.'],
        ['En la nube (solo si creas una cuenta): correo electrónico, nombre para mostrar, contraseña y una copia de tu progreso. No pedimos teléfono, dirección ni ubicación.', 'In the cloud (only if you create an account): e-mail, display name, password and a copy of your progress. We do not ask for phone, address or location.', 'في السحابة (فقط إن أنشأت حساباً): اسم المستخدم والاسم المعروض وكلمة المرور ونسخة من تقدمك وشهاداتك. لا نطلب بريداً إلكترونياً ولا هاتفاً ولا عنواناً ولا موقعاً.'],
        ['Solo guardamos tu franja de edad (por ejemplo «16 a 17»), nunca tu fecha de nacimiento.', 'We only store your age range (for example “16 to 17”), never your date of birth.', 'نحفظ فقط فئتك العمرية (مثل «16 إلى 17») ولا نحفظ تاريخ ميلادك أبداً.']]],
      [['Para qué se usan', 'What it is used for', 'فيمَ تُستخدم'], [
        ['Para que la aplicación funcione (guardar tu avance, repasar tus palabras, emitir certificados) y para adaptar el ritmo de estudio a tu edad. No se usan para publicidad, perfiles comerciales ni venta a terceros.', 'To make the app work (saving your progress, reviewing your words, issuing certificates) and to adapt the study pace to your age. They are not used for advertising, commercial profiling or sale to third parties.', 'لتشغيل التطبيق (حفظ تقدمك ومراجعة كلماتك وإصدار الشهادات) ولتكييف وتيرة الدراسة مع عمرك. لا تُستخدم للإعلانات ولا للتنميط التجاري ولا تُباع لأطراف ثالثة.']]],
      [['Servicios de terceros', 'Third-party services', 'خدمات الأطراف الثالثة'], [
        ['Cuenta en la nube: el servicio de cuentas está alojado en Supabase. Solo se conecta si creas o usas una cuenta.', 'Cloud account: the account service is hosted on Supabase. It only connects if you create or use an account.', 'الحساب السحابي: خدمة الحسابات مستضافة لدى Supabase. ولا يحدث اتصال إلا إن أنشأت حساباً أو استخدمته.'],
        ['Consultas en línea (solo con tu consentimiento): para mostrar fotos reales y buscar palabras desconocidas, el navegador consulta es.wikipedia.org, en.wiktionary.org y upload.wikimedia.org. Esos servicios reciben tu dirección IP y la palabra buscada. No enviamos cookies ni la dirección de esta página. Si no lo permites, la aplicación usa ilustraciones propias y su diccionario interno.', 'Online lookups (only with your consent): to show real photos and look up unknown words, the browser queries es.wikipedia.org, en.wiktionary.org and upload.wikimedia.org. Those services receive your IP address and the searched word. We send no cookies or this page’s address. If you do not allow it, the app uses its own illustrations and built-in dictionary.', 'الاستعلامات عبر الإنترنت (بموافقتك فقط): لعرض صور حقيقية والبحث عن كلمات غير معروفة يتصل المتصفح بـ es.wikipedia.org وen.wiktionary.org وupload.wikimedia.org. تتلقى هذه الخدمات عنوان IP الخاص بك والكلمة المبحوث عنها. لا نرسل ملفات تعريف ارتباط ولا عنوان هذه الصفحة. وإن لم تسمح بذلك يستخدم التطبيق رسومه الخاصة وقاموسه الداخلي.'],
        ['No usamos Google Analytics, píxeles publicitarios, redes sociales incrustadas ni fuentes externas.', 'We do not use Google Analytics, advertising pixels, embedded social networks or external fonts.', 'لا نستخدم Google Analytics ولا بكسلات إعلانية ولا شبكات اجتماعية مضمّنة ولا خطوطاً خارجية.'],
        ['Informes de problemas (solo si pulsas Enviar en el botón LANGUWAY): el texto que escribes, el sitio y la hora, sin nombre ni correo; se conservan hasta que el administrador los borre. Las páginas también leen avisos públicos sin enviar datos personales. Estadísticas anónimas (solo si las permites): tipo de dispositivo, sistema, navegador, tamaño de pantalla, idioma, tipo de conexión, velocidad de carga, lección abierta o terminada y porcentaje del examen, sesión (inicio y última actividad; vinculada a tu cuenta si has iniciado sesión), versión y errores técnicos (se borran automáticamente a los 7 días), enviados al proyecto central de Languway en Supabase. Sin nombre, correo, IP, contenido de tus ejercicios ni identificador personal. Puedes retirarlo cuando quieras desde «Privacidad».', 'Anonymous statistics (only if you allow them): device type, system, browser, screen size, language, connection type, load speed, lesson opened or finished and quiz percentage, session (start and last activity; linked to your account if signed in), version and technical errors (deleted automatically after 7 days), sent to the central Languway project on Supabase. No name, e-mail, IP address, exercise content or personal identifier. You can withdraw at any time from “Privacy”.', 'إحصاءات مجهولة (فقط إن سمحت بها): نوع الجهاز والنظام والمتصفح وحجم الشاشة واللغة والإصدار والأخطاء التقنية، تُرسل إلى مشروع Languway المركزي على Supabase. بلا اسم أو بريد أو IP أو محتوى تمارينك أو معرّف شخصي. يمكنك سحب الموافقة في أي وقت من «الخصوصية».']]],
      [['Micrófono y voz', 'Microphone and voice', 'الميكروفون والصوت'], [
        ['El micrófono solo se activa cuando pulsas «Grabar». Algunos navegadores envían el audio a su propio servicio de reconocimiento de voz; esa función depende del navegador y no la controla Languway.', 'The microphone only turns on when you press “Record”. Some browsers send the audio to their own speech-recognition service; that depends on the browser and Languway does not control it.', 'لا يعمل الميكروفون إلا عند الضغط على «Grabar». بعض المتصفحات ترسل الصوت إلى خدمة التعرف على الكلام الخاصة بها؛ وهذا يعتمد على المتصفح ولا تتحكم فيه Languway.']]],
      [['Menores de edad', 'Children and teenagers', 'القاصرون'], [
        ['La aplicación se puede usar sin cuenta y sin enviar datos. Para crear una cuenta en la nube, si tienes menos de 16 años, necesitas la autorización de tu madre, padre o tutor, que debe confirmarla marcando la casilla correspondiente al crear la cuenta. Como no pedimos correo electrónico, no podemos comprobar por otra vía esa autorización; si alguien nos indica que un menor creó una cuenta sin permiso, la eliminaremos. No mostramos publicidad a nadie.', 'The app can be used without an account and without sending data. To create a cloud account, if you are under 16, you need the permission of your parent or guardian, who must confirm it by ticking the box when the account is created. Because we do not ask for an email address, we cannot verify that permission by another route; if someone tells us a minor created an account without permission, we will delete it. We show advertising to no one.', 'يمكن استخدام التطبيق دون حساب ودون إرسال بيانات. ولإنشاء حساب سحابي، إن كان عمرك أقل من 16 سنة، تحتاج إلى إذن أحد والديك أو وليّ أمرك، وعليه تأكيده بتحديد الخانة المخصصة عند إنشاء الحساب. ولأننا لا نطلب بريداً إلكترونياً لا يمكننا التحقق من هذا الإذن بطريقة أخرى؛ وإذا أخبرنا أحد أن قاصراً أنشأ حساباً دون إذن فسنحذفه. ولا نعرض إعلانات لأحد.']]],
      [['Cuánto tiempo se conservan', 'How long data is kept', 'مدة الاحتفاظ'], [
        ['Los datos locales se conservan hasta que los borres. Los datos de la cuenta se conservan hasta que elimines la cuenta o nos pidas hacerlo.', 'Local data is kept until you delete it. Account data is kept until you delete the account or ask us to.', 'تبقى البيانات المحلية حتى تحذفها. وتبقى بيانات الحساب حتى تحذف الحساب أو تطلب منا ذلك.']]],
      [['Tus derechos', 'Your rights', 'حقوقك'], [
        ['Puedes acceder a tus datos y exportarlos (Configuración › Datos), corregirlos, retirar tu consentimiento en cualquier momento (enlace «Cookies y consentimiento» al pie de página) y pedir la eliminación de tus datos personales en la página «Eliminar mis datos».', 'You can access and export your data (Settings › Data), correct it, withdraw consent at any time (the “Cookies and consent” link in the footer) and request deletion of your personal data on the “Delete my data” page.', 'يمكنك الاطلاع على بياناتك وتصديرها (Configuración › Datos) وتصحيحها وسحب موافقتك في أي وقت (رابط «Cookies y consentimiento» أسفل الصفحة) وطلب حذف بياناتك الشخصية من صفحة «Eliminar mis datos».']]],
      [['Seguridad', 'Security', 'الأمان'], [
        ['La conexión con el servicio de cuentas usa HTTPS. Nunca compartas tu contraseña: nadie de Languway te la pedirá. Esta política puede cambiar; la fecha de la última revisión aparece abajo.', 'The connection to the account service uses HTTPS. Never share your password: nobody from Languway will ask for it. This policy may change; the date of the last review is shown below.', 'يستخدم الاتصال بخدمة الحسابات بروتوكول HTTPS. لا تشارك كلمة مرورك أبداً: لن يطلبها أحد من Languway. قد تتغير هذه السياسة؛ ويظهر تاريخ آخر مراجعة أدناه.']]],
    ],
  };
  P.terminos = {
    title: ['Términos de uso', 'Terms of use', 'شروط الاستخدام'],
    secs: [
      [['Aceptación', 'Acceptance', 'القبول'], [['Al usar Languway Spanish aceptas estos términos. Si no estás de acuerdo, no uses la aplicación.', 'By using Languway Spanish you accept these terms. If you do not agree, do not use the app.', 'باستخدامك Languway Spanish فإنك توافق على هذه الشروط. وإن لم توافق فلا تستخدم التطبيق.']]],
      [['Qué ofrece el servicio', 'What the service offers', 'ما تقدمه الخدمة'], [['Un curso de español de A1 a C1 con lecciones, ejercicios, audio, repaso y certificados de finalización. Hoy es gratuito. Los certificados los emite la plataforma como constancia de que completaste el curso; no son títulos oficiales ni equivalen al DELE u otros exámenes oficiales.', 'A Spanish course from A1 to C1 with lessons, exercises, audio, review and completion certificates. It is free today. Certificates are issued by the platform as proof that you completed the course; they are not official qualifications and do not equal the DELE or other official exams.', 'كورس إسباني من A1 إلى C1 بدروس وتمارين وصوت ومراجعة وشهادات إتمام. وهو مجاني حالياً. تصدر الشهادات من المنصة كإثبات لإتمامك الكورس؛ وهي ليست مؤهلات رسمية ولا تعادل DELE أو غيره من الاختبارات الرسمية.']]],
      [['Tu responsabilidad', 'Your responsibilities', 'مسؤولياتك'], [['Guarda tu contraseña y haz copias de seguridad (Configuración › Datos): no podemos recuperar contraseñas porque no tenemos tu correo. No uses la aplicación para dañarla, saturarla, acceder a cuentas ajenas ni copiar sus contenidos para venderlos.', 'Keep your password safe and make backups (Settings › Data): we cannot recover passwords because we do not have your email. Do not use the app to harm or overload it, access other people’s accounts or copy its content to sell it.', 'احتفظ بكلمة مرورك وخذ نسخاً احتياطية (Configuración › Datos): لا يمكننا استعادة كلمات المرور لأننا لا نملك بريدك. لا تستخدم التطبيق لإتلافه أو إرهاقه أو للدخول إلى حسابات الآخرين أو لنسخ محتواه وبيعه.']]],
      [['Propiedad y licencias', 'Ownership and licenses', 'الملكية والتراخيص'], [['Las lecciones, textos, ejercicios e historias son contenido original de Languway. Las fotos de palabras proceden de Wikipedia/Wikimedia Commons con la licencia y el autor indicados bajo cada foto. Las voces las pone tu dispositivo.', 'Lessons, texts, exercises and stories are original Languway content. Word photos come from Wikipedia/Wikimedia Commons under the license and author shown under each photo. Voices are provided by your device.', 'الدروس والنصوص والتمارين والقصص محتوى أصلي من Languway. وصور الكلمات من ويكيبيديا/ويكيميديا كومنز بالترخيص والمؤلف المذكورين تحت كل صورة. أما الأصوات فيوفرها جهازك.']]],
      [['Sin garantías', 'No warranties', 'عدم الضمان'], [['Hacemos lo posible por que el contenido sea correcto, pero se ofrece «tal cual». Puede haber errores o interrupciones; si encuentras uno, escríbenos a ' + MAIL + '. Languway no responde de daños indirectos derivados del uso de la aplicación, salvo lo que la ley no permita excluir.', 'We do our best to keep content correct, but it is provided “as is”. There may be errors or interruptions; if you find one, write to ' + MAIL + '. Languway is not liable for indirect damages arising from use of the app, except where the law does not allow exclusion.', 'نبذل جهدنا ليكون المحتوى صحيحاً لكنه يُقدَّم «كما هو». وقد توجد أخطاء أو انقطاعات؛ وإن وجدت خطأً فراسلنا على ' + MAIL + '. ولا تتحمل Languway الأضرار غير المباشرة الناتجة عن استخدام التطبيق، إلا ما لا يجيز القانون استثناءه.']]],
      [['Cambios y cierre de cuenta', 'Changes and account closure', 'التغييرات وإغلاق الحساب'], [['Podemos actualizar el curso y estos términos; la fecha de revisión aparece abajo. Puedes eliminar tu cuenta cuando quieras. Podemos cerrar cuentas que incumplan estos términos.', 'We may update the course and these terms; the review date is shown below. You can delete your account at any time. We may close accounts that breach these terms.', 'قد نحدّث الكورس وهذه الشروط؛ ويظهر تاريخ المراجعة أدناه. يمكنك حذف حسابك في أي وقت. وقد نغلق الحسابات المخالفة لهذه الشروط.']]],
    ],
  };
  P.reembolsos = {
    title: ['Política de reembolsos', 'Refund policy', 'سياسة استرداد الأموال'],
    secs: [
      [['Estado actual', 'Current status', 'الوضع الحالي'], [['Languway Spanish es completamente gratuito: no hay suscripciones, compras dentro de la aplicación ni pagos de ningún tipo. Por eso no hay nada que reembolsar.', 'Languway Spanish is completely free: there are no subscriptions, in-app purchases or payments of any kind. So there is nothing to refund.', 'Languway Spanish مجاني تماماً: لا اشتراكات ولا مشتريات داخل التطبيق ولا مدفوعات من أي نوع. لذلك لا يوجد ما يُسترد.']]],
      [['Si en el futuro hay pagos', 'If payments are added later', 'إن أُضيفت مدفوعات مستقبلاً'], [['Antes de cobrar nada publicaremos aquí las condiciones de reembolso (plazos, forma de solicitarlo y medio de pago) y se aplicarán los derechos de desistimiento que reconozca la ley de tu país. Nunca se cobrará sin que lo aceptes de forma explícita.', 'Before charging anything we will publish the refund conditions here (deadlines, how to request one and payment method) and the withdrawal rights recognized by your country’s law will apply. Nothing will ever be charged without your explicit acceptance.', 'قبل تحصيل أي مبلغ سننشر هنا شروط الاسترداد (المهل وطريقة الطلب ووسيلة الدفع) وستسري حقوق العدول التي يقرّها قانون بلدك. ولن يُحصَّل أي مبلغ دون موافقتك الصريحة.']]],
      [['¿Pagaste por error?', 'Did you pay by mistake?', 'هل دفعت بالخطأ؟'], [['Si alguien te ha cobrado por usar esta aplicación, no ha sido Languway. Escríbenos a ' + MAIL + ' para ayudarte.', 'If someone charged you for using this app, it was not Languway. Write to ' + MAIL + ' and we will help.', 'إن كان أحد قد حصّل منك مالاً مقابل استخدام هذا التطبيق فهذا ليس من Languway. راسلنا على ' + MAIL + ' لنساعدك.']]],
    ],
  };
  P.cookies = {
    title: ['Cookies y almacenamiento local', 'Cookies and local storage', 'ملفات تعريف الارتباط والتخزين المحلي'],
    secs: [
      [['Cookies', 'Cookies', 'الكوكيز'], [['Languway Spanish no establece cookies propias ni de terceros. No hay cookies de publicidad, analítica ni seguimiento.', 'Languway Spanish sets no first-party or third-party cookies. There are no advertising, analytics or tracking cookies.', 'لا يضع Languway Spanish أي ملفات تعريف ارتباط خاصة أو من أطراف ثالثة. ولا توجد كوكيز للإعلانات أو التحليلات أو التتبع.']]],
      [['Almacenamiento local (necesario)', 'Local storage (necessary)', 'التخزين المحلي (ضروري)'], [['Para funcionar usamos el almacenamiento local del navegador: tu progreso y ajustes, tu elección de consentimiento, la copia sin conexión de la aplicación (service worker y caché) y la sesión de tu cuenta si la creas. No se comparte con nadie.', 'To work we use the browser’s local storage: your progress and settings, your consent choice, the offline copy of the app (service worker and cache) and your account session if you create one. It is shared with nobody.', 'لنعمل نستخدم التخزين المحلي للمتصفح: تقدمك وإعداداتك واختيارك للموافقة والنسخة غير المتصلة من التطبيق (service worker والذاكرة المؤقتة) وجلسة حسابك إن أنشأته. ولا يُشارك مع أحد.']]],
      [['Servicios en línea (opcional)', 'Online services (optional)', 'الخدمات عبر الإنترنت (اختيارية)'], [['Solo si lo permites, el navegador consulta Wikipedia, Wiktionary y Wikimedia y guarda en tu dispositivo las fotos y resultados para no pedirlos de nuevo. Puedes cambiar tu elección cuando quieras con el botón de abajo.', 'Only if you allow it, the browser queries Wikipedia, Wiktionary and Wikimedia and keeps the photos and results on your device so they are not requested again. You can change your choice any time with the button below.', 'فقط إن سمحت بذلك يتصل المتصفح بويكيبيديا وويكاموس وويكيميديا ويحفظ الصور والنتائج على جهازك كي لا تُطلب مجدداً. ويمكنك تغيير اختيارك متى شئت بالزر أدناه.']]],
    ],
    extra: (l) => {
      const T = (a) => a[l]; const c = C.get();
      const state = c ? (c.online ? ['Elección actual: consultas en línea permitidas.', 'Current choice: online lookups allowed.', 'اختيارك الحالي: الاستعلامات عبر الإنترنت مسموحة.'] : ['Elección actual: solo lo necesario.', 'Current choice: necessary only.', 'اختيارك الحالي: الضروري فقط.']) : ['Todavía no has elegido.', 'You have not chosen yet.', 'لم تختر بعد.'];
      return h('div', { class: 'card glass' }, h('p', null, T(state)),
        h('div', { class: 'row' },
          h('button', { class: 'btn btn-ghost', type: 'button', onclick: () => { C.set(false); L.toast && L.toast(T(['Elección guardada.', 'Choice saved.', 'تم حفظ الاختيار.']), 'ok'); location.reload(); } }, T(TXT.reject)),
          h('button', { class: 'btn btn-ghost', type: 'button', onclick: () => { C.set(true); L.toast && L.toast(T(['Elección guardada.', 'Choice saved.', 'تم حفظ الاختيار.']), 'ok'); location.reload(); } }, T(TXT.accept))));
    },
  };

  /* ---------------- páginas ---------------- */
  function legalPage(key) {
    return function () {
      let l = lang(); const d = P[key];
      const root = h('div', { class: 'legal' }); const body = h('div'); const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Idioma · Language · اللغة' });
      const draw = () => {
        body.replaceChildren(); body.setAttribute('dir', l === 2 ? 'rtl' : 'ltr'); body.setAttribute('lang', ['es', 'en', 'ar'][l]); body.setAttribute('data-nosup', '1');
        body.appendChild(h('h1', { id: 'page-title', tabindex: '-1' }, d.title[l]));
        d.secs.forEach((s) => body.appendChild(h('section', { class: 'card glass legal-sec' }, h('h2', null, s[0][l]), s[1].map((p) => h('p', null, p[l])))));
        if (d.extra) body.appendChild(d.extra(l));
        body.appendChild(h('p', { class: 'muted' }, ['Última revisión: ', 'Last reviewed: ', 'آخر مراجعة: '][l] + UPDATED + ' · ' + MAIL));
        body.appendChild(legalNav());
      };
      [['Español', 0], ['English', 1], ['العربية', 2]].forEach(([n, v]) => chips.appendChild(h('button', { type: 'button', class: 'chip' + (v === l ? ' on' : ''), lang: ['es', 'en', 'ar'][v], 'aria-pressed': String(v === l), onclick: () => { l = v; [...chips.children].forEach((x, k) => { x.classList.toggle('on', k === v); x.setAttribute('aria-pressed', String(k === v)); }); draw(); } }, n)));
      root.append(chips, body); draw(); return root;
    };
  }
  function legalNav() {
    return h('nav', { class: 'legal-nav', 'aria-label': 'Legal' }, LINKS.map(([p, t]) => h('a', { href: '#' + p }, t[lang()])));
  }
  const LINKS = [
    ['/privacidad', ['Privacidad', 'Privacy', 'الخصوصية']], ['/terminos', ['Términos', 'Terms', 'الشروط']], ['/reembolsos', ['Reembolsos', 'Refunds', 'الاسترداد']],
    ['/cookies', ['Cookies y consentimiento', 'Cookies and consent', 'الكوكيز والموافقة']], ['/eliminar-datos', ['Eliminar mis datos', 'Delete my data', 'حذف بياناتي']], ['/contacto', ['Soporte y contacto', 'Support and contact', 'الدعم والتواصل']],
  ];
  L.legal = { MAIL, SITE, LINKS, nav: legalNav };

  route('/privacidad', legalPage('privacidad'), 'Privacidad'); route('/terminos', legalPage('terminos'), 'Términos de uso');
  route('/reembolsos', legalPage('reembolsos'), 'Reembolsos'); route('/cookies', legalPage('cookies'), 'Cookies');

  /* ---------------- soporte técnico (con correo en la cabecera) ---------------- */
  route('/contacto', () => {
    const l = lang(); const D = (a) => a[l];
    const root = h('div', { class: 'legal', dir: l === 2 ? 'rtl' : 'ltr', 'data-nosup': '1' });
    root.append(
      h('h1', { id: 'page-title', tabindex: '-1' }, D(['Soporte técnico', 'Technical support', 'الدعم الفني'])),
      h('div', { class: 'card glass support-head' }, h('span', { class: 'feat-ic', 'aria-hidden': 'true' }, ico('mail') || ico('chat')),
        h('div', null, h('small', { class: 'muted' }, D(['Correo de contacto', 'Contact email', 'البريد الإلكتروني للتواصل'])), h('a', { class: 'support-mail', href: 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Languway Spanish — soporte') }, MAIL)),
        h('a', { class: 'btn btn-primary', href: 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Languway Spanish — soporte') }, D(['Escribir un correo', 'Write an email', 'اكتب رسالة']))),
      h('section', { class: 'card glass legal-sec' }, h('h2', null, D(['Qué incluir en tu mensaje', 'What to include', 'ما الذي تذكره في رسالتك'])),
        h('ul', null, [
          D(['Qué intentabas hacer y qué pasó.', 'What you were trying to do and what happened.', 'ما كنت تحاول فعله وما الذي حدث.']),
          D(['Tu dispositivo y navegador (por ejemplo iPhone, Safari).', 'Your device and browser (for example iPhone, Safari).', 'جهازك ومتصفحك (مثل iPhone وSafari).']),
          D(['Una captura de pantalla, si puedes.', 'A screenshot, if you can.', 'لقطة شاشة إن أمكن.']),
          D(['Nunca envíes tu contraseña.', 'Never send your password.', 'لا ترسل كلمة مرورك أبداً.'])].map((x) => h('li', null, x)))),
      h('section', { class: 'card glass legal-sec' }, h('h2', null, D(['Datos del proyecto', 'Project details', 'بيانات المشروع'])),
        h('p', null, D(['Proyecto: Languway Spanish (sitio de español de Languway).', 'Project: Languway Spanish (Languway’s Spanish site).', 'المشروع: Languway Spanish (موقع الإسبانية ضمن Languway).'])),
        h('p', null, D(['Sitio web: ', 'Website: ', 'الموقع: ']), h('a', { href: SITE, rel: 'noopener' }, SITE)),
        h('p', null, D(['Correo: ', 'Email: ', 'البريد: ']) + MAIL)),
      legalNav());
    return root;
  }, 'Soporte');

  /* ---------------- eliminar mis datos ---------------- */
  route('/eliminar-datos', () => {
    const l = lang(); const D = (a) => a[l]; const A = L.A;
    const root = h('div', { class: 'legal', dir: l === 2 ? 'rtl' : 'ltr', 'data-nosup': '1' });
    root.appendChild(h('h1', { id: 'page-title', tabindex: '-1' }, D(['Eliminar mis datos', 'Delete my data', 'حذف بياناتي'])));
    root.appendChild(h('section', { class: 'card glass legal-sec' }, h('h2', null, D(['1. Datos de este dispositivo', '1. Data on this device', '1. البيانات على هذا الجهاز'])),
      h('p', null, D(['Borra tu progreso, ajustes y fotos guardadas de este navegador. No se puede deshacer; exporta una copia antes si la quieres.', 'Deletes your progress, settings and saved photos from this browser. It cannot be undone; export a backup first if you want one.', 'يحذف تقدمك وإعداداتك والصور المحفوظة من هذا المتصفح. لا يمكن التراجع؛ صدّر نسخة احتياطية أولاً إن أردت.'])),
      h('div', { class: 'row' }, h('a', { class: 'btn btn-ghost', href: '#/configuracion/datos' }, D(['Exportar copia', 'Export backup', 'تصدير نسخة'])),
        h('button', { class: 'btn btn-danger', type: 'button', onclick: () => {
          if (!confirm(D(['¿Borrar todos los datos de este dispositivo?', 'Delete all data on this device?', 'حذف كل البيانات على هذا الجهاز؟']))) return;
          try { Object.keys(localStorage).filter((k) => /^lws/i.test(k) || /^languway/i.test(k)).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* sin almacenamiento */ }
          try { if (window.caches) caches.keys().then((ks) => ks.filter((k) => /lws/i.test(k)).forEach((k) => caches.delete(k))); } catch (e) { /* sin caché */ }
          location.hash = '#/'; location.reload();
        } }, D(['Borrar datos de este dispositivo', 'Delete data on this device', 'حذف بيانات هذا الجهاز'])))));
    const cloud = h('section', { class: 'card glass legal-sec' }, h('h2', null, D(['2. Cuenta en la nube', '2. Cloud account', '2. الحساب السحابي'])));
    if (A && A.isGuest && !A.isGuest()) {
      cloud.append(h('p', null, D(['Elimina tu cuenta y la copia de tu progreso y certificados en la nube. Necesitas tu contraseña.', 'Deletes your account and the cloud copy of your progress and certificates. You need your password.', 'يحذف حسابك ونسخة تقدمك وشهاداتك في السحابة. تحتاج إلى كلمة مرورك.'])),
        h('a', { class: 'btn btn-danger', href: '#/cuenta' }, D(['Ir a mi cuenta para eliminarla', 'Go to my account to delete it', 'اذهب إلى حسابي لحذفه'])));
    } else {
      cloud.append(h('p', null, D(['No has iniciado sesión. Para eliminar una cuenta, inicia sesión y elimínala desde «Mi cuenta». Si ya no puedes entrar, pide la eliminación por correo.', 'You are not signed in. To delete an account, sign in and delete it from “My account”. If you can no longer sign in, request deletion by email.', 'لم تسجّل الدخول. لحذف حساب سجّل الدخول واحذفه من «Mi cuenta». وإن لم تعد قادراً على الدخول فاطلب الحذف بالبريد.'])));
    }
    root.appendChild(cloud);
    const subj = encodeURIComponent('Languway Spanish — solicitud de eliminación de datos');
    const body = encodeURIComponent('Nombre de usuario: \nQuiero que eliminen mi cuenta y los datos asociados.\n(No incluyas tu contraseña.)');
    root.appendChild(h('section', { class: 'card glass legal-sec' }, h('h2', null, D(['3. Pedirlo por correo', '3. Request it by email', '3. اطلبه بالبريد'])),
      h('p', null, D(['Escribe a ' + MAIL + ' indicando tu nombre de usuario. Nunca incluyas tu contraseña. Eliminaremos la cuenta y sus datos lo antes posible y te confirmaremos si nos das una forma de contacto.', 'Write to ' + MAIL + ' with your username. Never include your password. We will delete the account and its data as soon as possible and confirm if you give us a way to contact you.', 'راسل ' + MAIL + ' مع ذكر اسم المستخدم. لا تذكر كلمة مرورك أبداً. سنحذف الحساب وبياناته في أقرب وقت ونؤكد لك إن زوّدتنا بوسيلة تواصل.'])),
      h('a', { class: 'btn btn-ghost', href: 'mailto:' + MAIL + '?subject=' + subj + '&body=' + body }, D(['Preparar el correo', 'Prepare the email', 'تجهيز الرسالة']))));
    root.appendChild(legalNav());
    return root;
  }, 'Eliminar datos');

  /* ---------------- casillas de consentimiento en el registro ---------------- */
  L.legal.signupFields = function (form, beforeEl) {
    const l = lang(); const D = (a) => a[l];
    const wrap = h('div', { class: 'consent-fields', dir: l === 2 ? 'rtl' : 'ltr', 'data-nosup': '1' });
    const cur = L.age && L.age.current();
    let band = cur ? cur.id : '';
    const guard = h('label', { class: 'choice', hidden: true }, h('input', { type: 'checkbox', id: 'su-guardian' }), h('span', null, D(['Soy su madre, padre o tutor y autorizo la creación de esta cuenta.', 'I am their parent or guardian and I authorize creating this account.', 'أنا أحد والديه أو وليّ أمره وأوافق على إنشاء هذا الحساب.'])));
    const ageBox = h('div');
    const refresh = () => { const b = L.age && L.age.band(band); guard.hidden = !(b && b.minor); };
    if (!cur && L.age) { ageBox.append(h('p', { class: 'muted' }, D(['Tu edad (solo se guarda la franja):', 'Your age (only the range is stored):', 'عمرك (تُحفظ الفئة فقط):'])), L.age.picker('', (id) => { band = id; refresh(); })); }
    const ok = h('label', { class: 'choice' }, h('input', { type: 'checkbox', id: 'su-consent' }), h('span', null, D(['He leído la ', 'I have read the ', 'قرأت ']), h('a', { href: '#/privacidad', target: '_blank', rel: 'noopener' }, D(['política de privacidad', 'privacy policy', 'سياسة الخصوصية'])), D([' y acepto que se guarden en la nube mi usuario, mi nombre y mi progreso para tener una cuenta.', ' and I agree that my username, name and progress are stored in the cloud to provide an account.', ' وأوافق على حفظ اسم المستخدم والاسم والتقدم في السحابة لتوفير حساب.'])));
    wrap.append(ageBox, ok, guard);
    refresh();
    form.insertBefore(wrap, beforeEl);
    return {
      validate() {
        if (!band) return { ok: false, msg: D(['Elige tu franja de edad.', 'Choose your age range.', 'اختر فئتك العمرية.']) };
        const b = L.age.band(band);
        if (!wrap.querySelector('#su-consent').checked) return { ok: false, msg: D(['Marca la casilla de la política de privacidad para crear la cuenta.', 'Tick the privacy policy box to create the account.', 'حدّد خانة سياسة الخصوصية لإنشاء الحساب.']) };
        if (b && b.minor && !wrap.querySelector('#su-guardian').checked) return { ok: false, msg: D(['Si tienes menos de 16 años, tu madre, padre o tutor debe autorizar la cuenta.', 'If you are under 16, your parent or guardian must authorize the account.', 'إن كان عمرك أقل من 16 سنة فعلى أحد والديك أو وليّ أمرك الموافقة على الحساب.']) };
        return { ok: true, band, guardian: !!(b && b.minor) };
      },
      record(v) { try { if (!cur && v.band) L.age.apply(v.band); st().consentAccount = { v: 1, ts: Date.now(), guardian: v.guardian }; L.S.markProg && L.S.markProg(); L.U && L.U.save && L.U.save(true); } catch (e) { /* sin registro */ } },
    };
  };

  /* ---------------- enlaces legales al pie ---------------- */
  L.legal.footer = function () {
    return h('p', { class: 'foot-links' }, LINKS.map(([p, t]) => h('a', { href: '#' + p }, t[0])), h('a', { href: 'mailto:' + MAIL }, MAIL));
  };
})(window.LWS);
