"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const questions_1 = require("./questions");
const STATE_KEY = "magnitudle_state_v1";
function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function dailyIndex() {
    const d = new Date();
    const seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
    return seed % questions_1.QUESTIONS.length;
}
function pointsFor(q, picked) {
    return picked === q.answer ? 100 : 0;
}
class MagnitudleViewProvider {
    context;
    view;
    mode = "daily";
    practiceIndex = 0;
    answered = false;
    selected = null;
    constructor(context) {
        this.context = context;
    }
    resolveWebviewView(view) {
        this.view = view;
        view.webview.options = { enableScripts: true };
        view.webview.onDidReceiveMessage((msg) => this.onMessage(msg));
        this.restoreDaily();
        this.render();
    }
    showDaily() {
        this.mode = "daily";
        this.restoreDaily();
        this.render();
    }
    showPractice() {
        this.mode = "practice";
        this.practiceIndex = Math.floor(Math.random() * questions_1.QUESTIONS.length);
        this.answered = false;
        this.selected = null;
        this.render();
    }
    loadState() {
        const s = this.context.globalState.get(STATE_KEY);
        return {
            lastDay: s?.lastDay ?? "",
            lastSelected: s?.lastSelected ?? null,
            streak: s?.streak ?? 0,
            score: s?.score ?? 0,
        };
    }
    saveState(s) {
        void this.context.globalState.update(STATE_KEY, s);
    }
    restoreDaily() {
        const s = this.loadState();
        if (s.lastDay === todayKey() && s.lastSelected !== null) {
            this.answered = true;
            this.selected = s.lastSelected;
        }
        else {
            this.answered = false;
            this.selected = null;
        }
    }
    currentQuestion() {
        return this.mode === "daily"
            ? questions_1.QUESTIONS[dailyIndex()]
            : questions_1.QUESTIONS[this.practiceIndex];
    }
    onMessage(msg) {
        if (msg.type === "choose" && typeof msg.index === "number") {
            this.choose(msg.index);
        }
        else if (msg.type === "practice") {
            this.showPractice();
        }
        else if (msg.type === "daily") {
            this.showDaily();
        }
        else if (msg.type === "copy") {
            void this.copyResult();
        }
    }
    choose(i) {
        if (this.answered) {
            return;
        }
        const q = this.currentQuestion();
        this.answered = true;
        this.selected = i;
        if (this.mode === "daily") {
            const s = this.loadState();
            const correct = i === q.answer;
            s.lastDay = todayKey();
            s.lastSelected = i;
            s.streak = correct ? s.streak + 1 : 0;
            s.score += pointsFor(q, i);
            this.saveState(s);
        }
        this.render();
    }
    async copyResult() {
        const q = this.currentQuestion();
        const s = this.loadState();
        const text = `Magnitudle: ${q.q} Answer: ${q.options[q.answer]}. ${q.fact} Streak: ${s.streak} · Score: ${s.score}`;
        await vscode.env.clipboard.writeText(text);
        void vscode.window.showInformationMessage("Magnitudle result copied.");
    }
    render() {
        if (!this.view) {
            return;
        }
        const q = this.currentQuestion();
        const s = this.loadState();
        const correct = this.selected === q.answer;
        const feedback = !this.answered
            ? ""
            : correct
                ? "Correct. Nice estimating."
                : `Not quite. The answer is ${q.options[q.answer]}.`;
        const options = q.options
            .map((opt, i) => {
            const cls = this.answered
                ? i === q.answer
                    ? "opt correct"
                    : i === this.selected
                        ? "opt wrong"
                        : "opt"
                : "opt";
            const disabled = this.answered ? "disabled" : "";
            return `<button class="${cls}" ${disabled} onclick="choose(${i})">${opt}</button>`;
        })
            .join("");
        const factBlock = this.answered
            ? `<div class="group"><p class="feedback">${feedback}</p><p class="fact">${q.fact}</p><button class="action" onclick="send('copy')">Copy my result</button></div>`
            : "";
        const modeButton = this.mode === "daily"
            ? `<button class="action secondary" onclick="send('practice')">Practice a question</button>`
            : `<button class="action secondary" onclick="send('daily')">Back to today's question</button>`;
        const heading = this.mode === "daily" ? "Today's question" : "Practice question";
        this.view.webview.html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: var(--vscode-font-family); color: var(--vscode-foreground); padding: 12px; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; opacity: 0.8; margin: 0 0 8px; }
  .q { font-size: 15px; font-weight: 600; margin: 0 0 8px; }
  .group { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
  .opt { padding: 8px 10px; border: 1px solid var(--vscode-button-border, var(--vscode-panel-border)); border-radius: 6px; background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); cursor: pointer; text-align: center; }
  .opt:hover:not(:disabled) { background: var(--vscode-button-secondaryHoverBackground); }
  .opt.correct { border-color: #2ea043; background: rgba(46,160,67,0.18); }
  .opt.wrong { border-color: #d64545; background: rgba(214,69,69,0.16); }
  .feedback { font-weight: 600; margin: 0; }
  .fact { margin: 0; opacity: 0.9; }
  .action { padding: 8px 10px; border: none; border-radius: 6px; background: var(--vscode-button-background); color: var(--vscode-button-foreground); cursor: pointer; }
  .action.secondary { background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); }
  .meta { opacity: 0.85; margin: 0; }
  .version { opacity: 0.6; font-size: 11px; margin: 0; }
</style>
</head>
<body>
  <div class="group">
    <h2>${heading}</h2>
    <p class="q">${q.q}</p>
    ${options}
  </div>
  ${factBlock}
  <div class="group">
    ${modeButton}
    <p class="meta">Streak: ${s.streak} · Score: ${s.score}</p>
    <p class="version">Magnitudle · v1.0.0</p>
  </div>
<script>
  const vscode = acquireVsCodeApi();
  function choose(i) { vscode.postMessage({ type: "choose", index: i }); }
  function send(t) { vscode.postMessage({ type: t }); }
</script>
</body>
</html>`;
    }
}
function activate(context) {
    const provider = new MagnitudleViewProvider(context);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider("magnitudle.panel", provider), vscode.commands.registerCommand("magnitudle.play", async () => {
        provider.showDaily();
        await vscode.commands.executeCommand("magnitudle.panel.focus");
    }), vscode.commands.registerCommand("magnitudle.practice", async () => {
        provider.showPractice();
        await vscode.commands.executeCommand("magnitudle.panel.focus");
    }));
}
function deactivate() { }
//# sourceMappingURL=extension.js.map