# సంధ్యావందనం — సంకల్పం

A static web app that walks through the whole sandhyavandanam as a journey (33 stages, book pp. 16–49), with morning, midday and evening versions, illustrated hand actions, a photo for each mudra, a Telugu panchangam (amanta, Lahiri) and an auto-filled sankalpam.
No server or build step: just these files.

## Host on GitHub Pages

1. Create a new public repository, e.g. `sandhyavandanam`.
2. Upload all files in this folder to the repository root (or `git push` them).
3. In the repository, open Settings → Pages. Under "Build and deployment", pick Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`, then Save.
4. After a minute the app is live at `https://<your-username>.github.io/sandhyavandanam/`.

## Install on your phone

Open that link in Chrome (Android) and choose "Add to Home screen" / "Install app".
On iPhone, open it in Safari → Share → "Add to Home Screen". It then opens full-screen and works offline.

## What it remembers

Your gotra, name, location and region choices are saved in that browser on that device (localStorage).
Nothing is sent anywhere. On a new phone or browser, enter them once again.

## The book (PDF)

The 📖 పుస్తకం button opens the PDF inside the app. Each person picks the PDF once (for example from WhatsApp downloads); it is then saved on that phone.
If you add the file to this repository as `book.pdf`, it opens automatically for everyone. Note that a public repository makes the book downloadable by anyone, so only do this if you're comfortable sharing it publicly.

## Updating

Replace `index.html` and change `VERSION` in `sw.js` (e.g. `sandhya-v2`) so installed copies pick up the new version.

## Credits

Mudra photos and linked videos: Sanathana Bhakthi (https://www.youtube.com/@saismartha111), used with permission.
