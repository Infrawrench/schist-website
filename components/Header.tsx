import { Logo } from "./Icon";
import { releases } from "./DownloadButton";

export default function Header() {
    return (
        <header className="wrap top">
            <Logo />
            <nav aria-label="Main">
                <a href="#cloud">Cloud</a>
                <a className="source" href="https://github.com/Infrawrench/schist">
                    GitHub ↗
                </a>
                <a className="button primary" id="quick-download" href={releases}>
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
                    </svg>
                    Download free
                </a>
            </nav>
        </header>
    );
}
