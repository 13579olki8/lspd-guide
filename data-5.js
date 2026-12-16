/* LSPD Guide — Sections: uniform, promotions, aop */
window.LSPD_SECTIONS.push(
{
  id: 'uniform',
  group: 'اللوائح',
  icon: 'shirt',
  kicker: 'UNIFORMS, GEAR & VEHICLES',
  title: 'الزي والمستلزمات والمركبات',
  lead: 'المستلزمات العسكرية الإلزامية، زي كل رتبة بالتفصيل (Item / Texture)، الأسلحة والذخائر، وصلاحيات المركبات.',
  html: `
  <div class="card">
    <h3>تنبيهات خاصة بالمستلزمات</h3>
    <div class="grid grid-3">
      <div class="mini"><span class="tag tag-red">ممنوع</span><h4>اختيار بدلة غير رتبتك</h4><p>يُمنع اختيار البدلة التي لا تخص رتبتك.</p></div>
      <div class="mini"><span class="tag tag-red">ممنوع</span><h4>قبعة غير شرطية</h4><p>يُمنع لبس أي قبعة لا تخص الشرطة.</p></div>
      <div class="mini"><span class="tag tag-gold">إلزامي</span><h4>الالتزام بالزي العسكري</h4><p>يلزم الالتزام بالزي العسكري كما هو بالجدول، ويمنع المباشرة بدون الدرع المخصص للرتبة.</p></div>
    </div>
    <h4 style="color:#fff;margin:14px 0 6px">المستلزمات العسكرية الإلزامية</h4>
    <div class="chips">
      <span class="chip">Glock 17 + Magazine + 9mm</span>
      <span class="chip">Taser + Taser Ammo</span>
      <span class="chip">Flashlight</span>
      <span class="chip">Nightstick</span>
      <span class="chip">PD Badge</span>
      <span class="chip">Tablet</span>
      <span class="chip">Bulletproof Vest</span>
      <span class="chip">Handcuffs</span>
      <span class="chip">Bodycam</span>
      <span class="chip">Dashcam</span>
      <span class="chip">Radio</span>
      <span class="chip">Signal Radar</span>
      <span class="chip">Fingerprint Scanner</span>
      <span class="chip">Parachute</span>
      <span class="chip">Diving Gear</span>
      <span class="chip">Camera</span>
      <span class="chip">GSR Test Kit</span>
      <span class="chip">Spike Strip</span>
      <span class="chip">Empty Evidence Bag</span>
    </div>
  </div>

  <div class="card">
    <h3>الأسلحة والدرع والذخيرة حسب الرتبة</h3>
    <div id="rankGear"></div>
    <p class="table-hint">السلاح المصرح: Glock، مع 1 Taser و1 Handcuffs وRadio. الذخيرة 150 والدرع 5 لجميع الرتب.</p>
  </div>

  <div class="card">
    <h3>زي الرتب الرسمي (Police Clothes)</h3>
    <p>القيم مكتوبة بصيغة: <strong>القطعة Item</strong> / <strong>الـ Texture</strong>. التزم بالجدول الخاص برتبتك.</p>
    <div id="uniformRanks" class="grid grid-auto"></div>
  </div>

  <div class="card">
    <h3>تعديلات المركبات وصلاحياتها</h3>
    <div class="grid grid-3">
      <div class="mini"><span class="tag tag-red">ممنوع</span><h4>مركبة غير مصرح بها</h4><p>يمنع استخراج مركبة غير مصرح بها لرتبتك.</p></div>
      <div class="mini"><span class="tag tag-red">ممنوع</span><h4>مركبات Speed Unit</h4><p>يمنع استخراج مركبات Speed Unit بدون الحصول على الونق.</p></div>
      <div class="mini"><span class="tag tag-gold">إلزامي</span><h4>مستلزمات المركبة</h4><p>Extras (الإضافات) · وقود المركبة · تشغيل Dash Cam · ليفري LSPD الرسمي.</p></div>
    </div>
    <div id="vehicleTable"></div>
    <div id="speedVehicles"></div>
  </div>`
},

{
  id: 'promotions',
  group: 'اللوائح',
  icon: 'trend',
  kicker: 'PROMOTIONS & ACHIEVEMENTS',
  title: 'الترقيات والإنجازات',
  lead: 'متطلبات التواجد الميداني، نتائج الغياب، نظام الإنجازات والنقاط، وشروط كل ترقية وشروط إنزال الرتبة.',
  html: `
  <div class="card">
    <h3>متطلبات التواجد في الميدان</h3>
    <ul>
      <li>جميع عناصر الشرطة المسجلين يجب عليهم التواجد أسبوعياً بما لا يقل عن <strong>14 ساعة عمل</strong> لضمان التقدم في شرطة لوس سانتوس.</li>
      <li>يتم مراقبة الدوام الميداني من خلال مسؤولي الفرق والـ Watch Commander.</li>
      <li>جميع العناصر مطالبون بالتمسك بمسؤولياتهم وأعمالهم في فترة تواجدهم، والفشل في ذلك قد يعرضهم للفصل أو إنزال الرتبة.</li>
      <li>في حال رغبة الشخص بأخذ إجازة يجب عليه ملء استمارة خاصة وتسليمها لـ Supervisor الخاص به.</li>
      <li>أقصى مدة مسموح بها لأخذ إجازة هي أسبوعان كل 60 يوماً. الإجازات التي لا تتجاوز 14 يوماً تُعتمد من إدارة الشؤون، وما زاد عن ذلك يُرفع لرئاسة الشرطة.</li>
    </ul>
  </div>

  <div class="card">
    <h3>الغياب وعدم التواجد — الإجراءات</h3>
    <div class="grid grid-2">
      <div class="mini"><span class="tag tag-green">الأسبوع الأول</span><h4>لم يتم استيفاء الشروط</h4>
      <ul>
      <li>وضع الشخص تحت الملاحظة من قبل الـ Supervisor.</li>
      <li>يجب استيفاء الشروط في الأسبوع القادم.</li>
      <li>لا يوجد قرار تأديبي.</li>
      </ul></div>
      <div class="mini"><span class="tag tag-gold">أسبوعان متتاليان</span><h4>إدراج ضمن غير الفعالين</h4>
      <ul>
      <li>إدراجك ضمن عناصر غير الفعالين في القسم، وإخطارك.</li>
      <li>يجب التواجد في الميدان مدة لا تقل عن 48 ساعة للوصول لاتفاقية التواجد.</li>
      <li>عند العودة كعنصر فعال يتم اتخاذ قرار تأديبي بحقك قد يصل إلى إنزال رتبة واحدة.</li>
      <li>يجب استيفاء الشروط كاملة في الأسبوع التالي.</li>
      </ul></div>
      <div class="mini"><span class="tag tag-red">ثلاثة أسابيع متتالية</span><h4>الطرد (الفصل النهائي)</h4>
      <ul>
      <li>فصلك من قسم الشرطة نهائياً.</li>
      <li>لا توجد فرصة لعودة أو اتفاقية مع الإدارة.</li>
      <li>يجب إعادة التقديم مع الدفعة القادمة للرجوع للشرطة.</li>
      </ul></div>
      <div class="mini"><span class="tag">ملاحظة</span><h4>استمارة الغياب</h4>
      <p>إذا كنت تعلم أن تواجدك كشرطي سوف يقل لسبب معين، يجب تعبئة استمارة غياب وإرسالها لـ Supervisor وإخطاره بالسبب لتجنب اتخاذ قرار عليك.</p></div>
    </div>
  </div>

  <div class="card">
    <h3>نظام الإنجازات (Achievements)</h3>
    <p>نظام يحصر جميع الإنجازات التي يحصل عليها عنصر الشرطة ويحولها إلى نقاط. تنقسم الإنجازات إلى:</p>
    <div class="chips">
      <span class="chip">شهادات التقدير والعرفان</span>
      <span class="chip">شهادات القطاعات المختلفة (مثل الدعم الجوي)</span>
      <span class="chip">ميداليات الشرطة المخصصة</span>
      <span class="chip">إنجازات مخصصة لسنوات الخدمة</span>
    </div>
    <div class="note">الإنجازات والنقاط شرط أساسي في الترقية، وتُحسب ضمن متطلبات كل رتبة في الجدول أدناه.</div>
  </div>

  <div class="card">
    <h3>متطلبات الترقيات للرتب المختلفة</h3>
    <div class="grid grid-3">
      <div class="mini"><span class="tag tag-gold">شرط عام</span><h4>استيفاء الشروط</h4><p>يجب على الشرطي استيفاء جميع الشروط الإضافية الخاصة لرتبته.</p></div>
      <div class="mini"><span class="tag tag-gold">تنافسية</span><h4>الترقية ليست مضمونة</h4><p>الترقيات تنافسية؛ من يستوفي الشروط يكون مرشحاً، لكن هذا لا يعني أن الترقية مضمونة.</p></div>
      <div class="mini"><span class="tag tag-gold">السترايكات</span><h4>أقل من 2 سترايك</h4><p>لم تحصل على أكثر من 2 Strike في آخر شهر.</p></div>
    </div>
    <div id="promoList" style="margin-top:16px"></div>
    <div class="note gold">ما فوق رتبة First Sergeant يتم التقييم من قبل إدارة الشرطة.</div>
  </div>

  <div class="card">
    <h3>شروط إنزال الرتبة</h3>
    <p>جميع عناصر الشرطة معرضون لقرار إنزال الرتبة في حال تحقق أحد هذه الشروط، وإنزال الرتبة يتم فقط من خلال إدارة الشرطة:</p>
    <ul>
      <li>الحصول على 2 Strike.</li>
      <li>عدم القدرة على استيفاء مدة الدوام الميداني المطلوب لمدة أسبوعين.</li>
    </ul>
  </div>`
},

{
  id: 'aop',
  group: 'اللوائح',
  icon: 'map',
  kicker: 'AUTHORIZATION OF POWER',
  title: 'التوزيع الميداني والصلاحيات',
  lead: 'مناطق توزيع الوحدات، سلم الصلاحيات (A.O.P) لكل مستوى، والقواعد النظامية الثابتة للتعامل بين المنسوبين.',
  html: `
  <div class="card">
    <h3>التوزيع الميداني للوحدات</h3>
    <p>يتم توزيع الوحدات بشكل منتظم من قبل الدسباتش / الموزع الميداني وفق الأولويات التالية:</p>
    <div class="grid grid-auto">
      <div class="mini"><span class="tag">المنطقة 1</span><h4>شمال لوس سانتوس</h4><p>تشمل: بقالة الشمال، منازل الشمال، المستشفى.</p></div>
      <div class="mini"><span class="tag">المنطقة 2</span><h4>شرق لوس سانتوس</h4><p>تشمل: بقالتي الشرق، المصانع، ديجتل.</p></div>
      <div class="mini"><span class="tag">المنطقة 3</span><h4>غرب لوس سانتوس</h4><p>تشمل: بقالتي الغرب، بقالة البنر، المطاعم، الكراجات الملونة.</p></div>
      <div class="mini"><span class="tag tag-gold">المنطقة 4</span><h4>وسط لوس سانتوس</h4><p>من أهم المناطق وتشمل: القسم، الكراجات الحمراء، محل الأسلحة، جسر FPI.</p></div>
      <div class="mini"><span class="tag tag-red">المنطقة 5</span><h4>جنوب لوس سانتوس</h4><p>من أخطر المناطق وتشمل: بقالتي الجنوب، الكراجات البيضاء، منازل الجنوب.</p></div>
    </div>
    <h4 style="color:#fff;margin:14px 0 6px">طريقة توزيع الوحدات</h4>
    <ol>
      <li>في حال عدد الوحدات 5–10 يتم توزيعهم على كافة ما ذُكر.</li>
      <li>في حال عدد الوحدات 11–20 يتم توزيعهم كوحدات مشتركة من رتبة Cadet إلى Senior.</li>
      <li>رتبة رقيب (Sergeant) تكون مشرفة على الأخطاء الميدانية والحفاظ على الانتظام في بلاغات الموجة.</li>
      <li>يتم توزيع كل رقيب فما فوق في اتجاه مختلف عن الآخر للحفاظ على التوازن.</li>
    </ol>
    <div class="note">ما ذُكر أعلاه هي أولويات توزيع الوحدات بشكل منتظم من قبل الدسباتش / الموزع الميداني.</div>
  </div>

  <div class="card">
    <h3>سلم الصلاحيات (A.O.P) — دليل الألوان</h3>
    <div class="chips">
      <span class="chip"><span class="tag tag-red">أحمر</span> يتطلب أخذ الإذن أو مناقشة أحد من ملازم وأعلى</span>
      <span class="chip"><span class="tag tag-purple">بنفسجي</span> يتطلب أخذ الإذن أو مناقشة أحد من ستاف سارجنت وأعلى</span>
      <span class="chip"><span class="tag tag-brown">بني</span> يتطلب أخذ الإذن أو مناقشة أحد من السارجنت وأعلى</span>
    </div>
    <div class="note gold">ملاحظة هامة: في حال الرتبة التي هي أقل منك عندها صلاحيات، فهي تشمل صلاحياتك. سلم الصلاحيات قابل للتحديث.</div>
    <div class="grid grid-auto" style="margin-top:14px">
      <div class="mini"><span class="tag tag-red">Level 7</span><h4>Police Administration</h4><p>له كامل الصلاحيات بالشرطة.</p></div>
      <div class="mini"><span class="tag tag-gold">Level 6</span><h4>Lieutenant – Colonel</h4><p>له كامل الصلاحيات الميدانية.</p></div>
      <div class="mini"><span class="tag tag-purple">Level 5</span><h4>Sergeant II</h4>
        <ul>
        <li>إقامة بوليس إيفنت (فعالية للشرطة) أو أنشطة ميدانية.</li>
        <li>في حال تواجده يُعتبر المسؤول الأول فوق جميع السارجنت بالميدان، وله السلطة الإشرافية والميدانية عليهم والتأكد من ضبطهم وسير أمورهم.</li>
        <li>صرف ونق Motorcycle وAirShip بالميدان دون الرجوع لأحد.</li>
        <li>صرف نقاط امتياز استثنائية لشخص واحد فقط وتكون استثنائية.</li>
        <li>العقاب الميداني والمحاسبة الفورية في الميدان، ورفع تقرير للشؤون لتنفيذ الأمر إدارياً.</li>
        <li>الأحقية بإفشال التفاوضات لأسباب حسب تقديره.</li>
        <li>الأحقية بالتدخل بالحالات الجنائية والتصرف الكامل فيها إن كان مسؤول الحالة لا يجيد التصرف.</li>
        <li>الخصم على أي شرطي من Senior Officer وأقل بمقدار 5 نقاط تأديبية، ويحق له أكثر من ذلك أو رفع الاسم للأكاديمية لإعادة التأهيل.</li>
        <li>مداهمة المناطق المشبوهة (مع تقرير منفصل عن الحالات).</li>
        <li>إقامة اصطفاف عسكري وتفتيش جميع الأوفيسرز والتأكد من عتادهم، ورفعهم للشؤون أو التعامل ميدانياً.</li>
        <li>تسليم الباج العسكري لحديثي التخرج، والتواصل مع الشؤون الداخلية للرصد والمحاسبة.</li>
        <li>استخراج مركبة التشارجر في حال احتياج الميدان.</li>
        </ul>
      </div>
      <div class="mini"><span class="tag tag-brown">Level 3</span><h4>Sergeant I</h4>
        <ul>
        <li>إقامة حملات ميدانية وجمع الوحدات والتمشيط على الأماكن العامة والتوجه للمناطق المشبوهة ومداهمتها (مع تقرير مفصل).</li>
        <li>إقامة اجتماع مبسط في غرفة الاجتماعات للتحدث عن سلبيات الميدان وحلولها.</li>
        <li>رفع ملاحظات على الكاديت وتقرير لمسؤولي الأكاديمية.</li>
        <li>صرف ونق مؤقت في حالة جنائية فقط (باستثناء ونق الإنترسبتر).</li>
        </ul>
      </div>
      <div class="mini"><span class="tag tag-green">Level 2</span><h4>Senior Officer</h4>
        <ul>
        <li>ضبط وجمع الوحدات بالقسم لإجراءات إعادة ترتيب الميدان والتأكد من وجود دسباتش (في حال كنت أعلى رتبة بالميدان).</li>
        <li>رفع ملاحظات على الكاديت ورفع التقرير لمسؤولي الأكاديمية.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="card">
    <h3>القواعد النظامية الثابتة</h3>
    <h4 style="color:#fff;margin-bottom:6px">تقييد رجال الشرطة (الكلبشة)</h4>
    <p>يُمنع منعاً باتاً تقييد (كلبشة) أي رجل شرطة إلا في الحالات الاستثنائية التالية:</p>
    <div class="chips">
      <span class="chip"><b>1</b> إثبات الفساد: اكتشاف وتوثيق تورط العسكري في أعمال فساد.</span>
      <span class="chip"><b>2</b> العصيان: رفض الامتثال التام لأوامر القيادة والرئاسة المباشرة.</span>
      <span class="chip"><b>3</b> سوء استخدام القوة: الاستخدام الخاطئ أو غير المبرر للسلاح الناري والقوة الفتاكة.</span>
    </div>
    <h4 style="color:#fff;margin:14px 0 6px">تثبيت رجال الشرطة (أمر الثبات)</h4>
    <ul>
      <li>يجب على الجميع تنفيذ أمر الثبات مباشرة.</li>
      <li>يُمنع منعاً باتاً إصدار أمر التثبيت على أي شخص خارج نطاق الدوائر الحكومية.</li>
      <li>يُمنع منعاً باتاً عصيان أمر التثبيت لأي سبب كان، حتى وإن كان الأمر صادراً خارج النطاق المحدد لإعطاء الأمر؛ ويُكتفى برفع طلب للجهات المختصة لاتخاذ الإجراء المناسب بحق المخالف.</li>
    </ul>
    <h4 style="color:#fff;margin:14px 0 6px">قواعد إدارية للضباط ومسؤولي الميدان</h4>
    <ul>
      <li><strong>Watch Commander:</strong> يُمنع منعاً باتاً انضمامه إلى أي قسم داخل الشرطة مهما كان، نظراً لكونه المسؤول الأول عن تسيير ومتابعة عمل منسوبي الشرطة ميدانياً.</li>
      <li><strong>Lieutenants:</strong> يُحظر على جميع الـ Lieutenants الانضمام إلى أي قسم داخل الشرطة كأعضاء، ويُسمح لهم بالانضمام فقط ضمن رئاسة القسم (Head أو Deputy أو Assistant).</li>
      <li>أي مخالفة لهذه القوانين تؤدي إلى المحاسبة المباشرة، ولا يمكن تعديل هذه القاعدة.</li>
    </ul>
  </div>

  <div class="card">
    <h3>القواعد العامة للسلامة والنزاهة والعمليات</h3>
    <div class="grid grid-2">
      <div class="mini"><span class="tag tag-gold">السلامة</span><h4>Survival &amp; Safety</h4>
      <ul>
      <li><strong>أمن الضابط أولاً:</strong> سلامتك وسلامة زميلك هي الأولوية القصوى، ولا تخاطر بالدخول منفرداً لموقع خطر دون طلب الدعم.</li>
      <li><strong>السلاح ملقّم دائماً:</strong> يُمنع العبث بالسلاح أو توجيهه نحو أي شخص أو مجسم خارج إطار التهديد الفعلي.</li>
      <li><strong>مراقبة اليدين:</strong> القاعدة التكتيكية الأولى عند استجواب أو إيقاف أي مشتبه به؛ فالأيدي هي التي تحمل السلاح وتنفذ الاعتداء.</li>
      </ul></div>
      <div class="mini"><span class="tag">النزاهة</span><h4>Integrity &amp; Conduct</h4>
      <ul>
      <li>الخط الأزرق الرفيع لا يحمي الفاسدين؛ يُمنع التستر على أي زميل يخترق القانون أو يرتشي أو يستخدم القوة المفرطة.</li>
      <li>الصدق المطلق في التقارير؛ الكذب أو التزوير جريمة جنائية عسكرية.</li>
      <li>الحياد المهني التام؛ يُمنع تطبيق القانون بناءً على العاطفة أو الغضب أو العرق أو الموقف الشخصي.</li>
      </ul></div>
      <div class="mini"><span class="tag">الميدان</span><h4>Field Operations</h4>
      <ul>
      <li>الالتزام بأوامر المشرف الميداني؛ كلمة المشرف هي القانون في الميدان، والمحاسبة أو الاعتراض يكونان داخل المركز بعد المهمة.</li>
      <li>سرية البيانات والمعلومات؛ استخدام معلومات النظام لأغراض شخصية أو تسريبها جريمة خيانة للأمانة.</li>
      <li>التعريف بالنفس عند أي تفاعل ميداني: الاسم، رقم الشارة (Badge Number)، الرتبة، القطاع.</li>
      <li>إذا تعرضت لإساءات وطلب اسمك ورقم شاركتك: اذكر اسمك ورقم الشارة وأضف تهمة إهانة شرطي دون أي إساءات مقابلة.</li>
      </ul></div>
      <div class="mini"><span class="tag">الاعتراض والفصل</span><h4>Disciplinary Termination &amp; Appeals</h4>
      <ul>
      <li>الاعتراض يُرفع حصراً لإدارة الشؤون الداخلية؛ وفي حال الرفض لا يُسمح بإعادة تقديم الطلب إلا بعد شهر كامل.</li>
      <li>يُسمح بطلب العودة بعد شهر من الفصل الأول، وفي حال الفصل للمرة الثانية يُدرج الاسم في قائمة الحظر النهائي (Blacklist).</li>
      <li>يلتزم المفصول بتسليم الممتلكات والعهدة العسكرية فوراً.</li>
      </ul></div>
    </div>
  </div>`
}
);

