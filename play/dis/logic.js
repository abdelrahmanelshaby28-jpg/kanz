/* Kanz play mode — state machine (pure, no DOM) */
(function (root) {
  function create(questions, size) {
    var n = Math.min(size || 5, questions.length);
    return { i: 0, total: n, stars: 0, solved: false, wrongTries: 0, done: false };
  }
  function answer(state, correct) {
    if (state.done || state.solved) return state;
    var s = Object.assign({}, state);
    if (correct) {
      s.solved = true;
      s.stars = state.stars + 1;
    } else {
      s.wrongTries = state.wrongTries + 1;
    }
    return s;
  }
  function next(state) {
    if (!state.solved) return state;
    var s = Object.assign({}, state);
    s.solved = false;
    s.wrongTries = 0;
    if (state.i + 1 >= state.total) s.done = true;
    else s.i = state.i + 1;
    return s;
  }
  var api = { create: create, answer: answer, next: next };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PlayLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);
