# Personal Website

My portfolio site, built with plain HTML, CSS and JavaScript (no frameworks, no build step).

| File | What it does |
|------|--------------|
| `index.html` | The content and structure: every section and all the text |
| `style.css` | The look: colors (in `:root` at the top), layout, mobile rules |
| `script.js` | Small extras: mobile menu, typing effect, fade-in on scroll |
| `resume.pdf` | The file the "Download resume" buttons open |

Search `index.html` for `TODO` to find everything you still need to fill in.

## Preview it locally

From the `Claude` folder:

```bash
python3 -m http.server 8000 --directory personal-website
```

Then open http://localhost:8000. Press `Ctrl+C` to stop. (Double-clicking `index.html` works too.)

## Put it on GitHub

1. Make a free account at https://github.com if you don't have one.
2. Click **New repository**. For the free `https://<username>.github.io` address, name it exactly `<username>.github.io`. Make it **Public** and leave every "Add a README" box unticked.
3. In Terminal:

```bash
cd ~/Claude/personal-website
git init
git add .
git commit -m "First version of my website"
git branch -M main
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main
```

When Git asks for a password, GitHub needs a **personal access token**, not your account password:
GitHub → Settings → Developer settings → Personal access tokens → Fine-grained → generate one with
"Contents: Read and write" access to this repo, and paste it in as the password.

## Deploy option A: GitHub Pages (free)

1. In the repo on GitHub: **Settings → Pages**.
2. Under "Build and deployment", set Source to **Deploy from a branch**, Branch **main**, folder **/ (root)**, then **Save**.
3. After a minute or two the site is live at `https://<username>.github.io`.

## Deploy option B: Vercel (free)

1. Go to https://vercel.com and sign up **with GitHub**.
2. **Add New → Project**, pick your repo, and click **Deploy** (no settings needed for a plain HTML site).
3. You get a URL like `https://your-repo.vercel.app`.

## Updating the site later

Edit the files, then:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

GitHub Pages and Vercel both redeploy automatically after every push.
