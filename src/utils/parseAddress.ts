export const parseAddress = (address?: string) => {
  if (!address) return { city: 'Unknown', country: 'Unknown' };
  const parts = address.split(', ');
  return {
    city: parts[parts.length - 2] || 'Unknown',
    country: parts[parts.length - 1] || 'Unknown'
  };
};
