import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown, ArrowRight, BookOpenText, Check, ChevronRight, FileText, FolderClosed,
  GraduationCap, HardDrive, Laptop, LockKeyhole, Mail, Network, Plus, ShieldCheck, Terminal,
  UserRound,
} from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";

import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { isSupportedDocumentFile } from "@/lib/document-validation";
import {
  basePortfolioDocuments, portfolioProfile, type AcademicPeriod, type DocumentCategory, type PortfolioDocument,
} from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${portfolioProfile.displayName} | Cybersecurity Portfolio` },
      { name: "description", content: "Academic projects, coursework, and technical foundations in cybersecurity." },
      { property: "og:title", content: `${portfolioProfile.displayName} | Cybersecurity Portfolio` },
      { property: "og:description", content: "Cybersecurity coursework, academic projects, and technical foundations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type SelectedUpload = { filename: string; url: string; mediaType: "image" | "pdf" };
type PeriodFilter = AcademicPeriod | "All";
type CategoryFilter = DocumentCategory | "All";

function displayTitle(filename: string) {
  return filename.replace(/\.[^.]+$/, "").replaceAll("_", " ");
}

function Index() {
  const [activePeriod, setActivePeriod] = useState<PeriodFilter>("All");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [addedDocuments, setAddedDocuments] = useState<PortfolioDocument[]>([]);
  const [selectedPreview, setSelectedPreview] = useState<PortfolioDocument | null>(null);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [showUploadControls, setShowUploadControls] = useState(false);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDescription, setUploadDescription] = useState("");
  const [uploadPeriod, setUploadPeriod] = useState<AcademicPeriod>("Midterms");
  const [uploadCategory, setUploadCategory] = useState<DocumentCategory>("Laboratory");
  const [selectedUpload, setSelectedUpload] = useState<SelectedUpload | null>(null);
  const [uploadError, setUploadError] = useState("");
  const localObjectUrls = useRef<string[]>([]);

  useEffect(() => () => localObjectUrls.current.forEach((url) => URL.revokeObjectURL(url)), []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (!event.ctrlKey || !event.shiftKey || event.code !== "Digit7") return;
      event.preventDefault();
      setShowUploadControls((visible) => !visible);
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const allDocuments = [...basePortfolioDocuments, ...addedDocuments];
  const activeDocuments = allDocuments.filter(
    (document) =>
      (activePeriod === "All" || document.period === activePeriod) &&
      (activeCategory === "All" || document.category === activeCategory),
  );
  const documentsIn = (period: PeriodFilter, category: CategoryFilter) =>
    allDocuments.filter(
      (document) =>
        (period === "All" || document.period === period) &&
        (category === "All" || document.category === category),
    ).length;
  const activePeriodLabel = activePeriod === "All" ? "All periods" : activePeriod;
  const activeCategoryLabel = activeCategory === "All" ? "All categories" : activeCategory;

  const onUploadDialogChange = (open: boolean) => {
    setUploadDialogOpen(open);
    if (!open) {
      setUploadTitle("");
      setUploadDescription("");
      setUploadPeriod("Midterms");
      setUploadCategory("Laboratory");
      setSelectedUpload(null);
      setUploadError("");
    }
  };

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (!isSupportedDocumentFile(file)) {
      setSelectedUpload(null);
      setUploadError("Choose a JPG, PNG, WEBP, or PDF file.");
      return;
    }
    const url = URL.createObjectURL(file);
    localObjectUrls.current.push(url);
    setSelectedUpload({
      filename: file.name,
      url,
      mediaType: file.name.toLowerCase().endsWith(".pdf") ? "pdf" : "image",
    });
    setUploadError("");
  };

  const addDocument = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedUpload) {
      setUploadError("Choose a document file before adding it.");
      return;
    }
    const newDocument: PortfolioDocument = {
      id: `upload-${crypto.randomUUID()}`,
      filename: selectedUpload.filename,
      title: uploadTitle.trim(),
      period: uploadPeriod,
      category: uploadCategory,
      url: selectedUpload.url,
      mediaType: selectedUpload.mediaType,
      description: uploadDescription.trim(),
      temporary: true,
    };
    setAddedDocuments((documents) => [...documents, newDocument]);
    setActivePeriod(uploadPeriod);
    setActiveCategory(uploadCategory);
    onUploadDialogChange(false);
  };

  return (
    <div className="portfolio-site">
      <header className="site-header">
        <div className="site-container site-header-inner">
          <a className="wordmark" href="#home" aria-label={`${portfolioProfile.displayName}, home`}>
            <span className="wordmark-monogram">{portfolioProfile.monogram}</span>
            <span className="wordmark-copy"><strong>{portfolioProfile.displayName}</strong><small>CYBERSECURITY PORTFOLIO</small></span>
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#about">About</a><a href="#portfolio">Portfolio</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
          </nav>
          {showUploadControls && (
            <button className="button button-small button-outline header-upload" type="button" onClick={() => setUploadDialogOpen(true)}>
              <Plus aria-hidden="true" /> Add document
            </button>
          )}
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="site-container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> CYBERSECURITY · STUDENT PORTFOLIO</p>
              <h1>Learning to see<br />what others <span>miss.</span></h1>
              <p className="hero-intro">A growing collection of hands-on labs, lecture notes, and security work—built one thoughtful investigation at a time.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#portfolio">Explore the portfolio <ArrowRight aria-hidden="true" /></a>
                <a className="text-link" href="#about">Get to know me <ArrowDown aria-hidden="true" /></a>
              </div>
              <div className="hero-meta"><span><span className="status-dot" /> OPEN TO LEARNING</span><span className="meta-divider" /><span>ACADEMIC WORK · 2026</span></div>
            </div>
            <div className="hero-visual" aria-label="Profile photo placeholder">
              <div className="visual-grid" />
              <div className="profile-card">
                <div className="profile-card-top"><span className="mono-label">PROFILE / 001</span><span className="online-indicator"><span /> PHOTO PLACEHOLDER</span></div>
                <div className="profile-photo-placeholder">
                  <div className="photo-orbit orbit-one" /><div className="photo-orbit orbit-two" />
                  <div className="photo-avatar"><UserRound aria-hidden="true" /></div>
                  <span className="photo-corner corner-one" /><span className="photo-corner corner-two" />
                  <span className="photo-corner corner-three" /><span className="photo-corner corner-four" />
                  <span className="photo-initials">{portfolioProfile.monogram}</span>
                </div>
                <div className="profile-card-bottom">
                  <div><span className="mono-label">CURRENT FOCUS</span><strong>Cybersecurity foundations</strong></div>
                  <span className="profile-shield"><ShieldCheck aria-hidden="true" /></span>
                </div>
              </div>
              <div className="floating-note note-top"><span className="note-icon"><LockKeyhole aria-hidden="true" /></span><span><small>APPROACH</small><strong>Curious by design</strong></span></div>
              <div className="floating-note note-bottom"><span className="note-signal" /><span><small>ARCHIVE STATUS</small><strong>16 original documents</strong></span><ArrowRight aria-hidden="true" /></div>
            </div>
          </div>
          <div className="site-container hero-stats" aria-label="Portfolio overview">
            <div><strong>{allDocuments.length.toString().padStart(2, "0")}</strong><span>PORTFOLIO FILES</span></div>
            <div><strong>04</strong><span>FOLDER COLLECTIONS</span></div>
            <div><strong>02</strong><span>ACADEMIC PERIODS</span></div>
            <div className="hero-stat-note"><span className="stat-line" /> Real coursework. Organized with purpose.</div>
          </div>
        </section>

        <section className="content-section about-section" id="about">
          <div className="site-container">
            <div className="section-heading">
              <div><p className="section-kicker"><span>01</span> / ABOUT ME</p><h2>Grounded in curiosity.<br /><span>Driven by understanding.</span></h2></div>
              <p className="section-aside">Security is more than finding a weakness. It is learning how systems connect—and how to protect them responsibly.</p>
            </div>
            <div className="about-grid">
              <article className="about-story">
                <div className="story-mark"><BookOpenText aria-hidden="true" /></div>
                <div><h3>A little about my path</h3><p>I’m building practical cybersecurity skills through academic labs and coursework. This portfolio brings together explorations in network enumeration, security fundamentals, and the habits that make careful technical work possible.</p><p className="placeholder-note">Personalize this introduction with your own story.</p></div>
              </article>
              <article className="education-card">
                <div className="education-icon"><GraduationCap aria-hidden="true" /></div><p className="mono-label">ACADEMIC BACKGROUND</p>
                <h3>Your program goes here</h3><p>Add your school, course, and expected graduation year.</p>
                <div className="education-rule"><span /> EDITABLE PROFILE DETAIL</div>
              </article>
              <article className="about-values">
                <span className="value-index">01—03</span><h3>How I like to work</h3>
                <ul><li><Check aria-hidden="true" /> Stay curious, document clearly</li><li><Check aria-hidden="true" /> Practice responsibly in lab settings</li><li><Check aria-hidden="true" /> Keep learning from every challenge</li></ul>
              </article>
            </div>
          </div>
        </section>

        <section className="content-section portfolio-section" id="portfolio">
          <div className="site-container">
            <div className="section-heading portfolio-heading">
              <div><p className="section-kicker"><span>02</span> / ACADEMIC PORTFOLIO</p><h2>Work, filed with <span>intention.</span></h2><p className="heading-description">Browse original coursework by academic period and category. Select any document to open a larger preview.</p></div>
              {showUploadControls && <button className="button button-primary" type="button" onClick={() => setUploadDialogOpen(true)}><Plus aria-hidden="true" /> Add document</button>}
            </div>
            <div className="archive-shell">
              <aside className="archive-sidebar" aria-label="Academic portfolio folders">
                <div className="sidebar-title"><FolderClosed aria-hidden="true" /><span>DIRECTORY</span></div>
                <p className="sidebar-root">ACADEMIC PORTFOLIO</p>
                <div className="period-tabs" role="tablist" aria-label="Academic period">
                  {(["All", "Midterms", "Finals"] as const).map((period) => (
                    <button key={period} className={`period-tab ${activePeriod === period ? "is-active" : ""}`} type="button" role="tab" aria-selected={activePeriod === period} onClick={() => setActivePeriod(period)}>
                      <span>{period === "All" ? "All files" : period}</span><span className="period-count">{documentsIn(period, "All").toString().padStart(2, "0")}</span>
                    </button>
                  ))}
                </div>
                <p className="sidebar-subtitle">CATEGORIES</p>
                <div className="category-list">
                  {(["All", "Laboratory", "Lecture"] as const).map((category) => (
                    <button key={category} className={`category-button ${activeCategory === category ? "is-active" : ""}`} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
                      <span className="category-name"><FolderClosed aria-hidden="true" /> {category === "All" ? "All categories" : category}</span><span className="category-count">{documentsIn(activePeriod, category).toString().padStart(2, "0")}</span>
                    </button>
                  ))}
                </div>
                <div className="sidebar-footnote"><HardDrive aria-hidden="true" /> ORIGINAL ARCHIVE · 16 FILES</div>
              </aside>
              <div className="archive-main">
                <div className="archive-toolbar">
                  <div className="folder-breadcrumb" aria-label={`Academic Portfolio / ${activePeriod} / ${activeCategory}`}>
                    <span>Academic Portfolio</span><ChevronRight aria-hidden="true" /><span>{activePeriodLabel}</span><ChevronRight aria-hidden="true" /><strong>{activeCategoryLabel}</strong>
                  </div>
                  <span className="archive-file-count">{activeDocuments.length} {activeDocuments.length === 1 ? "DOCUMENT" : "DOCUMENTS"}</span>
                </div>
                {activeDocuments.length > 0 ? (
                  <div className="document-grid">
                    {activeDocuments.map((document) => (
                      <button key={document.id} className="document-card" type="button" aria-label={`Preview ${document.filename}`} onClick={() => setSelectedPreview(document)}>
                        <span className="document-thumbnail">
                          {document.mediaType === "image" ? <img src={document.url} alt="" width="720" height="480" loading="lazy" /> : <span className="pdf-thumbnail"><FileText aria-hidden="true" /><small>PDF</small></span>}
                          <span className="thumbnail-open"><ArrowRight aria-hidden="true" /></span>
                        </span>
                        <span className="document-card-info">
                          <span className="document-title">{document.title ?? displayTitle(document.filename)}</span>
                          <span className="document-fileline"><span>{document.filename}</span>{document.temporary && <span className="temporary-tag">TEMPORARY</span>}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="empty-folder"><FolderClosed aria-hidden="true" /><h3>This folder is ready for work.</h3><p>Add a document to {activePeriodLabel} / {activeCategoryLabel} to get started.</p>{showUploadControls && <button className="button button-outline" type="button" onClick={() => setUploadDialogOpen(true)}><Plus aria-hidden="true" /> Add document</button>}</div>
                )}
                <div className="archive-footer-note"><span><LockKeyhole aria-hidden="true" /> ORIGINAL FILENAMES PRESERVED</span><span>ADDED FILES ARE TEMPORARY IN THIS DEMO</span></div>
              </div>
            </div>
            <p className="archive-caption">A clear directory makes good work easier to revisit.</p>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="site-container">
            <div className="section-heading">
              <div><p className="section-kicker"><span>03</span> / SKILLS & INTERESTS</p><h2>Building a <span>solid foundation.</span></h2></div>
              <p className="section-aside">A practical toolkit in progress—strengthened through study, repetition, and careful experimentation.</p>
            </div>
            <div className="skills-grid">
              <article className="skill-card"><div className="skill-card-top"><span>01</span><ShieldCheck aria-hidden="true" /></div><h3>Cybersecurity</h3><p>Security fundamentals, vulnerability awareness, and responsible practice in lab environments.</p><div className="skill-tags"><span>Security basics</span><span>Ethical labs</span></div></article>
              <article className="skill-card"><div className="skill-card-top"><span>02</span><Network aria-hidden="true" /></div><h3>Networking</h3><p>Network concepts, enumeration exercises, and understanding how connected systems communicate.</p><div className="skill-tags"><span>Network fundamentals</span><span>Enumeration</span></div></article>
              <article className="skill-card"><div className="skill-card-top"><span>03</span><Terminal aria-hidden="true" /></div><h3>Linux</h3><p>Command-line workflows, navigating file systems, and building confidence with technical tools.</p><div className="skill-tags"><span>Command line</span><span>System basics</span></div></article>
              <article className="skill-card"><div className="skill-card-top"><span>04</span><Laptop aria-hidden="true" /></div><h3>Technical practice</h3><p>Clear lab notes, structured troubleshooting, and communicating what each exercise teaches.</p><div className="skill-tags"><span>Documentation</span><span>Problem solving</span></div></article>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="site-container contact-layout">
            <div className="contact-copy"><p className="section-kicker"><span>04</span> / CONTACT</p><h2>Let’s talk about<br /><span>what we can secure.</span></h2><p>Have a project, opportunity, or a good security question? I’d be glad to connect.</p></div>
            <div className="contact-links">
              <a className="contact-link" href="mailto:your.email@example.com"><span className="contact-link-icon"><Mail aria-hidden="true" /></span><span><small>EMAIL</small><strong>your.email@example.com</strong></span><ArrowRight aria-hidden="true" /></a>
              <a className="contact-link" href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noreferrer"><span className="contact-link-icon linkedin-mark">in</span><span><small>LINKEDIN</small><strong>linkedin.com/in/your-profile</strong></span><ArrowRight aria-hidden="true" /></a>
              <a className="contact-link" href="https://github.com/your-username" target="_blank" rel="noreferrer"><span className="contact-link-icon github-mark">GH</span><span><small>GITHUB</small><strong>github.com/your-username</strong></span><ArrowRight aria-hidden="true" /></a>
              <p className="contact-placeholder-note">Replace these sample contact details with your own links.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="site-container footer-content"><a className="footer-wordmark" href="#home"><span>{portfolioProfile.monogram}</span> {portfolioProfile.displayName.toUpperCase()}</a><p>Built on curiosity. Practiced responsibly.</p><a href="#home" className="back-to-top">BACK TO TOP <ArrowDown aria-hidden="true" /></a></div></footer>

      <Dialog open={uploadDialogOpen} onOpenChange={onUploadDialogChange}>
        <DialogContent className="upload-dialog">
          <DialogHeader className="dialog-heading"><span className="dialog-overline"><Plus aria-hidden="true" /> NEW PORTFOLIO FILE</span><DialogTitle>Add a document</DialogTitle><DialogDescription>Choose where it belongs, then add a file for this preview session.</DialogDescription></DialogHeader>
          <form className="upload-form" onSubmit={addDocument}>
            <label className="form-field"><span>Document title <b>*</b></span><Input value={uploadTitle} onChange={(event) => setUploadTitle(event.currentTarget.value)} placeholder="e.g. Network mapping exercise" required /></label>
            <label className="form-field"><span>Description <small>OPTIONAL</small></span><Textarea value={uploadDescription} onChange={(event) => setUploadDescription(event.currentTarget.value)} placeholder="Add a short note about this work" rows={3} /></label>
            <div className="form-select-grid">
              <label className="form-field"><span>Academic period</span><Select value={uploadPeriod} onValueChange={(value) => { if (value === "Midterms" || value === "Finals") setUploadPeriod(value); }}><SelectTrigger aria-label="Academic period"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Midterms">Midterms</SelectItem><SelectItem value="Finals">Finals</SelectItem></SelectContent></Select></label>
              <label className="form-field"><span>Category</span><Select value={uploadCategory} onValueChange={(value) => { if (value === "Laboratory" || value === "Lecture") setUploadCategory(value); }}><SelectTrigger aria-label="Category"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Laboratory">Laboratory</SelectItem><SelectItem value="Lecture">Lecture</SelectItem></SelectContent></Select></label>
            </div>
            <div className="destination-preview"><span className="mono-label">DESTINATION</span><p>Academic Portfolio / <strong>{uploadPeriod}</strong> / <strong>{uploadCategory}</strong></p></div>
            <label className="form-field file-field"><span>Document file <b>*</b></span><Input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf" onChange={onFileChange} aria-label="Choose a document file" /><small>JPG, PNG, WEBP, or PDF</small></label>
            {selectedUpload && <div className="selected-file"><FileText aria-hidden="true" /><span>{selectedUpload.filename}</span><Check aria-hidden="true" /></div>}
            {uploadError && <p className="upload-error" role="alert">{uploadError}</p>}
            <p className="temporary-notice"><LockKeyhole aria-hidden="true" /> Added files are temporary and clear when this page is refreshed.</p>
            <div className="upload-actions"><button className="button button-outline" type="button" onClick={() => onUploadDialogChange(false)}>Cancel</button><button className="button button-primary" type="submit">Add to folder <ArrowRight aria-hidden="true" /></button></div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedPreview !== null} onOpenChange={(open) => { if (!open) setSelectedPreview(null); }}>
        <DialogContent className="preview-dialog">
          {selectedPreview && <>
            <DialogHeader className="preview-header"><span className="mono-label">{selectedPreview.period} / {selectedPreview.category}</span><DialogTitle>{selectedPreview.title ?? displayTitle(selectedPreview.filename)}</DialogTitle><DialogDescription>{selectedPreview.filename}</DialogDescription></DialogHeader>
            <div className="preview-media">{selectedPreview.mediaType === "image" ? <img src={selectedPreview.url} alt={selectedPreview.filename} width="1200" height="900" /> : <iframe src={selectedPreview.url} title={`Preview of ${selectedPreview.filename}`} />}</div>
            {selectedPreview.description && <p className="preview-description">{selectedPreview.description}</p>}
            {selectedPreview.temporary && <p className="preview-temporary">Temporary preview · this file is not permanently saved</p>}
          </>}
        </DialogContent>
      </Dialog>
    </div>
  );
}