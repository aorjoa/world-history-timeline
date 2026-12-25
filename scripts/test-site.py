"""Validate the published HTML and links without executing any client JavaScript."""
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, parse_qs
from xml.etree import ElementTree

root = Path("_site/world-history-timeline")
base = "https://aorjoa.github.io/world-history-timeline/"
files = {base + file.relative_to(root).as_posix(): file.stat().st_size
         for file in root.rglob("*") if file.is_file()}
size = sum(files.values())
assert size < 1_000_000_000, f"Pages artifact too large: {size} bytes"
locations = [item.text for item in ElementTree.parse(root / "sitemap.xml").findall("{*}url/{*}loc")]
pages = {url.removesuffix("index.html") for url in files if url.endswith("/index.html")}
assert len(locations) == len(pages) and set(locations) == pages, "Sitemap must cover each clean page once"
groups = ["civilizations", "empires", "religions", "philosophies", "science", "space", "technology"]
readings = {file.stem: json.loads(file.read_text()) for file in (root / "content-long").glob("*.json")}


class Page(HTMLParser):
    def __init__(self, url):
        super().__init__()
        self.url = self.base = url
        self.links, self.ids, self.alternates, self.meta = set(), set(), {}, {}
        self.text, self.data = [], []
        self.capture = None
        self.feed((root / url.removeprefix(base) / "index.html").read_text())
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "base":
            self.base = urljoin(self.url, a["href"])
            return
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "html":
            self.lang = a["lang"]
        if tag == "meta" and "content" in a:
            self.meta[a.get("name", a.get("property"))] = a["content"]
        if tag == "title" or a.get("type") == "application/ld+json":
            self.capture = tag
        if a.get("rel") == "canonical":
            self.canonical = a["href"]
        if a.get("rel") == "alternate":
            self.alternates[a["hreflang"]] = a["href"]
        if tag == "a" and a.get("class") == "open-timeline":
            self.timeline = urlsplit(urljoin(self.base, a["href"]))
        for key in ("src", "href"):
            if key in a:
                self.links.add(urljoin(self.base, a[key]))
        for entry in a.get("srcset", "").split(","):
            if entry:
                self.links.add(urljoin(self.base, entry.split()[0]))

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.capture = None

    def handle_data(self, value):
        if self.capture == "script":
            self.data.append(json.loads(value))
        elif self.capture == "title":
            self.title = value
        else:
            self.text.append(value)


titles, descriptions = set(), set()
for lang in ("en", "th"):
    home = base + ("th/" if lang == "th" else "")
    directory = base + lang + "/milestones/"
    categories = {directory + "category/" + group + "/" for group in groups}
    articles = {directory + key + "/" for key in readings}
    listed = set()
    for url in sorted({home, directory} | categories | articles):
        page = Page(url)
        meta = page.meta
        assert page.lang == lang and page.canonical == meta["og:url"] == url, url
        assert page.title == meta["og:title"] == meta["twitter:title"] and page.title not in titles, url
        assert meta["description"] == meta["og:description"] == meta["twitter:description"], url
        assert meta["description"] and meta["description"] not in descriptions, url
        titles.add(page.title)
        descriptions.add(meta["description"])
        assert meta["twitter:card"] == "summary_large_image" and meta["og:image:alt"], url
        assert meta["og:image"] == meta["twitter:image"] and files.get(meta["og:image"]), url
        for code in ("en", "th", "x-default"):
            target = "th" if code == "th" else "en"
            expected = base + ("th/" if target == "th" else "") if url == home else base + target + "/" + url.removeprefix(base + lang + "/")
            assert page.alternates[code] == expected and expected in pages, url
        for link in page.links:
            if link.startswith(base):
                path = link.split("#")[0].split("?")[0]
                assert path in pages or files.get(path), (url, link)
                if path == url and "#" in link:
                    assert link.split("#")[1] in page.ids, (url, link)
            else:
                assert link.startswith("https://") and urlsplit(link).hostname != "aorjoa.github.io", (url, link)
        data = page.data[0]
        assert data["@context"] == "https://schema.org" and data["url"] == url and data["inLanguage"] == lang, url
        if url == home:
            assert data["@type"] == "WebSite" and directory in page.links, url
            continue
        trail = page.data[1]
        assert trail["@type"] == "BreadcrumbList" and trail["itemListElement"][-1]["item"] == url, url
        assert all(item["item"] in pages for item in trail["itemListElement"]), url
        if url == directory:
            assert categories <= page.links, url
        if url in categories:
            listed.update(articles & page.links)
        if url in articles:
            key = url.split("/")[-2]
            assert data["@type"] == "Article" and data["headline"] in page.text, url
            assert meta["og:type"] == "article" and data["image"] in page.links and data["image"] == meta["og:image"], url
            assert page.timeline.path == urlsplit(home).path, url
            assert parse_qs(page.timeline.query) == {"event": [key], "lang": [lang]}, url
            for section in readings[key][lang]["sections"]:
                assert section["heading"] in page.text and all(p in page.text for p in section["paragraphs"]), url
            assert all(s["url"] in page.links for s in readings[key][lang]["sources"]), url
            assert len((articles & page.links) - {url}) >= 3, url
    assert listed == articles, f"Missing category links: {articles - listed}"
assert len(titles) == len(pages)
print(f"Verified {len(pages)} pages, {len(readings) * 2} articles, sitemap, metadata, sources and links. Artifact {size:,} bytes.")
