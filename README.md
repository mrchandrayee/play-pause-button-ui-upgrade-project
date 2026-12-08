# Play Pause Button UI Upgrade

Runnable recreation of the uploaded **PLAY PAUSE BUTTON UI UPGRADE** video using HTML, CSS and JavaScript.

## Included

### Basic Play Pause Button
- White circular button with soft blue shadow.
- Blue play triangle.
- Click toggles to two blue pause bars.
- Click again returns to play.

### Premium Play Pause Button
- Larger white circular control.
- Outer SVG circular progress ring.
- Blue play triangle.
- On toggle, ring animates around the circle and play triangle changes to two pause bars.
- Click again reverses the ring and restores play icon.

Both controls operate independently and expose accessible labels and live status text.

## Source fragments readable in the video

The video shows the premium player checkbox and label structure, including an SVG ring with `.ring-track` and `.ring-progress` circles, plus `.premium-control-icon` spans.

Visible CSS includes:

```css
.ring-progress {
  stroke-dasharray: 276;
  stroke-dashoffset: 276;
  transition: stroke-dashoffset .4s ease;
}

#premium-play:checked + .premium-play-btn .ring-progress {
  stroke-dashoffset: 0;
}
```

The video code panel is small; readable HTML/CSS fragments are transcribed here and used in the implementation. Other source details are reconstructed from the visible UI and behavior. This is not a byte-for-byte extraction of the creator's entire original source.

## Run

No installation or build step required. Extract the ZIP and open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
play-pause-button-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```
