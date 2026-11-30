// data.js — GIVEN, do not edit.
// Pretend results from a music app with TWO searches. For each listener request:
//   keyword  = song ids from keyword search (best first, top 3)
//   semantic = song ids from semantic search (best first, top 3)
//   correctIds = the song id(s) that really match what the listener wanted
// No API, no key, no database, no internet.

const RESULTS = [
  { query: "songs for a rainy evening",      keyword: ["s4", "s1", "s7"], semantic: ["s2", "s4", "s9"], correctIds: ["s4"] },
  { query: "workout music with high energy", keyword: ["s3", "s8", "s5"], semantic: ["s6", "s8", "s3"], correctIds: ["s8"] },
  { query: "calm music to study",            keyword: ["s7", "s2", "s6"], semantic: ["s5", "s6", "s1"], correctIds: ["s1"] },
  { query: "old classic rock hits",          keyword: ["s9", "s4", "s2"], semantic: ["s8", "s9", "s3"], correctIds: ["s5"] },
  { query: "songs for a road trip",          keyword: ["s5", "s9", "s2"], semantic: ["s7", "s5", "s4"], correctIds: ["s5", "s7"] },
];

module.exports = { RESULTS };
