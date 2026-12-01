

export function getBgColorTitle (type) {
switch (type) {
    case "plane":
        return "plane";

    case "biplane":
        return "biplane"
    case "helicopter":
        return "helicopter";
  default:
    return "planeTitle"
}

}