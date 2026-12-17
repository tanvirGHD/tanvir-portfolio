'use client';
import { useEffect, useState } from 'react';
import { readLocalImage } from '@/lib/localImages';
import { parseBlocks } from '@/lib/blog';
import {
  FiBarChart2, FiBriefcase, FiCode, FiFolder, FiBookOpen, FiHome,
  FiLayers, FiLogOut, FiMail, FiPlus, FiSettings, FiTrash2,
  FiUser, FiEdit3, FiCheck, FiX, FiUpload, FiFileText, FiLink,
  FiArrowUp, FiArrowDown, FiAlertTriangle
} from 'react-icons/fi';

// Squarespace-style CMS: every section's items can be added, edited,
// reordered and deleted; every homepage section can also carry extra
// content blocks (heading / paragraph / button / image / list) that
// are added, reordered and deleted the same way. Blog posts have a
// block body with draft/published status. EVERY delete — item, block,
// blog post, resume file — asks for confirmation in a popup first.
// The Analytics tab shows privacy-first visitor statistics.

const F = {
  profile: ['name','role','headline','intro','about','location','phone','email','github','linkedin','facebook','photo','resume'],
  skills: ['name','group','order'],
  projects: ['title','category','description','tags','image','link','github','frontend','backend','live','order'],
  experience: ['title','company','period','description','order'],
  education: ['title','company','period','description','level','order'],
  extracurricular: ['title','organization','period','description','order'],
  services: ['title','description','order'],
  achievements: ['title','description','image','order'],
  blog: ['title','slug','excerpt','category','tags','cover','status','order'],
  messages: ['name','email','message']
};

const META = {
  profile: ['Profile', FiUser], skills: ['Skills', FiCode], projects: ['Projects', FiFolder],
  experience: ['Experience', FiBriefcase], education: ['Education', FiBookOpen], extracurricular: ['Activities', FiUser],
  services: ['Services', FiLayers], achievements: ['Achievements', FiHome], blog: ['Blog', FiEdit3],
  messages: ['Messages', FiMail], analytics: ['Analytics', FiBarChart2]
};

const SECTIONS = ['overview','projects','skills','services','experience','about','blog','contact'];
const SECTION_FOR_TYPE = {
  profile: 'overview', projects: 'projects', skills: 'skills', services: 'services',
  experience: 'experience', education: 'experience', extracurricular: 'about',
  achievements: 'about', blog: 'blog'
};
const BLOCK_KINDS = ['heading','paragraph','button','image','list'];

const slugify = value => String(value || '').toLowerCase().normalize('NFKD')
  .replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Items are stored as plain strings; a blog body travels as JSON.
const serialize = item => {
  const { id, ...data } = item;
  if (Array.isArray(data.blocks)) data.blocks = JSON.stringify(data.blocks);
  return data;
};

