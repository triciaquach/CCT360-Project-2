const saved = new Set(
  JSON.parse(localStorage.getItem('ghibliSaved') || '[]')
);

const ratings = JSON.parse(
  localStorage.getItem('ghibliRatings') || '{}'
);

const themeToggle = document.querySelector('#themeToggle');

function applyTheme(theme) {
  document.documentElement.dataset.bsTheme = theme;

  themeToggle.textContent = theme === 'dark'
      ? 'Light mode'
      : 'Dark mode';

  themeToggle.setAttribute(
      'aria-pressed',
      String(theme === 'dark')
  );

  localStorage.setItem('ghibliTheme', theme);
}

applyTheme(localStorage.getItem('ghibliTheme') || 'light');

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.dataset.bsTheme;

  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

function updateSaved() {
  document.querySelector('#savedCount').textContent = saved.size;

  document.querySelectorAll('[data-save]').forEach(button => {
      const active = saved.has(button.dataset.save);

      button.textContent = active ? 'Saved' : 'Save';

      button.classList.toggle('saved', active);

      button.setAttribute('aria-pressed', String(active));
  });

  localStorage.setItem(
      'ghibliSaved',
      JSON.stringify([...saved])
  );
}

function updateRatings() {
  document.querySelectorAll('.star-rating').forEach(group => {
      const id = group.dataset.film;
      const rating = ratings[id] || 0;

      group.querySelectorAll('.star').forEach(star => {
          const value = Number(star.dataset.rating);

          star.classList.toggle('active', value <= rating);

          star.textContent = value <= rating ? '★' : '☆';

          star.setAttribute(
              'aria-pressed',
              String(value === rating)
          );
      });

      const ratingText = group.querySelector('.rating-text');

      ratingText.textContent = rating
          ? `${rating}/5 stars`
          : 'Rate this film';
  });

  localStorage.setItem(
      'ghibliRatings',
      JSON.stringify(ratings)
  );
}

function renderFilms() {
  const grid = document.querySelector('#filmGrid');

  if (!grid) return;

  grid.innerHTML = films.map(film => `
      <article class="card film-card">

          <img src="${film.image}"
               alt="Poster for ${film.title}">

          <div class="card-body">

              <h3>${film.title}</h3>

              <p>${film.category} · ${film.year}</p>

              <p>${film.description}</p>

              <div class="card-actions">

                  <div class="star-rating"
                       data-film="${film.id}"
                       role="group"
                       aria-label="Rate ${film.title}">

                      <div class="stars">

                          <button class="star"
                                  data-rating="1"
                                  aria-label="1 star"
                                  aria-pressed="false">☆</button>

                          <button class="star"
                                  data-rating="2"
                                  aria-label="2 stars"
                                  aria-pressed="false">☆</button>

                          <button class="star"
                                  data-rating="3"
                                  aria-label="3 stars"
                                  aria-pressed="false">☆</button>

                          <button class="star"
                                  data-rating="4"
                                  aria-label="4 stars"
                                  aria-pressed="false">☆</button>

                          <button class="star"
                                  data-rating="5"
                                  aria-label="5 stars"
                                  aria-pressed="false">☆</button>

                      </div>

                      <span class="rating-text" aria-live="polite">
                          Rate this film
                      </span>

                  </div>

                  <button
                      class="btn-solid theme-primary"
                      data-save="${film.id}"
                      aria-pressed="false"
                      aria-label="Save ${film.title}">
                      Save
                  </button>

              </div>

          </div>

      </article>
  `).join('');

  grid.addEventListener('click', event => {

      const star = event.target.closest('.star');

      if (star) {
          const group = star.closest('.star-rating');
          const id = group.dataset.film;
          const value = Number(star.dataset.rating);

          if (ratings[id] === value) {
              delete ratings[id];
          } else {
              ratings[id] = value;
          }

          updateRatings();
          return;
      }

      const button = event.target.closest('[data-save]');

      if (!button) return;

      const id = button.dataset.save;

      if (saved.has(id)) {
          saved.delete(id);
      } else {
          saved.add(id);
      }

      updateSaved();
  });
}

function renderDetail() {
  const button = document.querySelector('#readMore');
  const extra = document.querySelector('#extra');

  if (!button || !extra) return;

  button.addEventListener('click', () => {
      extra.hidden = !extra.hidden;

      button.textContent = extra.hidden
          ? 'Read more'
          : 'Show less';

      button.setAttribute(
          'aria-expanded',
          String(!extra.hidden)
      );
  });
}

renderFilms();
renderDetail();
updateSaved();
updateRatings();

const menu = document.querySelector('#menu');
const menuOpen = document.querySelector('#menuOpen');
const menuClose = document.querySelector('#menuClose');

menuOpen.addEventListener('click', () => {
  menu.showModal();
});

menuClose.addEventListener('click', () => {
  menu.close();
});

const message = document.querySelector('#message');

if (message) {
  message.addEventListener('input', () => {
      document.querySelector('#counter').textContent =
          `${message.value.length} / 500 characters`;
  });

  document.querySelector('#contactForm').addEventListener('submit', event => {
      event.preventDefault();

      document.querySelector('#formStatus').textContent =
          'Thank you! This is a demonstration; no message was sent.';
  });
}
