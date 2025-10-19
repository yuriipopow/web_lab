const STORAGE_KEY = 'artificialTreesData';

// Початкові дані з унікальними ID, використовуються, якщо localStorage порожній
const initialTreesData = [
    { id: 't1', manufacturer_name: "ЄвроЯлинка", height_cm: 180, price_uah: 2500.50, material: "ПВХ" },
    { id: 't2', manufacturer_name: "Княжий Двір", height_cm: 210, price_uah: 5800.00, material: "Литий поліетилен" },
    { id: 't3', manufacturer_name: "Смерека", height_cm: 150, price_uah: 1250.00, material: "ПВХ" },
    { id: 't4', manufacturer_name: "Зимовий Сон", height_cm: 120, price_uah: 999.99, material: "Мішура" },
    { id: 't5', manufacturer_name: "Королівська", height_cm: 250, price_uah: 15000.00, material: "Литий поліетилен" },
    { id: 't6', manufacturer_name: "Витончена", height_cm: 180, price_uah: 3200.00, material: "Литий поліетилен" },
    { id: 't7', manufacturer_name: "Пухнаста", height_cm: 160, price_uah: 1850.75, material: "ПВХ" },
];

/**
 * Завантажує дані з localStorage або ініціалізує їх.
 * @returns {Array<Object>} Масив об'єктів ялинок.
 */
function loadTrees() {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
        try {
            return JSON.parse(storedData);
        } catch (e) {
            console.error("Помилка парсингу даних з localStorage:", e);
            return initialTreesData;
        }
    }
    // Ініціалізуємо localStorage початковими даними при першому запуску
    saveTrees(initialTreesData);
    return initialTreesData;
}

/**
 * Зберігає масив ялинок у localStorage.
 * @param {Array<Object>} trees - Масив об'єктів ялинок для збереження.
 */
function saveTrees(trees) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trees));
}

let currentTrees = [];

// Отримання посилань на елементи DOM
const treesList = document.querySelector('#treesList');
const searchInput = document.querySelector('#searchInput');
const sortSelect = document.querySelector('#sortSelect');
const totalCountDisplay = document.querySelector('#totalCount');

/**
 * Рендерить список ялинок у DOM та оновлює загальну суму.
 * Використовує JS Array reduce().
 * @param {Array<Object>} trees - Масив об'єктів ялинок для відображення.
 */
function renderTrees(trees) {
    treesList.innerHTML = '';

    if (trees.length === 0) {
        treesList.innerHTML = '<p class="text-center text-gray-500 p-4 bg-yellow-50 rounded-lg">За вашим запитом ялинок не знайдено.</p>';
    } else {
        trees.forEach(tree => {
            const treeCardHtml = `
                <div class="p-4 border rounded-lg shadow-md hover:shadow-lg transition duration-200 bg-white flex justify-between items-center">
                    <div>
                        <h3 class="text-xl font-semibold text-green-700">${tree.manufacturer_name}</h3>
                        <div class="mt-2 text-sm text-gray-600 space-y-1">
                            <p><strong>Висота:</strong> ${tree.height_cm} см</p>
                            <p><strong>Матеріал:</strong> ${tree.material}</p>
                            <p class="text-lg font-bold text-red-600"><strong>Ціна:</strong> ${tree.price_uah.toFixed(2)} UAH</p>
                        </div>
                    </div>
                    <!-- Додана кнопка редагування -->
                    <a href="create_edit_tree.html?mode=edit&id=${tree.id}"
                       class="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition duration-150 text-sm">
                       Редагувати
                    </a>
                </div>
            `;
            treesList.insertAdjacentHTML('beforeend', treeCardHtml);
        });
    }

    calculateTotal(trees);
}

/**
 * Підраховує та відображає загальну вартість поточного списку ялинок.
 * @param {Array<Object>} trees - Масив об'єктів ялинок.
 */
function calculateTotal(trees) {
    const total = trees.reduce((accumulator, tree) => accumulator + tree.price_uah, 0);
    totalCountDisplay.textContent = `Загальна вартість відображених ялинок: ${total.toFixed(2)} UAH. (Кількість: ${trees.length})`;
}


/**
 * Фільтрує та сортує дані на основі поточних значень полів пошуку та сортування.
 */
function updateDisplay() {
    const allTrees = loadTrees(); // Завантажуємо актуальні дані
    const searchText = searchInput.value.toLowerCase().trim();
    const sortValue = sortSelect.value;

    // 1. Фільтрація (Search option)
    const filteredTrees = allTrees.filter(tree => {
        const matchesManufacturer = tree.manufacturer_name.toLowerCase().includes(searchText);
        const matchesMaterial = tree.material.toLowerCase().includes(searchText);
        return matchesManufacturer || matchesMaterial;
    });

    // 2. Сортування (Sort option)
    let sortedTrees = [...filteredTrees];

    if (sortValue !== 'default') {
        sortedTrees.sort((a, b) => {
            if (sortValue === 'price_asc') return a.price_uah - b.price_uah;
            if (sortValue === 'price_desc') return b.price_uah - a.price_uah;
            if (sortValue === 'height_asc') return a.height_cm - b.height_cm;
            if (sortValue === 'height_desc') return b.height_cm - a.height_cm;
            return 0;
        });
    }

    currentTrees = sortedTrees;
    renderTrees(currentTrees);
}

// Ініціалізація та додавання слухачів подій
searchInput.addEventListener('input', updateDisplay);
sortSelect.addEventListener('change', updateDisplay);

window.onload = () => {
    updateDisplay();
};
