// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = "https://www.youtube.com/playlist?list=PLV0NHFpIBHVM"; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "9LL5YDU0hM0", mp4: "", duration: "16:14", sections: [0, 91.7, 203.3, 338.2, 453.4, 574.6, 733.2, 781, 886.3], noVoice: "", short: "" },
  u02: { youtube: "jc44CqnxIAc", mp4: "", duration: "15:38", sections: [0, 84.3, 150.5, 275.6, 405.8, 492.1, 620.9, 749.7, 843.3], noVoice: "", short: "" },
  u03: { youtube: "RWwpT5OhRRY", mp4: "", duration: "15:02", sections: [0, 89, 160.8, 248.9, 352.7, 431, 580.3, 672.5, 830], noVoice: "", short: "" },
  u04: { youtube: "mSkGc8b_Ido", mp4: "", duration: "15:12", sections: [0, 81.8, 173.8, 250.2, 408, 553.8, 715.7, 835.5], noVoice: "", short: "" },
  u05: { youtube: "bLli90OPzXg", mp4: "", duration: "15:12", sections: [0, 86.9, 218.6, 327.6, 439.8, 567.7, 715, 824.2], noVoice: "", short: "" },
  u06: { youtube: "nXTkbTJPpCM", mp4: "", duration: "15:00", sections: [0, 87.5, 189.2, 319.5, 421.1, 553.3, 670.6, 808.8], noVoice: "", short: "" },
  u07: { youtube: "zCZvfezyWfA", mp4: "", duration: "15:00", sections: [0, 76.2, 157.2, 286.2, 370.1, 469.8, 545.8, 660.8, 784.8], noVoice: "", short: "" },
  u08: { youtube: "Lqnt6z-sI68", mp4: "", duration: "15:08", sections: [0, 78.1, 201.8, 297.5, 385, 465.7, 529, 695.9, 792.1], noVoice: "", short: "" },
  u09: { youtube: "LZYa07m_hLg", mp4: "", duration: "14:59", sections: [0, 81, 163.2, 244.9, 350.6, 490.4, 596.8, 697.3, 803.1], noVoice: "", short: "" },
  u10: { youtube: "WSmkZyO31dE", mp4: "", duration: "15:05", sections: [0, 75.4, 160.6, 242.7, 372.6, 455.3, 564.6, 679.8, 801], noVoice: "", short: "" },
  u11: { youtube: "FUDIWALEFCc", mp4: "", duration: "15:03", sections: [0, 67.2, 221.3, 313.1, 395, 502.9, 580.9, 676.1, 788.7], noVoice: "", short: "" },
  u12: { youtube: "Hg0kT3a8TqI", mp4: "", duration: "15:08", sections: [0, 74.9, 158.2, 284.3, 384.2, 503.1, 579.8, 678.3, 791.6], noVoice: "", short: "" },
  u13: { youtube: "_-_zmbPC9Hs", mp4: "", duration: "14:58", sections: [0, 64, 170.8, 290.8, 383.8, 505, 597.7, 680.5, 787.3], noVoice: "", short: "" },
  u14: { youtube: "yoscxnDqFgg", mp4: "", duration: "15:01", sections: [0, 72.7, 186.8, 262.9, 347.5, 419.1, 532.5, 641, 773.4], noVoice: "", short: "" },
  u15: { youtube: "y_yV7Ke1kAA", mp4: "", duration: "14:59", sections: [0, 79.9, 159.4, 286.2, 366.1, 487.1, 579.9, 680.7, 774], noVoice: "", short: "" },
  u16: { youtube: "BFKjAWzsehs", mp4: "", duration: "14:59", sections: [0, 83.8, 193.1, 289.3, 420.6, 521.9, 616.1, 765.3], noVoice: "", short: "" },
  u17: { youtube: "ZlD6zm9LC3I", mp4: "", duration: "15:01", sections: [0, 71.6, 186.7, 262.5, 387.6, 462.5, 594.3, 700.8, 780.2], noVoice: "", short: "" },
  u18: { youtube: "FJc1lP00ap0", mp4: "", duration: "14:56", sections: [0, 73.3, 188.9, 284.2, 400.9, 488.8, 575.5, 694.2, 779], noVoice: "", short: "" },
  u19: { youtube: "7ElDGJpCCfA", mp4: "", duration: "15:00", sections: [0, 73.8, 145.2, 247.2, 351.9, 489.5, 559.7, 694.2, 781.2], noVoice: "", short: "" },
  u20: { youtube: "6Q9qsL4AntQ", mp4: "", duration: "15:00", sections: [0, 67.1, 178.3, 270, 387.7, 480, 574.3, 652.3, 777.6], noVoice: "", short: "" },
  u21: { youtube: "WkEUZ8LEQkc", mp4: "", duration: "15:02", sections: [0, 74.3, 179.4, 247.8, 372.6, 464.1, 602.1, 686.6, 775], noVoice: "", short: "" },
  u22: { youtube: "FOJF6VqkPZc", mp4: "", duration: "15:02", sections: [0, 72.6, 155.5, 287.1, 358.9, 448.6, 586.4, 687.1, 777.5], noVoice: "", short: "" },
  u23: { youtube: "ALtKRBrAyQo", mp4: "", duration: "14:53", sections: [0, 70.2, 143.3, 268.8, 344.5, 431.9, 567, 667, 770.9], noVoice: "", short: "" },
  u24: { youtube: "Fs-Z_INO-kY", mp4: "", duration: "14:57", sections: [0, 57.5, 138.5, 213.4, 354.3, 434.2, 537.1, 682.6, 765.8], noVoice: "", short: "" },
  u25: { youtube: "Ko0269a54gk", mp4: "", duration: "14:56", sections: [0, 63.6, 159.1, 260.6, 401.6, 490.8, 632.7, 739.6], noVoice: "", short: "" }
};
