# Celia Yang · Film portfolio

The full site lives in **index.html**. The old works.html and about.html files redirect existing bookmarks. Keep them when updating the repository.

## Update the existing GitHub Pages site

1. Extract the ZIP. The folder containing index.html is the website root.
2. Check the bio, credit lines, descriptions and contact information in **portfolio.js**. Replace the email placeholder before making the site public. The email becomes a clickable link when you supply a valid address.
3. In your FilmPortfolio repository, upload the extracted contents to the same place as the old index.html. Keep **media** and **fonts** as folders. Include the new **media/previews** files and **media/sample-reel.mp4**. Avoid nesting everything in another folder.
4. Commit the files together. If Pages is already publishing the root of your branch, keep those settings. If setting up branch publishing, select the branch with index.html and **/(root)** in Settings → Pages.
5. Wait for the Pages deployment to finish. Open the site and test **#works**, **#about** and **#connect**. If the browser still shows an older copy, hard refresh with Ctrl+Shift+R. For later changes, increment the ?v=3 suffix on the changed CSS or JS link inside index.html.

You can open index.html directly to try local photos and videos. To serve it over HTTP, run **python preview.py** in this folder and open http://127.0.0.1:8000/. Windows users can use **py preview.py**, and macOS and Linux users can use **python3 preview.py**. Ctrl+C stops the server. Python is optional and runs only on your computer.

## Replace the background reel

The included sample-reel.mp4 is a silent 19-second edit of six uploaded photos. It is a standalone file. Changing the featured images won't change the video.

1. Put your own MP4 files in **media/**. Use H.264 video for broad compatibility. Short, compressed, silent clips keep the background light.
2. In the profile block in **portfolio.js**, replace the existing backgroundVideos list. Use paths relative to index.html and match the capitalization of each filename.

```js
  "backgroundVideos": [
    "media/first.mp4",
    "media/second.mp4"
  ]
```

The clips play silently in order and repeat. One entry loops by itself. An empty list uses the first featured still. The timer at the bottom right shows the current clip's elapsed time. Press its pause icon to stop playback. The video pauses when the Home section leaves the screen or the viewer opens. With reduced motion enabled, visitors can start playback manually.

The **Play showreel** button opens a separate player. Set **showreel** to a local MP4 path or an embeddable HTTPS YouTube or Vimeo share link for your own work. Set **showreelCaptions** to an optional .vtt file for local video. An empty showreel string hides the button.

## Add or update a project

Copy a project inside **projects** in portfolio.js. Keep one comma between blocks. For example, put the following before the first project. Supply the two example files first.

```js
  {
    "id": "after-hours",
    "section": "narrative",
    "title": "After Hours",
    "year": "2026",
    "cover": "media/after-hours.jpg",
    "alt": "A bus at an empty stop after sunset",
    "video": "media/after-hours.mp4",
    "credit": "Director · Celia Yang",
    "description": "Two strangers wait for the last bus across town."
  },
```

- Each **id** must be unique. Use **commercial**, **narrative** or **photography** for section.
- **Details** displays description and credit. Clicking the title or picture opens the media viewer. Set video to an empty string for a photo.
- **cover** is the full photo or video poster. The optional **preview** field points to a smaller copy for the landing page and Works. When replacing a picture, change both paths or remove preview. JPEG, PNG and WebP are supported. Use **focus** such as "60% center" to move a crop.
- Add the ID to **featured** to show it on Home. The first ID is the opening shot. Remove the ID and its project block to take it off the site. If the image is in the sample video, replace that video separately.
- Set **logo** to your own image path. The supplied CY.jpg has extra black margins, so it has a specific scale rule in style.css. Use a new filename for a different logo.

## Files and controls

- **site.js** handles the sidebar, time display, stills, MP4 queue and viewer.
- **reel.js** builds the three Works categories and connects the reel to scrolling.
- **letter.js** opens the contact envelope by scrolling, clicking or pressing Enter.
- **style.css** defines the black and orange palette, viewfinder and responsive layouts. Change --orange near the top to adjust the accent.
- **fonts/** includes the three original fonts and licences. Keep the licences with the files.
- Use the control beside CY to collapse the sidebar. On mobile the menu opens from the upper left. Use Escape to dismiss the drawer or viewer and the left/right keys to change images.
