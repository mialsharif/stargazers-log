const repoList = document.getElementById('repo-list');

fetch('events.json')
  .then((response) => {
    if (!response.ok) {
      throw new Error('Unable to load repository data.');
    }

    return response.json();
  })
  .then((repositories) => {
    if (!repositories.length) {
      repoList.innerHTML = '<li class="empty">No starred repositories to show yet.</li>';
      return;
    }

    repoList.innerHTML = repositories
      .map(
        (repository) => `
          <li class="repo-item">
            <a href="${repository.url}" target="_blank" rel="noreferrer">${repository.name}</a>
            <p>${repository.description}</p>
            <span class="meta">⭐ ${repository.owner} • ${new Date(repository.starredAt).toLocaleDateString()}</span>
          </li>
        `
      )
      .join('');
  })
  .catch((error) => {
    repoList.innerHTML = '<li class="empty">Unable to load starred repositories right now.</li>';
    console.error(error);
  });
