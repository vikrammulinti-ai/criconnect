import PlayerProfile from '../models/PlayerProfile.js';
import Tournament from '../models/Tournament.js';

const findBatter = (innings, playerId) => {
  const id = playerId?.toString();
  return innings.batters.find((b) => b.player?.toString() === id);
};

const findBowler = (innings, playerId) => {
  const id = playerId?.toString();
  return innings.bowlers.find((b) => b.player?.toString() === id);
};

export const applyBallToCareer = async (ball, innings) => {
  if (!ball.batsman) return;

  const batsman = await PlayerProfile.findById(ball.batsman);
  if (batsman && ball.legalBall && !ball.extraType) {
    batsman.career.runs += ball.runs;
    batsman.career.ballsFaced += 1;
    if (ball.runs === 4) {
      const b = findBatter(innings, ball.batsman);
      if (b) b.fours += 1;
    }
    if (ball.runs === 6) {
      const b = findBatter(innings, ball.batsman);
      if (b) b.sixes += 1;
    }
    if (batsman.career.runs > batsman.career.highestScore) {
      batsman.career.highestScore = batsman.career.runs;
    }
    await batsman.save();
  }

  if (ball.bowler) {
    const bowler = await PlayerProfile.findById(ball.bowler);
    if (bowler && ball.legalBall) {
      bowler.career.ballsBowled += 1;
      const runsConceded = ball.runs + (ball.extraRuns || 0);
      bowler.career.runsConceded += runsConceded;
      if (ball.isWicket) bowler.career.wickets += 1;
      await bowler.save();
    }
  }

  if (ball.isWicket && ball.dismissedPlayer) {
    const out = await PlayerProfile.findById(ball.dismissedPlayer);
    if (out) {
      out.career.innings += 1;
      await out.save();
    }
  }
};

export const reverseBallFromCareer = async (ball) => {
  if (ball.batsman) {
    const batsman = await PlayerProfile.findById(ball.batsman);
    if (batsman && ball.legalBall && !ball.extraType) {
      batsman.career.runs = Math.max(0, batsman.career.runs - ball.runs);
      batsman.career.ballsFaced = Math.max(0, batsman.career.ballsFaced - 1);
      await batsman.save();
    }
  }

  if (ball.bowler) {
    const bowler = await PlayerProfile.findById(ball.bowler);
    if (bowler && ball.legalBall) {
      bowler.career.ballsBowled = Math.max(0, bowler.career.ballsBowled - 1);
      const runsConceded = ball.runs + (ball.extraRuns || 0);
      bowler.career.runsConceded = Math.max(0, bowler.career.runsConceded - runsConceded);
      if (ball.isWicket) bowler.career.wickets = Math.max(0, bowler.career.wickets - 1);
      await bowler.save();
    }
  }

  if (ball.isWicket && ball.dismissedPlayer) {
    const out = await PlayerProfile.findById(ball.dismissedPlayer);
    if (out) {
      out.career.innings = Math.max(0, out.career.innings - 1);
      await out.save();
    }
  }
};

export const finalizeMatchStats = async (match) => {
  const playerIds = new Set();
  match.innings.forEach((inn) => {
    inn.batters.forEach((b) => b.player && playerIds.add(b.player.toString()));
    inn.bowlers.forEach((b) => b.player && playerIds.add(b.player.toString()));
  });

  for (const id of playerIds) {
    const profile = await PlayerProfile.findById(id);
    if (!profile) continue;
    profile.career.matches += 1;
    await profile.save();
  }

  if (match.tournament) {
    await updateTournamentCaps(match);
  }
};

const updateTournamentCaps = async (match) => {
  const tournament = await Tournament.findById(match.tournament).populate('teams');
  if (!tournament) return;

  const profiles = await PlayerProfile.find({ teams: { $in: tournament.teams } });
  let topRuns = -1;
  let topWickets = -1;
  let orange;
  let purple;

  profiles.forEach((p) => {
    if (p.career.runs > topRuns) {
      topRuns = p.career.runs;
      orange = p._id;
    }
    if (p.career.wickets > topWickets) {
      topWickets = p.career.wickets;
      purple = p._id;
    }
  });

  tournament.orangeCapHolder = orange;
  tournament.purpleCapHolder = purple;
  await tournament.save();
};

export const getMvpForMatch = (match) => {
  const scores = new Map();

  match.innings.forEach((inn) => {
    inn.batters.forEach((b) => {
      if (!b.player) return;
      const id = b.player.toString();
      const prev = scores.get(id) || 0;
      scores.set(id, prev + b.runs + b.fours + b.sixes * 2);
    });
    inn.bowlers.forEach((b) => {
      if (!b.player) return;
      const id = b.player.toString();
      const prev = scores.get(id) || 0;
      scores.set(id, prev + b.wickets * 25 + (b.overs > 0 ? 10 : 0));
    });
  });

  let bestId;
  let bestScore = -1;
  scores.forEach((score, id) => {
    if (score > bestScore) {
      bestScore = score;
      bestId = id;
    }
  });
  return bestId;
};

export default { applyBallToCareer, reverseBallFromCareer, finalizeMatchStats, getMvpForMatch };
