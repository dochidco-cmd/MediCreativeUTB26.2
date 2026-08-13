/* ============================================================
   BATU KUNCI — view.js
   Read-only. Dipakai CUMA sama view.html. File ini gapunya
   fungsi login/upload/edit apapun — sengaja dipisah biar Mode
   View gapernah kebawa kode admin sama sekali, walau di-inspect
   browser sekalipun.
   ============================================================ */

let viewExpandedId = null;

function renderViewHome() {
  const list = document.getElementById('view-project-list');
  const active = PROJECTS.filter(p => p.status !== 'selesai');

  if (active.length === 0) {
    list.innerHTML = `<div class="empty-state"><p>Belum ada project aktif.</p></div>`;
    return;
  }

  list.innerHTML = active.map(p => {
    const names = p.assignedTo.map(id => findUser(id)?.name).filter(Boolean);
    const isExpanded = viewExpandedId === p.id;
    const labels = { belum: 'Belum Mulai', proses: 'Proses', selesai: 'Selesai' };

    let detail = '';
    if (isExpanded) {
      const asetHtml = p.aset.length === 0
        ? `<div class="aset-empty">Belum ada aset.</div>`
        : p.aset.map(a => {
            const url = driveEmbedUrl(a.link);
            return `<div class="aset-preview">
              <div class="aset-preview-label">${esc(a.label || 'Aset')}</div>
              ${url ? `<iframe src="${url}" loading="lazy"></iframe>` : ''}
            </div>`;
          }).join('');
      detail = `<div class="project-detail" onclick="event.stopPropagation()">
        <div class="project-brief">${esc(p.brief || '')}</div>
        ${asetHtml}
      </div>`;
    }

    return `<div class="project-card" onclick="toggleViewExpand('${p.id}')">
      <div class="project-card-top">
        <div>
          <p class="project-name">${esc(p.nama)}</p>
          <div class="project-meta">
            <span class="pill pill-${p.status}">${labels[p.status]}</span>
            <span class="deadline-tag">${formatTanggal(p.deadline)}</span>
          </div>
        </div>
        <div class="avatars">${names.slice(0, 3).map(n => `<div class="avatar">${initials(n)}</div>`).join('')}</div>
      </div>
      <div class="assignee-names">${names.join(', ')}</div>
      ${detail}
    </div>`;
  }).join('');
}

function toggleViewExpand(id) {
  viewExpandedId = viewExpandedId === id ? null : id;
  renderViewHome();
}

function renderViewGallery() {
  const grid = document.getElementById('view-gallery-grid');
  if (GALLERY.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><p>Gallery masih kosong.</p></div>`;
    return;
  }
  grid.innerHTML = GALLERY.map(g => {
    const url = driveEmbedUrl(g.link);
    return `<div class="gallery-item">
      ${url ? `<iframe src="${url}" loading="lazy"></iframe>` : ''}
      <div class="gallery-item-label">${esc(g.label)}</div>
    </div>`;
  }).join('');
}

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s || '';
  return d.innerHTML;
}

renderViewHome();
renderViewGallery();
