// Copied from Infrawrench/schist assets/logo.
export function Logo() {
    return (
        <a className="brand" href="/" aria-label="Schist home">
            <img src="/schist.svg" width="36" height="36" alt="" />
            Schist
        </a>
    );
}

export function Favicon() {
    return (
        <>
            <link rel="icon" type="image/svg+xml" href="/schist.svg" />
            <link rel="apple-touch-icon" href="/schist-512.png" />
        </>
    );
}
