// Mimo Code agent configuration

module.exports = {
  id: "mimo-code",
  name: "Mimo Code",
  processNames: { win: ["mimo-code.exe"], mac: ["mimo-code"], linux: ["mimo-code"] },
  eventSource: "hook",
  // Event names — matches Mimo Code hook system
  eventMap: {
    SessionStart: "idle",
    SessionEnd: "sleeping",
    UserPromptSubmit: "thinking",
    PreToolUse: "working",
    PostToolUse: "working",
    PostToolUseFailure: "error",
    Stop: "attention",
    StopFailure: "error",
    SubagentStart: "juggling",
    SubagentStop: "working",
    Notification: "notification",
  },
  capabilities: {
    httpHook: true,
    permissionApproval: true,
    notificationHook: true,
    sessionEnd: true,
    subagent: true,
  },
  pidField: "mimo_code_pid",
};
