/* LSPD Guide — Sections: about, ranks, protocols */
(window.LSPD_SECTIONS = window.LSPD_SECTIONS || []).push(
{
  id: 'about',
  group: 'البداية',
  icon: 'shield',
  kicker: 'LOS SANTOS POLICE DEPARTMENT',
  title: 'عن الإدارة',
  lead: 'التعريف بمؤسسة الشرطة المحلية، مكاتبها المسؤولة، ومبدأ عملها داخل مدينة لوس سانتوس.',
  html: `
  <div class="card">
    <h3>مفهوم جهاز الشرطة المحلية</h3>
    <p>مؤسسة الشرطة المحلية في الولايات المتحدة ركيزة أساسية من ركائز الأمن المجتمعي، والمسؤول المباشر عن إنفاذ القانون، وحفظ النظام العام، وحماية الأرواح والممتلكات داخل المدن والبلديات والمقاطعات. وهي تمثل خط الدفاع الأول في مواجهة الجريمة والتعامل مع الحوادث اليومية، والجهة الأمنية الأكثر احتكاكاً وتفاعلاً مع المواطنين والمقيمين.</p>
    <p>وهي جهاز مدني رسمي منشأ بموجب التشريعات المحلية، يهدف إلى تطبيق القوانين، وحفظ السلم العام، وتقديم الخدمات الأمنية والوقائية للمجتمع، والاستجابة الفورية للحالات الطارئة. وتعمل ضمن إطار قانوني ومؤسسي دقيق يحدد صلاحياتها وواجباتها، مع خضوعها لرقابة السلطات القضائية والتنفيذية والمجتمعية لضمان المشروعية واحترام سيادة القانون وحقوق الأفراد.</p>
  </div>

  <div class="grid grid-2">
    <div class="mini">
      <span class="tag tag-gold">Chief Of Police Office</span>
      <h4>مكتب رئاسة الشرطة</h4>
      <p>الجهة المسؤولة عن إصدار واعتماد القرارات الأساسية داخل المؤسسة، ومتابعة سير عمل الإدارة وأقسامها ولجانها، وفق القوانين واللوائح المعتمدة حصراً داخل النظام.</p>
    </div>
    <div class="mini">
      <span class="tag tag-gold">Police Administration</span>
      <h4>مكتب إدارة الشرطة العليا</h4>
      <p>الإطار الإداري والتنظيمي المسؤول عن توجيه وتحسين وإدارة عمل وكالات ومؤسسات الشرطة لإنفاذ القانون، وتنظيم عمل الأقسام الإدارية والمادية لضمان أقصى درجات الكفاءة والفعالية.</p>
    </div>
  </div>

  <div class="card">
    <h3>الشعار والقاعدة الأساسية</h3>
    <p><strong>To Protect And To Serve</strong> — 「الحماية والخدمة」. وتهدف القاعدة الأساسية لشرطة لوس سانتوس إلى حماية نظام الأمن العام والممتلكات ومناطق المدينة، وحماية المواطنين هي أولى اهتمامات الجهة.</p>
    <ul>
      <li>على منسوبي الشرطة التعامل مع الحالات بالشكل الصحيح والمناسب كشرطة داخل حدود المدينة، تبعاً لأنظمة الشرطة وقوانينها.</li>
      <li>الالتزام بقواعد وسلوكيات الجهاز كونها القاعدة الأساسية للشرطي أمام قسمه ومنسوبي جهته ومجتمع مدينته.</li>
      <li>الالتزام بالتسلسل القيادي (Chain of Command)، والاحترام المتبادل، والجدية في العمل.</li>
      <li>مناطق خارج الاختصاص: تُعد جزيرة Cayo Perico خارج النطاق الجغرافي والإداري لشرطة لوس سانتوس، ولا يتم التوجه إليها إلا في حالات الملاحقة والمطاردات المستمرة.</li>
    </ul>
  </div>

  <div class="grid grid-3">
    <div class="mini"><span class="tag">القيم</span><h4>النزاهة والصدق</h4><p>تقرير الشرطة مستند قضائي رسمي؛ الكذب أو التزوير أو إخفاء الأدلة جريمة تستوجب المساءلة.</p></div>
    <div class="mini"><span class="tag">القيم</span><h4>احترام الحقوق</h4><p>احترام المواطنين، وتلاوة حقوق ميراندا، ومنع التفتيش دون سبب قانوني واضح.</p></div>
    <div class="mini"><span class="tag">القيم</span><h4>الانضباط</h4><p>الالتزام بالزي الرسمي والمظهر العام، وتنفيذ أوامر المشرف الميداني، والعمل بروح الفريق.</p></div>
  </div>`
},

{
  id: 'ranks',
  group: 'البداية',
  icon: 'star',
  kicker: 'CHAIN OF COMMAND',
  title: 'الرتب والتسلسل الوظيفي',
  lead: 'هيكل الرتب التنظيمي داخل المؤسسة: من القيادة العليا إلى وحدات الدوريات والمتدربين، مع تعريف كل رتبة ومسميات النداء.',
  html: `
  <div class="card">
    <h3>ما هو الـ Chain of Command؟</h3>
    <p>نظام عسكري يتم فيه نقل الأوامر من رتبة إلى أخرى حسب تسلسلها من الأعلى إلى الأسفل (مثال: من رئيس الشرطة إلى نائب رئيس الشرطة). يتلقى كل فرد الأوامر من رئيس مباشر واحد فقط، وتسير الأوامر من أعلى لأسفل، وتتدفق التقارير من أسفل لأعلى دون تخطي أي رتبة.</p>
    <div class="chips">
      <span class="chip"><b>Front-line</b> دوريات وميدان</span>
      <span class="chip"><b>Supervision</b> إشراف ومتابعة</span>
      <span class="chip"><b>Command</b> قيادة وإدارة</span>
      <span class="chip"><b>High Command</b> قيادة عليا</span>
    </div>
  </div>

  <div class="card">
    <h3>مسميات النداء الرسمية</h3>
    <div class="chips">
      <span class="chip">أعلى من Colonel ← <b>معالي</b></span>
      <span class="chip">Captain / Colonel ← <b>سعادة</b></span>
      <span class="chip">Sergeant إلى First Lieutenant ← <b>حضرة</b></span>
      <span class="chip">Cadet إلى Senior Officer ← <b>بمسمى الرتبة</b></span>
    </div>
    <div class="note">التحية العسكرية تعبر عن الاحترام المتبادل بين عناصر الشرطة. يتم أداؤها من رتبة Senior Officer فما فوق، وعلى الرتبة المؤدى لها التحية ردها أو الرد بالاستراحة. في حال مرور رتبة عالية على مجموعة، يتكفل أعلى رتبة بأداء التحية مع قول «العموم ثابت» والبقية في وضع الثبات.</div>
  </div>

  <div id="ranksList"></div>

  <div class="card">
    <h3>فروقات أساسية في الهرم</h3>
    <div class="grid grid-2">
      <div class="mini">
        <h4>Officers مقابل Sergeants</h4>
        <p><strong>Officers:</strong> الأفراد التنفيذيون في الميدان (الدوريات، تلبية البلاغات، المخالفات).<br><strong>Sergeants:</strong> المشرفون وخط الدفاع الأول قيادياً؛ لا يستجيبون للبلاغات العادية إلا للإشراف والمساعدة، ولديهم سلطة تكتيكية وإدارية على الأفراد.</p>
      </div>
      <div class="mini">
        <h4>المدرب الأكاديمي مقابل المدرب الميداني</h4>
        <p><strong>Academy Instructor:</strong> يدرب الطلاب داخل مقر الأكاديمية نظرياً وتكتيكياً (رماية، لياقة، قوانين).<br><strong>Field Training Officer (FTO):</strong> يرافق المتخرج حديثاً في دورية الميدان، يدربه ويوثق أداءه لتأهيله للرتبة المستقلة.</p>
      </div>
      <div class="mini">
        <h4>من يحاسب الـ Rookie والـ Officer I؟</h4>
        <p><strong>Rookie:</strong> يحق للمدرب الميداني (FTO) والـ Sergeant وأي رتبة قيادية أعلى محاسبته.<br><strong>Officer I:</strong> تتم محاسبته من قبل الشؤون الداخلية.</p>
      </div>
      <div class="mini">
        <h4>مصطلحات ميدانية</h4>
        <p><strong>Watch Commander:</strong> قائد الفترة/الشفت المسؤول عن إدارة العمليات والمركز.<br><strong>Supervisor:</strong> المشرف الميداني أو الإداري.<br><strong>Patrol Unit:</strong> وحدة الدورية الروتينية.<br><strong>Field Command:</strong> قيادة ميدانية مصغرة في موقع الحوادث الكبرى.</p>
      </div>
    </div>
  </div>`
},

{
  id: 'protocols',
  group: 'القواعد',
  icon: 'radio',
  kicker: 'RADIO PROTOCOL',
  title: 'البروتوكولات وأكواد الراديو',
  lead: 'الأكواد الجانبية، أكواد الزيرو، وأكواد 10 المستخدمة في البلاغات الميدانية، مع طريقة النطق وأمثلة الاستخدام.',
  html: `
  <div class="card">
    <h3>الأكواد الجانبية</h3>
    <p>تُستخدم لتحديد حالة الطوارئ والاستجابة أثناء البلاغات والتحرك في الميدان.</p>
    <div class="code-grid">
      <div class="code-card gold"><span class="code">Code 0</span><strong>استنفار أمني</strong><p>عموم الوحدات تتوجه للحالة.</p><span class="say">النطق: كود زيرو</span></div>
      <div class="code-card"><span class="code">Code 1</span><strong>تحرك صامت</strong><p>بدون نور وصوت.</p><span class="say">النطق: كود ون</span></div>
      <div class="code-card"><span class="code">Code 2</span><strong>تحرك بالإضاءة</strong><p>مع نور ولكن بدون صوت السفتي.</p><span class="say">النطق: كود تو</span></div>
      <div class="code-card"><span class="code">Code 3</span><strong>استجابة طارئة</strong><p>مع نور وصوت السفتي.</p><span class="say">النطق: كود ثري</span></div>
      <div class="code-card"><span class="code">Code 4</span><strong>الموقع آمن</strong><p>المكان آمن وخالٍ.</p><span class="say">النطق: كود فور</span></div>
      <div class="code-card"><span class="code">Code 5</span><strong>جاري التحقق</strong><p>جاري التحقق من المكان أو الحالة وتفتيش المنطقة.</p><span class="say">النطق: كود فايف</span></div>
      <div class="code-card"><span class="code">Code 6</span><strong>مسرح الجريمة</strong><p>مسح البصمات وتصوير مسرح الجريمة ورفع تقرير.</p><span class="say">النطق: كود سكس</span></div>
      <div class="code-card"><span class="code">Code 7</span><strong>مشكلة تقنية</strong><p>سحر أو مشكلة برمجية.</p><span class="say">النطق: كود سفن</span></div>
    </div>
    <div class="note">مثال بلاغ: «(الوحدة) تو دسباتش، لاست شوت فاير، كود 4» — للإبلاغ عن انتهاء الحالة وأن الموقع آمن.</div>
  </div>

  <div class="card">
    <h3>أكواد الزيرو</h3>
    <p>أكواد قصيرة لتسجيل الدخول والخروج وحالة الوحدة على الراديو.</p>
    <div class="code-grid">
      <div class="code-card"><span class="code">0-1</span><strong>استراحة</strong><p>استراحة أو تسجيل خروج مؤقت لمدة 10 دقائق.</p></div>
      <div class="code-card"><span class="code">0-2</span><strong>الإشارة واضحة</strong><p>تأكيد وضوح الإشارة.</p></div>
      <div class="code-card"><span class="code">0-3</span><strong>تأكيد الراديو</strong><p>التأكد من إشارة الراديو.</p></div>
      <div class="code-card"><span class="code">0-4</span><strong>آخر بلاغ</strong><p>إبلاغ باستلام آخر بلاغ.</p></div>
      <div class="code-card"><span class="code">0-5</span><strong>مشغول بحالة</strong><p>يوجد لدي حالة.</p></div>
      <div class="code-card"><span class="code">0-6</span><strong>كرر البلاغ</strong><p>طلب إعادة البلاغ.</p></div>
      <div class="code-card"><span class="code">0-7</span><strong>تسجيل خروج</strong><p>تسجيل الخروج من الدوام.</p></div>
      <div class="code-card"><span class="code">0-8</span><strong>تسجيل دخول</strong><p>تسجيل الدخول واستلام التوجيهات.</p></div>
    </div>
  </div>

  <div class="card">
    <h3>أكواد 10 المهمة</h3>
    <p>أكواد البلاغات والحالات الجنائية والمرورية والمطاردات.</p>
    <div class="code-grid">
      <div class="code-card"><span class="code">10-1</span><strong>مطاردة مركبة</strong><p>تُذكر مع مواصفات المركبة.</p></div>
      <div class="code-card"><span class="code">10-2</span><strong>غير صحيح</strong></div>
      <div class="code-card"><span class="code">10-3</span><strong>استيقاف مروري</strong><p>مع مواصفات المركبة والموقع.</p></div>
      <div class="code-card"><span class="code">10-4</span><strong>علم</strong><p>تأكيد استلام البلاغ.</p></div>
      <div class="code-card"><span class="code">10-5</span><strong>سرقة سيارة</strong><p>مثال: «أمامي حالة 10-5، أحتاج 10-23».</p></div>
      <div class="code-card"><span class="code">10-6</span><strong>سرقة منزل</strong></div>
      <div class="code-card"><span class="code">10-7</span><strong>سرقة بقالة</strong></div>
      <div class="code-card"><span class="code">10-8</span><strong>سرقة ATM</strong></div>
      <div class="code-card"><span class="code">10-9</span><strong>سرقة Laundromat</strong></div>
      <div class="code-card"><span class="code">10-10</span><strong>سرقة Digital-Den</strong></div>
      <div class="code-card"><span class="code">10-11</span><strong>سرقة Cash-Exchange</strong></div>
      <div class="code-card"><span class="code">10-12</span><strong>سرقة Blaine-County</strong></div>
      <div class="code-card"><span class="code">10-13</span><strong>سرقة Truck</strong></div>
      <div class="code-card"><span class="code">10-14</span><strong>سرقة محل المجوهرات</strong><p>Jewelry Store</p></div>
      <div class="code-card"><span class="code">10-15</span><strong>سرقة Maze Bank</strong></div>
      <div class="code-card"><span class="code">10-16</span><strong>سرقة Fleeca Bank</strong></div>
      <div class="code-card"><span class="code">10-19</span><strong>مطاردة على الأقدام</strong><p>مثال: «تحولت 10-1 إلى 10-19».</p></div>
      <div class="code-card"><span class="code">10-20</span><strong>موقعك</strong><p>للإبلاغ عن الموقع الحالي.</p></div>
      <div class="code-card"><span class="code">10-23</span><strong>احتاج دعم</strong><p>مثال: «احتاج 10-23 لاست 10-1».</p></div>
      <div class="code-card"><span class="code">10-30</span><strong>استيقاف جنائي</strong><p>مع مواصفات المركبة والموقع، ويُطلب الدعم.</p></div>
    </div>
  </div>

  <div class="card">
    <h3>قواعد البلاغات</h3>
    <ul>
      <li>يجب قبل التبليغ ترتيب البلاغ تجنباً للتردد والتأتأة في الراديو.</li>
      <li>يجب أن يحتوي البلاغ على: الموقع، مواصفات الأشخاص وعددهم، مركباتهم، وأرقام لوحات المركبات.</li>
      <li>يمنع منعاً باتاً مقاطعة البلاغات، وفي حال كان بلاغك مهماً تذكر قبله «بلاغ للأهمية».</li>
      <li>يمنع المناقشة بالراديو أو المزح بالبلاغات أو التلفظ بألفاظ نابية.</li>
      <li>يمنع توجيه أي بلاغ لعسكري آخر أو توجيه نفسك للحالة بدون إذن الدسباتش.</li>
      <li>في حالات الطوارئ (مطاردة أو إطلاق نار) تُمنح الأولوية المطلقة على الموجة لأوامر المشرف، ويلتزم الدسباتش بتطهير الموجة فوراً (Clear the Air).</li>
    </ul>
  </div>`
}
);

