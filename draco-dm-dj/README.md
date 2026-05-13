# Draco DM DJ

Akai/MPC-style Dungeon Master DJ sampler for Foundry VTT.

## What it does

- Adds a floating **DM DJ** launcher for GMs.
- Reads your existing Foundry **Playlists**, **PlaylistSound** tracks, and playlist **Folders**.
- Adds a top deck for playlist transport: play selected track, play playlist, next, stop track, stop playlist, stop all, and cycle playlist mode.
- Adds 16 sample pads per bank with default banks: Dungeon, Combat, Wilderness, Town, and Magic.
- Pads can be assigned to:
  - keyword searches across playlists and scanned audio files,
  - direct audio file paths,
  - Foundry playlist sounds,
  - utility commands.
- File pads can broadcast one-shots or loop toggles to all connected clients through the module socket.
- Scans configured audio folders with Foundry FilePicker and indexes supported audio files.
- Can generate **Draco DJ Presets** playlists from the best matching sounds in your existing library.

## Install manually

1. Unzip `draco-dm-dj.zip`.
2. Copy the `draco-dm-dj` folder into your Foundry user data folder:
   `Data/modules/draco-dm-dj`
3. Restart Foundry or reload the setup screen.
4. Enable **Draco DM DJ** in your world's Manage Modules screen.
5. Open the world as a GM and click the **DM DJ** button near the bottom-right of the screen.

## Configure library scanning

Open **Configure Settings > Module Settings > Draco DM DJ**.

The audio library setting is one folder per line. Defaults:

```txt
audio
sounds
moulinette/sounds
```

You can also specify a source prefix:

```txt
data:audio
public:some-public-folder
s3:my-bucket-folder
```

Then click **Scan Library** inside the DJ panel. The scanner indexes audio paths only; it does not copy or redistribute any audio.

## Pad editing

- Left-click a pad to play it.
- Right-click a pad to edit it.
- Shift-click a pad to edit it.
- Alt-click a looping pad to stop that loop.
- **Stop Pads** stops active Draco file loops.
- **All Audio** stops Draco file loops and Foundry playlists.

## Notes

This is a first working module draft. It has been syntax-checked and packaged, but it should still be tested in a Foundry world before use in a live session.

Respect the licenses of any sound libraries you index. The module does not include third-party audio.
