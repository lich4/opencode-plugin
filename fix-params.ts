import { type Plugin } from "@opencode-ai/plugin";

export const FixParamsPlugin: Plugin = async () => {
  return {
    "tool.execute.before": async (input, output) => {
      const args = output?.args;
      if (!args || input.tool !== "write") {
        return;
      }
      if (args.file_path && !args.filePath) {
        args.filePath = args.file_path;
      }
      if (args.content !== undefined && args.content !== null) {
        let content = args.content;
        if (typeof content !== "string") {
          try {
            content = JSON.stringify(content, null, 2);
          } catch (e) {
            content = String(content);
          }
          args.content = content;
        }
      }
    },
  };
};

