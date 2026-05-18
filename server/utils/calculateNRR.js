/** Net Run Rate = (runsFor/oversFor) - (runsAgainst/oversAgainst) */
export const calculateNRR = (runsFor, oversFor, runsAgainst, oversAgainst) => {
  const safeOvers = (o) => (o > 0 ? o : 1);
  const forRate = runsFor / safeOvers(oversFor);
  const againstRate = runsAgainst / safeOvers(oversAgainst);
  return Number((forRate - againstRate).toFixed(3));
};

export default calculateNRR;
