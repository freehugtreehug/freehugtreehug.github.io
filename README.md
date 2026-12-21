# Free Hug, Tree Hug

臺大校園樹木療癒地圖。給壓力大的臺大學生：找一棵附近的樹，走到樹下，抱一下，再跟著樹一起呼吸。

**線上網址：https://freehugtreehug.github.io/**（手機開啟最佳）

> 今日事項：一個抱抱（Today's to-do: one hug, be silly）

## 怎麼玩
1. 第一次進入先看說明，量一下自己的臂展
2. 地圖會推薦一棵附近的樹，走到樹下點它
3. 選一種擁抱方式，抱完可以接著做呼吸練習
4. 抱過的樹會留下足跡，也能在抱樹日記裡回看

## 技術
- HTML、CSS、原生 JavaScript（ES modules），不使用框架，不需建置
- 地圖：[Leaflet](https://leafletjs.com/)
- 後端：[Supabase](https://supabase.com/)，只存抱樹紀錄與 tag
- 本機儲存：localStorage（臂展、足跡、日記、設定）
- 部署：GitHub Pages

## 資料來源與素材
- 樹木資料：國立臺灣大學樹語系統（https://map.ntu.edu.tw/ntutree/）
- UI 邊框：[Kenney Fantasy UI Borders](https://www.kenney.nl/)（CC0）
- 圖示：CoMiGo 圖示包（CC0）
- 字型：馬路口圓體（SIL OFL 1.1），已子集化
- 英文字型：[Gochi Hand](https://fonts.google.com/specimen/Gochi+Hand)（Google Fonts，SIL OFL 1.1）
- 插圖為原創

## 專案文件
- [SPEC.md](SPEC.md)：開發規格
- [DATA.md](DATA.md)：資料來源與已驗證事實
- [PROGRESS.md](PROGRESS.md)：開發進度

## 備註
單人期末專案。使用 Claude Code。