/* ---------- Build ranks list ---------- */
(function () {
  var groups = [
    {
      title: 'Presidency Of Institution — القيادة العليا',
      ranks: [
        { name: 'Chief of Central Command', ar: 'قائد القيادة المركزية', desc: 'القائد المسؤول عن التخطيط الاستراتيجي والتوجيه الميداني الشامل للعمليات الكبرى، وغالباً ما يدير غرفة العمليات المركزية التي تربط بين كافة قطاعات الشرطة وقوات التدخل السريع والطوارئ.' },
        { name: 'Chief Of Police', ar: 'رئيس الشرطة', desc: 'الرئيس التنفيذي والإداري الأعلى لجهاز الشرطة المحلي داخل المدينة، والمسؤول الأول أمام السلطة المحلية عن إدارة وتوجيه وتأمين كافة العمليات الأمنية والشرطية ضمن نطاقه الجغرافي.' },
        { name: 'Deputy Chief Of Police', ar: 'نائب رئيس الشرطة', desc: 'القائد الإداري والتنفيذي الأعلى لقطاعات الشرطة الكبرى، والمسؤول المباشر عن إدارة وتوجيه المكاتب الرئيسية (مثل مكتب العمليات الميدانية أو مكتب التحقيقات الجنائية)، ويشرف على تنفيذ الخطط الإستراتيجية المحالة إليه.' },
        { name: 'Colonel', ar: 'عقيد', desc: 'رتبة قيادية عليا في الهرم الشرطي، تلي نائب رئيس الشرطة وتعلو رتبة الرائد، ويتولى الإشراف العام على القطاعات والأقسام التخصصية ومتابعة الأداء الأمني العام.' },
        { name: 'Major', ar: 'رائد', desc: 'رتبة قيادية متقدمة تعلو رتبة الكابتن وتسبق رتبة العقيد، ويتولى قيادة أحد الأقسام أو المجموعات الميدانية ومتابعة ضباطه وتوجيههم.' }
      ]
    },
    {
      title: 'Command Of Station — قيادة المركز',
      ranks: [
        { name: 'Captain', ar: 'نقيب', desc: 'رتبة مفصلية في الهيكل القيادي؛ ينتقل الضابط فيها من مرحلة الإشراف المباشر إلى مرحلة الإدارة والقيادة الكبرى.' },
        { name: 'Lieutenant II', ar: 'ملازم ثاني', desc: 'رتبة ضابط متقدمة تلي رتبة الملازم وتسبق رتبة النقيب، وتُمنح للضابط بعد قضاء فترة زمنية محددة في الخدمة بكفاءة، وتدل على خبرته العالية في القيادة.' },
        { name: 'Lieutenant', ar: 'ملازم', desc: 'أول رتبة ضابط في الهيكل الوظيفي، تمنح حاملها المسؤوليات الميدانية الكاملة للتصرف في الميدان وإعطاء الأوامر والتوجيهات للأفراد.' }
      ]
    },
    {
      title: 'Command Of Shifts — قيادة الورديات',
      ranks: [
        { name: 'Staff Sergeant', ar: 'رقيب أول — Watch Commander', desc: 'الجهة القيادية المؤقتة المسؤولة مسؤولية تامة عن مركز الشرطة والمنطقة التابعة له خلال الوردية، ويتولى اتخاذ القرارات الميدانية الطارئة، وإعادة توزيع الدوريات، والتعامل الفوري مع الأحداث الحساسة، ويحق له العقاب الميداني للمنتسبين.' },
        { name: 'First Sergeant', ar: 'رقيب أول — Supervisor', desc: 'المشرف الإداري المتقدم داخل مركز الشرطة، يتولى معاونة قائد النوبة في تنسيق المهام، ومراجعة الشكاوى والسلوك الانضباطي للضباط، وإدارة العمليات الداخلية للمركز وفق اللوائح، ويحق له العقاب الميداني.' },
        { name: 'Sergeant', ar: 'رقيب — Supervisor', desc: 'القائد الميداني المباشر المسؤول عن مراقبة وتوجيه ضباط الدوريات أثناء أداء مهامهم، ويتولى الاستجابة الفورية للبلاغات الكبرى لضمان تطبيق السياسات والإجراءات القانونية في الميدان، ويحق له العقاب الميداني.' },
        { name: 'Senior Lead Officer', ar: 'ضابط أول — Assistant Supervisor', desc: 'مساند للسارجنت في الميدان والعمود الأساسي للتواصل مع الأفراد، تسجيل الملاحظات الميدانية ورفعها للمسؤولين، ومراجعة كل ما يتعلق بالميدان أثناء فترة المباشرة.' }
      ]
    },
    {
      title: 'Patrol Units — وحدات الدوريات',
      ranks: [
        { name: 'Senior Officer', ar: 'ضابط أول', desc: 'الضابط التنفيذي المتقدم ذو الخبرة الميدانية العالية، يتولى تنفيذ المهام والعمليات الخاصة والتكتيكية (مثل وحدات SWAT)، ومسؤولية التدريب الميداني والتقييم للضباط الجدد.' },
        { name: 'Officer III', ar: 'ضابط ثالث', desc: 'الضابط التنفيذي والعمود الفقري للمؤسسة الأمنية، يتولى تسيير الدوريات، والاستجابة المباشرة لبلاغات الطوارئ، وتطبيق القوانين، والتحقيقات الأولية في الميدان.' },
        { name: 'Officer II', ar: 'ضابط ثاني', desc: 'الضابط التنفيذي والعمود الفقري للمؤسسة الأمنية، يتولى تسيير الدوريات، والاستجابة المباشرة لبلاغات الطوارئ، وتطبيق القوانين، والتحقيقات الأولية في الميدان.' },
        { name: 'Officer I', ar: 'ضابط مبتدئ', desc: 'الضابط التنفيذي الأساسي والعمود الفقري للمؤسسة الأمنية، يتولى تسيير الدوريات، والاستجابة المباشرة لبلاغات الطوارئ، وتطبيق القوانين، والتحقيقات الأولية في الميدان.' }
      ]
    },
    {
      title: 'Trainee Units — وحدات التدريب',
      ranks: [
        { name: 'Solo Cadet', ar: 'كاديت منفرد', desc: 'ضابط خاضع لفترة التقييم والاختبار والممارسة العملية، يؤدي المهام الميدانية حصراً برفقة وتحت إشراف ضابط التدريب (Senior Officer) لضمان استيعابه للقوانين والأنظمة قبل اعتماده ضابطاً مستقلاً.' },
        { name: 'Cadet', ar: 'كاديت', desc: 'ضابط خاضع لفترة التقييم والاختبار والممارسة العملية، يؤدي المهام الميدانية حصراً برفقة وتحت إشراف ضابط التدريب (Senior Officer) لضمان استيعابه للقوانين والأنظمة قبل اعتماده ضابطاً مستقلاً.' }
      ]
    }
  ];

  var html = groups.map(function (g) {
    return '<div class="rank-group">' +
      '<h3 class="rank-group-title">' + g.title + '</h3>' +
      g.ranks.map(function (r) {
        return '<div class="rank-row">' +
          '<div class="rank-name">' + r.name + '<small>' + r.ar + '</small></div>' +
          '<p class="rank-desc">' + r.desc + '</p>' +
          '</div>';
      }).join('') + '</div>';
  }).join('');
  (window.LSPD_BUILDERS = window.LSPD_BUILDERS || []).push(function () {
    var box = document.getElementById('ranksList');
    if (box) box.innerHTML = html;
  });
})();
