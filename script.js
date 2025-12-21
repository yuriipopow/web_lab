const API_BASE = '/api/trees';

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
                            <button data-id="${tree.id}" class="delete-btn ml-3 px-4 py-2 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 transition duration-150 text-sm">Видалити</button>
                </div>
            `;
            treesList.insertAdjacentHTML('beforeend', treeCardHtml);
        });
    }

    calculateTotal(trees);

    // Attach delete handlers
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = btn.getAttribute('data-id');
            if (!id) return;
            const ok = confirm('Ви впевнені, що бажаєте видалити цю ялинку?');
            if (!ok) return;
            try {
                const resp = await fetch(`/api/trees/${encodeURIComponent(id)}`, { method: 'DELETE' });
                if (resp.ok) {
                    updateDisplay();
                } else {
                    const err = await resp.json().catch(()=>({ error: 'Delete failed' }));
                    alert(err.error || 'Не вдалося видалити запис.');
                }
            } catch (err) {
                alert('Помилка мережі при видаленні.');
            }
        });
    });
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
async function updateDisplay() {
    const resp = await fetch(API_BASE);
    const allTrees = await resp.json();
    const searchText = searchInput.value.toLowerCase().trim();
    const sortValue = sortSelect.value;

    const filteredTrees = allTrees.filter(tree => {
        const matchesManufacturer = tree.manufacturer_name.toLowerCase().includes(searchText);
        const matchesMaterial = tree.material.toLowerCase().includes(searchText);
        return matchesManufacturer || matchesMaterial;
    });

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
