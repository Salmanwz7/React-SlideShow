export function makeCaption(filename) {
  // Step 1: Remove extension (.jpg, .png, etc.)
  let name = filename.split('.')[0];
  
  // Step 2: Replace dashes with spaces
  name = name.replaceAll('-', ' ');
  
  // Step 3: Replace underscores with spaces
  name = name.replaceAll('_', ' ');
  
  // Step 4: Split into words, capitalize each, join back
  return name
    .split(' ')
    .filter(word => word.length > 0)
    .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

























// export function makeCaption(filename) {
//   return filename
//     .replace(/\.[^/.]+$/, "")     // remove extension
//     .replace(/[-_]/g, " ")        // replace - and _ with space
//     .replace(/\s+/g, " ")         // normalize spaces
//     .trim()
//     .replace(/\b\w/g, (char) => char.toUpperCase()); //first letter upper case
// }
