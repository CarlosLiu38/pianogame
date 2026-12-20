/*
 * Nocturne 键盘钢琴 · 内置示范曲库
 * ------------------------------------------------------------
 * 这是与「键盘钢琴.html」同级的曲谱数据文件，页面启动时会自动读取。
 * 添加新曲目：在下面的数组中复制一个 { ... } 对象，改好字段并保存，刷新页面即可。
 * 字段说明与完整示例请查看同级的「钢琴曲谱说明.md」。
 *
 * 注意：这里是 JavaScript 数据文件（保留 window.NOCTURNE_SONGS = [ ... ]; 外壳），
 * 不是纯 JSON；这样在直接双击打开 HTML（file://）时也能离线加载，而不会被浏览器的
 * 本地 JSON 读取限制拦截。若要上传本地曲谱，请使用纯 JSON 格式（参见 曲谱示例.json）。
 */
window.NOCTURNE_SONGS = [
  {
    id: "twinkle",
    title: "小星星",
    subtitle: "Twinkle, Twinkle, Little Star",
    difficulty: "入门",
    bpm: 112,
    gate: 0.82,
    events: [
      { notes: "C4", beats: 1 }, { notes: "C4", beats: 1 },
      { notes: "G4", beats: 1 }, { notes: "G4", beats: 1 },
      { notes: "A4", beats: 1 }, { notes: "A4", beats: 1 },
      { notes: "G4", beats: 2 },
      { notes: "F4", beats: 1 }, { notes: "F4", beats: 1 },
      { notes: "E4", beats: 1 }, { notes: "E4", beats: 1 },
      { notes: "D4", beats: 1 }, { notes: "D4", beats: 1 },
      { notes: "C4", beats: 2 },

      { notes: "G4", beats: 1 }, { notes: "G4", beats: 1 },
      { notes: "F4", beats: 1 }, { notes: "F4", beats: 1 },
      { notes: "E4", beats: 1 }, { notes: "E4", beats: 1 },
      { notes: "D4", beats: 2 },
      { notes: "G4", beats: 1 }, { notes: "G4", beats: 1 },
      { notes: "F4", beats: 1 }, { notes: "F4", beats: 1 },
      { notes: "E4", beats: 1 }, { notes: "E4", beats: 1 },
      { notes: "D4", beats: 2 },

      { notes: "C4", beats: 1 }, { notes: "C4", beats: 1 },
      { notes: "G4", beats: 1 }, { notes: "G4", beats: 1 },
      { notes: "A4", beats: 1 }, { notes: "A4", beats: 1 },
      { notes: "G4", beats: 2 },
      { notes: "F4", beats: 1 }, { notes: "F4", beats: 1 },
      { notes: "E4", beats: 1 }, { notes: "E4", beats: 1 },
      { notes: "D4", beats: 1 }, { notes: "D4", beats: 1 },
      { notes: "C4", beats: 2 }
    ]
  },
  {
    id: "anonymous1",
    title: "匿名歌曲1",
    subtitle: "anonymous1",
    difficulty: "入门",
    bpm: 80,
    gate: 0.82,
    events: [
      { notes: "A4", beats: 1 }, { notes: "E5", beats: 1 },
      { notes: "D5", beats: 0.5 }, { notes: "G5", beats: 0.5 },
      { notes: "E5", beats: 0.5 }, { notes: "D5", beats: 0.5 },
      { notes: "E5", beats: 1 },{ notes: "E5", beats: 0.5 },
      { notes: "E5", beats: 0.5 },{ notes: "D5", beats: 2 },

      { notes: "C5", beats: 1 }, { notes: "A4", beats: 1 },
      { notes: "G4", beats: 1 }, { notes: "E4", beats: 0.5 },
      { notes: "G4", beats: 0.5 }, { notes: "A4", beats: 4 },

      { notes: "C5", beats: 1 },{ notes: "A4", beats: 1 }, 
      { notes: "D5", beats: 0.5 },{ notes: "C5", beats: 0.5 }, 
      { notes: "D5", beats: 0.5 },{ notes: "E5", beats: 0.5 }, 
      { notes: "G5", beats: 1 },{ notes: "E5", beats: 0.5 },
      { notes: "D5", beats: 0.5 }, { notes: "E5", beats: 1 },

      { notes: "E5", beats: 0.5 }, { notes: "E5", beats: 0.5 },
      { notes: "D5", beats: 1 }, { notes: "C5", beats: 1 },
      { notes: "A4", beats: 1 },{ notes: "G4", beats: 1 }, 
      { notes: "A4", beats: 4 },

 
      { notes: "A4", beats: 1 }, { notes: "E5", beats: 1 },
      { notes: "D5", beats: 0.5 }, { notes: "G5", beats: 0.5 },
      { notes: "E5", beats: 0.5 }, { notes: "D5", beats: 0.5 },
      { notes: "E5", beats: 1 },{ notes: "E5", beats: 0.5 },
      { notes: "E5", beats: 0.5 },{ notes: "D5", beats: 2 },

      { notes: "C5", beats: 1 }, { notes: "A4", beats: 1 },
      { notes: "G4", beats: 1 }, { notes: "E4", beats: 0.5 },
      { notes: "G4", beats: 0.5 }, { notes: "A4", beats: 4 },

      { notes: "C5", beats: 1 },{ notes: "A4", beats: 1 }, 
      { notes: "D5", beats: 0.5 },{ notes: "C5", beats: 0.5 }, 
      { notes: "D5", beats: 0.5 },{ notes: "E5", beats: 0.5 }, 
      { notes: "G5", beats: 1 },{ notes: "E5", beats: 0.5 },
      { notes: "D5", beats: 0.5 }, { notes: "E5", beats: 1 },

      { notes: "E5", beats: 0.5 }, { notes: "E5", beats: 0.5 },
      { notes: "D5", beats: 1 }, { notes: "C5", beats: 1 },
      { notes: "A4", beats: 1 },{ notes: "G4", beats: 1 }, 
      { notes: "A4", beats: 4 } 

    ]
  },
{
    id: "anonymous1full",
    title: "匿名歌曲1完整版",
    subtitle: "anonymous1full",
    difficulty: "入门",
    bpm: 80,
    gate: 0.82,
    events: [
      { notes: "6,", beats: 1 }, { notes: "3", beats: 1 },
      { notes: "2", beats: 0.5 }, { notes: "5", beats: 0.5 },
      { notes: "3", beats: 0.5 }, { notes: "2", beats: 0.5 },
      { notes: "3", beats: 1 },{ notes: "3", beats: 0.5 },
      { notes: "3", beats: 0.5 },{ notes: "2", beats: 2 },

      { notes: "1", beats: 1 }, { notes: "6,", beats: 1 },
      { notes: "5,", beats: 1 }, { notes: "3,", beats: 0.5 },
      { notes: "5,", beats: 0.5 }, { notes: "6,", beats: 4 },

      { notes: "1", beats: 1 },{ notes: "6,", beats: 1 }, 
      { notes: "2", beats: 0.5 },{ notes: "1", beats: 0.5 }, 
      { notes: "2", beats: 0.5 },{ notes: "3", beats: 0.5 }, 
      { notes: "5", beats: 1 },{ notes: "3", beats: 0.5 },
      { notes: "2", beats: 0.5 }, { notes: "3", beats: 1 },

      { notes: "3", beats: 0.5 }, { notes: "3", beats: 0.5 },
      { notes: "2", beats: 1 }, { notes: "1", beats: 1 },
      { notes: "6,", beats: 1 },{ notes: "5,", beats: 1 }, 
      { notes: "6,", beats: 4 },

 
      { notes: "6,", beats: 1 }, { notes: "3", beats: 1 },
      { notes: "2", beats: 0.5 }, { notes: "5", beats: 0.5 },
      { notes: "3", beats: 0.5 }, { notes: "2", beats: 0.5 },
      { notes: "3", beats: 1 },{ notes: "3", beats: 0.5 },
      { notes: "3", beats: 0.5 },{ notes: "2", beats: 2 },

      { notes: "1", beats: 1 }, { notes: "6,", beats: 1 },
      { notes: "5,", beats: 1 }, { notes: "3,", beats: 0.5 },
      { notes: "5,", beats: 0.5 }, { notes: "6,", beats: 4 },

      { notes: "1", beats: 1 },{ notes: "6,", beats: 1 }, 
      { notes: "2", beats: 0.5 },{ notes: "1", beats: 0.5 }, 
      { notes: "2", beats: 0.5 },{ notes: "3", beats: 0.5 }, 
      { notes: "5", beats: 1 },{ notes: "3", beats: 0.5 },
      { notes: "2", beats: 0.5 }, { notes: "3", beats: 1 },

      { notes: "3", beats: 0.5 }, { notes: "3", beats: 0.5 },
      { notes: "2", beats: 1 }, { notes: "1", beats: 1 },
      { notes: "6,", beats: 1 },{ notes: "5,", beats: 1 }, 
      { notes: "6,", beats: 3 }, 


      { notes: "3", beats: 0.5 }, { notes: "5", beats: 0.5 },
      { notes: "6", beats: 1 }, { notes: "6", beats: 0.5 },
      { notes: "6", beats: 0.5 },{ notes: "5", beats: 1 }, 
      { notes: "3", beats: 0.5 }, { notes: "2", beats: 0.5 },
      { notes: "3", beats: 1 }, { notes: "5", beats: 0.5 },
      { notes: "3", beats: 0.5 },{ notes: "2", beats: 1 }, 

      { notes: "3", beats: 1 }, { notes: "3", beats: 1 },
      { notes: "2", beats: 0.5 }, { notes: "3", beats: 0.5 },
      { notes: "2", beats: 0.5 },{ notes: "1", beats: 0.5 },
      { notes: "6,", beats: 1 }, { notes: "5,", beats: 0.5 },
      { notes: "5,", beats: 0.5 },{ notes: "6,", beats: 1 },
      { notes: "6,", beats: 0.5 },

      { notes: "1", beats: 0.5 }, { notes: "2", beats: 1 },
      { notes: "6,", beats: 0.5 }, { notes: "1", beats: 0.5 },
      { notes: "2", beats: 1 },{ notes: "2", beats: 0.5 },
      { notes: "3", beats: 0.5 },{ notes: "5", beats: 3 },

      { notes: "3", beats: 0.5 }, { notes: "5", beats: 0.5 },
      { notes: "6", beats: 1 }, { notes: "1'", beats: 1 },
      { notes: "7", beats: 0.5 },{ notes: "6", beats: 0.5 },
      { notes: "5", beats: 1 },{ notes: "6", beats: 3 },


      { notes: "3", beats: 0.5 }, { notes: "5", beats: 0.5 },
      { notes: "6", beats: 1 }, { notes: "6", beats: 0.5 },
      { notes: "6", beats: 0.5 },{ notes: "5", beats: 1 }, 
      { notes: "3", beats: 0.5 }, { notes: "2", beats: 0.5 },
      { notes: "3", beats: 1 }, { notes: "5", beats: 0.5 },
      { notes: "3", beats: 0.5 },{ notes: "2", beats: 1 }, 

      { notes: "3", beats: 1 }, { notes: "3", beats: 1 },
      { notes: "2", beats: 0.5 }, { notes: "3", beats: 0.5 },
      { notes: "2", beats: 0.5 },{ notes: "1", beats: 0.5 },
      { notes: "6,", beats: 1 }, { notes: "5,", beats: 0.5 },
      { notes: "5,", beats: 0.5 },{ notes: "6,", beats: 1 },
      { notes: "6,", beats: 0.5 },

      { notes: "1", beats: 0.5 }, { notes: "2", beats: 1 },
      { notes: "6,", beats: 0.5 }, { notes: "1", beats: 0.5 },
      { notes: "2", beats: 1 },{ notes: "2", beats: 0.5 },
      { notes: "3", beats: 0.5 },{ notes: "5", beats: 3 },

      { notes: "3", beats: 0.5 }, { notes: "5", beats: 0.5 },
      { notes: "6", beats: 1 }, { notes: "1'", beats: 1 },
      { notes: "7", beats: 0.5 },{ notes: "6", beats: 0.5 },
      { notes: "5", beats: 1 },{ notes: "6", beats: 3 },
    ]
  }
];
