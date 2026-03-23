# Elfsight Test Task (Rick and Morty API)

Тестовое задание для Elfsight — React-приложение с кастомизированной сборкой и развертыванием на GitHub Pages.

## Описание

SPA на React, построенное с использованием современных подходов:

Кастомизация webpack через react-app-rewired + customize-cra

Стилизация — styled-components

HTTP-запросы — axios

Выпадающие списки — react-select

Линтинг и форматирование — ESLint + Prettier

Деплой — GitHub Pages + gh-pages

## Требования
Node.js 14.x или выше

npm 6.x или выше

## Установка и запуск

```
git clone https://github.com/RaMIRiCH/elf-test.git

cd elfsight-test-task

npm install

npm start

Приложение будет доступно по адресу http://localhost:3000.
```

## Основные команды

npm start	    Запуск в режиме разработки
npm run build	Production-сборка в папку build
npm run deploy	Деплой на GitHub Pages
npm run lint	Проверка и автоисправление кода (ESLint + Prettier)

## Структура проекта

```
elfsight-test-task/
├── public/                    # Статические файлы
├── src/
│   ├── assets/                # Изображения и иконки
│   │   ├── genders/           # Иконки гендеров
│   │   ├── green-portal.png
│   │   └── widget-logo.png
│   ├── components/
│   │   ├── common/            # Переиспользуемые компоненты
│   │   │   ├── Loader.js
│   │   │   └── Text.js
│   │   ├── header/            # Компоненты шапки
│   │   │   ├── FilterBar.js   # Новая созданная функция фильтрации
│   │   │   ├── Header.js
│   │   │   └── Logo.js
│   │   ├── popup/             # Модальное окно
│   │   │   ├── Popup.js
│   │   │   ├── PopupEpisodes.js
│   │   │   ├── PopupHeader.js
│   │   │   ├── PopupInfo.js
│   │   │   └── PopupProvider.js
│   │   ├── providers/         # Провайдеры состояния
│   │   │   ├── DataProvider.js
│   │   │   └── AppState.js
│   │   ├── App.js
│   │   ├── Card.js
│   │   ├── ItemsGrid.js
│   │   ├── Pagination.js
│   │   └── index.js
│   ├── index.css              # Глобальные стили
│   └── index.js               # Точка входа
├── .babelrc                   # Babel конфигурация
├── .editorconfig              # Настройки редактора
├── .eslintrc.json             # Конфигурация ESLint
├── .prettierrc.json           # Настройки Prettier
├── config-overrides.js        # Переопределение webpack
└── package.json
```

## Исправления и доработки

Переход с default export на именованные экспорты

Добавление недостающих зависимостей в useEffect и useCallback

Замена инлайн-функций на мемоизированные колбэки

Унификация форматирования (отступы, импорты)

# Исправление функциональных ошибок

Корректная работа с URL (передача строки вместо объекта в new URL())

Исправление индексации в пагинации (кнопка "Last")

Устранение бесконечного лоадера в модальном окне

Блокировка скролла фона при открытом попапе

Закрытие попапа по клику на оверлей и клавише Escape

# Рефакторинг и архитектура

Вынос конфигураций (иконки, цвета) в статические объекты

Синхронизация состояния фильтров и пагинации с URL через useSearchParams

Динамическое построение API-запросов через утилиту buildApiURL

Создание компонента FilterBar с кастомными селектами, текстовыми полями, кнопками Apply и Reset

## Технологии

React 18	         Библиотека для интерфейсов
Styled Components	 CSS-in-JS стилизация
Axios	             HTTP-запросы
React Select	     Выпадающие списки
React App Rewired	 Модификация CRA-конфигурации
ESLint + Prettier	 Линтинг и форматирование
GitHub Pages	     Хостинг