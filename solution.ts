function formatValue(
  value: string | number | boolean,
): string | number | boolean | undefined {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  }
}

// console.log(formatValue("hello"));
// console.log(formatValue(5));
// console.log(formatValue(true));

function getLength(value: any[] | string): number | undefined {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  }
}
// console.log(getLength('typescript'));
// console.log(getLength([10, 20, 30, 40]));
