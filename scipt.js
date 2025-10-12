// Дані для роботи, що відповідають класу ArtificialTree
const initialTreesData = [
    { manufacturer_name: "ЄвроЯлинка", height_cm: 180, price_uah: 2500.50, material: "ПВХ" },
    { manufacturer_name: "Княжий Двір", height_cm: 210, price_uah: 5800.00, material: "Литий поліетилен" },
    { manufacturer_name: "Смерека", height_cm: 150, price_uah: 1250.00, material: "ПВХ" },
    { manufacturer_name: "Зимовий Сон", height_cm: 120, price_uah: 999.99, material: "Мішура" },
    { manufacturer_name: "Королівська", height_cm: 250, price_uah: 15000.00, material: "Литий поліетилен" },
    { manufacturer_name: "Витончена", height_cm: 180, price_uah: 3200.00, material: "Литий поліетилен" },
    { manufacturer_name: "Пухнаста", height_cm: 160, price_uah: 1850.75, material: "ПВХ" },
];

let currentTrees = [...initialTreesData];

// Отримання посилань на елементи DOM
const treesList = document.querySelector('#treesList');
const searchInput = document.querySelector('#searchInput');
const sortSelect = document.querySelector('#sortSelect');
const totalCountDisplay = document.querySelector('#totalCount');

/**
 * Рендерить список ялинок у DOM та оновлює загальну суму.
 * @param {Array<Object>} trees - Масив об'єктів ялинок для відображення.
 */
function renderTrees(trees) {
    // 1. Очистити список
    treesList.innerHTML = '';

    // 2. Створення HTML для кожної ялинки
    if (trees.length === 0) {
        treesList.innerHTML = '<p class="text-center text-gray-500 p-4 bg-yellow-50 rounded-lg">За вашим запитом ялинок не знайдено.</p>';
    } else {
        // Використовуємо .forEach для рендерингу
        trees.forEach(tree => {
            const treeCardHtml = `
                <div class="p-4 border rounded-lg shadow-md hover:shadow-lg transition duration-200 bg-white">
                    <h3 class="text-xl font-semibold text-green-700">${tree.manufacturer_name}</h3>
                    <div class="mt-2 text-sm text-gray-600 space-y-1">
                        <p><strong>Висота:</strong> ${tree.height_cm} см</p>
                        <p><strong>Матеріал:</strong> ${tree.material}</p>
                        <p class="text-lg font-bold text-red-600"><strong>Ціна:</strong> ${tree.price_uah.toFixed(2)} UAH</p>
                    </div>
                </div>
            `;
            treesList.insertAdjacentHTML('beforeend', treeCardHtml);
        });
    }

    // 3. Оновлення загальної суми
    calculateTotal(trees);
}

/**
 * Підраховує та відображає загальну вартість поточного списку ялинок.
 * Використовує JS Array reduce().
 * @param {Array<Object>} trees - Масив об'єктів ялинок.
 */
function calculateTotal(trees) {
    // Підрахунок загальної суми цін (total price)
    const total = trees.reduce((accumulator, tree) => accumulator + tree.price_uah, 0);

    totalCountDisplay.textContent = `Загальна вартість відображених ялинок: ${total.toFixed(2)} UAH. (Кількість: ${trees.length})`;
}


/**
 * Фільтрує та сортує дані на основі поточних значень полів пошуку та сортування.
 * Використовує JS Array filter() та sort().
 */
function updateDisplay() {
    const searchText = searchInput.value.toLowerCase().trim();
    const sortValue = sortSelect.value;

    // 1. Фільтрація (Search option)
    const filteredTrees = initialTreesData.filter(tree => {
        // Пошук за назвою виробника або матеріалом
        const matchesManufacturer = tree.manufacturer_name.toLowerCase().includes(searchText);
        const matchesMaterial = tree.material.toLowerCase().includes(searchText);
        return matchesManufacturer || matchesMaterial;
    });

    // 2. Сортування (Sort option)
    let sortedTrees = [...filteredTrees]; // Створюємо копію для сортування

    if (sortValue !== 'default') {
        sortedTrees.sort((a, b) => {
            if (sortValue === 'price_asc') {
                return a.price_uah - b.price_uah;
            }
            if (sortValue === 'price_desc') {
                return b.price_uah - a.price_uah;
            }
            if (sortValue === 'height_asc') {
                return a.height_cm - b.height_cm;
            }
            if (sortValue === 'height_desc') {
                return b.height_cm - a.height_cm;
            }
            return 0;
        });
    }

    // 3. Відображення
    currentTrees = sortedTrees; // Оновлюємо поточні дані
    renderTrees(currentTrees);
}

// Ініціалізація та додавання слухачів подій

// 1. Додавання слухача для пошуку
searchInput.addEventListener('input', updateDisplay);

// 2. Додавання слухача для сортування
sortSelect.addEventListener('change', updateDisplay);

// 3. Початкове відображення даних при завантаженні сторінки
window.onload = () => {
    updateDisplay();
};