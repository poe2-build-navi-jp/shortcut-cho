// ショートカット帳 公式サイト：練習クイズ（kiji/shortcut-quiz.html）
// ・1問ずつ答えると正解と説明を表示し、10問答えると結果を出す

(function () {
  'use strict';

  var root = document.getElementById('renshu-quiz');
  if (!root) return;

  var questions = Array.prototype.slice.call(root.querySelectorAll('.renshu-q'));
  var result = document.getElementById('renshu-result');
  var scoreEl = document.getElementById('renshu-score');
  var commentEl = document.getElementById('renshu-comment');
  var missEl = document.getElementById('renshu-miss');
  var resetBtn = document.getElementById('renshu-reset');

  var answered = 0;
  var correct = 0;
  var misses = [];

  var comment = function (n, total) {
    if (n === total) return '全問正解です。よく使うキーは身についています。次は、自分の仕事で使うキーを3つずつ増やしましょう。';
    if (n >= 9) return 'よく使うキーは身についています。まちがえたキーを、今日の作業で使ってみましょう。';
    if (n >= 6) return '基本のキーは使えています。まちがえたキーから3つ選んで、今日の作業で使ってみましょう。';
    return 'これから覚える段階です。まずは、コピー・貼り付け・元に戻すの3つから始めましょう。';
  };

  var showResult = function () {
    var total = questions.length;
    scoreEl.textContent = total + '問中 ' + correct + '問 正解';
    commentEl.textContent = comment(correct, total);
    missEl.textContent = misses.length ? 'まちがえたキー：' + misses.join('、') : '';
    result.hidden = false;
  };

  questions.forEach(function (q) {
    var btns = Array.prototype.slice.call(q.querySelectorAll('.quiz-opt'));
    var msg = q.querySelector('.quiz-msg');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (q.classList.contains('is-answered')) return;
        q.classList.add('is-answered');
        var ok = btn.getAttribute('data-ok') === '1';
        btn.classList.add(ok ? 'is-correct' : 'is-wrong');
        btns.forEach(function (b) {
          if (b.getAttribute('data-ok') === '1') b.classList.add('is-correct');
          b.disabled = true;
        });
        var answer = q.getAttribute('data-answer');
        var explain = q.getAttribute('data-explain');
        if (msg) msg.textContent = (ok ? '正解です。' : 'ざんねん。正解は ' + answer + ' です。') + explain;
        answered++;
        if (ok) correct++;
        else misses.push(answer);
        if (answered === questions.length) showResult();
      });
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      questions.forEach(function (q) {
        q.classList.remove('is-answered');
        Array.prototype.slice.call(q.querySelectorAll('.quiz-opt')).forEach(function (b) {
          b.classList.remove('is-correct', 'is-wrong');
          b.disabled = false;
        });
        var msg = q.querySelector('.quiz-msg');
        if (msg) msg.textContent = '';
      });
      answered = 0;
      correct = 0;
      misses = [];
      result.hidden = true;
      var first = questions[0] && questions[0].querySelector('.quiz-opt');
      if (first) first.focus();
    });
  }
})();
