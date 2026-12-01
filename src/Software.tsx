import { ArrowDownToLine, Captions, CircleHelp, Film, Monitor, ShieldCheck } from 'lucide-react';
import { asset, Eyebrow, Heading, PageIntro, ProjectImage } from './components';
import { captioncraft, getCaptionCraftRelease } from './data/captioncraft';
import { captioncraftPath } from './routes';

function CaptionCraftIcon({ base }: { base: string }) {
  return <img className="software-icon" src={asset(base, captioncraft.icon)} width="64" height="64" alt="" />;
}

export function Software({ base }: { base: string }) {
  const release = getCaptionCraftRelease();
  return <>
    <PageIntro label="Product division" title={captioncraft.division}>Desktop software developed by CHANSO Technology Group.</PageIntro>
    <section className="wrap content-section" aria-labelledby="software-products">
      <h2 id="software-products" className="visually-hidden">CHANSO software products</h2>
      <article className="panel software-listing">
        <CaptionCraftIcon base={base} />
        <div>
          <h3>{captioncraft.name}</h3><p>{captioncraft.description}</p>
          <p className="software-status">{release ? `Version ${release.version} available for ${captioncraft.platform}` : `${captioncraft.platform} · Internal release candidate`}</p>
        </div>
        <a className="button button-primary" href={base + captioncraftPath}>Explore CaptionCraft</a>
      </article>
    </section>
  </>;
}

function Screenshot({ index, base, eager }: { index: 0 | 1; base: string; eager?: boolean }) {
  const screenshot = captioncraft.screenshots[index];
  return <figure className="software-screenshot">
    <a href={asset(base, screenshot.file)} aria-label={`View full-size ${screenshot.caption}`}>
      <ProjectImage visual={screenshot} base={base} eager={eager} />
    </a>
    <figcaption>{screenshot.caption}. Captured from the internal app using synthetic media.</figcaption>
  </figure>;
}

