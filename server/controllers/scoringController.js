import asyncHandler from 'express-async-handler';
import Match from '../models/Match.js';
import Ball from '../models/Ball.js';
import PlayerProfile from '../models/PlayerProfile.js';
import Tournament from '../models/Tournament.js';
import { applyBallToCareer, reverseBallFromCareer, finalizeMatchStats, getMvpForMatch } from '../utils/calculateStats.js';
import updatePointsAfterMatch from '../utils/calculatePointsTable.js';
import generateMatchSummary from '../utils/generateAISummary.js';
import { idStr } from '../utils/id.js';

const ensureBatter = (innings, playerId) => {
  let b = innings.batters.find((x) => x.player?.toString() === playerId?.toString());
  if (!b) {
    b = { player: playerId, runs: 0, balls: 0, fours: 0, sixes: 0 };
    innings.batters.push(b);
  }
  return b;
};

const ensureBowler = (innings, playerId) => {
  let b = innings.bowlers.find((x) => x.player?.toString() === playerId?.toString());
  if (!b) {
    b = { player: playerId, overs: 0, runs: 0, wickets: 0 };
    innings.bowlers.push(b);
  }
  return b;
};

const buildCommentary = async (ball, match) => {
  const over = `${ball.overNumber}.${ball.ballInOver}`;
  const striker = await PlayerProfile.findById(ball.batsman).populate('user', 'name');
  const name = striker?.user?.name || 'Batter';
  if (ball.isWicket) return `${over} → WICKET! ${ball.wicketType || 'Out'}`;
  if (ball.runs === 4) return `${over} → FOUR by ${name}`;
  if (ball.runs === 6) return `${over} → SIX by ${name}`;
  if (ball.runs === 0 && ball.legalBall) return `${over} → Dot ball`;
  if (ball.extraType) return `${over} → ${ball.extraType.replace('_', ' ')} +${ball.runs + ball.extraRuns}`;
  return `${over} → ${ball.runs} run${ball.runs === 1 ? '' : 's'}`;
};

const rotateStrike = (runs, legal, match) => {
  if (!legal) return;
  if (runs % 2 === 1) {
    const tmp = match.striker;
    match.striker = match.nonStriker;
    match.nonStriker = tmp;
  }
};

