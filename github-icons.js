/* Owner-only upload: the token stays in memory and GitHub stores the PNG. */
(function () {
  const repo = 'AndrewYuZhenYu/andrewyuzhenyu.github.io';
  const apiRoot = `https://api.github.com/repos/${repo}/contents/assets/nav-icons/`;

  async function prepare(file) {
    if (!file || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      throw new Error('请选择 PNG、JPG 或 WebP 图片。');
    }
    if (file.size > 4 * 1024 * 1024) throw new Error('图片不能超过 4 MB。');
    const objectUrl = URL.createObjectURL(file);
    try {
      const image = new Image();
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(new Error('无法读取这张图片。'));
        image.src = objectUrl;
      });
      if (image.naturalWidth > 8000 || image.naturalHeight > 8000) throw new Error('图片尺寸过大。');
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 128;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('当前浏览器无法处理图片。');
      const scale = Math.min(128 / image.naturalWidth, 128 / image.naturalHeight);
      const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
      context.drawImage(image, (128 - width) / 2, (128 - height) / 2, width, height);
      return canvas.toDataURL('image/png');
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  async function request(url, token, options = {}) {
    const response = await fetch(url, {
      ...options,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        ...options.headers
      },
      cache: 'no-store'
    });
    if (response.status === 404) return { missing: true };
    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      const hint = response.status === 401 || response.status === 403
        ? '请检查令牌是否具有本仓库 Contents 写入权限。'
        : detail.message || `HTTP ${response.status}`;
      throw new Error(`GitHub 上传失败：${hint}`);
    }
    return response.json();
  }

  async function upload(id, title, dataUrl, token) {
    if (!/^([a-z0-9-]+)$/i.test(id)) throw new Error('条目 ID 无效。');
    if (!token.trim()) throw new Error('上传图标需要 GitHub 仓库写入令牌。');
    if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(dataUrl)) throw new Error('图片转换失败。');
    const url = `${apiRoot}${encodeURIComponent(id)}.png`;
    const current = await request(`${url}?ref=main`, token);
    const payload = {
      message: `Update navigation icon: ${String(title).slice(0, 80)}`,
      content: dataUrl.split(',')[1],
      branch: 'main'
    };
    if (!current.missing) payload.sha = current.sha;
    const result = await request(url, token, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!result.content?.path || !result.commit?.sha) throw new Error('GitHub 未确认图片提交。');
    return result.commit.sha;
  }

  window.portalGithubIcons = { prepare, upload };
})();
