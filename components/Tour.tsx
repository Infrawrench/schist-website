import { jsMinify } from "../utils/minifiers";

const views = [
    {
        name: "Gallery",
        icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
        file: "grid",
        width: 1230,
        height: 520,
        alt: "Schist gallery with ten alpine photos, star ratings and two selections",
        caption: "Rate your favorites and flag your picks. Two shots are selected here.",
        next: "Compare the pair →",
    },
    {
        name: "Compare",
        icon: "M3 5h7v14H3zM14 5h7v14h-7z",
        file: "pair",
        width: 1230,
        height: 779,
        alt: "Two views of the same peaks at 1.56× zoom in Schist",
        caption: "Zoom and pan both shots together to check focus and detail.",
        next: "Develop the left shot →",
    },
    {
        name: "Develop",
        icon: "M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
        file: "after",
        width: 1440,
        height: 847,
        alt: "Photo Development with a histogram, light and color controls and a filmstrip",
        caption: "Keep the whole shoot in the filmstrip while you adjust the light.",
        next: "Show the layers →",
    },
    {
        name: "Layers",
        icon: "m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",
        file: "layers",
        width: 1440,
        height: 847,
        alt: "Schist’s editor with Hue/Saturation and Light adjustment layers above the photo",
        caption:
            "Light and Hue/Saturation sit above the original photo. You can still change either one.",
        next: "Back to the gallery ↺",
    },
];

const script = jsMinify`
(() => {
    const tabs = document.querySelector(".tools");
    const buttons = Array.from(tabs.querySelectorAll("button"));
    const panes = document.querySelectorAll(".workspace");
    function select(index) {
        panes.forEach((pane, i) => {
            pane.hidden = i !== index;
            buttons[i].setAttribute("aria-pressed", String(i === index));
        });
    }
    buttons.forEach((button, i) => {
        button.addEventListener("click", () => select(i));
        const next = panes[i].querySelector("button");
        next.hidden = false;
        next.addEventListener("click", () => {
            const index = (i + 1) % panes.length;
            select(index);
            buttons[index].focus({preventScroll:true});
            if (tabs.getBoundingClientRect().top < 0) tabs.scrollIntoView({block:"start"});
        });
    });
    tabs.hidden = false;

    const preview = document.querySelector("#preview");
    if (preview.showModal) {
        const image = preview.querySelector("img");
        const caption = preview.querySelector("p");
        document.querySelectorAll("a[data-preview]").forEach(link => {
            link.addEventListener("click", e => {
                if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                image.src = link.href;
                image.alt = link.querySelector("img")?.alt || link.dataset.preview;
                caption.textContent = link.dataset.preview;
                preview.showModal();
            });
        });
        preview.addEventListener("click", e => {
            if (e.target === preview) preview.close();
        });
    }
    const split = document.querySelector("#split");
    split.addEventListener("input", () => split.parentElement.style.setProperty("--split", split.value + "%"));
})();`;

export function Hero() {
    return (
        <section className="hero" aria-labelledby="headline">
            <div className="wrap">
                <h1 id="headline">
                    Your photo library, <span>ready to edit.</span>
                </h1>
                <p>
                    Browse the folders you already have. Compare shots, develop RAW files and
                    retouch in layers, all in one open source app.
                </p>
                <div className="tools" role="group" aria-label="Explore Schist workspaces" hidden>
                    {views.map((view, index) => (
                        <button
                            key={view.file}
                            aria-controls={view.file}
                            aria-pressed={index === 0}
                        >
                            <svg aria-hidden="true" viewBox="0 0 24 24">
                                <path d={view.icon} />
                            </svg>
                            {view.name}
                        </button>
                    ))}
                </div>
                <div aria-live="polite">
                    {views.map((view, index) => (
                        <figure
                            key={view.file}
                            id={view.file}
                            className="workspace"
                            hidden={index !== 0}
                        >
                            <a
                                className="frame"
                                href={"/tour/" + view.file + ".webp"}
                                data-preview={view.name + " · Schist desktop"}
                            >
                                <img
                                    src={"/tour/" + view.file + ".webp"}
                                    alt={view.alt}
                                    width={view.width}
                                    height={view.height}
                                    loading={index === 0 ? "eager" : "lazy"}
                                />
                            </a>
                            <figcaption>
                                <span>{view.caption}</span>
                                <button hidden>{view.next}</button>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function TourControls() {
    return (
        <>
            <dialog id="preview" aria-labelledby="preview-caption">
                <form method="dialog">
                    <p id="preview-caption" />
                    <button>Close ✕</button>
                </form>
                <img alt="" />
            </dialog>
            <script dangerouslySetInnerHTML={{ __html: script }} />
        </>
    );
}
