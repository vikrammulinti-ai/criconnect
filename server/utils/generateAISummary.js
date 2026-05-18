export const generateMatchSummary = async (match) => {
  const teamA = match.teamA?.name || 'Team A';
  const teamB = match.teamB?.name || 'Team B';
  const winnerTeam = match.winner;
  const loserName =
    winnerTeam && match.teamA?._id && match.teamB?._id
      ? winnerTeam._id?.toString() === match.teamA._id?.toString()
        ? teamB
        : teamA
      : null;

  let margin = '';
  if (match.innings?.length >= 2) {
    const [first, second] = match.innings;
    if (second.isCompleted && first.runs !== second.runs && winnerTeam?.name) {
      const diff = Math.abs(first.runs - second.runs);
      if (first.runs > second.runs) {
        margin = `${winnerTeam.name} won by ${diff} runs.`;
      } else {
        const wicketsLeft = Math.max(0, 10 - second.wickets);
        margin = `${winnerTeam.name} won by ${wicketsLeft} wicket${wicketsLeft === 1 ? '' : 's'}.`;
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
  const parts = [];

  if (winnerTeam?.name && loserName) {
    parts.push(`${winnerTeam.name} beat ${loserName}.`);
  } else if (winnerTeam?.name) {
    parts.push(`${winnerTeam.name} won the match.`);
  }

  if (margin) parts.push(margin);
  if (topScore) parts.push(`${topBat} top-scored with ${topScore} runs.`);
  if (potm) parts.push(`${potm} was named Player of the Match.`);

  return parts.length ? parts.join(' ') : 'Match completed.';
};

export default generateMatchSummary;
