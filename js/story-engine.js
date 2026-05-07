/**
 * 剧情引擎：当前节点、选择记忆、下一节点与结局判定。
 * 仅读取 STORY_DATA，不修改。与《游戏核心剧情设计》第 5 节一致。
 */
(function (global) {
  var byId = global.STORY_DATA && global.STORY_DATA.byId;
  if (!byId) {
    global.StoryEngine = function () {};
    return;
  }

  function StoryEngine() {
    this.currentNodeId = null;
    this.choices = {};
    try {
      var saved = localStorage.getItem('storyWeave_choices');
      if (saved) this.choices = JSON.parse(saved);
    } catch (e) {}
  }

  StoryEngine.prototype.goToNode = function (id) {
    if (byId[id]) this.currentNodeId = id;
  };

  StoryEngine.prototype.recordChoice = function (key, value) {
    this.choices[key] = value;
    try {
      localStorage.setItem('storyWeave_choices', JSON.stringify(this.choices));
    } catch (e) {}
  };

  /**
   * 根据当前节点与选项的 next 得到下一节点 id。
   * 若当前为 08（next 为 null），则根据 choice_06 返回 09a 或 09b。
   */
  StoryEngine.prototype.getNextNodeId = function (optionNext) {
    var node = byId[this.currentNodeId];
    if (!node) return null;
    if (optionNext !== undefined && optionNext !== null) return optionNext;
    if (node.id === '08') {
      return this.choices.choice_06 === 'bear' ? '09a' : '09b';
    }
    return node.next || null;
  };

  StoryEngine.prototype.getNode = function (id) {
    return byId[id || this.currentNodeId] || null;
  };

  global.StoryEngine = StoryEngine;
})(typeof window !== 'undefined' ? window : this);
