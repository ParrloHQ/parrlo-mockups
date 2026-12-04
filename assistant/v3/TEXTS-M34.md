# Тексты M3.4 · знакомство и настройки Переводчика

ru / es (на «tú») / en. Источник — `m34.js` (ключи совпадают); экраны: `app.html?s=<экран>&l=es|en`. PNG: ru — `png-v4/m34-*`, es/en — `png-v4/i18n/m34-*--es|en.png`; листы — `sheet-m34.html?m=ob|set`.

**Черновики, проверит юрист:** экран входа (`si.*`, кроме названий кнопок Apple и Google) и лист «Удалить аккаунт?» (`sd.*`). На экранах они помечены плашкой «черновик · юрист». Срок удаления — заглушка `[срок — юрист]`.

**Пара языков** меняется по языку интерфейса, как в M3.3: ru — я говорю по-русски, собеседник по-испански; es — я по-испански, собеседник по-английски; en — я по-английски, собеседник по-испански. Поэтому `lg.my`, `lg.th`, `sl.c1`, `sl.c2`, `rd.*` в столбцах не являются переводами друг друга.

**Ключи из M3.3, которые используются и здесь** (тексты в `TEXTS-M33.md`): `pr.s1`, `pr.s2`, `pr.s3`, `pr.s1v` (186 из 412 МБ), `pr.step1`, `pr.go` (Начать разговор), `ob3.p3b` (Слушаю только по кнопке).

**Кнопки Apple и Google** — официальные названия: Apple «Вход с Apple» / «Iniciar sesión con Apple» / «Sign in with Apple»; Google «Войти с аккаунтом Google» / «Iniciar sesión con Google» / «Sign in with Google». Перед выпуском сверить с текущими гайдлайнами Apple и Google.

**Каталанский и украинский** показаны в списке с пометкой «скоро»: по `docs/site/gap/translate.md` в приложении сейчас ru / es / en (fr и de скрыты флагом, каталанский — `[предложение]` №29, украинского в GAP нет).

**Неразрывные пробелы:** в таблице ниже показаны как обычные. В `m34.js` они стоят в заголовке `rd.h`, в «Tamaño del texto» / «Размер текста» / «Text Size», «Si continúas», «You can still type»; остальное расставляют `app.html` (ru) и `M33()` (es/en).

## Общее

| Ключ | ru | es | en |
|---|---|---|---|
| `c.next` | Дальше | Continuar | Continue |
| `c.draft` | черновик · юрист | borrador · legal | draft · legal |

## Языки разговора · `m34-lang`

| Ключ | ru | es | en |
|---|---|---|---|
| `lg.h` | На каких языках говорим? | ¿En qué idiomas habláis? | Which languages are you speaking? |
| `lg.lead` | Я переведу в обе стороны. Поменять можно в любой момент. | Traduzco en los dos sentidos. Puedes cambiarlos cuando quieras. | I translate both ways. You can change this anytime. |
| `lg.me` | Я говорю | Yo hablo | I speak |
| `lg.them` | Собеседник | La otra persona | They speak |
| `lg.my` | Русский | Español | English |
| `lg.th` | Español | English | Español |
| `lg.mysub` | Как на iPhone | Del iPhone | Same as iPhone |
| `lg.thsub` | Выбери ниже | Elige abajo | Choose below |
| `lg.lh` | Язык собеседника | Idioma de la otra persona | Their language |
| `lg.yours` | твой | el tuyo | yours |
| `lg.soon` | скоро | pronto | soon |
| `lg.note` | Для каждого языка один раз скачаю модель распознавания речи — около 400 МБ, лучше по Wi‑Fi. | Para cada idioma descargo una vez un modelo de reconocimiento de voz: unos 400 MB, mejor con wifi. | For each language, I download a speech model once — about 400 MB, best over Wi‑Fi. |

## Вход · `m34-signin` · черновик, проверит юрист

