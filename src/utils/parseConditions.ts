export const parseConditions = (conditions?: string | string[] | null): string[] => {
  if (Array.isArray(conditions)) return conditions;
  if (typeof conditions === 'string') return conditions.split('\n');
  return [];
};
