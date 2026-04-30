
## fix-params

opencode的write tool, 某些本地模型不兼容, 原因:
* write支持参数为filePath而模型传入file_path
* write支持content必须是string类型

使用方式:
* 将`fix-params.ts`保存在`~/.opencode/plugins`下, 重启opencode即生效

