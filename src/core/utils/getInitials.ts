export const getInitials = (name = ""): string => {
  return name.length > 0
    ? name
        .split(" ")
        .map(word => word.charAt(0))
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "";
};
