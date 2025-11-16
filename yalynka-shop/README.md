# Ялинка Shop React App

Цей проект створено на базі [Create React App]. Розширено вимогами лабораторної роботи: додано сторінкову навігацію (React Router), компонентну структуру та каталог товарів.

## Архітектура

```
src/
	components/
		Header/ Footer/ Hero/
		ProductGrid/ ProductCard/
		ItemCard/        # картка для повного каталогу
		ui/
			PrimaryButton.jsx
			Select.jsx
	pages/
		Home.jsx         # Головна (Hero + хіти продажу)
		Catalog.jsx      # Повний список варіантів
	data/
		variants.js      # Масив товарів
	App.js             # Маршрутизація / корінь
```

## Маршрути

| Шлях         | Опис                              |
|--------------|-----------------------------------|
| `/`          | Головна (Hero + хіти + View more) |
| `/catalog`   | Каталог з фільтрами та пошуком    |
| `/item/:id`  | Сторінка окремої ялинки           |

## Встановлення залежностей

Перед стартом встановіть `react-router-dom` (додано у package.json):

```bash
npm install
# або якщо не додано
npm install react-router-dom
```

## Запуск

```bash
npm start
```

## Компоненти UI
- `PrimaryButton` – базова кнопка.
- `Select` – базовий селект для майбутніх фільтрів.

## Дані та стан
Товари зберігаються у контексті `ProductsContext` (файл `src/context/ProductsContext.jsx`) за допомогою `useState`. Доступ через хук `useProducts()`.

## Каталог
Рендер: `filtered.map(...)` → `ItemCard`. Фільтри: тип (живі / штучні), діапазон висоти, пошук по назві / матеріалу. Скидання фільтрів кнопкою "Скинути".

## Домовленості по стилю
- Використовуємо **функціональні компоненти** + хуки (`useState`, `useContext`).
- Списки рендеряться через `Array.map`.
- Роутинг реалізовано через `react-router-dom v6` (`Routes`, `Route`, `Link`, `NavLink`).
- Локальний стан сторінок (пошук / фільтри / view more) керується через `useState`.

## Реалізовані фічі
- View more на Home: показ додаткових товарів + пояснювальний блок.
- Каталог: пошук та комбіновані фільтри (тип, висота min/max).
- Item page: детальна інформація про товар за параметром `id`.
- Контекст: централізоване джерело даних для всіх сторінок.

## Подальші кроки
- Додати кошик (context + reducer).
- Оптимізувати зображення та lazy loading.
- Додати сортування (за ціною / висотою).
- Додати глобальну тему / SSR (за потреби).

---
Нижче – оригінальна документація CRA для довідки.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