export const recordBall = asyncHandler(async (req, res) => {
  const { runs = 0, extraType, extraRuns = 0, isWicket, wicketType, dismissedPlayer, commentary } = req.body;
  const match = await Match.findById(req.params.matchId)
    .populate('teamA teamB')
    .populate({ path: 'striker nonStriker currentBowler', populate: { path: 'user', select: 'name' } });
  if (!match || match.status !== 'live') {
    res.status(400);
    throw new Error('Match is not live');
  }

  const innings = match.getCurrentInnings();
  if (!innings) {
    res.status(400);
    throw new Error('No active innings');
  }

  const legalBall = !['wide', 'no_ball'].includes(extraType);
  const ballInOver = legalBall ? (innings.balls % 6) + 1 : innings.balls % 6 || 1;
  const overNumber = legalBall ? innings.overs + (innings.balls >= 6 ? 1 : 0) : innings.overs;
  const displayOver = legalBall && innings.balls === 6 ? innings.overs + 1 : overNumber;
  const displayBall = legalBall ? ((innings.balls % 6) + 1) : ballInOver;

  const ball = await Ball.create({
    match: match._id,
    inningsIndex: match.currentInningsIndex,
    overNumber: displayOver,
    ballInOver: displayBall,
    legalBall,
    batsman: match.striker,
    bowler: match.currentBowler,
    runs: Number(runs),
    extraType: extraType || null,
    extraRuns: Number(extraRuns),
    isWicket: Boolean(isWicket),
    wicketType,
    dismissedPlayer,
  });

  const totalRuns = ball.runs + ball.extraRuns;
  innings.runs += totalRuns;
  if (extraType && innings.extras[extraType === 'leg_bye' ? 'legByes' : extraType === 'no_ball' ? 'noBalls' : extraType === 'wide' ? 'wides' : 'byes'] !== undefined) {
    const key = extraType === 'leg_bye' ? 'legByes' : extraType === 'no_ball' ? 'noBalls' : extraType === 'wide' ? 'wides' : 'byes';
    innings.extras[key] = (innings.extras[key] || 0) + (ball.extraRuns || 0) + (['wide', 'no_ball'].includes(extraType) ? ball.runs : 0);
  }

  if (match.striker) {
    const batter = ensureBatter(innings, match.striker);
    if (legalBall && !['bye', 'leg_bye'].includes(extraType)) {
      batter.runs += ball.runs;
      batter.balls += 1;
      if (ball.runs === 4) batter.fours += 1;
      if (ball.runs === 6) batter.sixes += 1;
    }
  }

  if (match.currentBowler) {
    const bowler = ensureBowler(innings, match.currentBowler);
    bowler.runs += totalRuns;
    if (isWicket) bowler.wickets += 1;
    if (legalBall) {
      innings.balls += 1;
      if (innings.balls === 6) {
        innings.overs += 1;
        innings.balls = 0;
        bowler.overs += 1;
        const tmp = match.striker;
        match.striker = match.nonStriker;
        match.nonStriker = tmp;
      }
    }
  }

  if (isWicket) {
    innings.wickets += 1;
    const outId = dismissedPlayer || match.striker;
    const outBatter = ensureBatter(innings, outId);
    outBatter.isOut = true;
    outBatter.dismissal = wicketType || 'out';
  }

  ball.commentary = commentary || (await buildCommentary(ball, match));
  ball.displayLabel = ball.commentary;
  await ball.save();

  rotateStrike(ball.runs, legalBall && !['bye', 'leg_bye'].includes(extraType), match);
  match.innings[match.currentInningsIndex] = innings;
  match.markModified('innings');
  await match.save();

  await applyBallToCareer(ball, innings);

  const payload = { match, ball, commentary: ball.commentary };
  req.io?.to(`match:${match._id}`).emit('score:update', payload);
  res.json({ success: true, ...payload });
});

export const getScorecard = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.matchId)
    .populate('teamA teamB', 'name logo')
    .populate({ path: 'innings.batters.player innings.bowlers.player', populate: { path: 'user', select: 'name' } });
  const balls = await Ball.find({ match: req.params.matchId }).sort('createdAt');
  res.json({ success: true, match, balls });
});

export const getCommentary = asyncHandler(async (req, res) => {
  const balls = await Ball.find({ match: req.params.matchId }).sort('-createdAt').limit(100);
  res.json({ success: true, commentary: balls.map((b) => ({ id: b._id, text: b.commentary, over: `${b.overNumber}.${b.ballInOver}` })) });
});

