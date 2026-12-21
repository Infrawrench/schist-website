import { Logo } from "./Icon";

export default function Header() {
    return (
        <header className="wrap top">
            <Logo />
            <nav aria-label="Main">
                <a href="#workflow">Workflow</a>
                <a href="#cloud">Cloud</a>
                <a href="#formats">File support</a>
                <a href="https://github.com/Infrawrench/schist">GitHub ↗</a>
            </nav>
            <a className="small-cta" href="https://try.schist.app">
                Try in browser ↗
            </a>
        </header>
    );
}
