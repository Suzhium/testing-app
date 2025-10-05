/**
 * Formats a location string by rearranging its components.
 *
 * The input string is expected to be in the format "city/country".
 * If the string contains exactly two parts separated by a "/",
 * it will return the formatted string as "country, city".
 * Otherwise, it will return the original string.
 *
 * @param location - The location string to format, expected in the format "city/country".
 * @returns The formatted location string in the format "country, city",
 *          or the original string if it does not match the expected format.
 */
export const formatLocation = (location: string): string => {
  const parts = location.split("/");
  if (parts.length === 2) {
    return `${parts[1]}, ${parts[0]}`;
  }
  return location;
};

/**
 * Converts an enum value (in string format) to a capitalized word format.
 *
 * The function transforms the input string by:
 * - Converting it to lowercase.
 * - Splitting it into words based on underscores (`_`).
 * - Capitalizing the first letter of each word.
 * - Joining the words back together with spaces.
 *
 * @param enumValue - The enum value as a string (e.g., "ENUM_VALUE").
 * @returns The formatted string with capitalized words (e.g., "Enum Value").
 */
export const enumToCapitalizedWord = (enumValue: string): string => {
  return enumValue
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

/**
 * Combines two strings into a formatted display.
 *
 * If both strings are defined, it returns them in the format "firstString - secondString".
 * If only the first string is defined, it returns just the first string.
 *
 * @param firstString - The first string, typically a year.
 * @param secondString - The second string, which could be a year or a word (optional).
 * @returns The formatted string based on the provided inputs.
 */
export const formatYearOrWord = (firstString: string, secondString?: string): string => {
  return secondString ? `${firstString} - ${secondString}` : firstString;
};

/**
 * Generates a Google Maps directions URL for a given latitude and longitude.
 *
 * The function constructs a URL that can be used to open Google Maps
 * with the specified location as the destination.
 *
 * @param params - An object containing the following properties:
 *   - lat: The latitude of the location.
 *   - lng: The longitude of the location.
 * @returns The Google Maps directions URL for the specified location.
 */
export const getGoogleMapsDirectionUrl = (params: { lat: number; lng: number }): string => {
  const { lat, lng } = params;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
};

export const isValidEmail = (email: string) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim());

export const normalizeRightSingleQuote = (str: string): string => {
  return str.replace(/’/g, "'");
};
