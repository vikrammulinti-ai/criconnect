import calculateNRR from './calculateNRR.js';

export const updatePointsAfterMatch = (tournament, winningTeamId, losingTeamId, innings) => {
  const getRow = (teamId) => {
    let row = tournament.pointsTable.find((r) => r.team.toString() === teamId.toString());
    if (!row) {
      row = {
        team: teamId,
        played: 0,
        won: 0,
        lost: 0,
        tied: 0,
        nrr: 0,
        points: 0,
        runsFor: 0,
        oversFor: 0,
        runsAgainst: 0,
        oversAgainst: 0,
      };
      tournament.pointsTable.push(row);
    }
    return row;
  };

  const winnerRow = getRow(winningTeamId);
  const loserRow = getRow(losingTeamId);

  winnerRow.played += 1;
  winnerRow.won += 1;
  winnerRow.points += 2;
  loserRow.played += 1;
  loserRow.lost += 1;

  innings.forEach((inn) => {
    const teamId = inn.team.toString();
    const row = getRow(teamId);
    const overs = inn.overs + inn.balls / 6;
    row.runsFor += inn.runs;
    row.oversFor += overs;
  });

  if (innings.length >= 2) {
    const [first, second] = innings;
    const firstRow = getRow(first.team);
    const secondRow = getRow(second.team);
    firstRow.runsAgainst += second.runs;
    firstRow.oversAgainst += second.overs + second.balls / 6;
    secondRow.runsAgainst += first.runs;
    secondRow.oversAgainst += first.overs + first.balls / 6;
  }

  tournament.pointsTable.forEach((row) => {
    row.nrr = calculateNRR(row.runsFor, row.oversFor, row.runsAgainst, row.oversAgainst);
  });

  tournament.pointsTable.sort((a, b) => b.points - a.points || b.nrr - a.nrr);
  return tournament;
};

export default updatePointsAfterMatch;