export const undoLastBall = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.matchId).populate('striker nonStriker currentBowler');
  if (!match || match.status !== 'live') {
    res.status(400);
    throw new Error('Match is not live');
  }

  const ball = await Ball.findOne({ match: match._id }).sort('-createdAt');
  if (!ball) {
    res.status(400);
    throw new Error('No ball to undo');
  }

  if (ball.inningsIndex !== match.currentInningsIndex) {
    res.status(400);
    throw new Error('Can only undo the latest ball in the current innings');
  }

  const innings = match.innings[match.currentInningsIndex];
  const extraType = ball.extraType;
  const legalBall = ball.legalBall;
  const totalRuns = ball.runs + (ball.extraRuns || 0);

  innings.runs = Math.max(0, innings.runs - totalRuns);

  if (extraType && innings.extras) {
    const key = extraType === 'leg_bye' ? 'legByes' : extraType === 'no_ball' ? 'noBalls' : extraType === 'wide' ? 'wides' : 'byes';
    const deducted = (ball.extraRuns || 0) + (['wide', 'no_ball'].includes(extraType) ? ball.runs : 0);
    innings.extras[key] = Math.max(0, (innings.extras[key] || 0) - deducted);
  }

  if (ball.batsman) {
    const batter = innings.batters.find((x) => idStr(x.player) === idStr(ball.batsman));
    if (batter && legalBall && !['bye', 'leg_bye'].includes(extraType)) {
      batter.runs = Math.max(0, batter.runs - ball.runs);
      batter.balls = Math.max(0, batter.balls - 1);
      if (ball.runs === 4) batter.fours = Math.max(0, batter.fours - 1);
      if (ball.runs === 6) batter.sixes = Math.max(0, batter.sixes - 1);
    }
  }

  if (ball.bowler) {
    const bowler = innings.bowlers.find((x) => idStr(x.player) === idStr(ball.bowler));
    if (bowler) {
      bowler.runs = Math.max(0, bowler.runs - totalRuns);
      if (ball.isWicket) bowler.wickets = Math.max(0, bowler.wickets - 1);
      if (legalBall) {
        if (innings.balls === 0 && innings.overs > 0) {
          innings.overs -= 1;
          innings.balls = 5;
          bowler.overs = Math.max(0, bowler.overs - 1);
          const tmp = match.striker;
          match.striker = match.nonStriker;
          match.nonStriker = tmp;
        } else {
          innings.balls = Math.max(0, innings.balls - 1);
        }
      }
    }
  }

  if (ball.isWicket) {
    innings.wickets = Math.max(0, innings.wickets - 1);
    const outId = ball.dismissedPlayer || ball.batsman;
    const outBatter = innings.batters.find((x) => idStr(x.player) === idStr(outId));
    if (outBatter) {
      outBatter.isOut = false;
      outBatter.dismissal = undefined;
    }
  }

  if (legalBall && !['bye', 'leg_bye'].includes(extraType) && ball.runs % 2 === 1) {
    const tmp = match.striker;
    match.striker = match.nonStriker;
    match.nonStriker = tmp;
  }

  await reverseBallFromCareer(ball);
  await ball.deleteOne();

  match.markModified('innings');
  await match.save();

  req.io?.to(`match:${match._id}`).emit('score:update', { match, undone: true });
  res.json({ success: true, match });
});

export const endInnings = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.matchId).populate('teamA teamB');
  const innings = match.getCurrentInnings();
  innings.isCompleted = true;

  if (match.currentInningsIndex === 0) {
    const battingTeam = idStr(innings.team);
    const nextTeam = idStr(match.teamA) === battingTeam ? match.teamB._id : match.teamA._id;
    match.innings.push({ team: nextTeam, batters: [], bowlers: [] });
    match.currentInningsIndex = 1;
    match.status = 'innings_break';
  }
  match.markModified('innings');
  await match.save();
  req.io?.to(`match:${match._id}`).emit('innings:end', { match });
  res.json({ success: true, match });
});

export const completeMatch = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.matchId)
    .populate('teamA teamB winner')
    .populate({ path: 'innings.batters.player playerOfMatch', populate: { path: 'user', select: 'name' } });

  const innings = match.getCurrentInnings();
  if (innings) innings.isCompleted = true;

  const first = match.innings[0];
  const second = match.innings[1];
  if (first && second) {
    if (first.runs > second.runs) match.winner = first.team;
    else if (second.runs > first.runs) match.winner = second.team;
    match.resultSummary = `${first.runs}/${first.wickets} vs ${second.runs}/${second.wickets}`;
  }

  match.status = 'completed';
  match.playerOfMatch = getMvpForMatch(match);
  match.aiSummary = await generateMatchSummary(match);
  await match.save();
  await finalizeMatchStats(match);

  if (match.tournament && match.winner) {
    const tournament = await Tournament.findById(match.tournament);
    const winId = match.winner._id || match.winner;
    const loser = idStr(match.teamA) === idStr(winId) ? match.teamB._id : match.teamA._id;
    updatePointsAfterMatch(tournament, winId, loser, match.innings);
    await tournament.save();
  }

  const mvp = await PlayerProfile.findById(match.playerOfMatch);
  if (mvp) {
    mvp.career.mvpAwards += 1;
    await mvp.save();
  }

  req.io?.to(`match:${match._id}`).emit('match:complete', { match });
  res.json({ success: true, match, aiSummary: match.aiSummary });
});
