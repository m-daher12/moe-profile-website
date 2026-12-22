"""Create the public CV from the private original without changing its layout.

Requires PyMuPDF. Keep the input PDF outside this repository.
Usage: python scripts/redact-cv.py /path/to/private-original.pdf
"""

import argparse
import re
from pathlib import Path

import pymupdf


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    args = parser.parse_args()
    output_dir = Path(__file__).resolve().parent.parent / "public" / "documents"
    output = output_dir / "Mohammad_Daher_CV.pdf"
    preview = output_dir / "Mohammad_Daher_CV-preview.png"
    if args.source.resolve() == output:
        raise SystemExit("Use the private original as input, not the public output.")

    document = pymupdf.open(args.source)
    if len(document) != 1:
        raise SystemExit("Expected the original one-page CV; review a changed source manually.")
    page = document[0]
    phone_pattern = re.compile(r"\+961[ \t-]*\d{2}[ \t-]*\d{3}[ \t-]*\d{3}")
    original_text = page.get_text()
    phones = phone_pattern.findall(original_text)
    if len(phones) != 1:
        raise SystemExit("Expected one phone number; review the source before publishing.")
    phone = phones[0]
    contact = re.search(re.escape(phone) + r"(?:[ \t]*\|)?", original_text).group()
    rectangles = page.search_for(contact)
    if len(rectangles) != 1:
        raise SystemExit("Could not locate the contact text unambiguously.")
    page.add_redact_annot(rectangles[0], fill=(1, 1, 1), cross_out=False)
    # Remove the underlying text, while preserving unrelated images and line art.
    page.apply_redactions(images=0, graphics=0, text=0)
    document.scrub(remove_links=False)
    document.set_metadata({})
    document.del_xml_metadata()
    for link in page.get_links():
        if link.get("uri", "").lower().startswith(("tel:", "callto:")):
            page.delete_link(link)
    output_dir.mkdir(parents=True, exist_ok=True)
    document.save(output, garbage=4, clean=True, deflate=True)
    document.close()

    public = pymupdf.open(output)
    text = "".join(p.get_text() for p in public)
    expected_text = original_text.replace(contact, "")
    if re.sub(r"\s+", "", text) != re.sub(r"\s+", "", expected_text):
        raise SystemExit("Unexpected text change: do not publish until reviewed.")
    if phone_pattern.search(text) or public.embfile_count() or public.get_xml_metadata():
        raise SystemExit("Privacy validation failed.")
    # Check decoded PDF objects as well as visible text for residual contact data.
    phone_digits = re.sub(r"\D", "", phone).encode()
    for xref in range(1, public.xref_length()):
        raw = public.xref_object(xref).encode()
        if public.xref_is_stream(xref):
            raw += public.xref_stream(xref)
        if phone.encode() in raw or phone_digits in re.sub(rb"\s+", b"", raw):
            raise SystemExit("Residual phone data found: do not publish.")
        if b"/JavaScript" in raw or b"/EmbeddedFile" in raw:
            raise SystemExit("Unexpected active or embedded content: do not publish.")
    public[0].get_pixmap(matrix=pymupdf.Matrix(2.5, 2.5), alpha=False).save(preview)
    print("Public CV saved: one page, original layout, phone text removed, clean metadata.")
    print("Preview image generated from the sanitized PDF.")


if __name__ == "__main__":
    main()
