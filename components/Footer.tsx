import { Logo } from "./Icon";
export default function Footer() {
    return (
        <footer className="wrap">
            <Logo />
            <a href="https://infrawrench.com">Built by Infrawrench</a>
            <a href="https://github.com/Infrawrench/schist">Source code ↗</a>
            <a href="https://github.com/Infrawrench/schist/issues">Report an issue ↗</a>
            <a href="https://backers.schist.app">Back Schist ↗</a>
        </footer>
    );
}
