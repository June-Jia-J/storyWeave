/**
 * 入口：初始化、场景/文案/选项渲染、选项与继续按钮事件。
 */
(function (global) {
  var STORY_DATA = global.STORY_DATA;
  var StoryEngine = global.StoryEngine;
  var Dialogue = global.Dialogue;

  var SCENE_ROOT = 'assets/images/scenes/';

  function init() {
    if (!STORY_DATA || !STORY_DATA.byId || !StoryEngine || !Dialogue) {
      showError('加载失败，请刷新页面重试。');
      return;
    }

    var sceneEl = document.getElementById('scene');
    var dialogueEl = document.getElementById('dialogue-text');
    var optionsEl = document.getElementById('options');
    var continueBtn = document.getElementById('btn-continue');

    if (!sceneEl || !dialogueEl || !optionsEl) {
      showError('页面结构异常，请刷新。');
      return;
    }

    var engine = new StoryEngine();
    var dialogue = new Dialogue(dialogueEl);

    engine.goToNode(STORY_DATA.startId || '01');
    render(engine, dialogue, sceneEl, optionsEl, continueBtn);

    optionsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-next][data-value][data-choice-key]');
      if (!btn) return;
      var key = btn.getAttribute('data-choice-key');
      var value = btn.getAttribute('data-value');
      var next = btn.getAttribute('data-next');
      engine.recordChoice(key, value);
      var nextId = next || engine.getNextNodeId(next);
      if (nextId) {
        engine.goToNode(nextId);
        render(engine, dialogue, sceneEl, optionsEl, continueBtn);
      }
    });

    if (continueBtn) {
      continueBtn.addEventListener('click', function () {
        var node = engine.getNode();
        var nextId = node && (node.next !== undefined && node.next !== null ? node.next : engine.getNextNodeId());
        if (nextId) {
          engine.goToNode(nextId);
          render(engine, dialogue, sceneEl, optionsEl, continueBtn);
        }
      });
    }
  }

  function render(engine, dialogue, sceneEl, optionsEl, continueBtn) {
    var node = engine.getNode();
    if (!node) return;

    sceneEl.style.backgroundImage = 'url(' + SCENE_ROOT + node.background + ')';
    dialogue.render(node);

    optionsEl.innerHTML = '';
    optionsEl.classList.remove('has-options');
    if (continueBtn) continueBtn.style.display = 'none';

    if (node.choices && node.choices.length) {
      optionsEl.classList.add('has-options');
      node.choices.forEach(function (opt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.textContent = opt.label;
        btn.setAttribute('data-next', opt.next);
        btn.setAttribute('data-value', opt.value);
        btn.setAttribute('data-choice-key', node.choiceKey || '');
        optionsEl.appendChild(btn);
      });
    } else if (node.next || node.id === '08') {
      if (continueBtn) continueBtn.style.display = 'block';
    }
  }

  function showError(msg) {
    var main = document.querySelector('main');
    if (main) {
      main.innerHTML = '<div class="error-tip">' + msg + '</div>';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : this);