| Ключ | ru | es | en |
|---|---|---|---|
| `si.h` | Войти в Parrlo | Inicia sesión en Parrlo | Sign in to Parrlo |
| `si.lead` | С аккаунтом память и подписка не потеряются, когда сменишь iPhone. | Con una cuenta, tu memoria y tu suscripción no se pierden al cambiar de iPhone. | With an account, your memory and subscription stay with you when you change iPhones. |
| `si.gh` | Что мы получим | Qué recibimos | What we receive |
| `si.g1b` | Имя | Tu nombre | Your name |
| `si.g1s` | Чтобы обращаться к тебе | Para llamarte por tu nombre | So I can call you by name |
| `si.g2b` | Почту | Tu correo | Your email |
| `si.g2s` | Или адрес для пересылки, если скроешь почту в Apple | O una dirección de reenvío si lo ocultas con Apple | Or a relay address if you hide it with Apple |
| `si.g3` | И больше ничего. Пароль мы не видим — вход через Apple или Google. | Nada más. No vemos tu contraseña: entras con Apple o Google. | Nothing else. We never see your password — you sign in with Apple or Google. |
| `si.apple` | Вход с Apple | Iniciar sesión con Apple | Sign in with Apple |
| `si.google` | Войти с аккаунтом Google | Iniciar sesión con Google | Sign in with Google |
| `si.skip` | Продолжить без входа | Continuar sin iniciar sesión | Continue without signing in |
| `si.fine` | Переводчик работает и без аккаунта. Продолжая, ты принимаешь Условия и Политику конфиденциальности. | El traductor funciona sin cuenta. Si continúas, aceptas los Términos y la Política de privacidad. | The translator works without an account. By continuing, you accept the Terms and Privacy Policy. |

## Микрофон выключен · `m34-mic-off`

| Ключ | ru | es | en |
|---|---|---|---|
| `mo.h` | Микрофон выключен | El micrófono está desactivado | The microphone is off |
| `mo.lead` | Без него я не слышу разговор. Но писать текстом можно и сейчас. | Sin él no oigo la conversación. Pero ya puedes escribir. | Without it, I can’t hear the conversation. You can still type. |
| `mo.noh` | Не работает | No funciona | Not working |
| `mo.n1` | Голосовой перевод | Traducción por voz | Voice translation |
| `mo.n2` | Кнопки «Я говорю» и «Yo hablo» | Botones «Yo hablo» e «I’m speaking» | “I’m speaking” and “Yo hablo” |
| `mo.yesh` | Работает | Funciona | Working |
| `mo.y1` | Перевод текста | Traducción de texto | Text translation |
| `mo.y2` | Сообщения из WhatsApp | Mensajes de WhatsApp | WhatsApp messages |
| `mo.y3` | История разговоров | Historial | Conversation history |
| `mo.hh` | Как включить | Cómo activarlo | How to turn it on |
| `mo.s1` | Открой Настройки iPhone | Abre Ajustes en el iPhone | Open iPhone Settings |
| `mo.s2` | Найди в списке Parrlo | Busca Parrlo en la lista | Find Parrlo in the list |
| `mo.s3` | Включи «Микрофон» | Activa «Micrófono» | Turn on Microphone |
| `mo.btn` | Открыть Настройки | Abrir Ajustes | Open Settings |
| `mo.lnk` | Писать текстом | Escribir texto | Type instead |

## Подготовка: нет Wi‑Fi · `m34-prep-wifi`

| Ключ | ru | es | en |
|---|---|---|---|
| `pw.eyb` | Этап 1 из 3 · пауза | Paso 1 de 3 · en pausa | Step 1 of 3 · paused |
| `pw.h` | Жду Wi‑Fi, чтобы докачать модель | Espero al wifi para terminar la descarga | Waiting for Wi‑Fi to finish the download |
| `pw.chip` | 186 МБ уже на iPhone и не пропадут | Ya tienes 186 MB en el iPhone, no se pierden | 186 MB already saved on your iPhone |
| `pw.sub` | Пауза: нет Wi‑Fi | En pausa: sin wifi | Paused: no Wi‑Fi |
| `pw.btn` | Подождать Wi‑Fi | Esperar al wifi | Wait for Wi‑Fi |
| `pw.btn2` | Скачать по сотовой · 226 МБ | Usar datos móviles · 226 MB | Use cellular data · 226 MB |
| `pw.fine` | Продолжу сам, как только появится Wi‑Fi | Seguiré en cuanto haya wifi | I’ll resume as soon as Wi‑Fi is back |

## Подготовка: не хватает места · `m34-prep-space`

