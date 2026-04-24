def on_page_markdown(markdown, *, page, config, files):
    if page.file.name == "dpsos":
        page.file.name = "dp/dp_sos"
        page.file.url = page.file.url.replace("dpsos", "dp/dp_sos")
        page.file.dest_uri = page.file.dest_uri.replace("dpsos", "dp/dp_sos")
        page.file.abs_dest_path = page.file.abs_dest_path.replace("dpsos", "dp/dp_sos")
