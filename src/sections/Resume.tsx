import { useState } from 'react'
import { Download, Eye, FileText, ExternalLink } from 'lucide-react'
import { assetUrl, site } from '../config/site'
import { Reveal, Logo } from '../components/Primitives'
import { Dialog } from '../components/Dialog'

export default function Resume() {
  const [open, setOpen] = useState(false)
  const [previewFailed, setPreviewFailed] = useState(false)
  const cv = assetUrl(site.cvPath)
  return (
    <section className="resume-section container" aria-labelledby="resume-heading">
      <Reveal className="resume-card">
        <div className="resume-document" aria-hidden="true">
          <Logo small />
          <span />
          <span />
          <i />
          <span />
          <span />
          <span />
        </div>
        <div className="resume-copy">
          <p className="eyebrow">THE FULL PICTURE</p>
          <h2 id="resume-heading">A closer look at my background.</h2>
          <p>Experience, education, and technical skills — in one place.</p>
          <span className="resume-format">
            <FileText size={13} /> PDF résumé · Public contact information
          </span>
        </div>
        <div className="resume-actions">
          <a
            className="button primary"
            href={cv}
            download="Mohammad_Daher_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download size={16} />
            Download CV
          </a>
          <button
            className="button secondary"
            onClick={() => {
              setPreviewFailed(false)
              setOpen(true)
            }}
          >
            <Eye size={16} />
            Preview CV
          </button>
        </div>
      </Reveal>
      {open && (
        <Dialog title="Mohammad Daher — Curriculum vitae" onClose={() => setOpen(false)} wide>
          <div className="pdf-toolbar">
            <p>
              Original one-page layout. Phone number removed. Open the PDF to save or print a copy.
            </p>
            <a href={cv} target="_blank" rel="noopener noreferrer" className="button secondary">
              <ExternalLink size={15} />
              Open PDF
            </a>
            <a
              className="button secondary"
              href={cv}
              download="Mohammad_Daher_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={15} />
              Download
            </a>
          </div>
          {previewFailed ? (
            <p className="cv-preview-fallback" role="status">
              The preview image could not load. Use Open PDF above to view the CV directly.
            </p>
          ) : (
            <a
              className="cv-preview-link"
              href={cv}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the full-resolution CV PDF"
            >
              <img
                className="cv-preview-image"
                alt="Mohammad Daher’s one-page CV, with the original formatting and no phone number"
                src={assetUrl(site.cvPreviewPath)}
                onError={() => setPreviewFailed(true)}
                decoding="async"
              />
            </a>
          )}
        </Dialog>
      )}
    </section>
  )
}
