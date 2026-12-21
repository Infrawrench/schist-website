import { jsMinify } from "../utils/minifiers";
import LinuxDownloadModal from "./LinuxDownloadModal";

export const releases = "https://github.com/Infrawrench/schist/releases";
const script = jsMinify`
(() => {
    const button = document.querySelector("#download");
    const quick = document.querySelector("#quick-download");
    const label = document.querySelector("#download-label");
    const linux = document.querySelector("#linux-download-modal");
    const ua = navigator.userAgent;
    if (/Android|iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return;
    const platform = /Windows/.test(ua) ? "Windows" : /Macintosh/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "";
    if (!platform) return;
    if (platform === "macOS") {
        button.href = "${releases}/latest/download/Schist.dmg";
        quick.href = button.href;
        label.textContent = "Download for macOS";
    }
    if (platform === "Linux") {
        label.textContent = "Download for Linux";
        for (const trigger of [button, quick]) {
            trigger.setAttribute("aria-haspopup","dialog");
            trigger.addEventListener("click",e=>{ e.preventDefault(); linux.showModal(); });
        }
        linux.addEventListener("click",e=>{
            if(e.target !== linux) return;
            const rect = linux.getBoundingClientRect();
            if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) linux.close();
        });
    }
    fetch("https://api.github.com/repos/Infrawrench/schist/releases/latest", {signal:AbortSignal.timeout(7500)})
        .then(response=>response.json()).then(data=>{
            if (!/^v[0-9]+[.][0-9]+[.][0-9]+$/.test(data.tag_name) || !Array.isArray(data.assets)) throw Error();
            const version = data.tag_name.slice(1);
            const files = new Set(data.assets.map(asset=>asset.name));
            const href = file => "${releases}/download/"+data.tag_name+"/"+encodeURIComponent(file);
            const setup = "Schist-"+version+"-setup.exe";
            if(platform === "Windows" && files.has(setup)){
                quick.href=button.href=href(setup);
                label.textContent = "Download for Windows";
            }
            linux.querySelectorAll("[data-file]").forEach(link=>{
                const file = link.dataset.file.replace("$",version);
                if(!files.has(file)){link.remove(); return;}
                link.href=href(file);
                link.querySelector(".linux-modal__option-file").textContent=file;
            });
            linux.querySelector(".linux-modal__options").style.display="block";
            document.getElementById("releases").textContent = data.tag_name+" · All downloads";
        }).catch(()=>{
            linux.querySelector(".linux-modal__loading").textContent="Choose a Linux package on GitHub.";
        });
})();
`;

export default function DownloadButton() {
    return (
        <>
            <div className="actions">
                <a id="download" className="button primary" href={releases}>
                    <svg
                        aria-hidden="true"
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
                    </svg>
                    <span id="download-label">Download Schist</span>
                </a>
                <a className="button outline" href="https://try.schist.app">
                    Try the browser editor ↗
                </a>
            </div>
            <p className="platforms">
                macOS · Windows · Linux{" "}
                <a id="releases" href={releases}>
                    All downloads
                </a>
            </p>
            <LinuxDownloadModal modalId="linux-download-modal" />
            <script dangerouslySetInnerHTML={{ __html: script }} />
        </>
    );
}
