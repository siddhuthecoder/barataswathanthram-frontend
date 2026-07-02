/**
 * ArticleContent — shared reading layout component.
 *
 * Renders: Category → Title → Date → Gold rule → Image gallery → Article body.
 * Images are shown as a clean grid ABOVE the text (never floated into it).
 * All image constraints enforced via object-fit:contain + max-height so
 * aspect ratios are always preserved and nothing is ever cropped/stretched.
 *
 * Used by NewsDetails (user portal). Exclude this component's wrapper when
 * building the newspaper PNG — that uses its own server-side template.
 */
export default function ArticleContent({ article }) {
  const images = (article.images || []).filter(Boolean)

  const dateStr = new Date(article.createdAt || Date.now()).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'long', year: 'numeric',
  })

  return (
    <div className="acl-wrapper">
      <div className="acl-main">

        {/* 1. Category */}
        <div className="acl-meta">{article.category}</div>

        {/* 2. Title */}
        <h1 className="acl-title">{article.title}</h1>

        {/* 3. Date */}
        <p className="acl-date">{dateStr}</p>

        {/* Gold rule */}
        <div className="acl-rule" />

        {/* 4. Images — gallery above the article body */}
        {images.length > 0 && (
          <div className={`acl-gallery ${images.length > 1 ? 'acl-gallery--multi' : ''}`}>
            {images.map((url, i) => (
              <img
                key={i}
                src={url}
                alt=""
                className="acl-gallery__img"
              />
            ))}
          </div>
        )}

        {/* 5. Article body */}
        <div
          className="acl-content"
          dangerouslySetInnerHTML={{ __html: article.content || '' }}
        />

      </div>
    </div>
  )
}