| Ключ | ru | es | en |
|---|---|---|---|
| `ps.eyb` | Подготовка распознавания | Preparación de la voz | Speech setup |
| `ps.h` | Не хватает места на iPhone | No hay espacio suficiente en el iPhone | Not enough space on your iPhone |
| `ps.need` | Нужно | Hace falta | Needed |
| `ps.needv` | ≈ 1,1 ГБ | ≈ 1,1 GB | ≈ 1.1 GB |
| `ps.free` | Свободно | Libre | Free |
| `ps.freev` | 640 МБ | 640 MB | 640 MB |
| `ps.short` | Не хватает ≈ 460 МБ | Faltan ≈ 460 MB | ≈ 460 MB short |
| `ps.why` | Сама модель — 412 МБ. Ещё ≈ 700 МБ нужны только на время настройки нейропроцессора. | El modelo ocupa 412 MB. Ajustar el procesador neuronal necesita ≈ 700 MB más durante un rato. | The model is 412 MB. Setting up the Neural Engine needs ≈ 700 MB more for a short while. |
| `ps.hh` | Что можно сделать | Qué puedes hacer | What you can do |
| `ps.t1` | Удали ненужные видео и фото | Borra vídeos y fotos que no necesites | Delete videos and photos you don’t need |
| `ps.t2` | Посмотри, что занимает место: Настройки → Основные → Хранилище iPhone | Mira qué ocupa espacio: Ajustes → General → Almacenamiento del iPhone | See what’s using space: Settings → General → iPhone Storage |
| `ps.t3` | Там же можно сгрузить приложения, которыми не пользуешься | Ahí también puedes desinstalar las apps que no usas | You can offload apps you don’t use there too |
| `ps.btn` | Проверить снова | Comprobar de nuevo | Check again |
| `ps.lnk` | Пока писать текстом | Mientras tanto, escribir | Type for now |

## Подготовка: продолжаем после закрытия · `m34-prep-resume`

| Ключ | ru | es | en |
|---|---|---|---|
| `pz.h` | Продолжаю с того места, где остановились | Sigo donde lo dejamos | Picking up where we left off |
| `pz.chip` | Parrlo закрыли, но скачанное не пропало | Parrlo se cerró, pero lo descargado sigue ahí | Parrlo was closed, but nothing was lost |
| `pz.sub` | Продолжено со 186 МБ · через Wi‑Fi | Reanudado desde 186 MB · por wifi | Resumed from 186 MB · over Wi‑Fi |
| `pz.v` | 204 из 412 МБ | 204 de 412 MB | 204 of 412 MB |
| `pz.foot` | Осталось около 2 минут. Держи Parrlo открытым. | Quedan unos 2 minutos. Mantén Parrlo abierto. | About 2 minutes left. Keep Parrlo open. |

## Готово: как разговаривать · `m34-ready`

| Ключ | ru | es | en |
|---|---|---|---|
| `rd.h` | Готово! Вот как разговаривать | ¡Listo! Así se habla con Parrlo | All set! Here’s how to talk |
| `rd.lead` | Положи телефон между вами и говорите по очереди. | Deja el teléfono entre los dos y hablad por turnos. | Put the phone between you and take turns. |
| `rd.1b` | Нажми «Я говорю» | Pulsa «Yo hablo» | Tap “I’m speaking” |
| `rd.1s` | И скажи фразу по-русски | Y di una frase en español | Then say something in English |
| `rd.2b` | Я переведу вслух | La traduzco en voz alta | I translate out loud |
| `rd.2s` | На испанский — собеседник услышит | Al inglés, para que la otra persona la oiga | In Spanish, so the other person hears it |
| `rd.3b` | Собеседник нажимает «Yo hablo» | La otra persona pulsa «I’m speaking» | They tap “Yo hablo” |
| `rd.3s` | И отвечает — я переведу тебе | Y responde: te lo traduzco | And reply — I translate it for you |
| `rd.ex` | Например | Por ejemplo | For example |
| `rd.d1` | Где ближайшая аптека? | ¿Dónde está la farmacia más cercana? | Where’s the nearest pharmacy? |
| `rd.d2` | ¿Dónde está la farmacia más cercana? | Where’s the nearest pharmacy? | ¿Dónde está la farmacia más cercana? |

## Настройки → Языки · `m34-set-lang`

| Ключ | ru | es | en |
|---|---|---|---|
| `sl.t` | Языки | Idiomas | Languages |
| `sl.gh1` | Разговор | Conversación | Conversation |
| `sl.swap` | Поменять местами | Intercambiar | Swap |
| `sl.gh2` | Модели речи на этом iPhone | Modelos de voz en este iPhone | Speech models on this iPhone |
| `sl.c1` | RU | ES | EN |
| `sl.c2` | ES | EN | ES |
| `sl.m1` | 412 МБ | 412 MB | 412 MB |
| `sl.m2` | 398 МБ | 398 MB | 398 MB |
| `sl.ok` | Готова | Listo | Ready |
| `sl.add` | Добавить язык | Añadir idioma | Add language |
| `sl.note` | Модели распознают речь прямо на iPhone. Без модели голосовой перевод на этом языке не работает, текстовый — работает. | Los modelos reconocen la voz en el propio iPhone. Sin el modelo, la traducción por voz en ese idioma no funciona; la de texto, sí. | Models recognize speech right on your iPhone. Without one, voice translation in that language won’t work — text still does. |

