<div align="center">
  <img src=".github/logo.svg" alt="Hush" width="96">
  <h1>Hush</h1>
  <p><strong>守得住你的秘密。</strong></p>
  <p>住在你电脑里的 Chrome 密码管理器。没有账户，没有服务器，也没有订阅：Chrome 会阻止它的页面和后台进程连接任何外部地址。</p>

  <p>
    <a href="https://github.com/eyvercc/hush/releases/latest"><img src="https://img.shields.io/github/v/release/eyvercc/hush?style=flat-square&color=ff4560" alt="最新版本"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="平台">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyvercc/hush?style=flat-square&color=333" alt="许可证: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/hush/">网站（英文）</a> ·
    <a href="https://github.com/eyvercc/hush/releases/latest/download/hush.zip">下载</a> ·
    <a href="https://eyver.top/p/hush/">观看视频</a> ·
    <a href="#功能">功能</a> ·
    <a href="#安装">安装</a> ·
    <a href="#从源码构建">从源码构建</a> ·
    <a href="https://github.com/eyvercc/hush/issues">问题反馈</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ES.md">Español</a> · 中文</sub></p>
</div>

<p align="center">
  <img src=".github/banner-zh.webp" alt="Hush，守得住秘密的 Chrome 密码管理器" width="100%">
</p>

## 为什么选择 Hush

大多数密码管理器把保险库放在自己的服务器上，需要账户才能打开。Hush 只把它放在一个地方：你的电脑。无需注册，也无需续费。

| | Hush | Bitwarden | 1Password |
| --- | --- | --- | --- |
| 价格 | **免费，没有付费方案** | 免费方案和付费 Premium | 付费，可试用 14 天 |
| 账户 | **不需要** | 必需 | 必需 |
| 保险库的存放位置 | **你的电脑** | 其云端，或你自建的服务器 | 其云端 |
| 一次性验证码（TOTP） | **包含** | 需要 Premium | 包含 |
| 同步和手机应用 | 无 | **有** | **有** |
| 外部安全审计 | 无 | **有** | **有** |

