/** Normalize MongoDB ObjectId / populated doc to string for comparisons. */
export const idStr = (value) => {
  if (value == null) return '';
  if (typeof value === 'object' && value._id != null) return String(value._id);
  return String(value);
};

export default idStr;
