# Krishna Jain, portfolio

One-page portfolio with a 3D phone that turns as you scroll. Plain HTML, CSS and JavaScript, with no build step.

- `index.html`: the page, its styles and the 3D scene (three.js)
- `hire.js` and `hire.css`: the "Hire me" sheet. Change the questions and budget ranges in `ASK` at the top of `hire.js`
- `p1.jpg` to `p6.jpg`: photos on the phone screen, 9:16
- `ad.jpg` and `reel.jpg`: video covers

## Run it locally

```
python3 -m http.server
```

Then open http://localhost:8000.

## Deploy

Import this repository in Vercel, keep the framework preset on "Other" and leave the build settings empty.
