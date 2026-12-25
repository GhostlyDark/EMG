# EMG

EMG is a launcher for [mupen64plus](https://github.com/GhostlyDark/mupen64plus-core) and its [mupen64plus-ui-console](https://github.com/GhostlyDark/mupen64plus-ui-console) using [Electron](https://github.com/electron/electron).

![](/emg.jpg)

**Bundled plugins:**

- **GFX:** [Angrylion Plus](https://github.com/GhostlyDark/angrylion-rdp-plus), [GLideN64](https://github.com/GhostlyDark/GLideN64), [Parallel RDP](https://github.com/GhostlyDark/parallel-rdp-standalone), [SoftRDP](https://github.com/GhostlyDark/softrdp), [Rice](https://github.com/GhostlyDark/mupen64plus-video-rice), [Glide64 MK2](https://github.com/GhostlyDark/mupen64plus-video-glide64mk2)
- **Audio:** [Mupen64Plus Audio SDL](https://github.com/GhostlyDark/mupen64plus-audio-sdl)
- **Input:** [GameCube Adapter](https://github.com/GhostlyDark/mupen64plus-input-gca), [Mupen64Plus Input SDL](https://github.com/GhostlyDark/mupen64plus-input-sdl), [Raphnetraw](https://github.com/GhostlyDark/mupen64plus-input-raphnetraw)
- **RSP:** [Mupen64Plus HLE](https://github.com/GhostlyDark/mupen64plus-rsp-hle), [Static Interpreter](https://github.com/GhostlyDark/rsp), [Parallel RSP](https://github.com/GhostlyDark/parallel-rsp), [Z64 RSP](https://github.com/GhostlyDark/mupen64plus-rsp-z64)

*Parallel RDP does not work on macOS and is thus disabled for that platform.*

**Bundled tools:**

- [macdylibbundler](https://github.com/GhostlyDark/macdylibbundler): Bundle dependencies on macOS
- [sdl2-jstest](https://github.com/GhostlyDark/sdl-jstest): Configure controller input

**Runtime requirements:**

- **CPU:** SSE3 capable (Electron)
- **GPU:** OpenGL 2.1 (Rice), OpenGL 3.3 (Angrylion Plus, GLideN64, SoftRDP), Vulkan 1.1 (Parallel RDP)
- **OS:** Windows 10 (x86-64), Linux (x86-64, e.g. Ubuntu 24.04) or macOS 15 (arm64)

**GameCube adapter:**

Follow the [instructions](https://dolphin-emu.org/docs/guides/how-use-official-gc-controller-adapter-wii-u/#Installation) to set up the adapter. Third party adapters may fail to work.

**Shortcuts:**

- `Ctrl` + `I`: Toggle developer tools
- `Ctrl` + `L`: Launch mupen64plus
- `Ctrl` + `N`: Reset all settings
- `Ctrl` + `O`: Open ROM
- `Ctrl` + `R`: Reload
- `Ctrl` + `Numpad+`: Zoom in
- `Ctrl` + `Numpad-`: Zoom out
- `Ctrl` + `Numpad0`: Zoom reset

*On macOS, Command is used instead of Control.*

**Release files:**

> [!NOTE]
> Prebuilt binaries can be found [here](https://github.com/GhostlyDark/EMG/releases/latest). Linux users may need to install required dependencies.

**Build files:**

Can be found in `build/EMG` after running `compile.sh`. See below for more details.


## Supported platforms

### Windows

Download and install [MSYS2](https://www.msys2.org/). Run either of the following and install their respective dependencies:

- MSYS2 CLANG64:
  ```
  pacman -S --needed --noconfirm git make mingw-w64-clang-x86_64-cmake mingw-w64-clang-x86_64-freetype mingw-w64-clang-x86_64-gcc mingw-w64-clang-x86_64-glew mingw-w64-clang-x86_64-hidapi mingw-w64-clang-x86_64-libpng mingw-w64-clang-x86_64-libsamplerate mingw-w64-clang-x86_64-libusb mingw-w64-clang-x86_64-nasm mingw-w64-clang-x86_64-ninja mingw-w64-clang-x86_64-rust mingw-w64-clang-x86_64-sdl2-compat mingw-w64-clang-x86_64-sdl3 mingw-w64-clang-x86_64-speex mingw-w64-clang-x86_64-vulkan-headers mingw-w64-clang-x86_64-zstd unzip
  ```

- MSYS2 UCRT64:
  ```
  pacman -S --needed --noconfirm git make mingw-w64-ucrt-x86_64-cmake mingw-w64-ucrt-x86_64-freetype mingw-w64-ucrt-x86_64-gcc mingw-w64-ucrt-x86_64-glew mingw-w64-ucrt-x86_64-hidapi mingw-w64-ucrt-x86_64-libpng mingw-w64-ucrt-x86_64-libsamplerate mingw-w64-ucrt-x86_64-libusb mingw-w64-ucrt-x86_64-nasm mingw-w64-ucrt-x86_64-ninja mingw-w64-ucrt-x86_64-rust mingw-w64-ucrt-x86_64-sdl2-compat mingw-w64-ucrt-x86_64-sdl3 mingw-w64-ucrt-x86_64-speex mingw-w64-ucrt-x86_64-vulkan-headers mingw-w64-ucrt-x86_64-zstd unzip
  ```

Clone repository:
```
git clone https://github.com/GhostlyDark/EMG
```

Change directory:
```
cd EMG
```

Run `compile.sh`:
```
./compile.sh
```


### Linux

Install dependencies (including rust):

- Ubuntu/Debian (apt):
  ```
  sudo apt install -y build-essential cmake curl freeglut3-dev gcc git libfreetype-dev libgtk-3-dev libhidapi-dev libhidapi-hidraw0 libpng-dev libsamplerate0-dev libsdl2-dev libspeexdsp-dev libvulkan-dev libzstd-dev make nasm ninja-build pkg-config unzip wget zlib1g-dev
  ```

  ```
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
  ```

  ```
  source "$HOME/.cargo/env"
  ```

- Fedora (dnf):
  ```
  sudo dnf -y install cmake curl freeglut-devel freetype-devel gcc gcc-c++ git gtk3-devel hidapi-devel libpng-devel libsamplerate-devel libzstd-devel make nasm ninja-build pkgconfig SDL2-devel speexdsp-devel unzip vulkan-devel wget zlib-ng-devel
  ```

  ```
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
  ```

  ```
  source "$HOME/.cargo/env"
  ```

- Arch Linux (pacman):
  ```
  sudo pacman -S --needed --noconfirm cmake freetype2 gcc git glew hidapi libpng libsamplerate make nasm ninja pkgconf rust sdl2-compat sdl3 speex unzip vulkan-headers wget zstd
  ```

- openSUSE Tumbleweed (zypper):
  ```
  sudo zypper -n install SDL2-devel cmake freeglut-devel freetype2-devel gcc gcc-c++ git gtk3-devel libhidapi-devel libhidapi-hidraw0 libpng16-devel libsamplerate-devel libzstd-devel make nasm ninja pkgconf-pkg-config rust speex-devel unzip vulkan-devel wget zlib-devel
  ```

Clone repository:
```
git clone https://github.com/GhostlyDark/EMG
```

Change directory:
```
cd EMG
```

Make `compile.sh` executable and run it:
```
chmod u+x compile.sh
```

```
./compile.sh
```


### macOS

Download a compatible version of Xcode:

- macOS 13: Xcode 15.2
- macOS 14: Xcode 16.2
- macOS 15: Xcode 26.3
- macOS 26: Xcode 27.2

After downloading an `.xip` archive, extract and move `Xcode.app` into the `/Applications` folder and run it.

>[!TIP]
>If an older Xcode installation exists, delete `/Applications/Xcode.app` as well as the command line tools:
>```
>sudo rm -rf /Library/Developer/CommandLineTools
>```
>
>If the installation fails, it may be caused by an expired certificate. This can be worked around by changing the system date back to a specific year in the past, when the certificate was still valid.

Install [MacPorts](https://www.macports.org/install.php#installing), start a new terminal session and install dependencies:
```
sudo port -N install cargo cmake coreutils freeglut freetype git glew gtk3 hidapi libgcc libpng libsamplerate libsdl2 nasm ninja pkgconfig rust speex speexDSP vulkan-headers wget zlib zstd
```

Reboot terminal and clone the repository:
```
git clone https://github.com/GhostlyDark/EMG
```

Change directory:
```
cd EMG
```

Make scripts executable and run them:
```
chmod u+x compile.sh && chmod u+x macdep.sh
```

```
./compile.sh && ./macdep.sh
```


## Additional info

### Build options

The build script `compile.sh` can be run with additional parameters:
```
./compile.sh [threads]
```

To limit the building process to one thread:
```
./compile.sh 1
```


### Custom plugins

Plugin files are stored in `resources/m64p/plugin`.

EMG does allow for unknown plugins to be added, as long as they follow the `mupen64plus-[type]-[name].[extension]` naming scheme.

Accepted plugin types are `audio`, `input`, `rsp` and `video`.


### Launching on macOS

Opening the app may fail with an error message: `"EMG" is damaged and can't be opened.` This is nonsense and can be fixed by running:
```
xattr -d com.apple.quarantine EMG.app
```


### Launching via Steam

The application may not boot unless the following parameter is passed as launch option:
```
--no-sandbox
```


### Portable mode

By default, EMG stores its settings in: 

- Windows: `%appdata%/EMG`
- Linux: `$XDG_CONFIG_HOME/EMG` or `~/.config/EMG`
- macOS: `~/Library/Application Support/EMG`

To override the default location, create a folder `resources/data`.

If that directory exists, EMG settings are instead stored in `data/user`. At the same time, `data/n64` becomes the default directory for mupen64plus configuration, save files and various plugin data (like cache and textures).

The output folder for EMG settings cannot be reconfigured by other means, but the directories for mupen64plus data can still be changed individually, even if portable mode is active.

Delete or rename the `data` directory to restore the original behavior.


### Troubleshooting

Logging happens once a mupen64plus instance closes successfully. To view the log, open developer tools by pressing `Ctrl` + `I` and switch to the `Console` tab. Right click on the relevant log -> `Save as...` to save it as text file.
