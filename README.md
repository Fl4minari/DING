# DING — версия с анимационным каркасом

## Запуск
1. Распакуйте архив целиком.
2. Откройте папку `DING_rebuild` в Visual Studio Code.
3. Запустите `index.html` через Live Server.
4. Для анимаций нужен интернет: GSAP и ScrollTrigger загружаются с CDN.

## Что уже добавлено
- Анимационный цикл трёх Hero-карточек: переворот, пауза на лицевой стороне и смена позиций.
- Поддержка коротких игровых видео внутри лицевой стороны карточек.
- Перемещение маскота влево и переключение между SVG-состояниями.
- Мягкое появление текстов при прокрутке.
- CRT-вспышка перед появлением блока с графикой.
- Появление и веерное раскрытие стопки карточек.
- Появление карточек редкостей и акцент на центральной карточке.
- Появление/увеличение карточки в секции игры.
- Сохранено исходное полотно и пропорции 1920 × 9259, соответствующие переданному мобильному фрейму 424 × 2048.

## Как добавить игровые видео
В `assets/videos/` положите три ролика и назовите их:
- `game-01.mp4`
- `game-02.mp4`
- `game-03.mp4`

Файлы уже прописаны в `index.html` в атрибутах `data-video-src`. Видео без звука, с повтором, запускается при раскрытии карточки. Можно использовать MP4 или WebM — при смене расширения измените путь в `data-video-src`.

## Что пока оставлено как слот под финальные материалы
- Hero-карточки используют текущие SVG как временные лицевые/обратные стороны. Новые три PNG-карточки нужно будет подключить отдельно после того, как они будут экспортированы по одной, а не общим изображением.
- Видеофайлы маскота не лежали внутри `DING_rebuild5.zip`; сейчас переключение состояния работает на `Defaultding.svg` и `Arrowsding.svg`. Когда будут доступны WebM, заменим эти два изображения на видео-слои.
- Текущий SVG `block1.svg` остаётся заглушкой для блока «Как часто ты играешь?». Сам блок с вариантами ответа отсутствовал в исходном HTML, поэтому его нельзя было восстановить без новых ассетов/точного макета.
- Увеличение карточки игры сейчас подготовлено на существующем блоке-заглушке. Точное совмещение с карточкой Ведьмака и перенос аватара/ника требуют финальной разметки самой карточки и комментария, которых в исходном HTML не было.

## Адаптивность
Сохранён fluid-масштаб исходной композиции. Пропорции исходного десктопного фрейма 1920 × 9259 совпадают с мобильным фреймом 424 × 2048, поэтому базовая композиция масштабируется без отдельной перестройки. После подстановки финальных изображений и видео нужно проверить мелкие тексты и касания на реальных ширинах.

## Важное
Не перемещайте `index.html`, `styles.css`, `scripts.js` отдельно от папки `assets`.


## Замена изображений и видео

### Видео в трёх карточках Hero
1. Создай папку `assets/videos` (если её нет).
2. Положи туда три коротких ролика и назови их `game-01.mp4`, `game-02.mp4`, `game-03.mp4`.
3. Если хочешь другие имена, измени `data-video-src` у трёх тегов `<video>` в `index.html`.
4. Ролики должны быть без звука или воспроизводиться без звука; желательно MP4 (H.264) или WebM.

### Своя анимация маскота
Положи два WEBM в `assets/videos`: `mascot-default.webm` и `mascot-arrows.webm`. Пути уже прописаны в `data-video-src` в `index.html`. SVG останутся постерами/запасным вариантом. Для прозрачности WEBM нужен экспорт с альфа-каналом; обычный чёрный фон не станет прозрачным автоматически.

### Важное про анимации
Переезды секций привязаны к прокрутке через GSAP ScrollTrigger. Поэтому для точной финальной подгонки расстояний и точек остановки нужно сравнить страницу с обновлённым макетом. На мобильных расстояния и масштаб могут потребовать отдельной настройки.


## Revision 3 changes
- Hero carousel animation restored to the smoother previous sequence (cards move between positions rather than snapping).
- During the cat transition, page text is not animated; only the mascot moves from right to left and stays there.
- Transitions in sections 4–5 start later and run over a longer scroll distance.
- Rarity cards now flip on click. Their initial reverse side uses `assets/heroblockcardside.svg`; replace the three front image paths in `index.html` (`cardpurple.svg`, `cardgold.svg`, `bluecard2.svg`) with your own images when ready.
- No automatic scale-up animation is applied to the game card. Animations in the final sections are left untouched.


## Как заменить изображения и видео

Все изображения лежат в папке `assets`. Самый простой способ — заменить файл своим, сохранив прежнее имя и расширение. Если расширение другое, поменяй путь `src` у соответствующего элемента в `index.html`.

### Видео

Создай папку `assets/videos`, если её нет.

- Главный кот на втором экране: положи видео в `assets/videos/mascot-default.webm`. В `index.html` у видео `.mascot-motion-default` уже прописан этот путь. Видео должно быть без звука (`muted`) и желательно с прозрачностью (WebM VP9 с alpha), иначе прямоугольный фон ролика будет виден.
- Кот в самом низу сайта: положи отдельное видео в `assets/videos/footer-mascot.webm`. Путь уже прописан у `.footer-mascot-video`.
- Ролики в трёх карточках первого экрана: `assets/videos/game-01.mp4`, `assets/videos/game-02.mp4`, `assets/videos/game-03.mp4`. Можно использовать MP4 или WebM — если меняешь формат, поменяй расширение в `data-video-src` в `index.html`.

Если видео не загрузится, для основного и нижнего кота останется SVG-картинка-запасной вариант.

### Изображения и блоки

- Логотип в шапке — `assets/DINGlogo.svg`.
- Обложки карточек первого экрана — `assets/heroblockcardside.svg` (боковые) и `assets/heroblockcardmain.svg` (центральная).
- Кот-запасной вариант — `assets/Defaultding.svg`; дополнительная SVG-поза — `assets/Arrowsding.svg`.
- Иллюстрации блоков 3, 4 и следующих секций — `assets/block1.svg`, `assets/block2.svg`, `assets/block3.svg`.
- Три карточки-стопки и лицевые стороны карточек редкостей — `assets/bluecard2.svg`, `assets/cardpurple.svg`, `assets/cardgold.svg`.
- Форма подвала — `assets/footer.svg`.

Чтобы заменить картинку блока, сохрани её под тем же именем и в том же формате. Если это PNG/JPG, открой `index.html`, найди нужный `src="assets/имя-файла.svg"` и замени расширение на `.png` или `.jpg`. Для сохранения пропорций используй изображения с близким соотношением сторон к исходному.


## Revision 7 — scroll timing refinement
- Mascot movement uses a smoother eased interpolation and a longer scrub catch-up.
- The third-to-fourth section transition begins when the incoming section reaches just below the viewport midpoint; the left exit is slower.
- The right-hand card stack enters later within that transition, and its fan-out begins earlier relative to the fourth section.
- Vertical gaps between the main content sections were increased slightly and kept consistent; canvas height was adjusted to preserve the footer.