export function CaptionCraft({ base }: { base: string }) {
  const release = getCaptionCraftRelease();
  const supportUrl = `${base}contact/?service=${captioncraft.supportKey}`;
  return <>
    <section className="page-intro software-hero"><div className="wrap software-hero-inner">
      <div className="software-hero-copy">
        <CaptionCraftIcon base={base} />
        <Eyebrow>{captioncraft.division}</Eyebrow>
        <h1>{captioncraft.name}</h1>
        <p>{captioncraft.description} Work with local video and SRT files.</p>
        <div className="button-row">
          <a className="button button-primary" href="#windows-download">{release ? 'Windows download' : 'Windows download status'}</a>
          <a className="button button-secondary" href="#documentation">Documentation</a>
        </div>
      </div>
      <Screenshot index={0} base={base} eager />
    </div></section>

    <div className="wrap content-section">
      <section aria-labelledby="captioncraft-features">
        <h2 id="captioncraft-features">From SRT to captioned video</h2>
        <div className="three-col software-feature-grid">
          <article className="panel"><Captions className="panel-icon" size={24} aria-hidden="true" /><h3>Edit subtitles</h3><p>Import an SRT file, edit caption text and timing, and review the cues against your video.</p></article>
          <article className="panel"><Monitor className="panel-icon" size={24} aria-hidden="true" /><h3>Frame and style</h3><p>Pick portrait, landscape or square output. Preview captions with your framing and caption style.</p></article>
          <article className="panel"><Film className="panel-icon" size={24} aria-hidden="true" /><h3>Save and export</h3><p>Keep an editable project file and render an MP4 with the captions burned into the video.</p></article>
        </div>
      </section>

      <div className="two-col ancillary software-overview">
        <Screenshot index={1} base={base} />
        <section className="panel" aria-labelledby="captioncraft-requirements">
          <h2 id="captioncraft-requirements">System requirements</h2>
          <dl className="stacked-definitions">
            <div><dt>Target platform</dt><dd>{captioncraft.platform} desktop</dd></div>
            <div><dt>Verified input workflow</dt><dd>H.264/AAC MP4 with SRT subtitles</dd></div>
            <div><dt>Local files</dt><dd>Space for the extracted app, your source media and exports</dd></div>
          </dl>
          <p>Minimum Windows version, RAM and disk requirements are pending public release validation.</p>
        </section>
      </div>

      <section className="panel detail-panel ancillary" id="windows-download" aria-labelledby="captioncraft-download-title">
        <ArrowDownToLine className="panel-icon" size={26} aria-hidden="true" />
        <h2 id="captioncraft-download-title">Windows download</h2>
        <dl className="stacked-definitions definition-grid">
          <div><dt>Version</dt><dd>{release?.version ?? `${captioncraft.candidateVersion} internal candidate`}</dd></div>
          <div><dt>Public release status</dt><dd>{release ? 'Available' : 'Download unavailable'}</dd></div>
          <div><dt>Package</dt><dd>{captioncraft.platform} portable ZIP</dd></div>
        </dl>
        {release ? <div className="button-row">
          <a className="button button-primary" href={release.downloadUrl}>Download Windows ZIP</a>
          <a className="button button-secondary" href={release.releaseUrl}>View release on GitHub</a>
        </div> : <p>Public downloads open after the Windows package passes launch, playback, security and distribution checks.</p>}
      </section>

      <div className="two-col ancillary">
        <section className="panel" aria-labelledby="captioncraft-install">
          <h2 id="captioncraft-install">Install from the portable ZIP</h2>
          {!release && <p>Use these steps once a public package is available.</p>}
          <ol className="software-steps">
            <li>Download the versioned ZIP and verify its SHA-256 checksum.</li>
            <li>In File Explorer, choose <strong>Extract All</strong>. Keep the extracted files together.</li>
            <li>Open the extracted folder and run <strong>CaptionCraft.exe</strong>.</li>
          </ol>
        </section>
        <section className="panel" aria-labelledby="captioncraft-sha">
          <ShieldCheck className="panel-icon" size={24} aria-hidden="true" />
          <h2 id="captioncraft-sha">Verify the SHA-256 checksum</h2>
          <p>In PowerShell, run <code>Get-FileHash</code> with the downloaded ZIP path. Extract the ZIP only if the hash matches the value published for that version.</p>
          {release ? <>
            <pre className="software-code"><code>{`Get-FileHash -LiteralPath '.\\${release.filename}' -Algorithm SHA256`}</code></pre>
            <p>Expected SHA-256</p><code className="software-code">{release.sha256}</code>
          </> : <p>The checksum will appear here with the approved ZIP.</p>}
        </section>
      </div>

      <section className="ancillary" id="documentation">
        <Heading title="Documentation and release notes" />
        <div className="two-col software-feature-grid">
          <article className="panel">
            <h3>Quick start</h3>
            <ol className="software-steps">
              <li>Choose <strong>New Project</strong>. In <strong>Video</strong>, import an MP4 and preview it.</li>
              <li>In <strong>Subtitles</strong>, import an SRT and edit the cues. Use <strong>Format</strong> and <strong>Style</strong> to preview the layout.</li>
              <li>Save a <code>.ccproject</code> file and keep the source media available. In <strong>Export</strong>, choose an MP4 destination and render.</li>
            </ol>
          </article>
          <article className="panel" id="release-notes">
            <h3>Release notes</h3>
            {release ? <a className="text-link" href={release.releaseUrl}>Read the notes for version {release.version}</a> : <>
              <p><strong>{captioncraft.candidateVersion} internal candidate</strong></p>
              <p>Internal testing covered MP4 preview, SRT editing, caption styling, output framing, saving and reopening a project, and MP4 export.</p>
              <p>Clean-machine playback and final package approval are still pending.</p>
            </>}
          </article>
        </div>
      </section>

      <section className="panel ancillary" id="license" aria-labelledby="captioncraft-license">
        <h2 id="captioncraft-license">Software license and third-party notices</h2>
        {release ? <p>See the license and third-party notices included with the ZIP and listed in the <a className="text-link inline-link" href={release.releaseUrl}>release notes</a>.</p> : <>
          <p>The CaptionCraft software license is pending approval.</p>
          <p>The internal build includes the Python runtime, Qt via PySide6, and FFmpeg/FFprobe. Final notices, license texts and applicable source information will be published for the exact approved package.</p>
        </>}
      </section>

      <section className="panel ancillary" id="support" aria-labelledby="captioncraft-support">
        <CircleHelp className="panel-icon" size={24} aria-hidden="true" />
        <h2 id="captioncraft-support">CHANSO Assistant</h2>
        <p>Find an answer here or prepare a CaptionCraft support request for the CHANSO team.</p>
        <div className="software-help">
          <details><summary>Can I download CaptionCraft?</summary><p>{release ? 'The approved portable ZIP is available above.' : 'The Windows package is still being qualified for public release.'} <a className="text-link inline-link" href="#windows-download">Check download status</a></p></details>
          <details><summary>How do I start a project?</summary><p>Import your video and an SRT file, then preview the caption style and framing. <a className="text-link inline-link" href="#documentation">Read the quick start</a></p></details>
          <details><summary>What should I include in a support request?</summary><p>Include the CaptionCraft version, Windows version, steps to reproduce the issue and the error message. Use sample media if you need to describe a playback problem.</p></details>
        </div>
        <a className="button button-primary" href={supportUrl}>Contact CaptionCraft support</a>
      </section>
    </div>
  </>;
}
