#!/usr/bin/env python3
from __future__ import annotations

import subprocess
import sys
import os
import shutil
from importlib.util import find_spec
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SCRIPT_DIR = ROOT / "py"
TEMP_DIR = ROOT / ".cache" / "tmp"
DEPLOY_EXCLUDED_SITE_DIRS = (".tmp_check",)
PYTHON = sys.executable

HELP_TEXT = """Usage:
  python run.py
  python run.py -check
  python run.py -doctor
  python run.py -setup
  python run.py -refresh
  python run.py -serve [extra mkdocs args]
  python run.py -build [extra mkdocs args]
  python run.py -help

Default behavior:
  python run.py -> refresh, doctor, then mkdocs serve
  python run.py -check -> refresh, doctor, then mkdocs build

Refresh step:
    regenerates mkdocs.yml, extra_sass/style.css.scss, docs/_headers, docs/_redirects, and wrangler.toml
"""

SETUP_COMMANDS = [
    [PYTHON, "-m", "pip", "install", "--upgrade", "pip", "setuptools", "wheel"],
    [PYTHON, "-m", "pip", "install", "-r", "requirements.txt"],
    [
        PYTHON,
        "-m",
        "pip",
        "install",
        "mkdocs>=1.6",
        "mkdocs-material",
        "pymdown-extensions",
        "mkdocs-material-extensions",
        "markdown-exec[ansi]",
        "markdown-callouts",
        "neoteroi-mkdocs",
    ],
    [
        PYTHON,
        "-m",
        "pip",
        "install",
        "mkdocstrings",
        "mkdocstrings-python",
        "mkdocs-gen-files",
        "mkdocs-git-revision-date-localized-plugin",
        "autolink-references-mkdocs-plugin",
        "mkdocs-exclude-search",
        "mkdocs-awesome-pages-plugin",
    ],
    [
        PYTHON,
        "-m",
        "pip",
        "install",
        "mkdocs-include-markdown-plugin",
        "mkdocs-macros-plugin",
        "mkdocs-material-mark-as-read",
        "mkdocs-minify-plugin",
        "mkdocs-meta-descriptions-plugin",
        "mkdocs-open-in-new-tab",
        "mkdocs-redirects",
        "mkdocs-autozip",
    ],
    [
        PYTHON,
        "-m",
        "pip",
        "install",
        "mkdocs-build-plantuml-plugin",
        "mkdocs-charts-plugin",
        "mkdocs-diagrams",
        "mkdocs-glightbox",
        "mkdocs-kroki-plugin",
        "mkdocs-markmap",
        "termage",
    ],
]

REQUIRED_MODULES = (
    ("mkdocs", "mkdocs>=1.6"),
    ("markdown_exec", "markdown-exec[ansi]"),
    ("pymdownx", "pymdown-extensions"),
    ("markdown_callouts", "markdown-callouts"),
    ("neoteroi", "neoteroi-mkdocs"),
)


def run_command(command: list[str], *, optional: bool = False) -> int:
    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    env = os.environ.copy()
    env["PYTHONUTF8"] = "1"
    env["TEMP"] = str(TEMP_DIR)
    env["TMP"] = str(TEMP_DIR)
    env["TMPDIR"] = str(TEMP_DIR)
    completed = subprocess.run(command, cwd=ROOT, env=env)
    if completed.returncode != 0 and not optional:
        raise SystemExit(completed.returncode)
    return completed.returncode


def run_python(*args: str, optional: bool = False) -> int:
    return run_command([PYTHON, *args], optional=optional)


def run_script(script_name: str, *args: str) -> None:
    script_path = SCRIPT_DIR / script_name
    if not script_path.exists():
        raise SystemExit(f"Missing script: {script_name}")
    run_python(str(script_path), *args)


def missing_required_modules() -> list[tuple[str, str]]:
    return [(module, package) for module, package in REQUIRED_MODULES if find_spec(module) is None]


def install_requirements() -> None:
    requirements_path = ROOT / "requirements.txt"
    if requirements_path.exists():
        run_command([PYTHON, "-m", "pip", "install", "-r", str(requirements_path)])
        return

    run_command([PYTHON, "-m", "pip", "install", *(package for _, package in REQUIRED_MODULES)])


