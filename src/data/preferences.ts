// The [preferences] table of config.toml, as LunaDash validates it
// (LunaDash: src/config/desktop/DesktopPreferenceStore.cpp and PreferenceKeys.hpp).
// Descriptions may use inline HTML.

export interface Preference {
  key: string;
  type: string;
  default: string;
  range?: string;
  description: string;
}

export interface PreferenceGroup {
  id: string;
  title: string;
  intro?: string;
  items: Preference[];
}

export const preferenceGroups: PreferenceGroup[] = [
  {
    id: "appearance",
    title: "Appearance",
    items: [
      { key: "themeMode", type: "string", default: '"dark"', range: '"dark", "light" or "auto"', description: 'Dark or light desktop. <code>"auto"</code> is dark from 19:00 to 07:00 and light during the day. The choice is also published to applications as the GNOME <code>color-scheme</code> setting.' },
      { key: "accent", type: "colour", default: '"#9ccbfb"', range: '"#rrggbb"', description: "The accent colour." },
      { key: "secondaryAccent", type: "colour", default: '"#41576b"', range: '"#rrggbb"', description: "The second colour of the palette." },
      { key: "wallpaperColors", type: "boolean", default: "true", description: "Derive the palette from the current wallpaper (for a video, from its poster frame)." },
      { key: "colorPins", type: "array of colours", default: '["#9ccbfb", "#c4b5fd", "#7dcccf", "#e7b899", "#41576b"]', range: "up to 16 different \"#rrggbb\" values", description: "Saved colours offered by the colour picker." },
      { key: "syncApplicationThemes", type: "boolean", default: "false", description: "Write theme files for applications in <code>~/.config/lunadash/theme/</code> (<code>gtk.css</code>, and <code>kitty.conf</code> to include from your Kitty configuration) that follow the desktop palette." },
      { key: "fontFamily", type: "string", default: '"sans-serif"', range: '"sans-serif", "serif" or "monospace"', description: "The font family of the desktop shell." },
      { key: "cursorSize", type: "integer", default: "24", range: "16 – 64", description: "Cursor size in pixels." },
    ],
  },
  {
    id: "windows",
    title: "Windows and effects",
    intro: 'Gaps are described in detail in <a href="../tiling/">Tiling &amp; gaps</a>.',
    items: [
      { key: "gap", type: "integer", default: "12", range: "4 – 32", description: "Space between tiled windows, in pixels (the inner gap)." },
      { key: "outerGap", type: "integer", default: "12", range: "0 – 64", description: "Space between the tiled windows and the edges of the screen, in pixels (the outer gap)." },
      { key: "blur", type: "boolean", default: "true", description: "Blur behind translucent windows and surfaces. While blur is on, windows are drawn at most 84 % opaque so the backdrop shows through." },
      { key: "blurRadius", type: "integer", default: "18", range: "0 – 32", description: "Blur strength." },
      { key: "windowOpacity", type: "integer", default: "90", range: "60 – 100", description: "Opacity of windows, in percent." },
      { key: "animations", type: "boolean", default: "true", description: "Animate windows and workspace switches." },
      { key: "animationDuration", type: "integer", default: "220", range: "0 – 600", description: "Length of animations, in milliseconds." },
    ],
  },
  {
    id: "night-light",
    title: "Night light",
    items: [
      { key: "eyeCare", type: "boolean", default: "false", description: "Warm the colour of every display. While it is on, blur is turned off and windows are drawn fully opaque. <kbd>Super</kbd> <kbd>N</kbd> toggles it." },
      { key: "eyeCareTemperature", type: "integer", default: "4500", range: "2500 – 6500", description: "Colour temperature of the night light, in kelvin." },
    ],
  },
  {
    id: "games",
    title: "Games and fullscreen",
    intro: "These apply to the primary display while a fullscreen window fills it, except while the screen is locked or the overview is open. Afterwards LunaDash goes back to normal vsync. <code>lunadashctl get-outputs</code> reports what is in use.",
    items: [
      { key: "allowTearing", type: "boolean", default: "true", description: "Let a fullscreen window tear when it asks to through the tearing-control protocol, for lower latency." },
      { key: "adaptiveSync", type: "string", default: '"fullscreen"', range: '"off", "fullscreen" or "always"', description: "Variable refresh rate: never, while a window fills the display, or always." },
      { key: "directScanout", type: "boolean", default: "true", description: "Show a fullscreen window's frames without compositing them, when the display accepts them." },
      { key: "hdr", type: "boolean", default: "false", description: "HDR10 output on displays that support it. A display that refuses HDR stays SDR." },
      { key: "hdrSdrBrightness", type: "integer", default: "203", range: "80 – 500", description: "With HDR on, how bright SDR white is, in nits." },
    ],
  },
  {
    id: "input",
    title: "Keyboard, mouse and touchpad",
    intro: "Settings without a default are left to the device until you set them.",
    items: [
      { key: "keyboardLayout", type: "string", default: '"us"', range: '"us", "gb", "de", "fr", "es", "jp" or "tw"', description: "Keyboard layout." },
      { key: "mouseSpeed", type: "integer", default: "device default", range: "-100 – 100", description: "Pointer speed of mice." },
      { key: "mouseAcceleration", type: "boolean", default: "device default", description: "Pointer acceleration for mice." },
      { key: "mouseNaturalScroll", type: "boolean", default: "device default", description: "Natural (reversed) scrolling for mice." },
      { key: "mouseScrollSpeed", type: "integer", default: "100", range: "20 – 300", description: "Mouse scroll distance, in percent of what the device reports." },
      { key: "touchpadSpeed", type: "integer", default: "device default", range: "-100 – 100", description: "Pointer speed of touchpads." },
      { key: "touchpadAcceleration", type: "boolean", default: "device default", description: "Pointer acceleration for touchpads." },
      { key: "touchpadNaturalScroll", type: "boolean", default: "device default", description: "Natural scrolling for touchpads." },
      { key: "touchpadScrollSpeed", type: "integer", default: "100", range: "20 – 300", description: "Touchpad scroll distance, in percent of what the device reports." },
      { key: "touchpadTap", type: "boolean", default: "device default", description: "Tap to click." },
      { key: "touchpadDisableWhileTyping", type: "boolean", default: "device default", description: "Ignore the touchpad while you type." },
    ],
  },
  {
    id: "workspaces",
    title: "Workspaces and nested outputs",
    items: [
      { key: "workspaceCount", type: "integer", default: "10", range: "1 – 10", description: "Number of workspaces." },
      { key: "virtualOutputSize", type: "string", default: '"1440x900"', range: '"WIDTHxHEIGHT", 320x240 to 7680x4320', description: "Size of an output that advertises no modes: the window of a nested session, or a headless output." },
      { key: "virtualOutputSizes", type: "array of strings", default: '["800x600", "1280x720", "1440x900", "1920x1080"]', range: "1 to 8 different sizes", description: "The sizes <code>lunadashctl desktop-size</code> and the nested display settings offer." },
    ],
  },
  {
    id: "shell",
    title: "Desktop shell",
    intro: "Stored by the compositor and read by the LunaDash shell; they have no effect with another shell.",
    items: [
      { key: "panelHeight", type: "integer", default: "40", range: "32 – 56", description: "Height of the panel, in pixels." },
      { key: "dockEnabled", type: "boolean", default: "false", description: "Show the dock." },
      { key: "dockAutoHide", type: "boolean", default: "true", description: "Hide the dock until the pointer reaches it." },
      { key: "clock24Hour", type: "boolean", default: "true", description: "Use a 24-hour clock." },
      { key: "overview", type: "boolean", default: "false", description: "Shell preference for the overview." },
      { key: "showHostDetails", type: "boolean", default: "false", description: "Shell preference for showing details about the host." },
      { key: "wallpaperDirectory", type: "path", default: '"~/Pictures/Wallpapers"', range: "an absolute path", description: "The wallpaper library's folder. The default is <code>Wallpapers</code> in your XDG pictures directory." },
    ],
  },
  {
    id: "proxy",
    title: "Network proxy",
    intro: "When enabled, LunaDash passes the proxy to the applications it starts through the usual environment variables.",
    items: [
      { key: "proxyEnabled", type: "boolean", default: "false", description: "Use the proxy settings below." },
      { key: "proxyHttp", type: "string", default: '""', range: "http://, https://, socks:// or socks5:// URL", description: "Sets <code>http_proxy</code> and <code>HTTP_PROXY</code>." },
      { key: "proxyHttps", type: "string", default: '""', range: "same as proxyHttp", description: "Sets <code>https_proxy</code> and <code>HTTPS_PROXY</code>." },
      { key: "proxySocks", type: "string", default: '""', range: "same as proxyHttp", description: "Sets <code>all_proxy</code> and <code>ALL_PROXY</code>." },
      { key: "proxyBypass", type: "string", default: '""', range: "no spaces", description: "Hosts that skip the proxy. Sets <code>no_proxy</code> and <code>NO_PROXY</code>." },
    ],
  },
];
