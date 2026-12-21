import Backers from "./Backers";
import DownloadButton, { releases } from "./DownloadButton";
import { jsMinify } from "../utils/minifiers";

const subjects = {
    towers: "Three steep rock towers in the Dolomites",
    water: "A turquoise mountain lake",
    autumn: "Golden larches reflected in a lake",
    boat: "A single boat on still water",
    meadow: "A rocky peak rising above a meadow",
    forest: "Fir trees beside a mountain lake",
    ridge: "Sunrise over a jagged ridge",
    cabins: "Wooden mountain cabins",
    dusk: "A ridgeline reflected in water at dusk",
};

function Photo({ name }: { name: keyof typeof subjects }) {
    return <img src={`/alpine/${name}.jpg`} alt={subjects[name]} />;
}

function ContactSheet() {
    return (
        <div className="sheet" aria-hidden="true">
            <div className="window">
                <div className="window-head">
                    <span>▦</span> Alpine studies <small>09 files</small>
                </div>
                <div className="frames">
                    {(
                        [
                            "ridge",
                            "boat",
                            "towers",
                            "water",
                            "dusk",
                            "meadow",
                            "forest",
                            "cabins",
                            "autumn",
                        ] as const
                    ).map((name) => (
                        <Photo name={name} key={name} />
                    ))}
                </div>
            </div>
            <div className="cover">
                <div className="folio">
                    FIELD JOURNAL <span>VOL. 01</span>
                </div>
                <b>Alta</b>
                <Photo name="autumn" />
                <div className="folio">
                    THE DOLOMITES <span>46° N</span>
                </div>
            </div>
        </div>
    );
}

const tools = [
    {
        name: "Gallery",
        title: "Find the frame worth keeping.",
        text: "Watch folders where they already live. Compare similar shots, flag your picks and collect them in a bucket. A single photo can belong to several buckets without duplicating the original.",
    },
    {
        name: "RAW & layers",
        title: "Bring out the light.",
        text: "Adjust white balance and exposure in RAW, then retouch on separate layers. Use masks to keep a change local. Schist saves gallery edits beside the original, so you can return to an earlier version.",
    },
    {
        name: "Design",
        title: "Give the series a page.",
        text: "Set up a multi-page document, place photographs in frames and flow text between columns. Define styles once and reuse them across a book, zine or client proof.",
    },
];

const demo = jsMinify`
(() => {
    const controls = document.querySelector(".tools");
    const buttons = [...controls.querySelectorAll("button")];
    const sections = [...document.querySelectorAll(".workflow")];
    function show(i) {
        buttons.forEach((btn,n) => btn.setAttribute("aria-pressed",String(i===n)));
        sections.forEach((section,n) => section.hidden=i!==n);
    }
    buttons.forEach((btn,i)=>btn.addEventListener("click",()=>show(i)));
    show(0);
    controls.hidden = false;
    document.querySelector("#show-design").addEventListener("click",()=>show(2));
    const slider = document.querySelector("#compare");
    slider.addEventListener("input",()=>slider.parentElement.style.setProperty("--split",slider.value+"%"));
})();
`;

function Workflow() {
    return (
        <section id="workflow" className="wrap block">
            <div className="section-title">
                <h2>One shoot, three tools.</h2>
                <div className="tools" role="group" aria-label="Explore the workflow" hidden>
                    {tools.map((tool, i) => (
                        <button type="button" key={tool.name} aria-controls={"tool-" + i}>
                            {tool.name}
                        </button>
                    ))}
                </div>
            </div>
            {tools.map((tool, i) => (
                <article className="workflow" id={"tool-" + i} key={tool.name}>
                    <div className="detail">
                        <div className="eyebrow">
                            0{i + 1} / {tool.name}
                            {i === 2 ? " · v1 preview" : ""}
                        </div>
                        <h3>{tool.title}</h3>
                        <p>{tool.text}</p>
                        {i === 1 && <small>Drag the divider to compare two colour treatments.</small>}
                        {i === 2 && (
                            <a className="under" href="#formats">
                                Check layout support ↓
                            </a>
                        )}
                    </div>
                    {i === 0 && (
                        <div
                            className="picks"
                            role="img"
                            aria-label="Example selection of three alpine photographs"
                        >
                            <Photo name="water" />
                            <Photo name="towers" />
                            <Photo name="dusk" />
                            <span>Alpine studies &nbsp; / &nbsp; Selects</span>
                            <span>3 picks</span>
                        </div>
                    )}
                    {i === 1 && (
                        <div className="compare">
                            <Photo name="forest" />
                            <Photo name="forest" />
                            <span aria-hidden="true">↔</span>
                            <input
                                type="range"
                                id="compare"
                                defaultValue={45}
                                min="0"
                                max="100"
                                aria-label="Compare photo treatments"
                            />
                        </div>
                    )}
                    {i === 2 && (
                        <div
                            className="spread"
                            role="img"
                            aria-label="Example two-page magazine layout with a headline, photo frames and a page number"
                        >
                            <div>
                                <span>ALTA &nbsp; / &nbsp; 01</span>
                                <b>
                                    The quiet
                                    <br />
                                    of the Alps
                                </b>
                                <Photo name="ridge" />
                                <span>First light in the Dolomites</span>
                            </div>
                            <div>
                                <Photo name="boat" />
                                <span>02 &nbsp; — &nbsp; 03</span>
                            </div>
                        </div>
                    )}
                </article>
            ))}
        </section>
    );
}

