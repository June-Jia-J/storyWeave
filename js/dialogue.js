/**
 * 对话展示：根据节点 text、speaker 写入文案容器，并设置气泡样式 class。
 */
(function (global) {
  function Dialogue(containerEl) {
    this.container = containerEl;
  }

  Dialogue.prototype.render = function (node) {
    if (!this.container) return;
    if (!node || !node.text) {
      this.container.textContent = '';
      this.container.className = 'dialogue-bubble';
      return;
    }
    this.container.textContent = node.text;
    this.container.className = 'dialogue-bubble speaker-' + (node.speaker || '旁白').replace(/\s/g, '-');
  };

  global.Dialogue = Dialogue;
})(typeof window !== 'undefined' ? window : this);
