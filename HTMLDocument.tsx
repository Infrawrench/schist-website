import { Favicon } from "./components/Icon";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

const title = "Schist — Photo gallery, RAW editor and page design";
const description =
    "Organize your photos, develop RAW files, retouch with layers and lay out multi-page designs in one open source desktop app. Share selected galleries with Schist Cloud.";

export default function HTMLDocument() {
    return (
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href="https://schist.app/" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content="https://schist.app/" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Schist" />
                <meta property="og:image" content="https://schist.app/schist-512.png" />
                <meta name="theme-color" content="#101112" />
                <Favicon />
                <link rel="stylesheet" href="/studio.css" />
            </head>
            <body>
                <a className="skip" href="#main">
                    Skip to content
                </a>
                <Header />
                <Main />
                <Footer />
            </body>
        </html>
    );
}