function BlockFields({ block, onChange }) {
  const set = (field, value) => onChange({ ...block, [field]: value });
  return (
    <div className="admin-block-fields">
      <label><span>Block type</span>
        <select value={block.kind || 'paragraph'} onChange={e => set('kind', e.target.value)}>
          {BLOCK_KINDS.map(kind => <option key={kind} value={kind}>{kind}</option>)}
        </select>
      </label>
      {(block.kind === 'heading') && (
        <label className="wide"><span>Heading text</span>
          <input value={block.text || ''} onChange={e => set('text', e.target.value)} placeholder="Section heading" />
        </label>
      )}
      {(block.kind === 'paragraph' || !block.kind) && (
        <label className="wide"><span>Paragraph text</span>
          <textarea rows="4" value={block.text || ''} onChange={e => set('text', e.target.value)} placeholder="Write the paragraph…" />
        </label>
      )}
      {block.kind === 'button' && (<>
        <label><span>Button label</span>
          <input value={block.label || ''} onChange={e => set('label', e.target.value)} placeholder="Get in touch" />
        </label>
        <label><span>Button link (https://, /path or #section)</span>
          <input value={block.href || ''} onChange={e => set('href', e.target.value)} placeholder="/#contact" />
        </label>
      </>)}
      {block.kind === 'image' && (<>
        <label className="wide"><span>Image URL</span>
          <input type="url" value={block.image || ''} onChange={e => set('image', e.target.value)} placeholder="https://…/image.jpg" />
        </label>
        <label className="wide"><span>Caption / alt text</span>
          <input value={block.text || ''} onChange={e => set('text', e.target.value)} placeholder="What the image shows" />
        </label>
        {block.image && <div className="admin-image-preview wide"><img src={block.image} alt="Block preview" /></div>}
      </>)}
      {block.kind === 'list' && (
        <label className="wide"><span>List items (one per line)</span>
          <textarea rows="4" value={block.items || ''} onChange={e => set('items', e.target.value)} placeholder={'First point\nSecond point'} />
        </label>
      )}
    </div>
  );
}

// Block list editor used for a blog post's body.
function BodyBlocks({ blocks, setBlocks, requestConfirm }) {
  const move = (index, dir) => {
    const next = [...blocks];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setBlocks(next);
  };
  return (
    <div className="admin-blocks">
      <div className="admin-blocks-head">
        <b>Post body blocks</b>
        <span>Add heading, paragraph, button, image or list blocks. Reorder with ↑ ↓.</span>
      </div>
      {blocks.map((block, i) => (
        <div key={i} className="admin-block">
          <div className="admin-block-bar">
            <span className="mono">{String(i + 1).padStart(2, '0')} · {block.kind || 'paragraph'}</span>
            <span className="admin-block-tools">
              <button type="button" className="admin-icon-button" disabled={i === 0}
                onClick={() => move(i, -1)} aria-label="Move block up"><FiArrowUp /></button>
              <button type="button" className="admin-icon-button" disabled={i === blocks.length - 1}
                onClick={() => move(i, 1)} aria-label="Move block down"><FiArrowDown /></button>
              <button type="button" className="admin-icon-button danger" aria-label="Delete block"
                onClick={() => requestConfirm({
                  title: 'Delete this block?',
                  message: `The ${block.kind || 'paragraph'} block will be removed from this post when you save.`,
                  action: 'Yes, delete block',
                  onConfirm: () => setBlocks(blocks.filter((_, j) => j !== i))
                })}><FiTrash2 /></button>
            </span>
          </div>
          <BlockFields block={block}
            onChange={next => setBlocks(blocks.map((b, j) => j === i ? next : b))} />
        </div>
      ))}
      <div className="admin-add-block">
        {BLOCK_KINDS.map(kind => (
          <button key={kind} type="button" className="btn ghost admin-add-block-btn"
            onClick={() => setBlocks([...blocks, { kind, text: '', label: '', href: '', image: '', items: '' }])}>
            <FiPlus /> {kind}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Admin() {
  const [auth, setAuth] = useState(false);
  const [type, setType] = useState('profile');
  const [list, setList] = useState([]);
  const [edit, setEdit] = useState(null);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmState, setConfirmState] = useState(null);
  const [stats, setStats] = useState(null);
  const [blockSection, setBlockSection] = useState('overview');
  const [sectionBlocks, setSectionBlocks] = useState([]);
  const [editingBlock, setEditingBlock] = useState(null);

  const requestConfirm = config => setConfirmState(config);

  async function api(url, method = 'GET', body) {
    const r = await fetch('/api/' + url, { method, body: body && JSON.stringify(body), headers: body ? { 'Content-Type': 'application/json' } : undefined });
    const data = await r.json().catch(() => ({}));
    if (r.status === 401 && url !== 'login') setAuth(false);
    if (!r.ok) { setNote(data.error || 'Request failed. Please check the backend connection.'); return null; }
    setNote('');
    return data;
  }

  async function load(nextType = type) {
    setLoading(true);
    if (nextType === 'analytics') {
      const d = await api('analytics/stats');
      if (d) { setStats(d); setAuth(true); }
    } else {
      const d = await api('items/' + nextType);
      if (d) { setList(d); setAuth(true); }
    }
    setLoading(false);
  }

  async function loadBlocks(section = blockSection) {
    const d = await api('items/blocks');
    if (d) setSectionBlocks(d.filter(b => b.section === section));
  }

  useEffect(() => {
    setEdit(null);
    setList([]);
    setEditingBlock(null);
    if (SECTION_FOR_TYPE[type]) setBlockSection(SECTION_FOR_TYPE[type]);
    load(type);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  useEffect(() => {
    if (auth && type !== 'messages' && type !== 'analytics') loadBlocks(blockSection);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth, type, blockSection]);

  async function login(e) {
    e.preventDefault();
    setLoading(true);
    const d = await api('login', 'POST', Object.fromEntries(new FormData(e.currentTarget)));
    setLoading(false);
    if (d) { setAuth(true); await load(type); }
  }

  function openEdit(item) {
    if (type === 'blog') {
      setEdit({ status: 'draft', ...item, blocks: parseBlocks(item.blocks) });
    } else {
      setEdit(item);
    }
  }

  async function save(e) {
    e.preventDefault();
    const data = serialize(edit);
    if (type === 'blog') {
      if (!data.slug) data.slug = slugify(data.title);
      if (!data.status) data.status = 'draft';
    }
    setLoading(true);
    const d = await api(`items/${type}${edit.id ? '/' + edit.id : ''}`, edit.id ? 'PUT' : 'POST', data);
    setLoading(false);
    if (d) { setEdit(null); await load(type); setNote('Changes saved successfully.'); }
  }

  function remove(item) {
    const label = item.title || item.name || item.email || 'this item';
    requestConfirm({
      title: 'Delete permanently?',
      message: `“${label}” will be deleted from ${META[type][0]}. This cannot be undone. Are you sure?`,
      action: 'Yes, delete',
      onConfirm: async () => {
        setLoading(true);
        if (await api(`items/${type}/${item.id}`, 'DELETE')) await load(type);
        setLoading(false);
      }
    });
  }

  async function moveItem(index, dir) {
    const target = index + dir;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    [next[index], next[target]] = [next[target], next[index]];
    setList(next);
    setLoading(true);
    for (let i = 0; i < next.length; i++) {
      await api(`items/${type}/${next[i].id}`, 'PUT', { ...serialize(next[i]), order: String(i + 1) });
    }
    setLoading(false);
    await load(type);
  }

  async function saveBlock() {
    const data = serialize(editingBlock);
    data.section = blockSection;
    if (!data.order) data.order = String(sectionBlocks.length + 1);
    setLoading(true);
    const d = await api(`items/blocks${editingBlock.id ? '/' + editingBlock.id : ''}`,
      editingBlock.id ? 'PUT' : 'POST', data);
    setLoading(false);
    if (d) { setEditingBlock(null); await loadBlocks(blockSection); setNote('Block saved successfully.'); }
  }

  function removeBlock(block) {
    requestConfirm({
      title: 'Delete this block?',
      message: `The ${block.kind || 'paragraph'} block in the “${blockSection}” section will be deleted permanently. Are you sure?`,
      action: 'Yes, delete block',
      onConfirm: async () => {
        setLoading(true);
        if (await api(`items/blocks/${block.id}`, 'DELETE')) await loadBlocks(blockSection);
        setLoading(false);
      }
    });
  }

  async function moveBlock(index, dir) {
    const target = index + dir;
    if (target < 0 || target >= sectionBlocks.length) return;
    const next = [...sectionBlocks];
    [next[index], next[target]] = [next[target], next[index]];
    setSectionBlocks(next);
    setLoading(true);
    for (let i = 0; i < next.length; i++) {
      await api(`items/blocks/${next[i].id}`, 'PUT', { ...serialize(next[i]), order: String(i + 1) });
    }
    setLoading(false);
    await loadBlocks(blockSection);
  }

  async function logout() {
    await api('logout', 'POST');
    setAuth(false);
    setEdit(null);
  }

  const confirmModal = confirmState && (
    <div className="admin-confirm-backdrop" role="presentation"
      onMouseDown={e => e.target === e.currentTarget && setConfirmState(null)}>
      <div className="admin-confirm" role="alertdialog" aria-modal="true"
        aria-labelledby="confirm-title" aria-describedby="confirm-message">
        <span className="admin-confirm-icon"><FiAlertTriangle /></span>
        <h2 id="confirm-title">{confirmState.title}</h2>
        <p id="confirm-message">{confirmState.message}</p>
        <div className="admin-confirm-actions">
          <button type="button" className="btn ghost" autoFocus
            onClick={() => setConfirmState(null)}>Cancel</button>
          <button type="button" className="btn admin-danger-btn"
            onClick={async () => { const fn = confirmState.onConfirm; setConfirmState(null); await fn(); }}>
            <FiTrash2 /> {confirmState.action || 'Yes, delete'}
          </button>
        </div>
      </div>
    </div>
  );

  if (!auth) return (
    <main className="admin-shell admin-login-shell">
      <section className="admin-login-card">
        <div className="admin-brand"><span><FiSettings /></span><div><small>Portfolio CMS</small><h1>Welcome back</h1></div></div>
        <p className="admin-login-copy">Sign in to manage your portfolio content.</p>
        <form onSubmit={login} className="admin-login-form">
          <label><span>Username</span><input name="user" placeholder="Enter username" required autoComplete="username" /></label>
          <label><span>Password</span><input name="password" type="password" placeholder="Enter password" required autoComplete="current-password" /></label>
          {note && <p className="admin-note error" role="alert">{note}</p>}
          <button className="btn admin-primary" disabled={loading}>{loading ? 'Signing in…' : 'Log in'} </button>
        </form>
      </section>
      {confirmModal}
    </main>
  );

  const fields = F[type] || [];
  const [sectionTitle, SectionIcon] = META[type];
  const canAdd = type !== 'messages' && type !== 'analytics' && !(type === 'profile' && list.length);

  async function uploadImage(field, file) {
    if (!file) return;
    if (!['image/jpeg','image/png','image/webp','image/gif'].includes(file.type)) {
      setNote('Please choose a JPG, PNG, WebP, or GIF image.');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setNote('Please choose an image smaller than 12 MB.');
      return;
    }
    try {
      setLoading(true);
      const form = new FormData();
      form.append('image', file);
      const response = await fetch('/api/upload', { method: 'POST', body: form });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Image upload failed.');
      setEdit(current => ({ ...current, [field]: data.url }));
      setNote('Image uploaded. Save changes to update the portfolio.');
    } catch (error) {
      setNote(error.message || 'Image upload failed.');
    } finally {
      setLoading(false);
    }
  }

  async function uploadResume(file) {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setNote('Please choose a PDF resume file.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setNote('Please choose a PDF smaller than 10 MB.');
      return;
    }
    try {
      setLoading(true);
      const form = new FormData();
      form.append('resume', file);
      const r = await fetch('/api/upload', { method: 'POST', body: form });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || 'Resume upload failed.');
      setEdit(current => ({ ...current, resume: data.url }));
      setNote('PDF uploaded. Save changes to publish the resume.');
    } catch (error) {
      setNote(error.message || 'Resume upload failed.');
    } finally {
      setLoading(false);
    }
  }

  function removeResumePdf() {
    requestConfirm({
      title: 'Remove uploaded resume?',
      message: 'The uploaded resume PDF will be deleted. Are you sure?',
      action: 'Yes, remove PDF',
      onConfirm: async () => {
        try {
          setLoading(true);
          await fetch('/api/upload', { method: 'DELETE' });
          setEdit(current => ({ ...current, resume: '' }));
          setNote('Uploaded PDF removed. Save changes to update the portfolio.');
        } catch (error) {
          setNote(error.message || 'Could not remove the uploaded PDF.');
        } finally {
          setLoading(false);
        }
      }
    });
  }

  const maxDaily = Math.max(1, ...(stats?.daily || []).map(d => d.views));

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand"><span><FiSettings /></span><div><small>Portfolio CMS</small><b>Tanvir</b></div></div>
        <nav className="admin-nav" aria-label="Admin sections">
          {Object.keys(META).map(key => {
            const [label, Icon] = META[key];
            return <button key={key} type="button" className={type === key ? 'active' : ''} onClick={() => setType(key)}><Icon /><span>{label}</span></button>;
          })}
        </nav>
        <button type="button" className="admin-logout" onClick={logout}><FiLogOut /><span>Log out</span></button>
      </aside>

      <section className="admin-content">
        <header className="admin-header">
          <div><small>Content manager</small><h1>{sectionTitle}</h1></div>
          {canAdd && !edit && <button type="button" className="btn admin-primary" onClick={() => openEdit({})}><FiPlus /> Add {type === 'blog' ? 'post' : sectionTitle}</button>}
        </header>

        {note && <p className={'admin-note ' + (note.includes('successfully') || note === 'Saved.' ? 'success' : '')} role="status"><FiCheck /> {note}</p>}

        {type === 'analytics' ? (
          loading && !stats ? (
            <div className="admin-empty"><span className="admin-loader" />Loading analytics</div>
          ) : !stats || stats.total === 0 ? (
            <div className="admin-empty">
              <span><FiBarChart2 /></span>
              <h2>No visits recorded yet</h2>
              <p>{stats && stats.connected === false
                ? 'The database is not connected, so visitor statistics are unavailable. Once MongoDB is connected, page views will be recorded here (no IP addresses are stored).'
                : 'When people visit the public site, their page views will appear here. No IP addresses are stored — only an anonymous visitor hash, path and time.'}</p>
            </div>
          ) : (
            <div className="admin-analytics">
              <div className="admin-stat-grid">
                {[['Total visits', stats.total], ['Unique visitors (approx.)', stats.unique],
                  ['Today', stats.today], ['Last 7 days', stats.last7]].map(([label, value]) => (
                  <div key={label} className="admin-stat">
                    <b>{value}</b><span>{label}</span>
                  </div>
                ))}
              </div>
              <div className="admin-panel">
                <h2>Last 14 days</h2>
                <div className="admin-chart" role="img"
                  aria-label={`Daily visits for the last 14 days, highest ${maxDaily} in a day`}>
                  {stats.daily.map(day => (
                    <div key={day.date} className="admin-chart-col" title={`${day.date}: ${day.views} visits`}>
                      <span className="admin-chart-value">{day.views || ''}</span>
                      <span className="admin-chart-bar" style={{ height: `${Math.max(3, (day.views / maxDaily) * 100)}%` }} />
                      <span className="admin-chart-day">{day.date.slice(8)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="admin-panel">
                <h2>Top pages</h2>
                {stats.topPages.length === 0
                  ? <p>No page views yet.</p>
                  : <ol className="admin-top-pages">
                      {stats.topPages.map(page => (
                        <li key={page.path}><span>{page.path}</span><b>{page.views}</b></li>
                      ))}
                    </ol>}
              </div>
              <p className="admin-privacy-note">
                Privacy: only an anonymous hashed visitor id, the page path and the time are stored.
                No IP addresses, no tracking in admin, Do Not Track is respected.
              </p>
            </div>
          )
        ) : edit ? (
          <form className="admin-editor" onSubmit={save}>
            <div className="admin-editor-head"><div><small>{edit.id ? 'Editing' : 'Creating'}</small><h2>{edit.id ? 'Update item' : `New ${type === 'blog' ? 'post' : sectionTitle.toLowerCase()}`}</h2></div><button type="button" className="admin-icon-button" onClick={() => setEdit(null)} aria-label="Close editor"><FiX /></button></div>
            <div className="admin-form-grid">
              {fields.map(field => {
                const textarea = ['description','intro','about','message','excerpt'].includes(field);
                const category = field === 'category' && type === 'projects';
                const educationLevel = field === 'level';
                const order = field === 'order';
                const imageField = field === 'photo' || field === 'image' || field === 'cover';
                const resumeField = field === 'resume';
                const statusField = field === 'status';
                const previewId = edit.id || edit.title || edit.name || 'new';
                const localPreview = imageField ? readLocalImage(type, previewId, field) : '';
                const label = field === 'cover' ? 'cover image URL' : field === 'slug' ? 'slug (URL, blank = from title)' : field.replace(/_/g,' ');
                return <label key={field} className={(textarea || imageField || resumeField) ? 'wide' : ''}><span>{label}</span>
                  {resumeField ? (
                    <div className="admin-resume-field">
                      <div className="admin-resume-options">
                        <div className="admin-file-option">
                          <FiUpload />
                          <span><b>Upload PDF</b><small>Choose a resume PDF (max 10 MB)</small></span>
                          <input type="file" accept="application/pdf,.pdf" onChange={e => uploadResume(e.target.files?.[0])} />
                        </div>
                        <div className="admin-link-option">
                          <FiLink />
                          <span><b>Resume link</b><small>Paste a PDF or hosted resume URL</small></span>
                          <input type="url" placeholder="https://example.com/resume.pdf" value={edit.resume?.startsWith('/uploads/') ? '' : edit.resume || ''} onChange={e => setEdit({ ...edit, resume: e.target.value })} />
                        </div>
                      </div>
                      {edit.resume && <div className="admin-resume-preview">
                        <a href={edit.resume} target="_blank" rel="noreferrer"><FiFileText /> Open current resume</a>
                        {edit.resume.startsWith('/uploads/') && <button type="button" className="admin-icon-button danger" onClick={removeResumePdf} aria-label="Remove uploaded resume"><FiTrash2 /></button>}
                      </div>}
                    </div>
                  ) : imageField ? (
                    <div className="admin-image-field">
                      {(localPreview || edit[field]) && <div className="admin-image-preview"><img src={edit[field] && !edit[field].startsWith('/local-upload') ? edit[field] : localPreview || edit[field]} alt="Image preview" /></div>}
                      <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => uploadImage(field, e.target.files?.[0])} />
                      <input type="url" placeholder="Or paste an HTTPS image URL" value={edit[field]?.startsWith('/local-upload') ? '' : edit[field] || ''} onChange={e => setEdit({ ...edit, [field]: e.target.value })} />
                    </div>
                  ) : category ? (
                    <select value={edit[field] || ''} onChange={e => setEdit({ ...edit, [field]: e.target.value })}>
                      <option value="">Select category</option><option>Full-Stack</option><option>Shopify</option><option>Squarespace</option>
                    </select>
                  ) : educationLevel ? (
                    <select value={edit[field] || ''} onChange={e => setEdit({ ...edit, [field]: e.target.value })}>
                      <option value="">Choose education type</option><option value="Course">Course / Certificate</option><option value="College">College</option><option value="University">University</option>
                    </select>
                  ) : statusField ? (
                    <select value={edit[field] || 'draft'} onChange={e => setEdit({ ...edit, [field]: e.target.value })}>
                      <option value="draft">Draft (hidden)</option>
                      <option value="published">Published (public)</option>
                    </select>
                  ) : textarea ? (
                    <textarea rows="5" value={edit[field] || ''} onChange={e => setEdit({ ...edit, [field]: e.target.value })} />
                  ) : (
                    <input type={order ? 'number' : field.includes('email') ? 'email' : ['link','github','frontend','backend','live'].includes(field) ? 'url' : 'text'} value={edit[field] || ''} onChange={e => setEdit({ ...edit, [field]: e.target.value })} />
                  )}
                </label>;
              })}
            </div>
            {type === 'blog' && (
              <BodyBlocks blocks={edit.blocks || []}
                setBlocks={blocks => setEdit(current => ({ ...current, blocks }))}
                requestConfirm={requestConfirm} />
            )}
            <div className="admin-editor-actions"><button type="button" className="btn ghost" onClick={() => setEdit(null)}>Cancel</button><button className="btn admin-primary" disabled={loading}><FiCheck /> {loading ? 'Saving…' : 'Save changes'}</button></div>
          </form>
        ) : (
          <>
          <div className="admin-list-panel">
            {loading ? <div className="admin-empty"><span className="admin-loader" />Loading {sectionTitle}</div> : list.length === 0 ? (
              <div className="admin-empty"><span><SectionIcon /></span><h2>No {sectionTitle.toLowerCase()} yet</h2><p>{canAdd ? `Add your first ${sectionTitle.toLowerCase()} item.` : 'There are no items to display.'}</p>{canAdd && <button type="button" className="btn admin-primary" onClick={() => openEdit({})}><FiPlus /> Add item</button>}</div>
            ) : (
              <div className="admin-list">
                {list.map((item, index) => (
                  <article className="admin-item" key={item.id}>
                    <div className="admin-item-icon"><SectionIcon /></div>
                    <div className="admin-item-copy">
                      <b>{item.title || item.name || item.email || 'Untitled item'}
                        {type === 'blog' && <span className={`admin-status ${item.status === 'published' ? 'published' : 'draft'}`}>{item.status === 'published' ? 'Published' : 'Draft'}</span>}
                      </b>
                      <p>{item.company || item.organization || item.category || item.group || item.location || (type === 'messages' ? item.subject : '')}</p>
                      {(item.description || item.excerpt || item.intro || item.message) && <small>{(item.description || item.excerpt || item.intro || item.message).slice(0, 110)}{(item.description || item.excerpt || item.intro || item.message).length > 110 ? '…' : ''}</small>}
                    </div>
                    {type !== 'messages' && (<>
                      <span className="admin-item-move">
                        <button type="button" className="admin-icon-button" disabled={index === 0 || loading}
                          onClick={() => moveItem(index, -1)} aria-label="Move item up"><FiArrowUp /></button>
                        <button type="button" className="admin-icon-button" disabled={index === list.length - 1 || loading}
                          onClick={() => moveItem(index, 1)} aria-label="Move item down"><FiArrowDown /></button>
                      </span>
                      <button type="button" className="admin-icon-button" onClick={() => openEdit(item)} aria-label="Edit item"><FiEdit3 /></button>
                    </>)}
                    <button type="button" className="admin-icon-button danger" onClick={() => remove(item)} aria-label="Delete item"><FiTrash2 /></button>
                  </article>
                ))}
              </div>
            )}
          </div>

          {type !== 'messages' && (
            <section className="admin-section-blocks" aria-label="Section content blocks">
              <div className="admin-blocks-head">
                <b>Section blocks</b>
                <span>Extra heading / paragraph / button / image / list blocks shown at the end of a homepage section.</span>
              </div>
              <div className="admin-block-section-row">
                <label><span>Homepage section</span>
                  <select value={blockSection} onChange={e => { setBlockSection(e.target.value); setEditingBlock(null); }}>
                    {SECTIONS.map(section => <option key={section} value={section}>{section}</option>)}
                  </select>
                </label>
                {!editingBlock && (
                  <button type="button" className="btn ghost"
                    onClick={() => setEditingBlock({ kind: 'paragraph', text: '', label: '', href: '', image: '', items: '' })}>
                    <FiPlus /> Add block
                  </button>
                )}
              </div>

              {editingBlock ? (
                <div className="admin-block">
                  <BlockFields block={editingBlock} onChange={setEditingBlock} />
                  <div className="admin-editor-actions">
                    <button type="button" className="btn ghost" onClick={() => setEditingBlock(null)}>Cancel</button>
                    <button type="button" className="btn admin-primary" disabled={loading} onClick={saveBlock}>
                      <FiCheck /> {loading ? 'Saving…' : 'Save block'}
                    </button>
                  </div>
                </div>
              ) : sectionBlocks.length === 0 ? (
                <p className="admin-blocks-empty">No extra blocks in the “{blockSection}” section yet.</p>
              ) : (
                <div className="admin-list">
                  {sectionBlocks.map((block, index) => (
                    <article className="admin-item" key={block.id}>
                      <div className="admin-item-icon"><FiLayers /></div>
                      <div className="admin-item-copy">
                        <b>{block.kind || 'paragraph'}</b>
                        <small>{(block.text || block.label || block.items || block.image || '').slice(0, 110)}</small>
                      </div>
                      <span className="admin-item-move">
                        <button type="button" className="admin-icon-button" disabled={index === 0 || loading}
                          onClick={() => moveBlock(index, -1)} aria-label="Move block up"><FiArrowUp /></button>
                        <button type="button" className="admin-icon-button" disabled={index === sectionBlocks.length - 1 || loading}
                          onClick={() => moveBlock(index, 1)} aria-label="Move block down"><FiArrowDown /></button>
                      </span>
                      <button type="button" className="admin-icon-button" onClick={() => setEditingBlock(block)} aria-label="Edit block"><FiEdit3 /></button>
                      <button type="button" className="admin-icon-button danger" onClick={() => removeBlock(block)} aria-label="Delete block"><FiTrash2 /></button>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}
          </>
        )}
      </section>
      {confirmModal}
    </main>
  );
}
