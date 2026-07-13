import { useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

/**
 * ArticleContent — shared reading layout component.
 *
 * Renders: Category → Title → Date → Gold rule → Image gallery → Article body.
 * A single image is shown centred and static. 2+ images become a sliding
 * carousel (one image visible at a time, side-by-side slide transition).
 * All image constraints enforced via object-fit:contain + max-height so
 * aspect ratios are always preserved and nothing is ever cropped/stretched.
 *
 * Used by NewsDetails (user portal). Exclude this component's wrapper when
 * building the newspaper PNG — that uses its own server-side template.
 */
export default function ArticleContent({ article }) {
  const images = (article.images || []).filter(Boolean)
  const [slide, setSlide] = useState(0)

  // Reset to the first image whenever a different article is shown
  useEffect(() => {
    setSlide(0)
  }, [article._id])

  const prevSlide = () => setSlide((s) => (s - 1 + images.length) % images.length)
  const nextSlide = () => setSlide((s) => (s + 1) % images.length)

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

        {/* 4. Images — single image above the body, or a slider for 2+ */}
        {images.length === 1 && (
          <div className="acl-gallery">
            <img src={images[0]} alt="" className="acl-gallery__img" />
          </div>
        )}

        {images.length > 1 && (
          <div className="acl-slider">
            <div
              className="acl-slider__track"
              style={{ transform: `translateX(-${slide * 100}%)` }}
            >
              {images.map((url, i) => (
                <div className="acl-slider__slide" key={i}>
                  <img src={url} alt="" className="acl-slider__img" />
                </div>
              ))}
            </div>

            <button
              type="button"
              className="acl-slider__nav acl-slider__nav--prev"
              onClick={prevSlide}
              aria-label="Previous image"
            >
              <FiChevronLeft />
            </button>
            <button
              type="button"
              className="acl-slider__nav acl-slider__nav--next"
              onClick={nextSlide}
              aria-label="Next image"
            >
              <FiChevronRight />
            </button>

            <div className="acl-slider__dots">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`acl-slider__dot ${i === slide ? 'is-active' : ''}`}
                  onClick={() => setSlide(i)}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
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