def ensure_python_modules() -> None:
    missing = missing_required_modules()
    if not missing:
        print("Core package check: OK")
        return

    print("Missing Python modules:")
    for module, package in missing:
        print(f"  - {module} (install package: {package})")

    print()
    print("Installing required Python packages...")
    install_requirements()

    missing = missing_required_modules()
    if missing:
        print()
        print("Still missing Python modules after install:")
        for module, package in missing:
            print(f"  - {module} (install package: {package})")
        print()
        print(f"Run manually: {PYTHON} -m pip install -r requirements.txt")
        raise SystemExit(1)

    print("Core package check: OK")


def refresh() -> None:
    ensure_python_modules()
    for script_name in ("yaml_joining.py", "theme_joining.py", "cloudflare_config.py"):
        print(f"Running {script_name}...")
        run_script(script_name)


def doctor() -> None:
    print("Checking Python modules...")
    ensure_python_modules()

    print()
    print("Checking project files...")
    for relative_path in (
        "py/common.py",
        "py/yaml_joining.py",
        "py/theme_joining.py",
        "py/version_checker.py",
        "py/font_gen.py",
        "py/cloudflare_config.py",
        "yml/plugins_requirement.yml",
        "mkdocs.yml",
        "docs/_headers",
        "docs/_redirects",
        "wrangler.toml",
        "yml",
    ):
        if not (ROOT / relative_path).exists():
            print(f"Missing {relative_path}")

    print()
    print("Doctor finished.")


def install_optional_sass() -> None:
    print()
    print("Installing Sass support...")
    result = run_command(
        [
            PYTHON,
            "-m",
            "pip",
            "install",
            "--prefer-binary",
            "libsass==0.22.0",
            "mkdocs-extra-sass-plugin==0.1.0",
        ],
        optional=True,
    )
    if result != 0:
        print()
        print("Warning: Failed to install libsass / mkdocs-extra-sass-plugin.")
        print("Continuing without Sass support.")
        print("If needed later, install with a standard Windows CPython interpreter.")


def setup() -> None:
    for command in SETUP_COMMANDS:
        run_command(command)

    install_optional_sass()
    refresh()
    doctor()


def mkdocs(*args: str) -> None:
    run_script("mkdocs_runner.py", *args)


def clean_site_deploy_artifacts() -> None:
    for directory_name in DEPLOY_EXCLUDED_SITE_DIRS:
        path = ROOT / "site" / directory_name
        if path.exists():
            print(f"Removing generated deploy artifact: {path.relative_to(ROOT)}")
            shutil.rmtree(path)


def serve(extra_args: list[str]) -> None:
    refresh()
    doctor()
    print()
    mkdocs("serve", *extra_args)


def build(extra_args: list[str]) -> None:
    refresh()
    mkdocs("build", "--clean", *extra_args)
    clean_site_deploy_artifacts()
    print()
    run_script("cloudflare_config.py")


def check() -> None:
    refresh()
    doctor()
    print()
    mkdocs("build", "--clean")
    clean_site_deploy_artifacts()
    print()
    run_script("cloudflare_config.py")


def print_help() -> None:
    print(HELP_TEXT)


def main(argv: list[str]) -> int:
    if not argv:
        serve([])
        return 0

    action = argv[0].lower()
    extra_args = argv[1:]

    if action in {"-help", "--help", "-h", "help", "/?"}:
        print_help()
        return 0

    if action in {"-setup", "setup"}:
        if extra_args:
            print_help()
            return 1
        setup()
        return 0

    if action in {"-refresh", "refresh"}:
        if extra_args:
            print_help()
            return 1
        refresh()
        return 0

    if action in {"-doctor", "doctor"}:
        if extra_args:
            print_help()
            return 1
        doctor()
        return 0

    if action in {"-check", "check"}:
        if extra_args:
            print_help()
            return 1
        check()
        return 0

    if action in {"-serve", "serve"}:
        serve(extra_args)
        return 0

    if action in {"-build", "build"}:
        build(extra_args)
        return 0

    print_help()
    return 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