export default function Main() {
    return (
        <main id="main">
            <section className="wrap hero">
                <div>
                    <div className="eyebrow">
                        <span className="dot" /> Free &amp; open source
                    </div>
                    <h1>
                        From camera roll
                        <br />
                        <em>to printed page.</em>
                    </h1>
                    <p>
                        Organize photos, develop RAW files and edit in layers, all in one gallery. See
                        the{" "}
                        <a id="show-design" href="#workflow">
                            page design tools coming in v1
                        </a>
                        .
                    </p>
                    <DownloadButton />
                </div>
                <ContactSheet />
            </section>
            <Workflow />
            <section id="cloud" className="cloud">
                <div className="wrap cloud-inner">
                    <div className="guest">
                        <div className="folio">
                            Alpine studies <span>03 / SELECTS</span>
                        </div>
                        <Photo name="ridge" />
                        <Photo name="meadow" />
                        <Photo name="boat" />
                    </div>
                    <div>
                        <div className="eyebrow">Schist Cloud · Optional</div>
                        <h2>Share the selects.</h2>
                        <p>
                            Send a client one link to a folder or bucket. They can browse previews
                            without signing in. The gallery follows your changes, and you can stop
                            sharing at any time.
                        </p>
                        <a className="button outline" href="https://cloud.schist.app">
                            Open Schist Cloud ↗
                        </a>
                    </div>
                </div>
            </section>
            <section className="wrap block support" id="formats">
                <div>
                    <div className="eyebrow">File support</div>
                    <h2>Before you start.</h2>
                    <p>
                        Page design and the combined photo and layout gallery are part of the upcoming v1
                        release. The current desktop download has a smaller toolset.
                    </p>
                    <a className="under" href={releases}>
                        Read the release notes ↗
                    </a>
                </div>
                <div>
                    <details open>
                        <summary>InDesign and page layouts</summary>
                        <p>
                            In the v1 preview, start a layout with New File → Design. Open and save IDML,
                            or import supported parts of an INDD file and save a new IDML copy. Check
                            fonts, linked artwork and text flow before printing. INDD export is
                            unavailable.
                        </p>
                    </details>
                    <details>
                        <summary>Photoshop and RAW files</summary>
                        <p>
                            Work with PSD layers and masks, or develop supported camera RAW files. Some
                            effects and complex layers can render differently. Keep your source files and
                            check important edits in the destination app.
                        </p>
                    </details>
                    <details>
                        <summary>Desktop, browser and Cloud</summary>
                        <p>
                            Use the desktop app for watched folders and camera import. The browser editor
                            has a smaller set of tools. Local editing works without a Cloud account.
                            Guest links share previews of Cloud files, including future additions, and
                            exclude subfolders.
                        </p>
                    </details>
                    <details>
                        <summary>Plugins and automation</summary>
                        <p>
                            Run supported Photoshop filter plugins on desktop or connect an agent to the
                            editor through MCP. Plugin compatibility depends on the platform and the
                            individual plugin.
                        </p>
                    </details>
                </div>
            </section>
            <Backers />
            <script dangerouslySetInnerHTML={{ __html: demo }} />
        </main>
    );
}
