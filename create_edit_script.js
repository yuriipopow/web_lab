const STORAGE_KEY = 'artificialTreesData';

/**
 * Допоміжна функція для генерації простого унікального ID.
 * @returns {string} Унікальний рядок.
 */
function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
}

/**
 * Завантажує дані з localStorage.
 * @returns {Array<Object>} Масив об'єктів ялинок.
 */
function loadTrees() {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
        try {
            return JSON.parse(storedData);
        } catch (e) {
            console.error("Помилка парсингу даних з localStorage:", e);
            return [];
        }
    }
    return [];
}

/**
 * Зберігає масив ялинок у localStorage.
 * @param {Array<Object>} trees - Масив об'єктів ялинок для збереження.
 */
function saveTrees(trees) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trees));
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('treeForm');
    const pageTitle = document.getElementById('pageTitle');
    const formHeader = document.getElementById('formHeader');
    const submitButton = document.getElementById('submitButton');

    // Елементи модального вікна
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const closeModalButton = document.getElementById('closeModal');
    const modalActionButton = document.getElementById('modalAction');

    // Поля форми
    const manufacturerNameInput = document.getElementById('manufacturer_name');
    const heightCmInput = document.getElementById('height_cm');
    const priceUahInput = document.getElementById('price_uah');
    const materialSelect = document.getElementById('material');

    // Визначаємо режим роботи (Create чи Edit)
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get('mode') === 'edit' ? 'edit' : 'create';
    const itemId = urlParams.get('id');
    let currentItem = null;

    /**
     * Відображає стилізоване модальне вікно з повідомленням.
     */
    function showModal(title, message, actionText = 'OK', navigateUrl = null) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modalActionButton.textContent = actionText;
        
        // Встановлення дії кнопки
        modalActionButton.onclick = () => {
            hideModal();
            if (navigateUrl) {
                window.location.href = navigateUrl;
            }
        };

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    /**
     * Приховує модальне вікно.
     */
    function hideModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    // Слухачі для закриття модального вікна
    closeModalButton.addEventListener('click', hideModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });

    // Налаштування сторінки відповідно до режиму
    if (mode === 'edit' && itemId) {
        const trees = loadTrees();
        currentItem = trees.find(t => t.id === itemId);

        if (currentItem) {
            pageTitle.textContent = 'Редагування Ялинки';
            formHeader.textContent = `Редагування: ${currentItem.manufacturer_name}`;
            submitButton.textContent = 'Зберегти зміни';
            submitButton.classList.replace('bg-green-600', 'bg-blue-600');
            submitButton.classList.replace('hover:bg-green-700', 'hover:bg-blue-700');

            // Заповнення форми даними
            manufacturerNameInput.value = currentItem.manufacturer_name;
            heightCmInput.value = currentItem.height_cm;
            priceUahInput.value = currentItem.price_uah;
            materialSelect.value = currentItem.material;
        } else {
            showModal('Помилка', 'Елемент для редагування не знайдено.', 'На головну', 'index.html');
        }

    } else {
        pageTitle.textContent = 'Створення Ялинки';
        formHeader.textContent = 'Створити нову Ялинку';
    }


    /**
     * Обробка форми.
     */
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Збір та валідація даних
        const data = {
            manufacturer_name: manufacturerNameInput.value.trim(),
            height_cm: parseInt(heightCmInput.value),
            price_uah: parseFloat(priceUahInput.value),
            material: materialSelect.value
        };

        let validationError = '';

        if (data.manufacturer_name.length < 3) {
            validationError = 'Назва виробника має бути довшою за 3 символи.';
        } else if (data.height_cm < 50 || data.height_cm > 400) {
            validationError = 'Висота повинна бути в діапазоні від 50 до 400 см.';
        } else if (data.price_uah < 100 || isNaN(data.price_uah)) {
            validationError = 'Ціна повинна бути коректною і не менше 100 UAH.';
        } else if (data.material === "") {
             validationError = 'Будь ласка, оберіть матеріал виробництва.';
        }

        if (validationError) {
            showModal('Помилка Валідації', validationError);
            return;
        }

        // 2. Збереження даних
        let trees = loadTrees();
        const navigateUrl = 'index.html';

        if (mode === 'create') {
            const newTree = {
                id: generateUniqueId(),
                ...data
            };
            trees.push(newTree);
            saveTrees(trees);
            
            showModal('Успіх!', `Ялинку "${data.manufacturer_name}" успішно створено.`, 'Повернутися до списку', navigateUrl);
            form.reset();

        } else if (mode === 'edit' && currentItem) {
            // Знаходимо індекс елемента і оновлюємо його
            const index = trees.findIndex(t => t.id === currentItem.id);
            if (index !== -1) {
                trees[index] = { ...currentItem, ...data };
                saveTrees(trees);
                showModal('Успіх!', `Ялинку "${data.manufacturer_name}" успішно оновлено.`, 'Повернутися до списку', navigateUrl);
            } else {
                 showModal('Помилка', 'Не вдалося знайти елемент для оновлення.', 'OK');
            }
        }
    });
});
