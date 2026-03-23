const searchInput = document.querySelector('[data-nav-search]');
const searchableNavItems = [...document.querySelectorAll('[data-search-text]')];

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase();

    searchableNavItems.forEach((item) => {
      const text = (item.dataset.searchText || '').toLowerCase();
      const shouldShow = text.includes(query);
      item.style.display = shouldShow ? '' : 'none';
    });
  });
}
