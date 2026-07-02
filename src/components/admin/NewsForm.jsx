import { useEffect, useMemo, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { FiEye, FiSend } from 'react-icons/fi'
import { CATEGORIES } from '../../utils/constants'

// Must match server/models/News.js maxlength values
const TITLE_MAX = 180
const DESC_MAX  = 400

function CharCount({ current, max }) {
  const pct = current / max
  const color = pct >= 1 ? '#b91c1c' : pct >= 0.85 ? '#d97706' : '#64748b'
  return (
    <p style={{ color, fontSize: '11px', textAlign: 'right', margin: '4px 0 0' }}>
      {current} / {max}
    </p>
  )
}

const emptyForm = {
  title: '',
  category: CATEGORIES[0],
  description: '',
  content: '',
  images: [],
}

function RichTextEditor({ value, onChange }) {
  const editorRef = useRef(null)

  useEffect(() => {
    if (editorRef.current && document.activeElement !== editorRef.current) {
      editorRef.current.innerHTML = value || ''
    }
  }, [value])

  const runCommand = (command) => {
    editorRef.current?.focus()
    document.execCommand(command, false, null)
    onChange(editorRef.current?.innerHTML || '')
  }

  return (
    <div className="overflow-hidden border border-slate-300 bg-white">
      <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 p-2">
        <button type="button" className="editor-btn" onClick={() => runCommand('bold')} title="Bold">
          B
        </button>
        <button type="button" className="editor-btn italic" onClick={() => runCommand('italic')} title="Italic">
          I
        </button>
        <button type="button" className="editor-btn" onClick={() => runCommand('insertUnorderedList')} title="Bullet list">
          •
        </button>
        <button type="button" className="editor-btn" onClick={() => runCommand('insertOrderedList')} title="Numbered list">
          1.
        </button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        className="min-h-60 p-4 leading-7 outline-none"
        onInput={(event) => onChange(event.currentTarget.innerHTML)}
        suppressContentEditableWarning
      />
    </div>
  )
}

export default function NewsForm({ initialData, onSubmit, loading }) {
  const [form, setForm] = useState(() => ({ ...emptyForm, ...initialData }))
  const [preview, setPreview] = useState(false)

  const previews = useMemo(
    () => Array.from(form.images || []).map((file) => URL.createObjectURL(file)),
    [form.images],
  )

  const handleChange = (event) => {
    const { name, value, files } = event.target
    setForm((current) => ({ ...current, [name]: files ? files : value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const titleLen = form.title.trim().length
    const descLen  = form.description.trim().length

    if (titleLen > TITLE_MAX) {
      toast.error(`Title is too long (${titleLen}/${TITLE_MAX} characters). Please shorten it.`)
      return
    }
    if (descLen > DESC_MAX) {
      toast.error(`Short description is too long (${descLen}/${DESC_MAX} characters). Please shorten it.`)
      return
    }

    const plainContent = (form.content || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim()
    if (!plainContent) {
      toast.error('Full content is required')
      return
    }
    const data = new FormData()
    data.append('title', form.title)
    data.append('category', form.category)
    data.append('description', form.description)
    data.append('content', form.content)
    data.append('status', 'published')
    Array.from(form.images || []).forEach((file) => data.append('images', file))
    await onSubmit(data)
    setForm(emptyForm)
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
      <form onSubmit={handleSubmit} className="space-y-5 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block">
              <span className="label">Title</span>
              <input required name="title" value={form.title} onChange={handleChange} className="input" />
            </label>
            <CharCount current={form.title.trim().length} max={TITLE_MAX} />
          </div>
          <label className="block">
            <span className="label">Category</span>
            <select required name="category" value={form.category} onChange={handleChange} className="input">
              {CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
        </div>
        <div>
          <label className="block">
            <span className="label">Short description</span>
            <textarea required name="description" value={form.description} onChange={handleChange} className="input min-h-24" />
          </label>
          <CharCount current={form.description.trim().length} max={DESC_MAX} />
        </div>
        <label className="block">
          <span className="label">Full content</span>
          <RichTextEditor
            value={form.content}
            onChange={(content) => setForm((current) => ({ ...current, content }))}
          />
        </label>
        <label className="block">
          <span className="label">Images</span>
          <input multiple accept="image/*" name="images" type="file" onChange={handleChange} className="input" />
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setPreview((value) => !value)} className="btn-secondary">
            <FiEye /> Preview
          </button>
          <button type="submit" disabled={loading} className="btn-gold">
            <FiSend /> {loading ? 'Publishing…' : 'Publish'}
          </button>
        </div>
      </form>

      <aside className={`${preview ? 'block' : 'hidden xl:block'} bg-white p-5 shadow-sm`}>
        <p className="text-xs font-bold uppercase text-[#D4AF37]">{form.category}</p>
        <h2 className="mt-2 font-serif text-3xl font-black text-[#0B1F3A]">{form.title || 'Article title'}</h2>
        <p className="mt-3 font-semibold text-slate-700">{form.description || 'Short description preview'}</p>
        <div className="mt-4 grid gap-2">
          {previews.map((src) => (
            <img key={src} src={src} alt="" className="h-40 w-full object-cover" />
          ))}
        </div>
        <div className="prose mt-4 max-w-none" dangerouslySetInnerHTML={{ __html: form.content || '<p>Full content preview</p>' }} />
      </aside>
    </div>
  )
}
