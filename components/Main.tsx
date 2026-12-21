import Backers from "./Backers";
import DownloadButton, { releases } from "./DownloadButton";
import { Hero, TourControls } from "./Tour";

function Library() {
    return (
        <section className="wrap features" aria-label="Organize your library">
            <article>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 7V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7zm0 3h20" />
                </svg>
                <h2>Keep your folders.</h2>
                <p>
                    Point Schist at a folder on your drive. New photos appear in the gallery without
                    a second copy or a Cloud account.
                </p>
            </article>
            <article>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
                <h2>Browse by place.</h2>
                <p>
                    Remember the lake but forget the date? Open the world map and pick a pin to see
                    the geotagged photos you took there.
                </p>
            </article>
            <article>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m12 2 3.1 6.5 7.1 1-5.1 5 1.2 7L12 18l-6.3 3.5 1.2-7-5.1-5 7.1-1Z" />
                </svg>
                <h2>Make a shortlist.</h2>
                <p>
                    Use buckets to group your picks. The same shot can sit in a client selection
                    and your portfolio without moving the file.
                </p>
            </article>
        </section>
    );
}

function Compare() {
    return (
        <section className="wrap split" aria-labelledby="pick-title">
            <div>
                <div className="label">Compare</div>
                <h2 id="pick-title">Which shot would you keep?</h2>
                <p>
                    Select two photos and press <kbd>C</kbd> in the gallery. Zoom in on one and the
                    other follows, so you can check the same detail in both.
                </p>
                <p className="hint">Pick a shot here to see it in Photo Development.</p>
            </div>
            <div className="pair">
                <img
                    src="/tour/pair.webp"
                    loading="lazy"
                    alt="Tre Cime di Lavaredo in cool light on the left and at sunset on the right"
                    width="1230"
                    height="779"
                />
                <a href="/tour/before.webp" data-preview="03 Towers.jpg · Photo Development">
                    <span>Pick the left ↗</span>
                </a>
                <a href="/tour/sunset.webp" data-preview="10 Sunset.jpg · Photo Development">
                    <span>Pick the right ↗</span>
                </a>
            </div>
        </section>
    );
}

function Darkroom() {
    return (
        <section className="dark" aria-labelledby="edit-title">
            <div className="wrap split">
                <div>
                    <div className="label">Photo development</div>
                    <h2 id="edit-title">Bring out the light.</h2>
                    <p>
                        Drag across the photo to see how lifting the shadows reveals texture in the
                        rock. Open the editor and you’ll find the light and color adjustments on
                        separate layers.
                    </p>
                    <a
                        className="under"
                        href="/tour/layers.webp"
                        data-preview="03 Towers.jpg · Light and Hue/Saturation layers"
                    >
                        See the layer stack ↗
                    </a>
                </div>
                <figure>
                    <div className="wipe">
                        <img
                            loading="lazy"
                            src="/tour/before.webp"
                            alt="Mountain towers in shadow"
                        />
                        <img
                            loading="lazy"
                            src="/tour/after.webp"
                            alt="The same photo with brighter shadows and warmer rock"
                        />
                        <span aria-hidden="true" />
                        <input
                            type="range"
                            id="split"
                            defaultValue={45}
                            min={0}
                            max={100}
                            aria-label="Percentage of the original photo visible"
                        />
                    </div>
                    <figcaption>
                        <span>Original</span>
                        <span>Edited in Schist</span>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}

const selects = [
    ["water", "02 Water.jpg", "A turquoise mountain lake"],
    ["autumn", "04 Autumn.jpg", "Autumn trees reflected in a lake"],
    ["dusk", "09 Dusk.jpg", "The last light on a mountain lake"],
];

function Cloud() {
    return (
        <section id="cloud" className="wrap split" aria-labelledby="share-title">
            <div>
                <div className="label">Schist Cloud · Optional</div>
                <h2 id="share-title">Share your picks.</h2>
                <p>
                    Send a link to a Cloud folder or bucket. Guests can browse filenames and
                    previews without signing in. Add a photo and it joins the gallery. Stop sharing
                    to revoke the link.
                </p>
                <a className="button primary" href="https://cloud.schist.app">
                    Open Schist Cloud ↗
                </a>
            </div>
            <figure className="guest" aria-label="Sample guest gallery">
                <figcaption>
                    Alpine lakes <span>3 files · Schist</span>
                </figcaption>
                {selects.map(([image, name, alt]) => (
                    <a
                        key={image}
                        href={"/alpine/" + image + ".jpg"}
                        data-preview={"Alpine lakes · " + name}
                    >
                        <img loading="lazy" src={"/alpine/" + image + ".jpg"} alt={alt} />
                        {name}
                    </a>
                ))}
            </figure>
        </section>
    );
}

function Support() {
    return (
        <section className="wrap split support" id="formats">
            <div>
                <h2>Before you start.</h2>
                <p>
                    These screenshots show the desktop build in development for v1. The latest
                    public release has a smaller toolset.
                </p>
                <a className="under" href={releases}>
                    Read the release notes ↗
                </a>
            </div>
            <div>
                <details open>
                    <summary>What happens to my originals?</summary>
                    <p>
                        When you save a gallery edit, Schist stores the layers beside your original
                        in a separate .schist file. You can return to a previous edit or export a
                        finished copy.
                    </p>
                </details>
                <details>
                    <summary>Can I open RAW and Photoshop files?</summary>
                    <p>
                        Develop supported camera RAW files and work with PSD layers and masks. Some
                        effects and complex layers can render differently. Keep your source files
                        and check important edits in the destination app.
                    </p>
                </details>
                <details>
                    <summary>Can I work with InDesign layouts?</summary>
                    <p>
                        In the v1 preview, choose New File → Design to create a layout. Place photos
                        in frames and flow text across pages. Open and save IDML files, or import
                        supported parts of an INDD file and save an IDML copy. Check fonts, linked
                        artwork and text flow. INDD export is unavailable.
                    </p>
                </details>
                <details>
                    <summary>Do I need Cloud?</summary>
                    <p>
                        You can organize and edit local files without an account. Cloud adds remote
                        storage and sharing. Anyone with a guest link can see previews, including
                        future additions. Folder links exclude subfolders. Bucket links follow
                        membership and smart rules.
                    </p>
                </details>
                <details>
                    <summary>What works in the browser?</summary>
                    <p>
                        <a className="under" href="https://try.schist.app">
                            Try the browser editor
                        </a>{" "}
                        for individual images. Use the desktop app for the full gallery, watched
                        folders, camera import and supported Photoshop filter plugins.
                    </p>
                </details>
            </div>
        </section>
    );
}

export default function Main() {
    return (
        <main id="main">
            <Hero />
            <Library />
            <Compare />
            <Darkroom />
            <Cloud />
            <Support />
            <section className="download">
                <h2>Start with a folder.</h2>
                <p>Schist is free and open source.</p>
                <DownloadButton />
            </section>
            <Backers />
            <TourControls />
        </main>
    );
}
