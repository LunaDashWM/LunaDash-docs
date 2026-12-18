// Links and navigation shared by every page.

export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");

/** A path inside the site, relative to its base ("install/" → "/LunaDash-docs/install/"). */
export const href = (path = ""): string => `${base}${path.replace(/^\//, "")}`;

export const repository = "https://github.com/LuYishan-4/LunaDash";
export const docsRepository = "https://github.com/LunaDashWM/LunaDash-docs";
export const krakenwx = "https://github.com/LunaDashWM/KrakenWX";
export const shellRepository = "https://github.com/LunaDashWM/LunaDash-Shell";
export const slintlu = "https://github.com/LunaDashWM/SlintLu";

export interface NavLink {
  path: string;
  label: string;
  description?: string;
}

export const mainNav: NavLink[] = [
  { path: "", label: "Introduction" },
  { path: "install/", label: "Install" },
  { path: "distributions/", label: "Distributions" },
  { path: "configuration/", label: "Configuration" },
];

export interface NavGroup {
  title: string;
  links: NavLink[];
}

export const docsNav: NavGroup[] = [
  {
    title: "Get started",
    links: [
      { path: "install/", label: "Download & install", description: "The one-line installer, a checkout, Meson or NixOS." },
      { path: "distributions/", label: "Supported distributions", description: "Where the installer works and what it installs." },
    ],
  },
  {
    title: "Configuration",
    links: [
      { path: "configuration/", label: "Overview", description: "config.toml, state.toml and how changes apply." },
      { path: "configuration/preferences/", label: "Preferences", description: "Every key of the [preferences] table." },
      { path: "configuration/tiling/", label: "Tiling & gaps", description: "Dwindle splits, inner and outer gaps, floating windows." },
      { path: "configuration/keybindings/", label: "Key bindings", description: "The [keybindings] table, actions and defaults." },
      { path: "configuration/session/", label: "Session & apps", description: "Shell, autostart, default applications, displays, wallpaper." },
      { path: "configuration/lunadashctl/", label: "lunadashctl", description: "The control command and its requests." },
      { path: "configuration/build-options/", label: "Build & launch options", description: "Meson options and compositor flags." },
    ],
  },
];

/** Whether a nav path is the current page. */
export const isCurrent = (pathname: string, path: string): boolean =>
  pathname.replace(/\/?$/, "/") === href(path);

/** Whether the current page lies inside a section (for the top navigation). */
export const inSection = (pathname: string, path: string): boolean => {
  const current = pathname.replace(/\/?$/, "/");
  const target = href(path);
  if (path === "") return current === target;
  return current.startsWith(target);
};
