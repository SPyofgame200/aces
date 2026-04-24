from __future__ import annotations

import importlib.util
import shutil
import sys
import unittest
import uuid
from contextlib import contextmanager
from collections.abc import Iterator
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PY_DIR = ROOT / "py"
TEST_TMP_DIR = ROOT / ".cache" / "test_tmp"

if str(PY_DIR) not in sys.path:
    sys.path.insert(0, str(PY_DIR))


def load_script(module_name: str, filename: str):
    module_path = PY_DIR / filename
    spec = importlib.util.spec_from_file_location(module_name, str(module_path))
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Unable to load {filename}")
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    spec.loader.exec_module(module)
    return module


@contextmanager
def temporary_workspace() -> Iterator[Path]:
    path = TEST_TMP_DIR / uuid.uuid4().hex
    path.mkdir(parents=True, exist_ok=False)
    try:
        yield path
    finally:
        shutil.rmtree(path, ignore_errors=True)


yaml_joining = load_script("yaml_joining_test_module", "yaml_joining.py")
theme_joining = load_script("theme_joining_test_module", "theme_joining.py")
version_checker = load_script("version_checker_test_module", "version_checker.py")
font_gen = load_script("font_gen_test_module", "font_gen.py")
cloudflare_config = load_script("cloudflare_config_test_module", "cloudflare_config.py")


class ScriptGenerationTests(unittest.TestCase):
    def test_yaml_joining_builds_clean_output(self) -> None:
        with temporary_workspace() as temp_path:
            (temp_path / "one.yml").write_text("alpha: 1\n## comment\n", encoding="utf-8")
            (temp_path / "two.yml").write_text("beta: 2\n", encoding="utf-8")

            result = yaml_joining.build_mkdocs_yml(temp_path, ["one.yml", "two.yml"])

            self.assertEqual(result, "alpha: 1\nbeta: 2\n")

    def test_theme_joining_wraps_content(self) -> None:
        with temporary_workspace() as temp_path:
            (temp_path / "light.css.scss").write_text("## comment\nbody { color: red; }\n", encoding="utf-8")
            (temp_path / "slate.css.scss").write_text(".box { color: blue; }\n", encoding="utf-8")

            result = theme_joining.build_theme_stylesheet(temp_path, ["light.css.scss", "slate.css.scss"])

            self.assertTrue(result.startswith("@media screen {\n"))
            self.assertIn("body { color: red; }", result)
            self.assertIn(".box { color: blue; }", result)
            self.assertTrue(result.endswith("}\n"))

    def test_version_checker_renders_requirements(self) -> None:
        with temporary_workspace() as temp_path:
            temp_path = temp_path / "version.txt"

            updated = version_checker.write_version_file(temp_path, ["package-a==1.0", "package-b==2.0"])

            self.assertTrue(updated)
            self.assertEqual(temp_path.read_text(encoding="utf-8"), "package-a==1.0\npackage-b==2.0\n")

    def test_font_gen_builds_data_url(self) -> None:
        with temporary_workspace() as temp_path:
            font_path = temp_path / "font.woff2"
            font_path.write_bytes(b"abc")

            result = font_gen.build_data_url(font_path)

            self.assertEqual(result, "data:font/woff2;base64,YWJj")

    def test_cloudflare_generator_writes_expected_files(self) -> None:
        with temporary_workspace() as root_path:
            docs_path = root_path / "docs"
            config = cloudflare_config.CloudflarePagesConfig(
                project_root=root_path,
                docs_dir=docs_path,
                site_dir=root_path / "site",
                project_name="old-cp4cpp-com",
                pages_build_output_dir="./site",
                compatibility_date="2026-04-20",
            )

            updated_paths = cloudflare_config.write_cloudflare_configuration(config)

            self.assertEqual(
                set(updated_paths),
                {
                    config.source_headers_path,
                    config.source_redirects_path,
                    config.build_headers_path,
                    config.build_redirects_path,
                    config.wrangler_path,
                },
            )
            self.assertIn("X-Content-Type-Options: nosniff", config.source_headers_path.read_text(encoding="utf-8"))
            self.assertIn("/index.html / 301", config.source_redirects_path.read_text(encoding="utf-8"))
            self.assertIn("X-Content-Type-Options: nosniff", config.build_headers_path.read_text(encoding="utf-8"))
            self.assertIn("/index.html / 301", config.build_redirects_path.read_text(encoding="utf-8"))
            wrangler_config = config.wrangler_path.read_text(encoding="utf-8")
            self.assertIn('name = "old-cp4cpp-com"', wrangler_config)
            self.assertIn('pages_build_output_dir = "./site"', wrangler_config)
            self.assertNotIn("workers_dev", wrangler_config)
            self.assertNotIn("[assets]", wrangler_config)


if __name__ == "__main__":
    unittest.main()
