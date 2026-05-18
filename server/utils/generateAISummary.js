export const generateMatchSummary = async (match) => {
  const teamA = match.teamA?.name || 'Team A';
  const teamB = match.teamB?.name || 'Team B';
  const winner = match.winner?.name || 'the winning side';

  let margin = '';
  if (match.innings?.length >= 2) {
    const [first, second] = match.innings;
    if (second.isCompleted && first.runs !== second.runs) {
      const diff = Math.abs(first.runs - second.runs);
      if (first.runs > second.runs) {
        margin = `${winner} won by ${diff} runs.`;
      } else {
        const wicketsLeft = 10 - second.wickets;
        margin = `${winner} won by ${wicketsLeft} wicket${wicketsLeft === 1 ? '' : 's'}.`;
      }
    }
  }

  let topBat = '';
  let topScore = 0;
  match.innings?.forEach((inn) => {
    inn.batters?.forEach((b) => {
      if (b.runs > topScore) {
        topScore = b.runs;
        topBat = b.player?.user?.name || 'A batter';
      }
    });
  });

  const potm = match.playerOfMatch?.user?.name;
  const parts = [
    `${winner} defeated ${match.winner?.toString() === match.teamA?._id?.toString() ? teamB : teamA}.`,
    margin,
    topScore ? `${topBat} top-scored with ${topScore} runs.` : '',
    potm ? `${potm} was named Player of the Match.` : '',
  ].filter(Boolean);

  return parts.join(' ');
};

export default generateMatchSummary;
