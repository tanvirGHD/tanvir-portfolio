'use client';
import { useEffect, useState } from 'react';
import { readLocalImage } from '@/lib/localImages';
import {
  FiBriefcase, FiCode, FiFolder, FiBookOpen, FiHome,
  FiLayers, FiLogOut, FiMail, FiPlus, FiSettings, FiTrash2,
  FiUser, FiEdit3, FiCheck, FiX, FiUpload, FiFileText, FiLink
} from 'react-icons/fi';

const F = {
  profile: ['name','role','headline','intro','about','location','phone','email','github','linkedin','facebook','photo','resume'],
  skills: ['name','group','order'],
  projects: ['title','category','description','tags','image','link','github','frontend','backend','live','order'],
  experience: ['title','company','period','description','order'],
  education: ['title','company','period','description','level','order'],
  extracurricular: ['title','organization','period','description','order'],
  services: ['title','description','order'],
  achievements: ['title','description','image','order'],
  messages: ['name','email','message']
};

const META = {
  profile: ['Profile', FiUser], skills: ['Skills', FiCode], projects: ['Projects', FiFolder],
  experience: ['Experience', FiBriefcase], education: ['Education', FiBookOpen], extracurricular: ['Activities', FiUser],
  services: ['Services', FiLayers], achievements: ['Achievements', FiHome], messages: ['Messages', FiMail]
};

export default function Admin() {
  const [auth, setAuth] = useState(false);
  const [type, setType] = useState('profile');
  const [list, setList] = useState([]);
  const [edit, setEdit] = useState(null);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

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
    const d = await api('items/' + nextType);
    if (d) { setList(d); setAuth(true); }
    setLoading(false);
  }

  useEffect(() => {
    setEdit(null);
    setList([]);
    load(type);
  }, [type]);

  async function login(e) {
    e.preventDefault();
    setLoading(true);
    const d = await api('login', 'POST', Object.fromEntries(new FormData(e.currentTarget)));
    setLoading(false);
    if (d) { setAuth(true); await load(type); }
  }

  async function save(e) {
    e.preventDefault();
    const { id, ...data } = edit;
    setLoading(true);
    const d = await api(`items/${type}${id ? '/' + id : ''}`, id ? 'PUT' : 'POST', data);
    setLoading(false);
    if (d) { setEdit(null); await load(type); setNote('Changes saved successfully.'); }
  }

  async function remove(id) {
    if (!confirm('Delete this item permanently?')) return;
    setLoading(true);
    if (await api(`items/${type}/${id}`, 'DELETE')) await load(type);
    setLoading(false);
  }

  async function logout() {
    await api('logout', 'POST');
    setAuth(false);
    setEdit(null);
  }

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
    </main>
  );

  const fields = F[type];
  const [sectionTitle, SectionIcon] = META[type];
  const canAdd = type !== 'messages' && !(type === 'profile' && list.length);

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

  async function removeResumePdf() {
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
          {canAdd && <button type="button" className="btn admin-primary" onClick={() => setEdit({})}><FiPlus /> Add {sectionTitle}</button>}
        </header>

        {note && <p className={'admin-note ' + (note.includes('successfully') || note === 'Saved.' ? 'success' : '')} role="status"><FiCheck /> {note}</p>}

        {edit ? (
          <form className="admin-editor" onSubmit={save}>
            <div className="admin-editor-head"><div><small>{edit.id ? 'Editing' : 'Creating'}</small><h2>{edit.id ? 'Update item' : `New ${sectionTitle.toLowerCase()}`}</h2></div><button type="button" className="admin-icon-button" onClick={() => setEdit(null)} aria-label="Close editor"><FiX /></button></div>
            <div className="admin-form-grid">
              {fields.map(field => {
                const textarea = ['description','intro','about','message'].includes(field);
                const category = field === 'category';
                const educationLevel = field === 'level';
                const order = field === 'order';
                const imageField = field === 'photo' || field === 'image';
                const resumeField = field === 'resume';
                const previewId = edit.id || edit.title || edit.name || 'new';
                const localPreview = imageField ? readLocalImage(type, previewId, field) : '';
                return <label key={field} className={(textarea || imageField || resumeField) ? 'wide' : ''}><span>{field.replace(/_/g,' ')}</span>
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
                  ) : textarea ? (
                    <textarea rows="5" value={edit[field] || ''} onChange={e => setEdit({ ...edit, [field]: e.target.value })} />
                  ) : (
                    <input type={order ? 'number' : field.includes('email') ? 'email' : ['link','github','frontend','backend','live'].includes(field) ? 'url' : 'text'} value={edit[field] || ''} onChange={e => setEdit({ ...edit, [field]: e.target.value })} />
                  )}
                </label>;
              })}
            </div>
            <div className="admin-editor-actions"><button type="button" className="btn ghost" onClick={() => setEdit(null)}>Cancel</button><button className="btn admin-primary" disabled={loading}><FiCheck /> {loading ? 'Saving…' : 'Save changes'}</button></div>
          </form>
        ) : (
          <div className="admin-list-panel">
            {loading ? <div className="admin-empty"><span className="admin-loader" />Loading {sectionTitle}</div> : list.length === 0 ? (
              <div className="admin-empty"><span><SectionIcon /></span><h2>No {sectionTitle.toLowerCase()} yet</h2><p>{canAdd ? `Add your first ${sectionTitle.toLowerCase()} item.` : 'There are no items to display.'}</p>{canAdd && <button type="button" className="btn admin-primary" onClick={() => setEdit({})}><FiPlus /> Add item</button>}</div>
            ) : (
              <div className="admin-list">
                {list.map(item => (
                  <article className="admin-item" key={item.id}>
                    <div className="admin-item-icon"><SectionIcon /></div>
                    <div className="admin-item-copy">
                      <b>{item.title || item.name || item.email || 'Untitled item'}</b>
                      <p>{item.company || item.organization || item.category || item.group || item.location || (type === 'messages' ? item.subject : '')}</p>
                      {(item.description || item.intro || item.message) && <small>{(item.description || item.intro || item.message).slice(0, 110)}{(item.description || item.intro || item.message).length > 110 ? '…' : ''}</small>}
                    </div>
                    {type !== 'messages' && <button type="button" className="admin-icon-button" onClick={() => setEdit(item)} aria-label="Edit item"><FiEdit3 /></button>}
                    <button type="button" className="admin-icon-button danger" onClick={() => remove(item.id)} aria-label="Delete item"><FiTrash2 /></button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
