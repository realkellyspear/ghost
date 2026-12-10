document.querySelectorAll('[data-ghostpcp-download]').forEach((link) => {
  link.addEventListener('click', async (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    let downloadUrl = link.href;
    try {
      const response = await fetch('https://api.github.com/repos/realkellyspear/GHostPCP/releases/latest');
      if (!response.ok) throw new Error('Release lookup failed');
      const release = await response.json();
      const asset = release.assets.find(({ name, browser_download_url }) =>
        /^GHostPCP-v[^/]+-win64\.zip$/i.test(name) &&
        /^https:\/\/github\.com\/realkellyspear\/GHostPCP\/releases\/download\/[^/]+\/GHostPCP-v[^/]+-win64\.zip$/i.test(browser_download_url)
      );
      if (asset) downloadUrl = asset.browser_download_url;
    } catch (error) {
      // Use the direct download fallback when the latest release cannot be resolved.
    }
    window.location.assign(downloadUrl);
  });
});
