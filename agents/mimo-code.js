// Mimo Code agent configuration
// Mimo Code 内核基于 opencode，复用 opencode 的事件系统和能力配置

module.exports = {
  id: "mimo-code",
  name: "Mimo Code",
  processNames: { win: ["mimo-code.exe"], mac: ["mimo-code"], linux: ["mimo-code"] },
  eventSource: "plugin-event",
  // 复用 opencode 的事件映射
  eventMap: {
    SessionStart: "idle",
    SessionEnd: "sleeping",
    UserPromptSubmit: "thinking",
    PreToolUse: "working",
    PostToolUse: "working",
    PostToolUseFailure: "error",
    Stop: "attention",
    StopFailure: "error",
    PreCompact: "sweeping",
    PostCompact: "attention",
  },
  capabilities: {
    httpHook: false,
    permissionApproval: true,
    sessionEnd: true,
    subagent: false,
  },
  pidField: "mimo_code_pid",
};
