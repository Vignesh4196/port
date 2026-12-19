# M. Vignesh portfolio preview

Double-click `index.html` in this folder to open the portfolio in Chrome or Edge. Scroll to move the camera forward through the 3D scene.

The profile appears first. Scroll through the project, experience, skills, and contact scenes. Use **See all skills** for the full category list, or **Explore this project** for project details. The `screenshots` folder contains desktop and phone previews plus `scroll-through-demo.mp4`.

The HTML loads `world.bundle.js`. That bundle includes the 3D code and its image assets so the page works when opened directly from the folder. `world.js` is the editable source; changes to it will appear only after rebuilding the bundle.

After editing `world.js`, the profile image, phone image, or `resume.pdf`, run this command from this folder:

```powershell
npx --yes esbuild world.js --bundle --format=iife --platform=browser --minify --loader:.png=dataurl --loader:.pdf=dataurl --outfile=world.bundle.js
```
