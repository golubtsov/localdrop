# LocalDrop

Локальный web-uploader файлов на Bun + Elysia без frontend-фреймворка.

## Возможности

- загрузка нескольких файлов через web-страницу;
- QR-код с URL для открытия с телефона в локальной Wi-Fi сети;
- сохранение файлов в папку из `.env`;
- группировка файлов по отправителю;
- сохранение оригинальных имён файлов с суффиксами `(1)`, `(2)` при совпадении;
- ограничение размера файла;
- опциональное ограничение расширений;
- сборка в standalone binary для Linux и Windows.

## Локальная разработка

Установить зависимости:

```bash
bun install
```

Создать `.env` рядом с `package.json`:

```env
PORT=3000
HOST=0.0.0.0
PUBLIC_DIR=./public
UPLOAD_DIR=./uploads
SENDER_ENABLED=false
ALLOWED_EXTENSIONS=
MAX_FILE_SIZE_MB=100
```

Запуск в dev/watch-режиме:

```bash
bun run dev
```

Обычный запуск из исходников:

```bash
bun run start
```

Проверка TypeScript:

```bash
bun run typecheck
```

Список маршрутов:

```bash
bun run list:routes
```

## Конфиг

`PORT` - порт web-сервера.

`HOST` - адрес, на котором слушает сервер. Для доступа с телефона в Wi-Fi сети оставь:

```env
HOST=0.0.0.0
```

`PUBLIC_DIR` - папка со статикой. В dev обычно:

```env
PUBLIC_DIR=./public
```

`UPLOAD_DIR` - папка для загруженных файлов:

```env
UPLOAD_DIR=./uploads
```

`SENDER_ENABLED` - включает поле `От кого` и сохранение файлов по подпапкам отправителей:

```env
SENDER_ENABLED=true
```

Если флаг выключен:

```env
SENDER_ENABLED=false
```

поле `От кого` не отображается, sender не отправляется и файлы сохраняются прямо в `UPLOAD_DIR`.

Если путь относительный, то:

- в dev-режиме он считается от текущей папки запуска;
- в собранном binary он считается от папки, где лежит binary.

`ALLOWED_EXTENSIONS` - список разрешённых расширений через запятую:

```env
ALLOWED_EXTENSIONS=pdf,docx,png,jpg,jpeg,webp
```

Если переменной нет или она пустая:

```env
ALLOWED_EXTENSIONS=
```

то разрешены любые расширения.

`MAX_FILE_SIZE_MB` - максимальный размер одного файла в мегабайтах.

## Сборка

Сборка под Linux:

```bash
bun run build:linux
```

Результат:

```txt
dist/localdrop
```

Сборка под Windows:

```bash
bun run build:windows
```

Результат:

```txt
dist/localdrop.exe
```

Команда по умолчанию собирает Linux binary:

```bash
bun run build
```

## Запуск собранного приложения

### Linux

```bash
./dist/localdrop
```

Минимальная структура рядом с binary:

```txt
dist/
├─ localdrop
├─ public/
└─ .env                 # опционально
```

### Windows

Перенеси на Windows:

```txt
dist/
├─ localdrop.exe
├─ public/
└─ .env                 # опционально
```

Запуск:

```powershell
.\localdrop.exe
```

Если в `.env` указано:

```env
UPLOAD_DIR=./uploads
PUBLIC_DIR=./public
```

то папки будут искаться и создаваться рядом с `.exe`:

```txt
dist/
├─ localdrop.exe
├─ public/
└─ uploads/
```

## Как сохраняются файлы

Если включён флаг:

```env
SENDER_ENABLED=true
```

на странице есть поле `От кого`. Значение используется как подпапка внутри `UPLOAD_DIR`.

Например:

```txt
UPLOAD_DIR/
└─ николай/
   ├─ photo.webp
   └─ photo(1).webp
```

Если поле `От кого` пустое, файлы сохраняются в:

```txt
UPLOAD_DIR/unknown/
```

Если `SENDER_ENABLED=false`, поле не показывается, и файлы сохраняются прямо в:

```txt
UPLOAD_DIR/
```

## Маршруты

```txt
GET   /network
POST  /upload
```

Актуальный список можно посмотреть командой:

```bash
bun run list:routes
```
