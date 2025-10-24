let items = [];
const shopping = document.getElementById('shopping');
const inputfield = document.getElementById('inputfield');
const listContainer = document.getElementById('listcontainer');
const addbtn = document.getElementById('addbtn');
const delbtn = document.getElementById('delbtn');
const savebtn = document.getElementById('savebtn');
const loadbtn = document.getElementById('loadbtn');
const clearListBtn = document.getElementById('clearbtn');
const fullclearbtn = document.getElementById('fullclearbtn');
const exportToJSONBtn = document.getElementById('exportToJSONBtn');
const jsonContainer = document.getElementById('exportJSONContainer');
const importFromJSONBtn = document.getElementById('importFromJSONBtn');
const cancelImportBtn = document.getElementById('cancelImportBtn');
const confirmImportBtn = document.getElementById('confirmImportBtn');
const itemCounter = document.getElementById('itemCounter');

function updateShoppingList() {
    listContainer.innerHTML = '';
    if (items.length === 0) {
        listContainer.innerHTML = '<p class="mt">Список пуст</p>';
        return;
    }
    const ul = document.createElement('ul');
    items.forEach(function(item, index) {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
    });
    listContainer.appendChild(ul);
}

function addItem() {
    const input = inputfield.value.trim();
    if (input !== '') {
        items.push(input);
        inputfield.value = '';
        updateCounter();
        updateShoppingList();
        inputfield.focus();
    }
    else {
        alert('Вы не ввели продукт!');
    }
}

function removeItem() {
    if (items.length > 0) {
        const removedItem = items.pop();
        updateCounter();
        updateShoppingList();
    }
    else {
        alert('Список пустой!');
    }
}

function ConvertToJSON() {
    const jsonStringified = JSON.stringify(items, null, 4);
    console.log('Строка JSON: ', jsonStringified);
    return jsonStringified;
}
function saveToJSON() {
    const jsonStringified = ConvertToJSON();
    localStorage.setItem('shoppingList', jsonStringified);
    localStorage.setItem('itemCounter', items.length.toString());
    alert('Сохранено в локальном хранилище!');
    console.log('Данные сохранены в локальном хранилище: ', jsonStringified);
}

function loadFromJSON() {
    const savedData = localStorage.getItem('shoppingList');
    if (savedData) {
        try {
            items = JSON.parse(savedData);
            updateShoppingList();
            console.log('Данные загружены из localStorage:', items);
        } catch (error) {
            console.error('Ошибка при загрузке данных:', error);
        }
    }
}

function clearList() {
    const Confirming = confirm('⚠ ВНИМАНИЕ!\n\nВы собираетесь удалить все товары из списка покупок. Это действие нельзя отменить.\n\nВы хотите продолжить?');
    if (!Confirming) {
        console.log('Очистка списка отменена пользователем');
        return;
    }
    else {
        items = [];
        localStorage.removeItem('shopping', 'itemCount');
        updateShoppingList();
        updateCounter();
        alert('✔ Список покупок очищен!');
        console.log('Очищен список покупок');
    }
}

function fullClear() {
    const Confirming = confirm('⚠ ВНИМАНИЕ!\n\nВы собираетесь очистить все локальное хранилище и список. Это действие нельзя отменить.\n\nВы хотите продолжить?');
    if (!Confirming) {
        console.log('Очистка хранилища отменена пользователем');
        return;
    }
    else {
        localStorage.clear();
        items = [];
        updateShoppingList();
        updateCounter();
        alert('Все данные из локального хранилища удалены!');
    }
}

function exportToJSON() {
    const jsonString = JSON.stringify(items, null, 4);
    jsonContainer.textContent = jsonString;
    console.log('Экспортирован JSON: ', jsonString);
}

importFromJSONBtn.addEventListener('click', function() {
    importSection.style.display = 'block';
    jsonInput.classList.remove('jsonInvis');
    confirmImportBtn.classList.remove('jsonInvis');
    cancelImportBtn.classList.remove('jsonInvis');
    jsonInput.focus();
});

cancelImportBtn.addEventListener('click', function() {
    importSection.style.display = 'none';
    jsonInput.value = '';
});

confirmImportBtn.addEventListener('click', function() {
    const jsonString = jsonInput.value.trim();
    if (jsonString) {
        try {
            const importedItems = JSON.parse(jsonString);
            if (Array.isArray(importedItems)) {
                items = importedItems;
                saveToJSON();
                updateShoppingList();
                importSection.style.display = 'none';
                jsonInput.value = '';
                alert('Данные успешно импортированы!');
            } else {
                alert('Ошибка: JSON должен содержать массив!');
            }
        } catch (error) {
            alert('Ошибка: Некорректный JSON формат!');
            console.error('Ошибка парсинга JSON:', error);
        }
    } else {
        alert('Пожалуйста, введите JSON строку!');
    }
});

addbtn.addEventListener('click', addItem);
delbtn.addEventListener('click', removeItem);
savebtn.addEventListener('click', saveToJSON);
clearListBtn.addEventListener('click', clearList);
fullclearbtn.addEventListener('click', fullClear);
exportToJSONBtn.addEventListener('click', exportToJSON);

function updateCounter() {
    itemCounter.textContent = items.length;
    localStorage.setItem('itemCount', items.length.toString());
    console.log('Счетчик обновлен: ', items.length);
}

function loadCounter() {
    const savedCount = localStorage.getItem('itemCount');
    if (savedCount) {
        itemCounter.textContent = savedCount;
    }
    updateCounter();
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, начало инициализации...');
    loadFromJSON();
    updateCounter();
    console.log('Инициализация завершена! Массив продуктов: ', items);
})

updateShoppingList();