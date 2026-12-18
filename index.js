const items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const storageKey = "tasks";
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
	try {
		const savedTasks = localStorage.getItem(storageKey);

		if (savedTasks) {
			const parsedTasks = JSON.parse(savedTasks);
			if (Array.isArray(parsedTasks)) {
				return parsedTasks;
			}
		}
	} catch {
		return items;
	}

	return items;
}

function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	let currentText = item;
	textElement.textContent = currentText;

	deleteButton.addEventListener("click", function () {
		clone.remove();
		syncTasks();
	});

	duplicateButton.addEventListener("click", function () {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);

		listElement.prepend(newItem);
		syncTasks();
	});

	editButton.addEventListener("click", function () {
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("keydown", function (evt) {
		if (evt.key === "Enter") {
			evt.preventDefault();
			textElement.blur();
		}
	});

	textElement.addEventListener("blur", function () {
		textElement.setAttribute("contenteditable", "false");

		const editedText = textElement.textContent.trim();

		if (!editedText) {
			textElement.textContent = currentText;
		} else {
			currentText = editedText;
			textElement.textContent = currentText;
		}

		syncTasks();
	});

	return clone;
}

function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemsNamesElements.forEach(function (itemElement) {
		tasks.push(itemElement.textContent);
	});

	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function syncTasks() {
	saveTasks(getTasksFromDOM());
}

formElement.addEventListener("submit", function (evt) {
	evt.preventDefault();

	const itemText = inputElement.value.trim();

	if (!itemText) {
		return;
	}

	const newItem = createItem(itemText);
	listElement.prepend(newItem);

	syncTasks();

	inputElement.value = "";
});

loadTasks().forEach(function (item) {
	const newItem = createItem(item);
	listElement.append(newItem);
});
