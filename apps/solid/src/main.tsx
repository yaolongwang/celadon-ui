import "@celadon-ui/solid/styles.css";

const params = new URLSearchParams(location.search);
if (params.has("catalog")) void import("./gallery");
else if (params.has("demo")) void import("./demo");
else void import("./wallpaper");