<sub>核对日期：2026 年 12 月 28 日。来源：Bitwarden 的[方案](https://bitwarden.com/help/password-manager-plans/)和[审计](https://bitwarden.com/help/is-bitwarden-audited/)，1Password 的[价格](https://1password.com/pricing/password-manager)和[安全评估](https://support.1password.com/security-assessments/)。如果需要同步或手机应用，Bitwarden 两者都有，并提供免费方案。</sub>

| 操作 | 用时 |
| --- | --- |
| 填写延迟出现的表单 | **18 毫秒** |
| 保存一个账户 | **20 毫秒** |
| 打开含 1,000 个账户的保险库 | **87 毫秒** |
| 解锁（故意放慢，以拖慢猜测密码的人） | 233 毫秒 |

<sub>在一台配备 1 GHz Core i5 的笔记本电脑上用 Chrome 测得，账户为虚构数据。</sub>

## 目录

- [为什么选择 Hush](#为什么选择-hush)
- [功能](#功能)
- [截图](#截图)
- [安装](#安装)
- [使用](#使用)
- [安全](#安全)
- [从源码构建](#从源码构建)
- [说明](#说明)
- [参与贡献](#参与贡献)
- [许可证](#许可证)
- [致谢](#致谢)
- [Star 历史](#star-历史)

## 功能

**填写**
- **自动填充：** 打开网页时填充，支持两步登录、页内菜单、右键菜单和 `Ctrl+Shift+L`。优先选择第一个默认用户名的账户。
- **边输入边补全：** 自动补全用户名或邮箱，并填入对应密码。银行卡和身份信息可按 `Tab` 填入第一个建议。
- **个人资料：** 保存一份身份信息后，要求姓名、地址、电话等内容的表单会自动填写。证件号码和银行卡需要你点击后才会填入。
- **快速查找：** 按 `Ctrl+Shift+Y`，输入几个字母后按 `Enter`，即可打开网站并填入账户。
- **无痕窗口中的通行密钥：** 若网站加载时请求通行密钥，会用默认用户的通行密钥自动登录，每个网站一次。请先在 `chrome://extensions` 中开启“在无痕模式下启用”。没有通行密钥时，填入该账户。

**注册**
- **一键完成：** 在任意密码框中，列表最后一项是“生成并保存密码”（菜单为西班牙语或英语）。它会填入密码和确认密码，用户名为空时一并填写，保存后可撤销。
- **按顺序选用户名：** 在注册表单中，填入你的资料，以及在该网站还没有账户的第一个默认用户名。第一个已有账户时用第二个，依此类推。登录表单保持不变。
- **建议：** 在没有已存账户的注册表单上，建议用户名和密码，提交时保存。可在设置中关闭。
- **生成器：** 生成密码、密码短语和用户名，并提示弱密码、重复密码和 `http` 网站。

**保险库**
- **在弹出窗口中：** 按类型或收藏筛选，一键复制银行卡的卡号、有效期或 CVC，并可直接新建、编辑或删除，无需打开保险库。
- **不只是密码：** 支持通行密钥、TOTP、银行卡、身份、笔记和 SSH 密钥。
- **解锁：** 可用 PIN 解锁；在 Chrome 支持的设备上（Windows Hello、Touch ID）也可用指纹或面容。关闭 Chrome 后，需先输入一次主密码才能使用 PIN。
- **导入：** Bitwarden JSON（普通或带密码）和 CSV，以及 Chrome、Edge、Brave、Firefox、Safari、1Password、LastPass、KeePass、Dashlane 和 Proton Pass。
- **网站图标：** 直接读取 Chrome 已保存的图标，不会下载任何内容；没有图标时显示首字母。

**外观**
- **它会移开视线：** 输入主密码时，Hush 会闭上眼睛。
- **Liquid Glass：** 支持浅色和深色；如果系统要求减少透明度，它会变为不透明。
- **动画与声音：** 提示和更改带有动画与声音。声音可在设置中关闭，动画遵循“减少动态效果”。

## 截图

<p align="center">
  <a href="https://eyver.top/p/hush/"><img src="docs/film-en.jpg" alt="观看视频（英文）" width="100%"></a>
  <br><sub><a href="https://eyver.top/p/hush/">▶ 观看视频（英文）</a></sub>
</p>

<p align="center">
  <img src=".github/signup-en.webp" alt="一键注册：Hush 生成并保存密码" width="100%">
</p>

<p align="center">
  <img src=".github/unlock-en.webp" alt="输入主密码时，Hush 闭上眼睛" width="100%">
</p>

<p align="center">
  <img src="docs/vault-l.webp" width="380" alt="保险库和快速查找">
</p>

## 安装

Hush 没有上架 Chrome 应用商店，新版本需要手动安装。

<details open>
<summary><b>Chrome、Edge、Brave 和 Chromium</b></summary>

1. 下载 [**hush.zip**](https://github.com/eyvercc/hush/releases/latest/download/hush.zip)（始终为最新版本），解压到一个会长期保留的文件夹，或克隆本仓库。
2. 打开 `chrome://extensions`，启用开发者模式，点击**加载已解压的扩展程序**，选择该文件夹（克隆时选 `extension/`）。
3. 创建主密码。主密码无法找回。
4. 在设置中填写你的**默认用户名**（`defaultUsers`），初始为空。

</details>

<details>
<summary><b>读取磁盘上的文件</b>（可选，Linux 和 macOS）</summary>

如需将文件用作**来源路径**，请克隆仓库，运行 `./install.sh`（需要 [Rust](https://rustup.rs/)），再在设置中填写路径。

| 文件 | 行为 |
| --- | --- |
| `.json`（Bitwarden） | 始终是保险库的最新副本：Hush 会写入每次更改，也会读取你在其中的改动。它是明文：任何能访问该文件的人都能读取。 |
| `.csv`、加密的 `.json` | 文件变化时重新读取。Hush 从不写入。 |
| `.hush` | 加密的保险库，可读写。推荐使用。 |

</details>

所有版本及各版本的更新内容见 [Releases](https://github.com/eyvercc/hush/releases)。如要校验下载的文件，请与 `SHA256SUMS.txt` 对比：`sha256sum --check --ignore-missing SHA256SUMS.txt`。

更新时，用新 ZIP 中的文件替换文件夹里的文件，然后在 `chrome://extensions` 中点击重新加载。已保存的内容会保留。

## 使用

| 想要… | 这样做 |
| --- | --- |
| **填写账户** | 打开网页。如果没有自动填写，点击输入框或按 `Ctrl+Shift+L`。 |
| **查找账户** | 按 `Ctrl+Shift+Y`，输入几个字母后按 `Enter`。 |
| **创建账户** | 点击密码框，选择“生成并保存密码”。 |
| **填写银行卡或身份信息** | 开始输入，然后按 `Tab`。 |
| **复制卡号、有效期或 CVC** | 打开 Hush，选择“Tarjetas”（银行卡），点击卡片上的按钮。 |
| **迁移已有密码** | 从现在的密码管理器导出，再将文件导入 Hush。之后请删除该文件：它是明文。 |
| **把保险库带到另一台电脑** | 使用加密的 `.hush` 文件。 |

## 安全

保险库使用 AES-256-GCM 加密，密钥由主密码经 Argon2id（64 MiB，3 次）在 Rust/WebAssembly 中派生。网页只会收到正在填写的那一条凭据，而且仅当浏览器报告的来源匹配时才会收到。

[manifest](extension/manifest.json) 中的 `connect-src 'self'` 让 Chrome 阻止 Hush 连接任何外部地址。

## 从源码构建

`extension/` 中的扩展可直接运行，只有 Rust 部分需要编译：加密模块（WebAssembly）和读取本地文件的程序。需要 [Rust 工具链](https://rustup.rs/)。

```sh
git clone https://github.com/eyvercc/hush.git
cd hush
rustup target add wasm32-unknown-unknown
./install.sh
```

测试只需要 Node.js：

```sh
node --test test/*.mjs
```

## 说明

- 不支持设备间同步，也没有手机应用。
- 未经过外部安全审计。代码是开放的，任何人都可以审查。
- 如果忘记主密码，保险库将无法打开。
- 设置界面为西班牙语；输入框菜单支持西班牙语和英语。
- 结构特殊的网页可能无法识别。

## 参与贡献

发现了错误，或者某个网站无法填写？请[提交 issue](https://github.com/eyvercc/hush/issues) 并附上网页地址，切勿附上你的数据。欢迎提交 pull request。具体方法见 [Contributing](CONTRIBUTING.md)（英文）。如要报告安全漏洞，请按照[安全政策](SECURITY.md)私下提交，切勿公开发 issue。

## 许可证

Hush 采用 [MIT](LICENSE) 许可证。

## 致谢

- [Public Suffix List](https://publicsuffix.org)（MPL-2.0），用于判断每个账户属于哪个网站。
- Google Sans Flex，采用 [OFL](extension/ui/hush-font-OFL.txt) 许可证。
- 视频音乐：Beat Mekanik 的 [“Dance the Night Away”](https://freemusicarchive.org/music/beat-mekanik/single/dance-the-night-away/)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，有剪辑并混入音效。
- 各产品名称归其所有者所有，他们与 Hush 无关。

## Star 历史

<a href="https://www.star-history.com/?repos=eyvercc%2Fhush&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyvercc/hush&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyvercc/hush&type=date&legend=bottom-right" />
   <img alt="Star 历史" src="https://api.star-history.com/chart?repos=eyvercc/hush&type=date&legend=bottom-right" />
 </picture>
</a>