## Настройки → Голос и речь · `m34-set-voice`

| Ключ | ru | es | en |
|---|---|---|---|
| `sv.t` | Голос и речь | Voz y habla | Voice & speech |
| `sv.r1` | Читать перевод вслух | Leer la traducción en voz alta | Read translations aloud |
| `sv.r1s` | Собеседник сразу слышит перевод | La otra persona la oye al momento | The other person hears it right away |
| `sv.gh` | Голос | Voz | Voice |
| `sv.f` | Женский | Femenina | Female |
| `sv.m` | Мужской | Masculina | Male |
| `sv.gh2` | Скорость | Velocidad | Speed |
| `sv.s1` | Медленно | Lenta | Slow |
| `sv.s2` | Обычно | Normal | Normal |
| `sv.s3` | Быстро | Rápida | Fast |
| `sv.info` | Микрофон включается, когда нажимаешь «Я говорю», и выключается после фразы. | El micrófono se activa al pulsar «Yo hablo» y se apaga al terminar la frase. | The mic turns on when you tap “I’m speaking” and off after each phrase. |

## Настройки → Оформление · `m34-set-look`

| Ключ | ru | es | en |
|---|---|---|---|
| `sa.t` | Оформление | Apariencia | Appearance |
| `sa.gh` | Тема | Tema | Theme |
| `sa.auto` | Как в iPhone | Como el iPhone | Match iPhone |
| `sa.light` | Светлая | Clara | Light |
| `sa.dark` | Тёмная | Oscura | Dark |
| `sa.gh2` | Размер текста | Tamaño del texto | Text size |
| `sa.p1` | ¿Lo tomo con comida? | Should I take it with food? | ¿Lo tomo con comida? |
| `sa.p2` | Принимать с едой? | ¿Lo tomo con comida? | Should I take it with food? |
| `sa.dt` | Как в iPhone | Como el iPhone | Match iPhone |
| `sa.dts` | Настройки → Экран и яркость → Размер текста | Ajustes → Pantalla y brillo → Tamaño del texto | Settings → Display & Brightness → Text Size |
| `sa.note` | Если подвинешь ползунок, размер изменится только в Parrlo. | Si mueves el control, el tamaño cambia solo en Parrlo. | Moving the slider changes the size in Parrlo only. |

## Настройки → Уведомления · `m34-set-notif`

| Ключ | ru | es | en |
|---|---|---|---|
| `sn.t` | Уведомления | Notificaciones | Notifications |
| `sn.sub` | Только по делу. Без рекламы и «загляни к нам». | Solo lo importante. Sin publicidad ni «vuelve a la app». | Only what matters. No ads, no “come back” nudges. |
| `sn.r1` | Подготовка закончена | Preparación terminada | Setup finished |
| `sn.r1s` | Если свернёшь Parrlo, пока он настраивает распознавание | Si sales de Parrlo mientras prepara el reconocimiento de voz | If you leave Parrlo while it sets up speech recognition |
| `sn.r2` | Обновления моделей речи | Actualizaciones de los modelos de voz | Speech model updates |
| `sn.r2s` | Когда новая версия готова к загрузке | Cuando hay una versión nueva para descargar | When a new version is ready to download |
| `sn.gh2` | В iPhone | En el iPhone | On iPhone |
| `sn.sys` | Уведомления Parrlo | Avisos de Parrlo | Parrlo notifications |
| `sn.sysv` | Разрешены | Permitidos | Allowed |
| `sn.note` | Звук, баннеры и время показа настраиваются в Настройках iPhone. | El sonido, los avisos y cuándo aparecen se ajustan en Ajustes del iPhone. | Sounds, banners and scheduling are set in iPhone Settings. |

## Настройки → На этом iPhone · `m34-set-storage`