/* ---------- Build uniform + gear + vehicles + promotions ---------- */
(window.LSPD_BUILDERS = window.LSPD_BUILDERS || []).push(function () {
  function gearCard(title, tag, items) {
    var list = items.map(function (it) {
      return '<span class="gear"><b>' + it[0] + '</b><span>' + it[1] + '</span></span>';
    }).join('');
    return '<div class="gear-card"><h4>' + title + (tag ? ' <span class="tag">' + tag + '</span>' : '') + '</h4>' +
      '<div class="gear-list">' + list + '</div></div>';
  }
  function g(name, val) { return [name, val]; }

  /* Rank uniforms: value = "item / tex" */
  var ranks = [
    ['Sergeant II', 'SGT II', 'hats:11/0|scarf:4/0|top:623/0|shirt:361/2|armor:109/5|bag:280/8|hands:48/0|bottom:226/0|shoes:16/0|decal:233/5'],
    ['Sergeant I', 'SGT I', 'hats:11/0|scarf:4/0|top:623/0|shirt:361/2|armor:109/5|bag:280/8|hands:48/0|bottom:226/0|shoes:16/0|decal:233/2'],
    ['Senior Officer', 'SENIOR', 'hats:11/0|scarf:4/0|top:623/0|shirt:361/2|armor:109/3|bag:280/6|hands:48/0|bottom:224/0|shoes:17/0|decal:233/7'],
    ['Officer III', 'OFF III', 'hats:11/0|scarf:4/0|top:623/0|shirt:361/2|armor:109/2|bag:280/5|hands:48/0|bottom:224/0|shoes:17/0|decal:233/1'],
    ['Officer II', 'OFF II', 'hats:11/0|scarf:4/0|top:623/0|shirt:361/2|armor:109/1|bag:280/4|hands:48/0|bottom:224/0|shoes:17/0'],
    ['Officer I', 'OFF I', 'hats:11/0|scarf:4/0|top:623/0|shirt:361/2|armor:109/0|bag:280/3|hands:48/0|bottom:224/0|shoes:17/0|decal:0/0'],
    ['Cadet', 'CADET', 'hats:11/0|mask:9/0|scarf:236/0|top:621/0|shirt:63/0|armor:133/0|bag:0/0|hands:38/0|bottom:224/0|shoes:17/0']
  ];
  var labels = { hats: 'Hats', scarf: 'Scarf', top: 'Tops', shirt: 'Shirt', armor: 'Body Armor', bag: 'Bags', hands: 'Hands', bottom: 'Bottoms', shoes: 'Shoes', decal: 'Decals', mask: 'Mask' };
  var rankBox = document.getElementById('uniformRanks');
  if (rankBox) {
    rankBox.innerHTML = ranks.map(function (r) {
      var items = r[2].split('|').map(function (pair) {
        var kv = pair.split(':');
        var t = kv[1].split('/');
        return g(labels[kv[0]] || kv[0], 'Item ' + t[0] + ' · Tex ' + t[1]);
      });
      return gearCard(r[0], 'Item / Texture', items);
    }).join('');
  }

  /* Rank gear table */
  var gear = [
    ['Staff Sergeant', 'Glock', '5', '150'],
    ['First Sergeant', 'Glock', '5', '150'],
    ['Sergeant', 'Glock', '5', '150'],
    ['Senior Officer', 'Glock', '5', '150'],
    ['Officer III', 'Glock', '5', '150'],
    ['Officer II', 'Glock', '5', '150'],
    ['Officer I', 'Glock', '5', '150'],
    ['Solo Cadet', 'Glock', '5', '150'],
    ['Cadet', 'Glock', '5', '150']
  ];
  var gearBox = document.getElementById('rankGear');
  if (gearBox) {
    gearBox.innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      '<th>الرتبة</th><th>السلاح المصرح</th><th class="num">الدرع (Armor)</th><th class="num">الذخيرة (Ammo)</th><th>المعدات الأساسية</th>' +
      '</tr></thead><tbody>' +
      gear.map(function (r) {
        return '<tr><td class="nowrap"><strong>' + r[0] + '</strong></td><td class="nowrap">' + r[1] +
          '</td><td class="num">' + r[2] + '</td><td class="num">' + r[3] +
          '</td><td>1 Taser · 1 Handcuffs · Radio</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  /* Vehicles */
  var cars = [
    ['All Cars', 'Minister Of Interior – Chiefs'],
    ['Aston Martin Vantage – Porsche 911', 'Captain'],
    ['Chevrolet Corvette C8', 'Lieutenant'],
    ['Audi R8 – Dodge Ram', 'Sergeant II'],
    ['Ford Mustang – Chevrolet Tahoe 2025', 'Sergeant I'],
    ['Dodge Charger – Ford F-150', 'Senior Officer'],
    ['Chevrolet Caprice – Ford Explorer', 'Officer I – Officer II – Officer III'],
    ['Ford Crown Victoria With Company', 'Cadet']
  ];
  var carBox = document.getElementById('vehicleTable');
  if (carBox) {
    carBox.innerHTML = '<h4 class="table-title">السيارات المصرح بها حسب الرتبة</h4>' +
      '<div class="table-wrap"><table><thead><tr><th>المركبة</th><th>الرتبة المصرح لها</th></tr></thead><tbody>' +
      cars.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="nowrap">' + r[1] + '</td></tr>'; }).join('') +
      '</tbody></table></div>';
  }
  var speedCars = [
    ['Ford Mustang', 'Sergeant I & Above'],
    ['Audi R8', 'Sergeant II & Above'],
    ['Chevrolet Corvette C8', 'Lieutenant & Above'],
    ['Aston Martin Vantage', 'Captain & Above']
  ];
  var speedBox = document.getElementById('speedVehicles');
  if (speedBox) {
    speedBox.innerHTML = '<h4 class="table-title">مركبات Speed Unit</h4>' +
      '<div class="table-wrap"><table><thead><tr><th>المركبة</th><th>الرتبة المصرح لها</th></tr></thead><tbody>' +
      speedCars.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="nowrap">' + r[1] + '</td></tr>'; }).join('') +
      '</tbody></table></div>';
  }

  /* Promotions */
  var promos = [
    { from: 'Cadet', to: 'Solo Cadet', items: ['تقييم الفرد ميدانياً فقط', 'اجتياز التقييم الميداني للترقية إلى Solo Cadet'] },
    { from: 'Solo Cadet', to: 'Officer', items: ['إحضار 7 تقارير MDT', 'مباشرة الميدان 20 ساعة', 'الحصول على 200 نقطة'] },
    { from: 'Officer I', to: 'Officer II', items: ['إحضار 13 تقرير MDT', 'مباشرة الميدان أسبوعين', 'الحصول على Wing التفاوض'] },
    { from: 'Officer II', to: 'Officer III', items: ['إحضار 22 تقرير MDT', 'مباشرة الميدان أسبوعين', 'إكمال 50 ساعة عمل', 'الحصول على ونق Motorcycle'] },
    { from: 'Officer III', to: 'Senior Officer', items: ['إحضار 30 تقرير MDT', 'مباشرة الميدان أسبوعين ونصف', 'إكمال 65 ساعة عمل', 'الحصول على Wing Airship'] },
    { from: 'Senior Officer', to: 'Sergeant', items: ['إحضار 18 تقريراً ميدانياً', 'مباشرة الميدان 3 أسابيع', 'إكمال 80 ساعة عمل', 'الحصول على Wing Speed Unit', 'الحصول على شهادة Watch Commander', 'الحصول على 1,050 نقطة'] },
    { from: 'Sergeant', to: 'First Sergeant', items: ['إحضار 28 تقريراً ميدانياً', 'مباشرة الميدان 3 أسابيع', 'إحضار 7 تقارير Watch Commander', 'الحصول على 1,450 نقطة'] }
  ];
  var promoBox = document.getElementById('promoList');
  if (promoBox) {
    promoBox.innerHTML = promos.map(function (p, i) {
      return '<details class="acc"' + (i === 0 ? ' open' : '') + '>' +
        '<summary><span class="acc-num">' + (i + 1) + '</span>' +
        '<span class="acc-title" style="direction:ltr;text-align:right">' + p.from + ' → ' + p.to + '</span>' +
        '<span class="acc-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>' +
        '</summary><div class="acc-body"><ul>' +
        p.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') +
        '</ul></div></details>';
    }).join('');
  }
});
