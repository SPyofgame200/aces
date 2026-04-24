# Based on this idea https://github.com/squidfunk/mkdocs-material/discussions/5475
import re

def on_post_page(output, page, config):
    old_url = "https://fonts.googleapis.com/css"
    new_url = "https://fonts.bunny.net/css"
    pattern = re.compile(r'(<link[^>]*href=")https://fonts.googleapis.com/css([^>]*>)')
    html = re.sub(pattern, r'\1' + new_url + r'\2', output, count=100)
    return html