| Ключ | ru | es | en |
|---|---|---|---|
| `ss.t` | На этом iPhone | En este iPhone | On this iPhone |
| `ss.tot` | Parrlo занимает | Parrlo ocupa | Parrlo uses |
| `ss.totv` | 834 МБ | 834 MB | 834 MB |
| `ss.l1` | Модели речи | Modelos de voz | Speech models |
| `ss.l1v` | 810 МБ | 810 MB | 810 MB |
| `ss.l2` | История разговоров | Historial | Conversation history |
| `ss.l2v` | 18 МБ | 18 MB | 18 MB |
| `ss.l3` | Кэш и настройки | Caché y ajustes | Cache and settings |
| `ss.l3v` | 6 МБ | 6 MB | 6 MB |
| `ss.gh` | Модели речи | Modelos de voz | Speech models |
| `ss.del` | Удалить | Eliminar | Delete |
| `ss.gh2` | История разговоров | Historial de conversaciones | Conversation history |
| `ss.keep` | Хранить | Guardar | Keep |
| `ss.keepv` | 30 дней | 30 días | 30 days |
| `ss.clear` | Очистить историю · 18 МБ | Borrar el historial · 18 MB | Clear history · 18 MB |
| `ss.note` | Удалённую модель можно скачать снова. | Puedes volver a descargar un modelo eliminado. | You can download a deleted model again. |

## Настройки → Аккаунт · `m34-set-account`

| Ключ | ru | es | en |
|---|---|---|---|
| `sc.t` | Аккаунт | Cuenta | Account |
| `sc.av` | А | A | A |
| `sc.nm` | Анна | Anna | Anna |
| `sc.via` | Вход через Apple | Sesión iniciada con Apple | Signed in with Apple |
| `sc.name` | Имя | Nombre | Name |
| `sc.mail` | Почта | Correo | Email |
| `sc.mailv` | Скрыта в Apple | Oculto con Apple | Hidden with Apple |
| `sc.sub` | Подписка | Suscripción | Subscription |
| `sc.subv` | Плюс · до 28.12 | Plus · hasta el 28/12 | Plus · until Dec 28 |
| `sc.out` | Выйти | Cerrar sesión | Sign out |
| `sc.del` | Удалить аккаунт | Eliminar cuenta | Delete account |
| `sc.note` | После выхода разговоры и модели речи остаются на этом iPhone. | Al cerrar sesión, tus conversaciones y modelos de voz se quedan en este iPhone. | When you sign out, your conversations and speech models stay on this iPhone. |

## Лист «Удалить аккаунт?» · `m34-set-delete` · черновик, проверит юрист

| Ключ | ru | es | en |
|---|---|---|---|
| `sd.h` | Удалить аккаунт? | ¿Eliminar tu cuenta? | Delete your account? |
| `sd.sub` | Это нельзя отменить. | No se puede deshacer. | This can’t be undone. |
| `sd.goneh` | Удалим с серверов | Borramos de los servidores | We delete from our servers |
| `sd.g1` | Аккаунт и вход через Apple | Tu cuenta y el inicio de sesión con Apple | Your account and Apple sign-in |
| `sd.g2` | Память — всё, что Parrlo о тебе знает | La memoria: todo lo que Parrlo sabe de ti | Memory — everything Parrlo knows about you |
| `sd.g3` | Историю разговоров на серверах | El historial guardado en los servidores | Conversation history on our servers |
| `sd.stayh` | Останется на этом iPhone | Se queda en este iPhone | Stays on this iPhone |
| `sd.s1` | Модели речи и история — пока не удалишь приложение | Modelos de voz e historial, hasta que borres la app | Speech models and history — until you delete the app |
| `sd.when` | Удалим в течение | Lo borramos en un plazo de | We delete it within |
| `sd.term` | [срок — юрист] | [plazo — legal] | [period — legal] |
| `sd.subs` | Подписку отменяют в App Store: удаление аккаунта её не отменит. | La suscripción se cancela en el App Store: eliminar la cuenta no la cancela. | Subscriptions are cancelled in the App Store — deleting your account won’t cancel it. |
| `sd.btn` | Удалить аккаунт | Eliminar cuenta | Delete account |
| `sd.cancel` | Отмена | Cancelar | Cancel |

## Настройки → О приложении · `m34-set-about`

| Ключ | ru | es | en |
|---|---|---|---|
| `ab.ver` | Версия 1.0 (42) | Versión 1.0 (42) | Version 1.0 (42) |
| `ab.gh` | Модели речи | Modelos de voz | Speech models |
| `ab.mv` | 2026.11 | 2026.11 | 2026.11 |
| `ab.pp` | Политика конфиденциальности | Política de privacidad | Privacy Policy |
| `ab.tos` | Условия использования | Términos de uso | Terms of Use |
| `ab.lic` | Лицензии | Licencias | Licenses |
| `ab.mail` | Написать нам | Escríbenos | Contact us |
| `ab.made` | Сделано на Коста-Браве | Hecho en la Costa Brava | Made on the Costa Brava |
