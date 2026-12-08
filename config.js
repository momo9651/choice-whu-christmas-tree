/**
 * 页面文案与默认音乐配置
 *
 * 修改后保存文件、刷新页面即可生效（无需构建）。
 * 文案中的占位符：
 *   {name}   → recipientName
 *   {sender} → senderName
 */
export const siteConfig = {
  // 收礼人的称呼
  recipientName: '亲爱的你',

  // 开场祝福标题
  greetingTemplate: 'Merry Christmas, {name}',

  // 多行寄语（建议 2–4 句）
  blessingLines: [
    '这一年，谢谢你的陪伴',
    '那些闪闪发光的日子，都值得珍藏',
    '新的一年，愿你平安喜乐',
  ],

  // 署名 / 落款
  senderName: '想念你的人',
  senderSignoff: '— {sender}，愿你被这个冬天温柔以待',
};

/**
 * 默认背景音乐
 * 当前：根目录 music.mp3（旧版原曲）
 *
 * 备选（改 defaultSrc 即可）：
 *   ./assets/bgm-ondrosik-snow-globe.mp3
 *   ./assets/bgm-trg-banks-christmas-town.mp3
 *   ./assets/bgm-trg-banks-christmas-eve.mp3
 *   ./assets/bgm-trg-banks-christmas-lights.mp3
 *   ./assets/bgm-holiznacc0-silent-night-lofi.mp3
 *
 * 注意：music.mp3 来源/授权不明，商用请自行确认授权。
 */
export const musicConfig = {
  defaultSrc: './music.mp3',
  defaultLabel: '默认音乐',
};