# Hush

![Hush](.github/banner-zh.webp)

**守得住你的秘密。** · [Hush 主页（英文）](https://eyvercc.github.io/hush/) · [English](README.md) · [Español](README-ES.md)

住在你电脑里的 Chrome 密码管理器。没有账户，没有服务器，也没有订阅。Chrome 会阻止它的页面和后台进程连接任何外部地址。

[![观看视频（英文，有声）](docs/film-en.jpg)](https://eyvercc.github.io/hush/#film)

[观看视频（英文，有声）](https://eyvercc.github.io/hush/#film)

## 安装

1. 从[最新 Release](https://github.com/eyvercc/hush/releases/latest) 下载 ZIP 并解压，或克隆本仓库。
2. 打开 `chrome://extensions`，启用开发者模式，点击**加载已解压的扩展程序**，选择该文件夹（克隆时选 `extension/`）。
3. 创建主密码。主密码无法找回。
4. 在设置中填写你的**默认用户名**（`defaultUsers`），初始为空。
5. 可选：如需读取文件作为**来源路径**，请克隆仓库，运行 `./install.sh`，再在设置中填写路径。

## 一键注册

![一键注册](.github/signup-en.webp)

- 在任意密码框中，列表最后一项是“生成并保存密码”（菜单为西班牙语或英语）。
- 填入密码和确认密码，用户名为空时一并填写，保存后可撤销。
- 在没有已存账户的注册表单上，建议用户名和密码，提交时保存。
- 可在设置中关闭。
- 提示和更改带有动画与声音。声音可在设置中关闭，动画遵循“减少动态效果”。

## 自动填充

- 打开网页时填充，支持两步登录、页内菜单、右键菜单和 `Ctrl+Shift+L`。
- 优先选择第一个默认用户名的账户。

## 快速查找

<img src="docs/vault-l.webp" width="380" alt="快速查找">

按 `Ctrl+Shift+Y`，输入几个字母后按 `Enter`，即可打开网站并填入账户。

## 它会移开视线

![解锁 Hush](.github/unlock-en.webp)

输入主密码时，Hush 会闭上眼睛。界面采用 Liquid Glass，支持浅色和深色；如果系统要求减少透明度，它会变为不透明。

## 功能

- 打开网页时自动填充，支持两步登录、页内菜单、右键菜单和 `Ctrl+Shift+L`。
- 输入时自动补全用户名或邮箱，并填入对应密码。银行卡和身份信息可按 `Tab` 填入第一个建议。
- 在无痕窗口中，若网站加载时请求通行密钥，会用默认用户的通行密钥自动登录，每个网站一次。请先在 `chrome://extensions` 中开启“在无痕模式下启用”。没有通行密钥时，填入该账户。
- 可用 PIN 解锁；在 Chrome 支持的设备上（Windows Hello、Touch ID）也可用指纹或面容。关闭 Chrome 后，需先输入一次主密码才能使用 PIN。
- 支持通行密钥、TOTP、银行卡、身份、笔记和 SSH 密钥。
- 显示每个网站的图标，直接读取 Chrome 已保存的图标，不会下载任何内容；没有图标时显示首字母。
- 导入 Bitwarden JSON/CSV，以及 Chrome、Firefox、Safari、1Password、LastPass、KeePass、Dashlane、Proton Pass。

## 安全

保险库使用 AES-256-GCM 加密，密钥由主密码经 Argon2id（64 MiB，3 次）派生。`.json` 和 `.csv` 来源文件是明文，建议使用加密的 `.hush` 文件。

## 限制

- 不支持设备间同步。
- 未经过外部安全审计。
- 设置界面为西班牙语；输入框菜单支持西班牙语和英语。
- 结构特殊的网页可能无法识别。

## 许可证

[MIT](LICENSE)。包含 Public Suffix List（MPL-2.0，publicsuffix.org）和 Google Sans Flex（OFL，`extension/ui/hush-font-OFL.txt`）。视频音乐：Beat Mekanik 的 [“Dance the Night Away”](https://freemusicarchive.org/music/beat-mekanik/single/dance-the-night-away/)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，有剪辑并混入音效。
