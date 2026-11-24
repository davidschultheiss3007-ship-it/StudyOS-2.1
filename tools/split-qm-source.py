"""Create lossless web downloads below the Cloudflare Pages asset limit.

Run manually from the repository root with Python and PyMuPDF installed.
The original source stays unchanged. Every output page is checked against
the original for both extracted text and rendered pixels before release.
"""

from pathlib import Path
import pymupdf

SOURCE_DIR = Path("sources/semester-5/Qualitätsmanagement")
OUTPUT_DIR = SOURCE_DIR / "web"
PARTS = [(1, 120), (121, 234), (235, 327)]
LIMIT = 25 * 1024 * 1024


def main():
    OUTPUT_DIR.mkdir(exist_ok=True)
    checked = 0
    with pymupdf.open(SOURCE_DIR / "Vorlesung gesamt.pdf") as original:
        assert len(original) == PARTS[-1][1], "Source page count changed; review ranges."
        for number, (first, last) in enumerate(PARTS, start=1):
            target = OUTPUT_DIR / f"qm-teil-{number}-seiten-{first:03d}-{last:03d}.pdf"
            with pymupdf.open() as part:
                part.insert_pdf(original, from_page=first - 1, to_page=last - 1)
                part.set_metadata(original.metadata)
                # Viewers retain the page numbering used by the source notes.
                part.set_page_labels([
                    {"startpage": 0, "prefix": "", "style": "D", "firstpagenum": first}
                ])
                part.save(target, garbage=4, deflate=True, use_objstms=1)
            assert target.stat().st_size < LIMIT, f"Asset too large: {target}"
            with pymupdf.open(target) as saved:
                assert len(saved) == last - first + 1
                for index, page in enumerate(saved):
                    source = original[first - 1 + index]
                    assert page.get_text() == source.get_text(), f"Text changed: {first + index}"
                    before = source.get_pixmap(alpha=False)
                    after = page.get_pixmap(alpha=False)
                    assert (before.width, before.height, before.digest) == (
                        after.width, after.height, after.digest
                    ), f"Rendered page changed: {first + index}"
                    checked += 1
            print(f"{target.name}: {last - first + 1} pages, {target.stat().st_size} bytes")
    print(f"PASS: {checked} pages, identical text and rendered pixels; all assets below 25 MiB.")


if __name__ == "__main__":
    main()
