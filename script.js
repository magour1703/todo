const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const themeToggle = document.getElementById('theme-toggle');
const THEME_KEY = 'todo-app-theme';
const DEFAULT_THEME = 'light';

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-theme', isDark);

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.textContent = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  }
}

function getStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function storeTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors in private mode.
  }
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
  applyTheme(nextTheme);
  storeTheme(nextTheme);
}

themeToggle?.addEventListener('click', toggleTheme);

function createTodoItem(text) {
  const listItem = document.createElement('li');
  listItem.className = 'todo-item';

  const label = document.createElement('p');
  label.className = 'todo-text';
  label.textContent = text;
  label.tabIndex = 0;
  label.setAttribute('role', 'button');
  label.setAttribute('aria-pressed', 'false');

  const toggleCompleted = () => {
    const completed = listItem.classList.toggle('completed');
    label.setAttribute('aria-pressed', String(completed));
  };

  label.addEventListener('click', toggleCompleted);
  label.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCompleted();
    }
  });

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.textContent = 'Delete';
  deleteButton.type = 'button';
  deleteButton.addEventListener('click', () => {
    listItem.remove();
    updateEmptyState();
  });

  listItem.append(label, deleteButton);
  return listItem;
}

function updateEmptyState() {
  const hasItems = todoList.children.length > 0;
  const existingEmpty = document.querySelector('.empty-state');

  if (!hasItems) {
    if (!existingEmpty) {
      const emptyMessage = document.createElement('p');
      emptyMessage.className = 'empty-state';
      emptyMessage.textContent = 'Your todo list is empty. Add something to get started.';
      todoList.append(emptyMessage);
    }
  } else if (existingEmpty) {
    existingEmpty.remove();
  }
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const todoText = todoInput.value.trim();

  if (!todoText) {
    return;
  }

  const todoItem = createTodoItem(todoText);
  todoList.append(todoItem);
  updateEmptyState();
  todoInput.value = '';
  todoInput.focus();
});

updateEmptyState();

const storedTheme = getStoredTheme();
applyTheme(storedTheme || DEFAULT_THEME);
