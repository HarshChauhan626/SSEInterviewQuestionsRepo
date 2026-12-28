{
const GUIDE = {"key":"guide-grafana-stack-observability"};
/* Line icons from Lucide (ISC licence, lucide.dev). 24x24 viewBox, stroke only. */
const ICONS = {"user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>",
"users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>",
"smartphone":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>",
"monitor":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/>",
"globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>",
"server":"<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"/><rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"/><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"/><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"/>",
"database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5v14a9 3 0 0 0 18 0V5\"/><path d=\"M3 12a9 3 0 0 0 18 0\"/>",
"zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>",
"layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>",
"network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"/><path d=\"M12 12V8\"/>",
"cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\"/>",
"lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>",
"key-round":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>",
"shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>",
"cpu":"<path d=\"M12 20v2\"/><path d=\"M12 2v2\"/><path d=\"M17 20v2\"/><path d=\"M17 2v2\"/><path d=\"M2 12h2\"/><path d=\"M2 17h2\"/><path d=\"M2 7h2\"/><path d=\"M20 12h2\"/><path d=\"M20 17h2\"/><path d=\"M20 7h2\"/><path d=\"M7 20v2\"/><path d=\"M7 2v2\"/><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\"/>",
"memory-stick":"<path d=\"M12 12v-2\"/><path d=\"M12 18v-2\"/><path d=\"M16 12v-2\"/><path d=\"M16 18v-2\"/><path d=\"M2 11h1.5\"/><path d=\"M20 18v-2\"/><path d=\"M20.5 11H22\"/><path d=\"M4 18v-2\"/><path d=\"M8 12v-2\"/><path d=\"M8 18v-2\"/><rect x=\"2\" y=\"6\" width=\"20\" height=\"10\" rx=\"2\"/>",
"hard-drive":"<path d=\"M10 16h.01\"/><path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><path d=\"M21.946 12.013H2.054\"/><path d=\"M6 16h.01\"/>",
"brain":"<path d=\"M12 18V5\"/><path d=\"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4\"/><path d=\"M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294\"/><path d=\"M17.996 5.125a4 4 0 0 1 2.526 5.77\"/><path d=\"M18 18a4 4 0 0 0 2-7.465\"/><path d=\"M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517\"/><path d=\"M6 18a4 4 0 0 1-2-7.465\"/><path d=\"M6.004 5.125a4 4 0 0 0-2.526 5.77\"/>",
"bot":"<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>",
"sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>",
"message-square":"<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\"/>",
"file-text":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>",
"files":"<path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\"/><path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\"/><path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\"/>",
"search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>",
"book-open":"<path d=\"M12 5v16\"/><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/>",
"box":"<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/><path d=\"m3.3 7 8.7 5 8.7-5\"/><path d=\"M12 22V12\"/>",
"boxes":"<path d=\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z\"/><path d=\"m7 16.5-4.74-2.85\"/><path d=\"m7 16.5 5-3\"/><path d=\"M7 16.5v5.17\"/><path d=\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z\"/><path d=\"m17 16.5-5-3\"/><path d=\"m17 16.5 4.74-2.85\"/><path d=\"M17 16.5v5.17\"/><path d=\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z\"/><path d=\"M12 8 7.26 5.15\"/><path d=\"m12 8 4.74-2.85\"/><path d=\"M12 13.5V8\"/>",
"container":"<path d=\"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z\"/><path d=\"M10 21.9V14L2.1 9.1\"/><path d=\"m10 14 11.9-6.9\"/><path d=\"M14 19.8v-8.1\"/><path d=\"M18 17.5V9.4\"/>",
"settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
"timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>",
"clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>",
"gauge":"<path d=\"m12 14 4-4\"/><path d=\"M3.34 19a10 10 0 1 1 17.32 0\"/>",
"chart-line":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"m19 9-5 5-4-4-3 3\"/>",
"bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>",
"mail":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>",
"shopping-cart":"<path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\"/><path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\"/><circle cx=\"18\" cy=\"20\" r=\"2\"/><circle cx=\"8\" cy=\"20\" r=\"2\"/>",
"credit-card":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/><path d=\"M6 14h2\"/>",
"route":"<path d=\"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><circle cx=\"6\" cy=\"5\" r=\"3\"/>",
"split":"<path d=\"M16 3h5v5\"/><path d=\"M8 3H3v5\"/><path d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\"/><path d=\"m15 9 6-6\"/>",
"git-branch":"<path d=\"M15 6a9 9 0 0 0-9 9V3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/>",
"git-merge":"<circle cx=\"18\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M6 21V9a9 9 0 0 0 9 9\"/>",
"filter":"<path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\"/>",
"funnel":"<path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\"/>",
"inbox":"<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\"/>",
"list-ordered":"<path d=\"M11 5h10\"/><path d=\"M11 12h10\"/><path d=\"M11 19h10\"/><path d=\"M4 4h1v5\"/><path d=\"M4 9h2\"/><path d=\"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02\"/>",
"terminal":"<path d=\"M12 19h8\"/><path d=\"m4 17 6-6-6-6\"/>",
"code":"<path d=\"m16 18 6-6-6-6\"/><path d=\"m8 6-6 6 6 6\"/>",
"wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>",
"refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>",
"triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>",
"circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16 9-5.5 5.5L8 12\"/>",
"circle-x":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>",
"eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
"image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>",
"mic":"<path d=\"M12 19v3\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\"/>",
"music":"<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/><circle cx=\"6\" cy=\"19\" r=\"3\"/>",
"video":"<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\"/><rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/>",
"map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
"scale":"<path d=\"M12 3v18\"/><path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\"/><path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M7 21h10\"/>",
"repeat":"<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/><path d=\"m7 22-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>",
"shuffle":"<path d=\"m18 14 4 4-4 4\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\"/><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\"/><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\"/>",
"hash":"<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/><line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/><line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/><line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>",
"table-2":"<path d=\"M3 9h18\"/><path d=\"M9 3v18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>",
"workflow":"<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 11v4a2 2 0 0 0 2 2h4\"/><rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"/>",
"binary":"<rect x=\"14\" y=\"14\" width=\"4\" height=\"6\" rx=\"2\"/><rect x=\"6\" y=\"4\" width=\"4\" height=\"6\" rx=\"2\"/><path d=\"M6 20h4\"/><path d=\"M14 10h4\"/><path d=\"M6 14h2v6\"/><path d=\"M14 4h2v6\"/>",
"sigma":"<path d=\"M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2\"/>",
"target":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>",
"thermometer":"<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0\"/>",
"flask-conical":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>",
"graduation-cap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>",
"building":"<path d=\"M12 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M12 6h.01\"/><path d=\"M16 10h.01\"/><path d=\"M16 14h.01\"/><path d=\"M16 6h.01\"/><path d=\"M8 10h.01\"/><path d=\"M8 14h.01\"/><path d=\"M8 6h.01\"/><path d=\"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3\"/><rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/>",
"landmark":"<path d=\"M10 18v-7\"/><path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/>",
"coins":"<path d=\"M13.744 17.736a6 6 0 1 1-7.48-7.48\"/><path d=\"M15 6h1v4\"/><path d=\"m6.134 14.768.866-.5 2 3.464\"/><circle cx=\"16\" cy=\"8\" r=\"6\"/>",
"leaf":"<path d=\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\"/><path d=\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\"/>",
"atom":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><path d=\"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5\"/><path d=\"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5\"/>"};

/* ---------- animation engine ----------
   Every scene is a timeline of keyframes. Any moment can be drawn from the clock alone,
   so play, pause, next, back and scrubbing always show the right state. */
const NS = 'http://www.w3.org/2000/svg';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mk = (tag, at, par, txt) => {
  const e = document.createElementNS(NS, tag);
  for (const k in at) e.setAttribute(k, at[k]);
  if (txt != null) e.textContent = txt;
  if (par) par.append(e);
  return e;
};
const smooth = p => p < .5 ? 4 * p * p * p : 1 - ((-2 * p + 2) ** 3) / 2;
const linear = p => p;
const fmt = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/`([^`]+)`/g, '<code>$1</code>');

/* One thing on the stage. Animated properties: x, y, o (opacity), s (scale), w (bar width), h (column height), d (0..1 of a line drawn) */
class Obj {
  constructor(s, par, x, y, base = '') {
    this.g = mk('g', {}, par); this.base = base; this.v = { x, y, o: 1, s: 1 };
    this.tr = {}; this.ct = [{ a: 0, c: '' }]; this.tt = []; this.last = '';
    s.objs.push(this);
  }
  at(p, t) {
    let v = this.v[p];
    for (const k of this.tr[p] || []) {
      if (k.a > t) break;
      v = t >= k.b ? k.v1 : k.v0 + (k.v1 - k.v0) * k.e((t - k.a) / (k.b - k.a));
    }
    return v;
  }
  key(p, v1, d, a, e = smooth) {
    const l = this.tr[p] ||= [];
    if (l.length && l[l.length - 1].a > a + 1e-6) (window.__late ||= []).push([this.base, p, a]);
    l.push({ a, b: a + Math.max(d, 1e-4), v0: this.at(p, a), v1, e });
  }
  draw(t) {
    const o = this.at('o', t), k = `translate(${this.at('x', t).toFixed(2)} ${this.at('y', t).toFixed(2)}) scale(${this.at('s', t).toFixed(3)})|${o.toFixed(3)}`;
    if (k !== this.last) {
      this.last = k; const [tf, op] = k.split('|');
      this.g.setAttribute('transform', tf); this.g.setAttribute('opacity', op);
      this.g.setAttribute('visibility', o < .004 ? 'hidden' : 'inherit');
    }
    if (this.v.w != null) { const w = Math.max(0, this.at('w', t)).toFixed(2); if (w !== this.lw) this.bar.setAttribute('width', this.lw = w); }
    if (this.v.h != null) { const h = Math.max(0, this.at('h', t)).toFixed(2); if (h !== this.lh) { this.lh = h; this.bar.setAttribute('height', h); this.bar.setAttribute('y', -h); } }
    if (this.v.d != null) { const d = this.at('d', t).toFixed(4); if (d !== this.ld) { this.ld = d; this.path.setAttribute('stroke-dashoffset', 1 - d); this.path.setAttribute('stroke-opacity', d < .002 ? 0 : 1); } }
    let c = ''; for (const k of this.ct) { if (k.a > t + 1e-6) break; c = k.c; }
    if (c !== this.lc) { this.lc = c; this.g.setAttribute('class', this.base + ' ' + c); }
    if (this.txt) { let s = this.v.t; for (const k of this.tt) { if (k.a > t + 1e-6) break; s = k.s; } if (s !== this.ls) this.txt.textContent = this.ls = s; }
  }
}

class Scene {
  constructor(def, params) {
    this.p = params || {}; this.objs = []; this.marks = []; this.T = 0;
    this.svg = mk('svg', { viewBox: `0 0 400 ${def.h}`, role: 'img', 'aria-label': def.alt });
    this.root = new Obj(this, this.svg, 0, 0, ''); this.H = def.h;
    [this.lines, this.back, this.mid, this.top] = [0, 0, 0, 0].map(() => mk('g', {}, this.root.g));
    def.build(this); this.dur = this.T;
  }
  /* --- drawing --- */
  t(x, y, s, cls = 'lb', anchor = 'middle', par) {
    const o = new Obj(this, par || this.mid, x, y, 'tx ' + cls); o.v.t = s;
    o.txt = mk('text', { 'text-anchor': anchor }, o.g, s); return o;
  }
  /* box: x,y is the top-left corner; o.c = 1 centres the title. Moves later use the centre */
  box(x, y, w, h, title, sub, cls = '', o = {}) {
    const b = new Obj(this, o.par || this.back, x + w / 2, y + h / 2, 'bx'); b.ct[0].c = cls;
    b.w = w; b.h = h; b.cx = x + w / 2; b.cy = y + h / 2;
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: o.r ?? 12 }, b.g);
    if (title != null) b.t = o.c ? this.t(0, sub ? -3 : 5, title, 'nm', 'middle', b.g) : this.t(-w / 2 + 11, -h / 2 + 20, title, 'nm', 'start', b.g);
    if (sub != null) b.s = o.c ? this.t(0, 14, sub, 'lb', 'middle', b.g) : this.t(-w / 2 + 11, -h / 2 + 36, sub, 'lb', 'start', b.g);
    return b;
  }
  tok(label, x, y, cls = 'ready', r = 14) {
    const o = new Obj(this, this.top, x, y, 'tok');
    mk('circle', { r }, o.g); o.v.t = label;
    o.txt = mk('text', { 'text-anchor': 'middle', y: 4.3, style: `font-size:${Math.min(12, (2 * r - 2) / (.6 * Math.max(1, String(label).length))).toFixed(1)}px` }, o.g, label);
    o.ct[0].c = cls; return o;
  }
  item(label, x, y, cls = '', w = 26) {
    const o = new Obj(this, this.top, x, y, 'it');
    mk('rect', { x: -w / 2, y: -12, width: w, height: 24, rx: 7 }, o.g); o.v.t = label;
    o.txt = mk('text', { 'text-anchor': 'middle', y: 4.5 }, o.g, label);
    o.ct[0].c = cls; return o;
  }
  bar(x, y, w, h, cls = '', full = 0) {
    const o = new Obj(this, this.mid, x, y, 'br'); o.ct[0].c = cls;
    if (full) mk('rect', { width: full, height: h, rx: h / 2, class: 'trk' }, o.g);
    o.bar = mk('rect', { width: w, height: h, rx: Math.min(h / 2, 6) }, o.g); o.v.w = w; return o;
  }
  wire(d, cls = '') { const o = new Obj(this, this.lines, 0, 0, 'wr'); o.ct[0].c = cls; mk('path', { d }, o.g); return o; }
  /* lines lie under boxes by default. over() lifts one above them, for lines on a map, desk or panel */
  over(w) { this.mid.append(w.g); return w; }
  arrow(d, cls = 'ar') { return this.over(this.wire(d, cls)); }
  slots(x, y, n, dx, w = 30, h = 30, cls = '') {
    return Array.from({ length: n }, (_, i) => { const o = new Obj(this, this.back, x + i * dx, y, 'sl ' + cls); mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 8 }, o.g); return o; });
  }
  /* service box with an icon above its name */
  node(x, y, icon, title, sub, cls = '', w = 84, h = 74) {
    const b = this.box(x - w / 2, y - h / 2, w, h, null, null, cls), g = mk('g', { transform: `translate(-11 ${sub ? -h / 2 + 8 : -h / 2 + 12}) scale(.92)`, class: 'ico' }, b.g);
    if (!ICONS[icon]) (window.__noicon ||= []).push(icon); g.innerHTML = ICONS[icon] || '';
    b.t = this.t(0, sub ? 13 : 20, title, 'nm sm', 'middle', b.g); if (sub != null) b.s = this.t(0, 28, sub, 'lb', 'middle', b.g); return b;
  }
  icon(x, y, name, size = 24, cls = '') { const o = new Obj(this, this.mid, x, y, 'ico ' + cls); if (!ICONS[name]) (window.__noicon ||= []).push(name); mk('g', { transform: `scale(${size / 24}) translate(-12 -12)` }, o.g).innerHTML = ICONS[name] || ''; return o; }
  /* words as chips, centred on x and wrapped inside maxW. Returns items; each has .w */
  words(list, x, y, { maxW = 384, gap = 6, cls = 'ready', lh = 32 } = {}) {
    const ws = list.map(t => Math.max(26, String(t).length * 7.9 + 14)), rows = [[]]; let n = 0;
    ws.forEach((w, i) => { if (n + w > maxW && rows.at(-1).length) { rows.push([]); n = 0; } rows.at(-1).push(i); n += w + gap; });
    const out = [];
    rows.forEach((r, k) => { let px = x - (r.reduce((a, i) => a + ws[i] + gap, -gap)) / 2; r.forEach(i => { const o = this.item(list[i], px + ws[i] / 2, y + k * lh, cls, ws[i]); o.w = ws[i]; o.cx = px + ws[i] / 2; o.cy = y + k * lh; out[i] = o; px += ws[i] + gap; }); });
    return out;
  }
  /* matrix of cells. g.set(r, c, value 0..1, d, at) shades a cell, g.fill(matrix, d, at, stagger) shades all */
  grid(x, y, R, C, size = 30, { gap = 3, cls = 'run', num = false } = {}) {
    const bg = [], st = size + gap, at = (r, c) => [x + c * st + size / 2, y + r * st + size / 2], cells = [], lab = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const [px, py] = at(r, c), b = new Obj(this, this.back, px, py, 'sl solid'); mk('rect', { x: -size / 2, y: -size / 2, width: size, height: size, rx: 5 }, b.g); bg.push(b);
      const f = new Obj(this, this.mid, px, py, 'hc'); f.ct[0].c = cls; mk('rect', { x: -size / 2, y: -size / 2, width: size, height: size, rx: 5 }, f.g); f.v.o = 0; cells.push(f);
      if (num) lab.push(this.t(px, py + 4.5, '', 'cellnum'));
    }
    const g = { at, cells, bg, w: C * st - gap, h: R * st - gap, cell: (r, c) => cells[r * C + c],
      set: (r, c, v, d = .3, a = 0, txt) => { this.fade(g.cell(r, c), Math.max(.06, v), d, a); if (num) { this.txt(lab[r * C + c], txt ?? v.toFixed(1), a); this.cls(lab[r * C + c], v > .5 ? 'dk' : '', a); } },
      fill: (m, d = .3, a = 0, stag = .03) => m.forEach((row, r) => row.forEach((v, c) => g.set(r, c, v, d, a + (r * C + c) * stag))) };
    return g;
  }
  /* vertical bar standing on y; animate with ht() */
  col(x, y, w, h = 0, cls = 'run') { const o = new Obj(this, this.mid, x, y, 'br'); o.ct[0].c = cls; o.bar = mk('rect', { x: -w / 2, width: w, height: h, rx: Math.min(w / 2, 5) }, o.g); o.v.h = h; return o; }
  ht(o, h, d = .5, at = 0) { o.key('h', h, d, this.T + at); }
  /* function plot with axes. p.at(v) gives the point on the curve, p.line can be drawn with draw1() */
  plot(x, y, w, h, fn, { x0 = 0, x1 = 1, y0 = 0, y1 = 1, cls = 'on', n = 80, axes = true, hidden = false } = {}) {
    const px = v => x + (v - x0) / (x1 - x0) * w, py = v => y + h - (v - y0) / (y1 - y0) * h;
    if (axes) this.wire(`M${x} ${y}V${y + h}H${x + w}`);
    const line = this.wire('M' + Array.from({ length: n + 1 }, (_, i) => { const v = x0 + (x1 - x0) * i / n; return `${px(v).toFixed(1)} ${py(fn(v)).toFixed(1)}`; }).join('L'), cls);
    this.drawable(line, hidden ? 0 : 1); return { line, px, py, at: v => [px(v), py(fn(v))] };
  }
  /* lines that draw themselves: s.draw1(s.drawable(wire, 0), 1, .8) */
  drawable(w, from = 0) { w.path = w.g.firstChild; w.path.setAttribute('pathLength', 1); w.path.setAttribute('stroke-dasharray', '1 1'); w.v.d = from; return w; }
  draw1(w, to = 1, d = .7, at = 0) { w.key('d', to, d, this.T + at); }
  /* --- keyframes; `at` is seconds from the current cursor --- */
  each(o, f) { (Array.isArray(o) ? o : [o]).forEach(f); }
  mv(o, x, y, d = .6, at = 0, e) { const a = this.T + at; if (x != null) o.key('x', x, d, a, e); if (y != null) o.key('y', y, d, a, e); }
  via(o, pts, d = .5, at = 0) { pts.forEach(([x, y], i) => this.mv(o, x, y, d, at + i * d, pts.length > 1 ? linear : smooth)); }
  fade(o, v, d = .3, at = 0) { this.each(o, k => k.key('o', v, d, this.T + at)); }
  hide(o) { this.each(o, k => k.v.o = 0); return o; }
  show(o, at = 0, d = .3) { this.fade(o, 1, d, at); }
  cls(o, c, at = 0) { this.each(o, k => k.ct.push({ a: this.T + at, c })); }
  txt(o, s, at = 0) { o.tt.push({ a: this.T + at, s: String(s) }); }
  wd(o, w, d = .5, at = 0, e = linear) { o.key('w', w, d, this.T + at, e); }
  pop(o, at = 0, k = 1.22) { this.each(o, q => { q.key('s', k, .14, this.T + at); q.key('s', 1, .22, this.T + at + .14); }); }
  shake(o, at = 0) { const x = o.at('x', this.T + at); [-6, 6, -4, 4, 0].forEach((d, i) => o.key('x', x + d, .07, this.T + at + i * .07, linear)); }
  pkt(a, b, label, cls = 'val', d = .6, at = 0) {
    const o = this.item(label, a[0], a[1], cls, Math.max(26, String(label).length * 8 + 10)); this.hide(o);
    this.fade(o, 1, .1, at); this.mv(o, b[0], b[1], d, at); this.fade(o, 0, .15, at + d); return o;
  }
  /* a message travelling through several points, for request flows */
  flow(pts, label, cls = 'val', d = .5, at = 0) {
    const o = this.item(label, pts[0][0], pts[0][1], cls, Math.max(26, String(label).length * 8 + 10)); this.hide(o); this.fade(o, 1, .1, at);
    pts.slice(1).forEach(([x, y], i) => this.mv(o, x, y, d, at + i * d)); this.fade(o, 0, .15, at + (pts.length - 1) * d); return o;
  }
  /* number that counts up or down in a text object */
  count(o, from, to, d = 1, at = 0, f = v => Math.round(v)) { for (let i = 0; i <= 24; i++) this.txt(o, f(from + (to - from) * smooth(i / 24)), at + d * i / 24); }
  /* camera: cam(x, y, 1.8) centres that point and zooms in, cam() goes back */
  cam(x = 200, y = this.H / 2, k = 1, d = .8, at = 0) { const a = this.T + at, r = this.root; r.key('s', k, d, a); r.key('x', 200 - x * k, d, a); r.key('y', this.H / 2 - y * k, d, a); }
  w(d) { this.T += d; }
  step(cap, code, fn) {
    const m = { t0: this.T, cap, code: code == null ? [] : [].concat(code) };
    fn(); m.ta = this.T;
    this.T += Math.max(.9, cap.split(' ').length * .26 - (m.ta - m.t0) * .55);
    m.t1 = this.T; this.marks.push(m);
  }
  draw(t) { for (const o of this.objs) o.draw(t); }
}

/* ---------- player ---------- */
const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v14l10-7zM16.5 5h3v14h-3z"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 5v14L9 12zM4.5 5h3v14h-3z"/></svg>',
  again: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5a7 7 0 1 1-6.7 5h2.7a4.6 4.6 0 1 0 4-2.4v3L7 6.3 12 2z"/></svg>'
};
let current = null, seen = new Set();
try { seen = new Set(JSON.parse(localStorage.getItem(GUIDE.key) || '[]')); } catch {}

class Player {
  constructor(el, def) {
    this.el = el; this.def = def; this.id = el.dataset.scene; this.rate = 1; this.time = 0; this.playing = false; this.started = false;
    this.params = {}; for (const p of def.params || []) this.params[p.k] = p.def;
    el.innerHTML = `<div class="stage"></div>
      ${(def.params || []).map(p => `<div class="par" role="group" aria-label="${p.label}"><span>${p.label}</span>${p.opts.map(v => `<button type="button" data-k="${p.k}" data-v="${v}" aria-pressed="${v === p.def}">${v}</button>`).join('')}</div>`).join('')}
      <div class="segs"></div>
      <div class="ctl">
        <button type="button" class="pl" data-a="play"></button>
        <button type="button" data-a="back" aria-label="Previous step">${ICON.back}</button>
        <button type="button" data-a="next" class="nx">Next ${ICON.next}</button>
        <button type="button" data-a="again" aria-label="Start over">${ICON.again}</button>
        <button type="button" data-a="speed" class="rt" aria-label="Playback speed">1x</button>
      </div>
      <div class="caps" aria-live="polite"></div>`;
    this.q = s => el.querySelector(s);
    el.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) { if (e.target.closest('.stage')) this.toggle(); return; }
      if (b.dataset.k) { this.params[b.dataset.k] = this.def.params.find(q => q.k === b.dataset.k).opts.find(v => String(v) === b.dataset.v); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); this.build(); this.play(); return; }
      if (b.dataset.seg) { this.goto(+b.dataset.seg); return; }
      this[b.dataset.a]?.();
    });
    el.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); this.next(); } if (e.key === 'ArrowLeft') { e.preventDefault(); this.back(); } });
    this.code = [...(el.closest('section')?.querySelectorAll('pre .ln') || [])];
    this.build();
  }
  build() {
    this.s = new Scene(this.def, this.params); this.q('.stage').replaceChildren(this.s.svg);
    const m = this.s.marks;
    this.q('.segs').innerHTML = m.map((_, i) => `<button type="button" data-seg="${i}" aria-label="Step ${i + 1} of ${m.length}"><i></i></button>`).join('');
    this.fill = [...this.q('.segs').querySelectorAll('i')];
    this.q('.caps').innerHTML = m.map((k, i) => `<p><b>${i + 1}/${m.length}</b><span>${fmt(k.cap)}</span></p>`).join('');
    this.capEls = [...this.q('.caps').children];
    this.hl = m.map(k => k.code.flatMap(c => { const hit = this.code.filter(l => l.textContent.includes(c)); if (!hit.length && this.code.length) (window.__nocode ||= []).push([this.id, c]); return hit; }));
    this.time = 0; this.started = false; this.idx = -2; this.pause(); this.render();
  }
  render() {
    const t = this.time, m = this.s.marks; this.s.draw(t);
    let i = 0; while (i < m.length - 1 && t >= m[i + 1].t0 - 1e-6) i++;
    m.forEach((k, j) => { this.fill[j].style.width = (j < i ? 100 : j > i ? 0 : Math.min(100, (t - k.t0) / (k.ta - k.t0 || 1) * 100)) + '%'; });
    if (i !== this.idx) {
      this.idx = i; this.capEls.forEach((c, j) => c.classList.toggle('on', j === i));
      this.code.forEach(l => l.classList.remove('on'));
    }
    if (this.started) this.hl[i].forEach(l => l.classList.add('on'));
  }
  label() {
    const b = this.q('.pl'), done = this.time >= this.s.dur - .01;
    b.innerHTML = this.playing ? ICON.pause + 'Pause' : ICON.play + (done && this.started ? 'Replay' : 'Play');
    b.setAttribute('aria-label', this.playing ? 'Pause' : 'Play the animation');
    this.q('.rt').textContent = this.rate + 'x';
  }
  run(stop) {
    if (current && current !== this) current.pause();
    current = this; this.stop = stop; this.started = true;
    if (reduce) { this.time = this.s.marks[this.idx].ta; }
    this.playing = true; this.label(); this.render(); kick();
  }
  play() { if (this.time >= this.s.dur - .01) this.time = 0; this.run(this.s.dur); }
  pause() { this.playing = false; this.label(); }
  toggle() { this.playing ? this.pause() : this.play(); }
  next() {
    const m = this.s.marks, n = this.started ? this.idx + 1 : 0;
    if (n >= m.length) { this.time = this.s.dur; this.finish(); return; }
    this.time = m[n].t0; this.idx = -2; this.started = true; this.render(); this.run(m[n].ta);
  }
  back() { const m = this.s.marks, n = this.idx - 1; this.pause(); this.time = n < 0 ? 0 : m[n].ta - 1e-4; if (n < 0) this.started = false; this.idx = -2; this.render(); this.label(); }
  goto(n) { this.time = this.s.marks[n].t0; this.started = true; this.idx = -2; this.render(); this.run(this.s.marks[n].ta); }
  again() { this.time = 0; this.idx = -2; this.play(); }
  speed() { this.rate = { 1: 2, 2: .5, .5: 1 }[this.rate]; this.label(); }
  finish() { this.pause(); this.render(); if (this.time >= this.s.marks.at(-1).ta - .02) markSeen(this.id); }
  tick(dt) {
    if (reduce) { this.wait = (this.wait || 0) + dt; if (this.wait > 3.2 && this.stop === this.s.dur) { this.wait = 0; const n = this.idx + 1; if (n >= this.s.marks.length) { this.time = this.s.dur; this.finish(); } else { this.time = this.s.marks[n].ta - 1e-4; this.render(); } } else if (this.stop !== this.s.dur) { this.time = this.stop - 1e-4; this.finish(); } return; }
    this.time = Math.min(this.stop, this.time + dt * this.rate); this.render();
    if (this.time >= this.stop) { if (this.stop < this.s.dur) this.time -= 1e-4; this.finish(); }
  }
}
let raf = 0, prev = 0;
function kick() { if (!raf) { prev = 0; raf = requestAnimationFrame(loop); } }
function loop(now) {
  const dt = prev ? Math.min(.05, (now - prev) / 1000) : 0; prev = now; raf = 0;
  if (current?.playing) { current.tick(dt); raf = requestAnimationFrame(loop); }
}
function markSeen(id) {
  seen.add(id); document.querySelectorAll(`nav a[href="#${id}"]`).forEach(a => a.classList.add('seen'));
  document.querySelectorAll('.prog').forEach(p => p.textContent = `${document.querySelectorAll('#side a.seen').length} of ${document.querySelectorAll('#side a[data-t]').length} watched`);
  try { localStorage.setItem(GUIDE.key, JSON.stringify([...seen])); } catch {}
}

const SC = {}, DG = {};
/* Grafana guide, part 1: signals and the browser. Colours: blue = logs, violet = traces, orange = metrics, yellow = active */

/* hero: one click through the whole stack */
SC.journey = {
  h: 432, alt: 'Clicks on Pay travel through the shop while logs, traces and metrics travel through Alloy to Loki, Tempo and Mimir',
  params: [{ k: 'e', label: 'Failures in 10 clicks', opts: [0, 3, 6], def: 3 }],
  build(s) {
    const E = s.p.e, W = [62, 52], A = [200, 52], P = [338, 52], L = [68, 286], T = [200, 286], M = [332, 286];
    const w1 = s.wire('M106 52H154'), w2 = s.wire('M246 52H292'), up = [[62, 91, 130], [200, 91, 200], [338, 91, 270]].map(([x, y, x2]) => s.wire(`M${x} ${y}L${x2} 152`)), dn = [[120, 68], [200, 200], [280, 332]].map(([x, x2]) => s.wire(`M${x} 206L${x2} 246`));
    const web = s.node(...W, 'smartphone', 'browser', 'Faro inside', 'pbox', 92), api = s.node(...A, 'server', 'shop-api', null, 'pbox', 92), pay = s.node(...P, 'credit-card', 'payments', null, 'pbox', 92);
    const al = s.box(80, 154, 240, 52, 'Alloy, the collector', 'sorts and forwards', 'mbox', { c: 1 });
    const lo = s.node(...L, 'file-text', 'Loki', '0 lines', 'chan', 112, 80), te = s.node(...T, 'route', 'Tempo', '0 traces', 'mbox', 112, 80), mi = s.node(...M, 'chart-line', 'Mimir', '0 clicks', 'parkbox', 112, 80);
    const g = s.box(12, 344, 376, 44, 'Grafana', null, 'pbox', { c: 1 }), foot = s.t(200, 416, '', 'big');
    s.step('Someone taps Pay. The browser calls shop-api, and shop-api calls the payment service. That is the real request.', null, () => { s.cls(web, 'pbox on'); s.cls(w1, 'on', .1); s.flow([[106, 52], [154, 52]], 'Pay', 'val', .6, .1); s.cls(api, 'pbox on', .7); s.cls(w2, 'on', .8); s.flow([[246, 52], [292, 52]], 'Pay', 'val', .6, .8); s.cls(pay, 'pbox on', 1.4); s.txt(foot, 'the request', .3); s.w(1.8); });
    s.step('Next to it, each part reports what it did: log lines in blue, trace pieces in violet, numbers in orange.', null, () => { [w1, w2].forEach(w => s.cls(w, '')); up.forEach((w, i) => s.cls(w, 'on', i * .2)); [[[62, 95], [130, 150], 'log', 'ready'], [[62, 95], [130, 150], 'span', 'vio'], [[200, 95], [200, 150], 'log', 'ready'], [[200, 95], [200, 150], 'span', 'vio'], [[338, 95], [270, 150], 'span', 'vio'], [[338, 95], [270, 150], 'num', 'hot']].forEach(([a, b, l, c], i) => s.pkt(a, b, l, c, .55, .15 + i * .32)); s.cls(al, 'mbox on', .6); s.txt(foot, 'the telemetry'); s.w(2.7); });
    s.step('Alloy sorts the mail. Lines go to Loki, trace pieces to Tempo, numbers to Mimir. Each store does one job well.', null, () => { up.forEach(w => s.cls(w, '')); dn.forEach((w, i) => s.cls(w, 'on', i * .3)); s.pkt([120, 210], [68, 244], 'log', 'ready', .5, .1); s.pkt([200, 210], [200, 244], 'span', 'vio', .5, .4); s.pkt([280, 210], [332, 244], 'num', 'hot', .5, .7); s.txt(lo.s, '1 line', .6); s.txt(te.s, '1 trace', .9); s.txt(mi.s, '1 click', 1.2); s.txt(foot, 'one click, three records', 1.2); s.w(1.7); });
    s.step(`Ten people tap Pay. ${E ? E + ' of the payments fail.' : 'Every payment works.'} The stores fill up while the shop keeps running.`, null, () => { let k = 0; for (let i = 0; i < 10; i++) { const bad = (i * 7 % 10) < E, t = i * .26; k += bad; s.flow([[106, 52], [154, 52]], bad ? '!' : '•', bad ? 'err' : 'val', .24, t); s.pkt([120, 210], [68, 244], bad ? '!' : '•', bad ? 'err' : 'ready', .24, t + .1); s.pkt([200, 210], [200, 244], '•', bad ? 'err' : 'vio', .24, t + .1); s.pkt([280, 210], [332, 244], '+1', bad ? 'err' : 'hot', .24, t + .1); s.txt(lo.s, `${i + 1} lines`, t + .35); s.txt(te.s, `${i + 1} traces`, t + .35); s.txt(mi.s, `${i + 1} clicks`, t + .35); if (bad) { s.cls(pay, 'pbox err', t); s.cls(pay, 'pbox on', t + .16); } } s.txt(foot, ''); s.w(3.1); });
    s.step(E ? 'Grafana asks all three. Mimir says how many fail, Tempo says where the time went, Loki says why.' : 'Grafana asks all three and finds nothing wrong. A quiet dashboard is an answer too. Try 3 or 6 failures.', null, () => { [L, T, M].forEach(([x], i) => { const y = s.arrow(`M${x} 344V328`, 'ar on'); s.hide(y); s.show(y, i * .3); }); s.cls(g, 'pbox on'); s.txt(g.t, E ? `Grafana: ${E * 10}% fail, in payments, "gateway timeout"` : 'Grafana: 0% errors, all fast', .9); s.cls(mi, E ? 'parkbox err' : 'parkbox ok', .1); s.cls(te, E ? 'mbox err' : 'mbox ok', .4); s.cls(lo, E ? 'chan err' : 'chan ok', .7); s.txt(foot, E ? 'how many, where, why' : 'all quiet', 1); s.pop(foot, 1); s.w(1.5); });
  }
};

SC.signals = {
  h: 392, alt: 'The same failed checkout recorded as a metric, a log, a trace and a profile',
  build(s) {
    const top = s.box(60, 6, 280, 44, 'checkout failed after 1.8 s', null, 'pbox', { c: 1 });
    const b = [[6, 64, 'metric', 'parkbox'], [204, 64, 'trace', 'mbox'], [6, 208, 'log', 'chan'], [204, 208, 'profile', 'pbox']].map(([x, y, t, c]) => s.box(x, y, 190, 134, t, null, c)), foot = s.t(200, 374, '', 'big');
    const cols = [18, 22, 16, 20, 24, 19].map((h, i) => s.col(34 + i * 26, 186, 16, h, 'hot')), big = s.col(34 + 5 * 26, 186, 16, 0, 'err');
    const bars = [['browser', 218, 162, 'vio'], ['shop-api', 220, 160, 'vio'], ['payments', 222, 158, 'err']].map(([t, x, w, c], i) => ({ l: s.hide(s.t(218, 106 + i * 32, t, 'lb', 'start')), b: s.bar(x, 111 + i * 32, 0, 10, c), w }));
    const lg = ['level=error', 'gateway timeout', 'after 1800 ms', 'trace=ed4fa8…'].map((t, i) => s.hide(s.t(18, 254 + i * 22, t, 'mono', 'start')));
    const fl = [[218, 322, 162, 'waiting'], [218, 294, 24, ''], [246, 294, 16, '']].map(([x, y, w, t]) => s.hide(s.box(x, y - 12, w, 24, t || null, null, 'chip', { c: 1, r: 5 })));
    s.step('One checkout fails after 1.8 seconds. This single event can be written down in four different ways.', null, () => { s.pop(top, 0, 1.06); s.cls(top, 'pbox err', .1); s.txt(foot, 'one event', .2); s.w(.7); });
    s.step('A metric keeps only a number per time slot. It is tiny and fast, and tells you that something is wrong.', null, () => { s.cls(b[0], 'parkbox warn'); s.ht(cols[5], 0, .2, .1); s.ht(big, 72, .6, .3); s.txt(foot, 'metric: is something wrong?', .4); s.w(1.1); });
    s.step('A trace is a timeline of one request through every service. It shows where the 1.8 seconds went: payments.', null, () => { s.cls(b[0], 'parkbox'); s.cls(b[1], 'mbox on'); bars.forEach((o, i) => { s.show(o.l, i * .3); s.wd(o.b, o.w, .4, i * .3 + .1); }); s.txt(foot, 'trace: where is it?', .4); s.w(1.3); });
    s.step('A log is a sentence the code wrote at that moment. It tells you what happened, in words.', null, () => { s.cls(b[1], 'mbox'); s.cls(b[2], 'chan on'); lg.forEach((o, i) => s.show(o, i * .25)); s.txt(foot, 'log: what exactly happened?', .4); s.w(1.2); });
    s.step('A profile shows which function used the processor. Here almost nothing did: the service was only waiting.', null, () => { s.cls(b[2], 'chan'); s.cls(b[3], 'pbox on'); fl.forEach((o, i) => s.show(o, i * .2)); s.txt(foot, 'profile: which code is busy?', .4); s.w(1); });
    s.step('Read them in this order: metric, trace, log. From a cheap overview to one exact sentence.', null, () => { s.cls(b[3], 'pbox'); [0, 1, 2].forEach(i => s.cls(b[i], ['parkbox', 'mbox', 'chan'][i] + ' on', i * .5)); s.txt(foot, 'that, where, what', .3); s.w(1.6); });
  }
};

SC.cardinality = {
  h: 366, alt: 'Label values multiply into time series and pass the limit',
  params: [{ k: 'u', label: 'Users put in a label', opts: [10, 1000, 10000], def: 10000 }],
  build(s) {
    const U = s.p.u, N = 60 * U, over = N > 150000, L = [['service', '3'], ['route', '5'], ['status', '4'], ['user_id', U.toLocaleString('en')]].map(([t, v], i) => s.box(6 + i * 98, 8, 92, 56, t, '× ' + v, 'pbox', { c: 1 })); s.hide(L[3]);
    const g = s.grid(29, 84, 4, 15, 20, { gap: 3, cls: 'block' }), n = s.t(200, 222, '', 'huge'), nl = s.t(200, 246, '', 'lb'), foot = s.t(200, 348, '', 'big');
    const bar = s.bar(20, 278, 0, 14, 'done', 360), lim = s.wire('M200 270V300', 'warn'); s.over(lim); s.t(200, 318, 'default limit: 150,000 series', 'lb'); s.t(20, 266, 'memory in use', 'lb', 'start');
    s.step('A metric with labels is really many small counters. Three services give three of them.', 'labels = {', () => { s.pop(L[0], 0, 1.08); for (let i = 0; i < 3; i++) g.set(0, i, 1, .2, .2 + i * .15); s.count(n, 0, 3, .4, .2); s.txt(nl, 'time series', .2); s.w(.9); });
    s.step('Labels multiply. Times five routes, times four status codes: 60 counters. That is perfectly fine.', '"route": 5', () => { s.pop(L[1], 0, 1.08); s.pop(L[2], .5, 1.08); for (let i = 3; i < 60; i++) g.set(Math.floor(i / 15), i % 15, 1, .15, .2 + i * .02); s.count(n, 3, 60, 1.2, .2); s.wd(bar, 3, .3, 1.2); s.txt(foot, '3 × 5 × 4 = 60', 1.2); s.w(1.8); });
    s.step(`Now someone adds the user id as a label. Every one of the 60 is multiplied by ${U.toLocaleString('en')}.`, 'user_id', () => { s.show(L[3], 0, .3); s.cls(L[3], 'pbox warn', .1); s.pop(L[3], .3, 1.12); g.cells.forEach((c, i) => s.cls(c, 'err', .5 + i * .01)); s.count(n, 60, N, 1.3, .5, v => Math.round(v).toLocaleString('en')); s.wd(bar, Math.min(360, N / 150000 * 180), 1.3, .5); s.cls(bar, over ? 'err' : N > 30000 ? 'hot' : 'done', 1.5); s.txt(foot, `60 × ${U.toLocaleString('en')}`, .5); s.w(2.1); });
    s.step(over ? 'That is far over the limit. Mimir refuses new series, so real data goes missing as well.' : 'This still fits, but it grows with every new customer. It is a problem waiting to happen.', '150_000', () => { s.pop(n, .1, 1.1); if (over) s.cls(lim, 'bad', .1); s.txt(foot, over ? 'new series are rejected' : 'fits today, not tomorrow', .1); s.w(.7); });
    s.step('The rule: a label needs a short, fixed list of values. User ids, order ids and URLs with ids belong in logs and traces.', '"status": 4', () => { s.fade(L[3], 0, .4); g.cells.forEach((c, i) => s.cls(c, 'block', .3 + i * .008)); s.count(n, N, 60, .8, .3, v => Math.round(v).toLocaleString('en')); s.wd(bar, 3, .8, .3); s.cls(bar, 'done', .8); s.cls(lim, 'warn', .5); s.txt(foot, 'few values = good label', .5); s.w(1.3); });
  }
};

SC.faro = {
  h: 396, alt: 'Faro listens to browser events, collects them in a batch and posts it to Alloy',
  build(s) {
    const web = s.box(6, 6, 388, 116, 'chaicart.in', null, 'pbox'), hooks = ['errors', 'fetch', 'vitals', 'clicks', 'console'].map((t, i) => s.box(14 + i * 75, 74, 70, 36, t, null, 'chip', { c: 1, r: 8 })), btn = s.item('Pay', 340, 34, 'idle', 60);
    const buf = s.box(6, 162, 388, 72, 'Faro batch', null, 'chan'), cnt = s.t(382, 182, '0 of 50', 'val', 'end'), wire = s.wire('M200 234V290'), al = s.node(200, 328, 'inbox', 'Alloy', null, 'mbox', 110, 66), foot = s.t(200, 386, '', 'big'); let n = 0; const Q = [];
    s.t(200, 146, 'collects in memory', 'lb');
    const add = (l, from, c, at, w) => { const x = 40 + n * 58, o = s.item(l, 49 + from * 75, 92, c, w || 52); s.hide(o); s.fade(o, 1, .1, at); s.cls(hooks[from], 'chip on', at); s.cls(hooks[from], 'chip', at + .5); s.mv(o, x, 212, .5, at + .1); n++; s.txt(cnt, `${n} of 50`, at + .5); Q.push(o); return o; };
    s.step('Faro is a small script in your page. When it starts, it listens in on the places where trouble shows up.', 'getWebInstrumentations()', () => { hooks.forEach((h, i) => { s.cls(h, 'chip on', i * .15); s.pop(h, i * .15, 1.08); }); hooks.forEach(h => s.cls(h, 'chip', 1.3)); s.w(1.5); });
    s.step('The page loads. The browser reports how long the biggest picture took, and Faro puts that number in its batch.', 'initializeFaro({', () => { add('LCP', 2, 'hot', .2); add('view', 3, 'ready', .7); s.txt(foot, 'web vitals: measured by the browser', .3); s.w(1.5); });
    s.step('Someone taps Pay. Faro notes the click, the request it caused, and the trace piece that belongs to it.', 'new TracingInstrumentation', () => { s.cls(btn, 'val'); s.pop(btn); add('click', 3, 'ready', .3); add('fetch', 1, 'ready', .8); add('span', 1, 'vio', 1.3); s.txt(foot, 'nothing is sent yet', .4); s.w(2.1); });
    s.step('The payment fails and the code throws an error. Faro catches it too, with its stack trace.', null, () => { s.cls(btn, 'err'); s.shake(btn); add('error', 0, 'err', .3); s.txt(foot, 'uncaught error caught', .3); s.w(1.1); });
    s.step('Four times a second Faro sends what it has, or sooner once 50 things wait. One request carries all of it.', "url: 'http", () => { s.cls(buf, 'chan on'); s.cls(wire, 'on', .2); Q.forEach((o, i) => { s.mv(o, 200, 300, .5, .2 + i * .04); s.fade(o, 0, .1, .7 + i * .04); }); s.cls(al, 'mbox on', .9); s.txt(cnt, '0 of 50', .4); s.cls(buf, 'chan', .9); s.txt(foot, 'one POST to /collect', .4); s.w(1.3); });
    s.step('The same error directly again? Faro drops the copy. When the tab closes, it quickly sends whatever is left.', null, () => { s.cls(wire, ''); s.cls(al, 'mbox'); const o = s.item('error', 49, 92, 'err', 52); s.hide(o); s.fade(o, 1, .1, .1); s.mv(o, 49, 212, .4, .2); s.fade(o, 0, .3, .9); s.txt(foot, 'so never count errors to count failures', .5); s.w(1.4); });
  }
};

SC.sourcemaps = {
  h: 372, alt: 'A position in minified code is translated to a line in the original file with a source map',
  build(s) {
    const bad = s.box(6, 8, 388, 78, 'what the browser saw', null, 'pbox'), l1 = s.t(20, 54, 'Error: Checkout failed: 502', 'mono', 'start'), l2 = s.t(20, 74, 'at app.js:30:172555', 'mono', 'start');
    const al = s.node(86, 172, 'inbox', 'Alloy', null, 'mbox', 120, 74), maps = s.box(214, 118, 180, 112, '/srv/maps', null, 'chip'), ms = ['1.8.0', '1.8.1', '1.8.2'].map((v, i) => s.item(v, 252 + i * 52, 188, 'idle', 46)); s.wire('M146 172H214'); s.wire('M86 86V135');
    const good = s.box(6, 256, 388, 78, 'what you read in Loki', null, 'donebox'), g1 = s.hide(s.t(20, 302, 'Error: Checkout failed: 502', 'mono', 'start')), g2 = s.hide(s.t(20, 322, 'at main.ts:18:90', 'mono', 'start')); s.wire('M86 209V256'); const foot = s.t(200, 360, '', 'big');
    s.step('Your build squeezes all code into a few endless lines. So an error only says: line 30, letter 172,555.', null, () => { s.pop(l2, .2, 1.05); s.cls(bad, 'pbox err', .2); s.txt(foot, 'true, but useless', .5); s.w(.9); });
    s.step('Faro sends that position along with the release number of the page, here 1.8.2.', 'path ', () => { s.flow([[86, 88], [86, 135]], '30:172555', 'err', .7, .1); s.cls(al, 'mbox on', .8); s.txt(foot, 'position + release', .3); s.w(1.2); });
    s.step('Alloy opens the source map of exactly this release. Your build pipeline put it there, away from the public website.', 'location {', () => { s.cls(maps, 'chip on', .2); s.cls(ms[2], 'val', .4); s.pop(ms[2], .4); s.flow([[150, 172], [210, 172]], '1.8.2?', 'val', .5, .1); s.txt(foot, 'the map for 1.8.2', .4); s.w(1.1); });
    s.step('The map says: that letter came from main.ts, line 18. Alloy rewrites the stack trace before storing it.', null, () => { s.flow([[210, 172], [150, 172]], '18:90', 'done', .5, .1); s.flow([[86, 211], [86, 254]], '18:90', 'done', .5, .7); s.show([g1, g2], 1.1); s.cls(good, 'donebox ok', 1.1); s.pop(g2, 1.3, 1.05); s.txt(foot, 'now you know the line', 1.1); s.w(1.7); });
    s.step('Do not let Alloy fetch maps from any address a visitor names. That could be abused to reach your internal servers.', 'download = false', () => { s.cls(al, 'mbox err'); s.shake(al); s.txt(foot, 'download = false, maps from disk', .2); s.cls(al, 'mbox', .9); s.w(1.1); });
  }
};

SC.traceparent = {
  h: 398, alt: 'The traceparent header carries one trace id from browser to shop-api to payments-api',
  build(s) {
    s.t(8, 22, 'traceparent:', 'nm sm', 'start'); const H = [['00', 22, 34, 'idle'], ['ed4fa8…f882', 104, 118, 'vio'], ['a1b2…', 208, 74, 'hot'], ['01', 268, 34, 'idle']].map(([t, x, w, c]) => s.item(t, x + 8, 48, c, w)); const hl = [['trace id', 112], ['caller', 216], ['keep it?', 282]].map(([t, x]) => s.t(x, 78, t, 'lb'));
    const X = [62, 200, 338], N = [['smartphone', 'browser'], ['server', 'shop-api'], ['credit-card', 'payments']].map(([i, t], k) => s.node(X[k], 138, i, t, null, 'pbox', 92, 70)), w1 = s.wire('M108 138H154'), w2 = s.wire('M246 138H292');
    s.box(6, 196, 388, 150, 'Tempo puts it together', null, 'mbox'); const B = [['browser', 18, 0, 252], ['shop-api', 34, 1, 236], ['payments', 50, 2, 220]].map(([t, x, i, w]) => ({ t: s.hide(s.t(x, 244 + i * 34, t, 'lb', 'start')), b: s.bar(x + 70, 233 + i * 34, 0, 14, i === 2 ? 'err' : 'vio'), w })), foot = s.t(200, 380, '', 'big');
    s.step('How does the server know which tap caused its work? Through one small header with four parts.', null, () => { H.forEach((o, i) => s.pop(o, i * .25)); s.w(1.2); });
    s.step('The browser invents a random trace id and sends it along. From now on it is the family name of this request.', null, () => { s.cls(N[0], 'pbox on'); s.cls(H[1], 'val', .1); s.cls(H[1], 'vio', 1.2); s.cls(w1, 'on', .4); s.flow([[108, 138], [154, 138]], 'ed4f', 'vio', .7, .4); s.cls(N[1], 'pbox on', 1.1); s.show(B[0].t, .3); s.wd(B[0].b, B[0].w, .7, .4); s.txt(foot, 'the trace id is born', .3); s.w(1.6); });
    s.step('shop-api keeps the trace id, but puts its own number in the caller field before it calls payments.', null, () => { s.txt(H[2], 'c3d4…', .3); s.pop(H[2], .3); s.cls(w1, ''); s.cls(w2, 'on', .6); s.flow([[246, 138], [292, 138]], 'ed4f', 'vio', .7, .6); s.cls(N[2], 'pbox on', 1.3); s.show(B[1].t, .5); s.wd(B[1].b, B[1].w, .7, .6); s.show(B[2].t, 1.2); s.wd(B[2].b, B[2].w, .7, 1.3); s.txt(foot, 'same family, new parent', .4); s.w(2.1); });
    s.step('Now the classic trap. For another address, the browser first asks the server: may I send this extra header?', "req.method === 'OPTIONS'", () => { s.cls(w2, ''); s.cls(N, 'pbox'); s.flow([[108, 138], [154, 138]], 'may I?', 'hot', .7, .2); s.cls(w1, 'warn', .2); s.txt(foot, 'a question before the request', .3); s.w(1.2); });
    s.step('If shop-api does not allow it, the browser blocks the whole request. Your tracing has just broken the checkout.', "'Access-Control-Allow-Headers'", () => { s.cls(w1, 'bad'); s.cls(N[1], 'pbox err'); s.shake(N[1], .1); s.flow([[154, 138], [108, 138]], 'no!', 'err', .6, .1); s.cls(N[0], 'pbox err', .7); s.txt(foot, 'nobody can pay any more', .7); s.w(1.3); });
    s.step('So change the server first and roll it out. Only then switch on the header in the browser.', "'content-type, traceparent", () => { s.cls(N, 'pbox ok', .1); s.cls(w1, 'on', .3); s.cls(w2, 'on', .6); s.flow([[108, 138], [154, 138]], 'ed4f', 'vio', .4, .3); s.flow([[246, 138], [292, 138]], 'ed4f', 'vio', .4, .8); s.txt(foot, 'server first, browser second', .3); s.w(1.5); });
  }
};

SC.sessions = {
  h: 384, alt: 'Ten visitors, a fixed share is recorded completely, the others not at all',
  params: [{ k: 'r', label: 'Sessions kept, percent', opts: [10, 50, 100], def: 50 }],
  build(s) {
    const R = s.p.r, D = [62, 8, 91, 34, 77, 45, 19, 97, 52, 28], keep = D.map(d => d < R), K = keep.filter(Boolean).length, X = i => 27 + i * 38.4;
    s.t(200, 18, 'ten visitors, each with a dice roll from 0 to 99', 'lb'); const v = D.map((d, i) => s.tok(d, X(i), 46, 'ready', 14)), ev = D.map((_, i) => [0, 1, 2, 3].map(k => s.tok('', X(i), 92 + k * 26, k === 3 && i % 3 === 1 ? 'err' : 'idle', 8))); s.hide(ev.flat());
    const box = s.box(6, 206, 388, 78, 'Sent to Alloy', null, 'chan'), cnt = s.t(382, 226, '', 'val', 'end'), foot = s.t(200, 366, '', 'big'), be = s.box(6, 294, 388, 42, 'server metrics', null, 'parkbox'), bc = s.t(382, 320, '', 'val', 'end');
    s.step('Busy sites do not need every visit in full detail. When a visit starts, Faro rolls the dice once.', null, () => { v.forEach((o, i) => s.pop(o, i * .08)); s.w(1.2); });
    s.step(`You keep ${R} percent. A roll below ${R} means: record this visitor. That makes ${K} of 10.`, null, () => { v.forEach((o, i) => { s.cls(o, keep[i] ? 'run' : 'idle', i * .08); }); s.txt(foot, `${K} recorded, ${10 - K} not`, .8); s.w(1.2); });
    s.step('A recorded visit is kept completely: every page, click and error from beginning to end.', null, () => { ev.forEach((c, i) => c.forEach((o, k) => { if (!keep[i]) { s.fade(o, .35, .2, k * .3); return; } s.fade(o, 1, .15, k * .3); s.cls(o, k === 3 && i % 3 === 1 ? 'err' : 'run', k * .3); s.mv(o, X(i), 256, .4, 1.4 + k * .06); s.fade(o, k === 3 ? 1 : 0, .1, 1.85 + k * .06); })); s.cls(box, 'chan on', 1.5); s.txt(cnt, `${K * 4} events`, 1.9); s.txt(foot, 'whole stories, no torn pages', .5); s.w(2.3); });
    s.step('The others send nothing. If one of them has a rare problem, you will not see it here. That is the price.', null, () => { s.cls(box, 'chan'); v.forEach((o, i) => { if (!keep[i]) s.shake(o, .1); }); s.txt(foot, K === 10 ? 'at 100% nobody is missed' : 'less data, some blind spots', .2); s.w(.8); });
    s.step('The metrics made on your servers still count all ten. So error rates stay right, whatever you choose here.', null, () => { s.cls(be, 'parkbox warn'); s.count(bc, 0, 10, .8, .1, x => `${Math.round(x)} of 10 counted`); s.txt(foot, 'numbers from servers, details from browsers', .3); s.w(1.2); });
  }
};

SC.alloy = {
  h: 424, alt: 'Alloy receives from three sources, processes, batches and forwards to three stores',
  build(s) {
    const I = [['smartphone', 'browser', ':12347', 70], ['server', 'services', ':4318', 200], ['gauge', 'own numbers', 'scraped', 330]].map(([i, t, b, x]) => s.node(x, 46, i, t, b, 'pbox', 116, 76)), al = s.box(6, 104, 388, 196, 'Alloy', null, 'lane');
    const C = [['receive', 156], ['process', 206], ['batch', 256]].map(([t, y]) => s.box(16, y - 18, 368, 38, t, null, 'mbox')), O = [['Loki', 'chan', 70], ['Tempo', 'mbox', 200], ['Mimir', 'parkbox', 330]].map(([t, c, x]) => ({ b: s.box(x - 58, 330, 116, 44, t, null, c, { c: 1 }), c, x })), foot = s.t(200, 408, '', 'big'), dw = O.map(o => s.wire(`M${o.x} 300V330`));
    s.step('Alloy is the sorting office. It has a door for browsers, a door for services, and it also measures itself.', ['http { }'], () => { I.forEach((o, i) => { s.cls(o, 'pbox on', i * .3); s.pop(o, i * .3, 1.06); }); s.cls(I, 'pbox', 1.2); s.w(1.3); });
    s.step('One packet from the browser holds a mix. Alloy opens it: text becomes log lines, spans go on as a trace.', null, () => { s.cls(C[0], 'mbox on', .4); s.flow([[70, 86], [130, 156]], 'packet', 'val', .6, .1); [['log', 'ready', 150], ['log', 'ready', 200], ['span', 'vio', 260]].forEach(([l, c, x], i) => s.pkt([130, 156], [x, 156], l, c, .5, .8 + i * .15)); s.txt(foot, 'open and sort', .8); s.w(1.9); });
    s.step('In the middle you can change things: add labels, drop noise, hide private data, or turn a log line into a number.', null, () => { s.cls(C[0], 'mbox'); s.cls(C[1], 'mbox on'); const o = s.item('lcp=2300', 170, 206, 'ready', 86); s.hide(o); s.fade(o, 1, .15, .1); s.mv(o, 300, 206, .7, .4); s.cls(o, 'hot', .9); s.txt(o, '2300', .9); s.fade(o, 0, .2, 1.6); s.txt(foot, 'your rules live here', .3); s.w(2); });
    s.step('Many small parcels are slow. The batch step waits a moment and ships them together in one go.', 'otelcol.processor.batch', () => { s.cls(C[1], 'mbox'); s.cls(C[2], 'mbox on'); [0, 1, 2, 3, 4].forEach(i => { const o = s.tok('', 130 + i * 44, 256, 'vio', 9); s.hide(o); s.fade(o, 1, .1, i * .15); s.mv(o, 240, 256, .4, .9); s.fade(o, 0, .1, 1.3); }); s.pkt([240, 256], [200, 326], '5 in 1', 'vio', .5, 1.35); s.txt(foot, 'fewer, bigger deliveries', .9); s.w(2.1); });
    s.step('Every store gets its own kind. Your apps know only Alloy, so you can swap a store without touching them.', ['exporter.otlphttp "tempo"', 'loki.write "main"', 'remote_write "mimir"'], () => { s.cls(C[2], 'mbox'); dw.forEach((w, i) => s.cls(w, 'on', i * .3)); [['log', 'ready'], ['span', 'vio'], ['num', 'hot']].forEach(([l, c], i) => { s.pkt([O[i].x, 292], [O[i].x, 326], l, c, .5, i * .3); s.cls(O[i].b, O[i].c + ' ok', .5 + i * .3); }); s.txt(foot, 'apps talk to one address only', .4); s.w(1.5); });
  }
};

/* Grafana guide, part 2: the stores */
SC['loki-write'] = {
  h: 412, alt: 'Log lines are grouped into streams by their labels, packed into chunks and moved to object storage',
  build(s) {
    const src = s.box(6, 6, 388, 52, null, null, 'pbox'), lab = s.item('app=web kind=event', 98, 32, 'val', 162), txt = s.t(192, 37, '"checkout failed 502"', 'mono', 'start');
    const Y = [100, 146, 192], names = ['web · event', 'web · error', 'shop-api'].map((t, i) => { s.box(6, Y[i] - 19, 262, 38, null, null, 'chan'); s.slots(128, Y[i], 5, 28, 22, 24); return s.t(14, Y[i] + 5, t, 'lb', 'start'); });
    const st = s.node(338, 128, 'cloud', 'S3', 'chunks', 'chip', 104, 82), ix = s.box(286, 192, 104, 44, 'index', 'tiny', 'parkbox', { c: 1 }), foot = s.t(200, 396, '', 'big'); const cnt = [0, 0, 0], its = [[], [], []];
    const add = (r, at) => { const k = cnt[r]++, o = s.item('', 60, 32, 'ready', 20); s.hide(o); s.fade(o, 1, .1, at); s.mv(o, 128 + k * 28, Y[r], .45, at); its[r].push(o); };
    const badL = s.t(8, 256, 'with session_id as a label:', 'lb', 'start'), bad = Array.from({ length: 16 }, (_, i) => { const x = 8 + (i % 8) * 48.6, y = 268 + Math.floor(i / 8) * 50, b = s.box(x, y, 43, 42, null, null, 'chan'), o = s.item('', x + 12, y + 21, 'err', 14); return [b, o]; }); s.hide([badL, ...bad.flat()]);
    s.step('A log line has two parts: a few labels, which say where it comes from, and the text itself.', null, () => { s.pop(lab, .1, 1.05); s.pop(txt, .7, 1.05); s.txt(foot, 'labels + text', .3); s.w(1.2); });
    s.step('Lines with exactly the same labels form a stream. Each stream collects its lines in one packet, called a chunk.', null, () => { [0, 1, 0, 2, 0, 1, 2, 0, 0].forEach((r, i) => add(r, .1 + i * .22)); s.txt(foot, 'same labels, same packet', .4); s.w(2.6); });
    s.step('A full chunk is squeezed small and moved to cheap object storage, such as Amazon S3.', 'object_store', () => { its[0].forEach((o, i) => { s.mv(o, 184, Y[0], .4, .1); if (i) s.fade(o, 0, .1, .5); }); const z = s.item('chunk', 184, Y[0], 'done', 54); s.hide(z); s.fade(its[0][0], 0, .1, .5); s.fade(z, 1, .1, .5); s.mv(z, 338, 166, .7, .8); s.fade(z, 0, .15, 1.5); s.cls(st, 'chip ok', 1.5); s.pop(st, 1.5, 1.06); s.txt(foot, 'cheap storage, no big disks', .8); s.w(1.8); });
    s.step('Only the labels go into the index, never the words. That keeps it tiny, and this is why Loki is cheap to run.', 'store: tsdb', () => { s.pkt([184, Y[0]], [338, 210], 'web', 'hot', .7, .1); s.cls(ix, 'parkbox warn', .8); s.pop(ix, .8, 1.08); s.txt(foot, 'an index of labels, not of words', .4); s.w(1.2); });
    s.step('A label with endless values ruins this. One stream per visitor means thousands of nearly empty chunks.', null, () => { s.cls(ix, 'parkbox err', .6); s.show(badL, 0); bad.forEach(([b, o], i) => s.show([b, o], .1 + i * .06, .15)); s.txt(foot, 'default limit: 5,000 streams', .8); s.w(1.5); });
  }
};

SC['loki-read'] = {
  h: 400, alt: 'A query narrows the chunks by time and label, then scans the remaining ones in parallel',
  build(s) {
    const q = s.box(6, 6, 388, 38, '{app="chaicart-web"} |= "502"', null, 'pbox', { c: 1 }), g = s.grid(92, 66, 4, 8, 32, { gap: 5, cls: 'ready' }), rows = ['web', 'shop-api', 'payments', 'nginx'].map((t, i) => s.t(84, g.at(i, 0)[1] + 5, t, 'lb', 'end')); ['09h', '', '11h', '', '13h', '', '15h', ''].forEach((t, i) => t && s.t(g.at(3, i)[0], 228, t, 'lb'));
    const n = s.t(200, 262, '', 'val'), W = [0, 1, 2].map(i => s.node(80 + i * 120, 312, 'search', 'querier', null, 'mbox', 100, 60)), foot = s.t(200, 384, '', 'big');
    s.step('Each square is a chunk: one hour of one app. You ask for web lines that contain 502, from the last three hours.', null, () => { for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) g.set(r, c, .45, .2, (r * 8 + c) * .02); s.txt(n, '32 chunks'); s.pop(q, .5, 1.03); s.w(1.1); });
    s.step('The time range throws out most of them at once. Loki does not even open the older ones.', null, () => { for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) g.set(r, c, .06, .3, c * .1); s.txt(n, '12 chunks left', .6); s.txt(foot, '1. the clock', .2); s.w(1); });
    s.step('Then the label. The index knows which chunks belong to web, so only one row survives.', '{app="chaicart-web", kind="exception"} |= "502"', () => { [1, 2, 3].forEach(r => { for (let c = 5; c < 8; c++) g.set(r, c, .06, .3, r * .12); s.fade(rows[r], .35, .3, r * .12); }); for (let c = 5; c < 8; c++) g.set(0, c, 1, .3, .5); s.txt(n, '3 chunks left', .6); s.txt(foot, '2. the label', .2); s.w(1.1); });
    s.step('The words were never indexed, so now Loki really reads. It splits the work, and several queriers search side by side.', null, () => { [5, 6, 7].forEach((c, i) => { const o = s.item('', ...g.at(0, c), 'ready', 26); s.hide(o); s.fade(o, 1, .1, .1 + i * .1); s.mv(o, 80 + i * 120, 296, .6, .1 + i * .1); s.fade(o, 0, .15, .8 + i * .1); s.cls(W[i], 'mbox on', .8 + i * .1); }); s.txt(foot, '3. read the text, in parallel', .3); s.w(1.5); });
    s.step('Two of them find matches. The results are merged, sorted by time and shown in Grafana.', null, () => { s.cls(W[0], 'mbox', .1); [1, 2].forEach(i => { s.cls(W[i], 'mbox ok', .1); s.pkt([80 + i * 120, 300], [200, 262], '502', 'done', .6, .2 + i * .15); }); s.txt(n, '2 lines found', 1); s.cls(n, 'val', 1); s.txt(foot, 'found it', .9); s.w(1.3); });
    s.step('Without good labels or a short time range, it has to read everything. The query still works, just slowly.', null, () => { s.cls(W, 'mbox warn'); for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) { s.cls(g.cell(r, c), 'err'); g.set(r, c, .6, .2, (r * 8 + c) * .03); } s.fade(rows, 1, .2); s.txt(n, '32 chunks to read', .4); s.txt(foot, 'always start with a label', .6); s.w(1.4); });
  }
};

SC.mimir = {
  h: 420, alt: 'Mimir writes samples to Kafka, ingesters read them, blocks go to object storage, queries read from both',
  build(s) {
    const A = s.node(52, 48, 'inbox', 'Alloy', null, 'pbox', 84, 66), D = s.node(168, 48, 'split', 'distributor', null, 'mbox', 104, 66); const w0 = s.wire('M94 48H116'), K = s.box(236, 6, 158, 118, 'Kafka', null, 'chan'), y = [46, 74, 102]; y.forEach(v => s.slots(258, v, 6, 23, 18, 18));
    const I = [0, 1, 2].map(i => s.node(146 + i * 102, 196, 'memory-stick', 'ingester', null, 'mbox', 92, 64)), S = s.node(300, 304, 'cloud', 'S3', 'old data', 'chip', 116, 76), Q = s.node(110, 304, 'search', 'querier', null, 'pbox', 100, 66), st = s.t(52, 200, '', 'val'); const foot = s.t(200, 404, '', 'big');
    s.wire('M220 48H236'); const wk = [0, 1, 2].map(i => s.wire(`M${290 + i * 24} 122L${146 + i * 102} 164`)), ws = s.wire('M280 228L300 266'), wq1 = s.wire('M120 271L140 228'), wq2 = s.wire('M160 304H242'); const cnt = [0, 0, 0], its = [];
    const put = (r, at, c = 'hot') => { const k = cnt[r]++, o = s.item('', 168, 48, c, 14); s.hide(o); s.fade(o, 1, .08, at); s.mv(o, 258 + k * 23, y[r], .35, at); its.push([o, r]); };
    s.step('Numbers arrive every few seconds. The distributor checks them and splits them up by time series.', null, () => { s.cls(w0, 'on'); s.cls(D, 'mbox on', .4); s.pkt([94, 48], [124, 48], '42', 'hot', .4, .1); [0, 1, 2, 0, 1, 2].forEach((r, i) => put(r, .5 + i * .15)); s.txt(foot, 'write path', .3); s.w(1.8); });
    s.step('It writes them to Kafka, a very safe waiting line. As soon as Kafka has them, the sender hears: saved.', null, () => { s.cls(K, 'chan ok', .2); s.flow([[236, 28], [168, 28], [52, 28]], 'saved', 'done', .5, .3); s.txt(foot, 'writing is already finished here', .5); s.w(1.5); });
    s.step('The ingesters collect their share at their own pace and keep it in memory, ready for fresh questions.', null, () => { s.cls(K, 'chan'); its.forEach(([o, r], i) => { s.mv(o, 146 + r * 102, 184, .5, .1 + i * .1); s.fade(o, 0, .1, .62 + i * .1); }); wk.forEach((w, i) => { s.cls(w, 'on', .1 + i * .1); s.cls(w, '', 1.3); }); I.forEach((o, i) => s.cls(o, 'mbox on', .6 + i * .1)); s.txt(foot, 'last hours: in memory', .5); s.w(1.5); });
    s.step('Someone opens a huge dashboard and keeps the ingesters busy. New numbers still land safely in Kafka.', null, () => { cnt.fill(0); s.cls(Q, 'pbox err'); s.cls(wq1, 'on', .2); s.pkt([120, 270], [140, 230], 'big query', 'err', .5, .2); s.cls(I, 'mbox err', .7); [0, 1, 2, 0, 1, 2, 0, 1, 2].forEach((r, i) => put(r, .8 + i * .12)); s.txt(foot, 'heavy reading cannot stop writing', .8); s.w(2.3); });
    s.step('By default, every two hours the ingesters pack their numbers into a block and upload it to object storage.', 'tsdb', () => { s.cls(Q, 'pbox'); s.cls(wq1, ''); s.cls(I, 'mbox'); its.slice(6).forEach(([o, r], i) => { s.mv(o, 146 + r * 102, 184, .35, i * .04); s.fade(o, 0, .1, .4 + i * .04); }); s.cls(ws, 'on', .8); s.pkt([280, 226], [300, 276], '2 h block', 'done', .7, .8); s.cls(S, 'chip ok', 1.5); s.txt(foot, 'long memory: cheap storage', .8); s.w(1.8); });
    s.step('A question about the last month takes the newest hours from memory and the rest from storage, and joins them.', null, () => { s.cls(Q, 'pbox on'); s.cls(ws, ''); s.cls(wq1, 'on'); s.cls(wq2, 'on', .3); s.pkt([140, 230], [118, 276], 'new', 'hot', .6, .2); s.pkt([242, 304], [165, 304], 'old', 'hot', .6, .5); s.txt(foot, 'one answer from two places', .8); s.w(1.4); });
  }
};

SC.vitals = {
  h: 408, alt: 'A web vital arrives as a log line, is turned into a histogram and answers the question for 75 percent of visitors',
  build(s) {
    const line = s.box(6, 8, 388, 42, null, null, 'chan'), lt = s.t(18, 34, 'kind=measurement  lcp=2300  …', 'mono', 'start'), lk = s.t(384, 34, '→ Loki', 'nm sm', 'end');
    const X = [70, 156, 242, 328], base = 256, cols = X.map((x, i) => s.col(x, base, 60, 0, i < 2 ? 'done' : i < 3 ? 'hot' : 'err')); s.wire(`M24 ${base}H376`); ['up to 1 s', 'to 2.5 s', 'to 4 s', 'to 8 s'].forEach((t, i) => s.t(X[i], 276, t, 'lb')); const num = X.map(x => s.t(x, 296, '0', 'mono'));
    const mi = s.box(110, 316, 180, 44, 'Mimir', null, 'parkbox', { c: 1 }), foot = s.t(200, 392, '', 'big'), C = [0, 0, 0, 0]; let e = 0; const drop = (b, at) => { C[b]++; const o = s.item('', 200, 70, 'hot', 18); s.hide(o); s.fade(o, 1, .06, at); s.mv(o, X[b], base - C[b] * 14, .3, at); s.fade(o, 0, .06, at + .3); s.ht(cols[b], C[b] * 14, .1, at + .3); s.txt(num[b], C[b], at + .3); e = at + .4; };
    s.step('Surprise: Faro measurements do not go to Mimir. Alloy writes them as log lines, and those land in Loki.', null, () => { s.cls(line, 'chan on', .2); s.pop(lk, .6, 1.2); s.txt(foot, 'a number inside a sentence', .4); s.w(1); });
    s.step('So we add a rule in Alloy: when a line contains lcp=, take out the number. It is 2,300 milliseconds.', ['stage.logfmt', 'stage.match'], () => { const o = s.item('2300', 200, 30, 'hot', 52); s.hide(o); s.fade(o, 1, .1, .2); s.mv(o, 200, 80, .5, .3); s.mv(o, X[1], base - 7, .5, 1); s.fade(o, 0, .1, 1.5); C[1]++; s.ht(cols[1], 14, .1, 1.5); s.txt(num[1], 1, 1.5); s.txt(foot, 'text becomes a number', .4); s.w(1.8); });
    s.step('It falls into one of four buckets. Twenty visitors later we see how the waiting times are spread.', 'buckets', () => { [0, 1, 2, 1, 0, 1, 3, 1, 2, 0, 1, 1, 2, 0, 1, 3, 1, 2, 0].forEach((b, i) => drop(b, i * .13)); s.txt(foot, '20 visitors in 4 buckets', .5); s.w(e + .2); });
    s.step('Alloy reads its own counters now and then and sends them to Mimir. Four small numbers instead of twenty lines.', ['prometheus.scrape', 'prometheus.exporter.self'], () => { X.forEach((x, i) => s.pkt([x, 292], [200, 334], C[i], 'hot', .6, .1 + i * .12)); s.cls(mi, 'parkbox ok', .9); s.pop(mi, .9, 1.05); s.txt(foot, 'cheap to keep for a year', .8); s.w(1.4); });
    s.step('Google calls a page good if 75% of visits see the main content within 2.5 s. Visitor 15 of 20 waited about 2.9 s.', 'metric.histogram', () => { const l = s.arrow('M227 90V256', 'warn'); s.hide(l); s.show(l, .1); const t = s.t(233, 104, 'visitor 15 of 20', 'nm sm', 'start'); s.hide(t); s.show(t, .1); s.cls(cols[2], 'err', .5); s.txt(foot, 'close, but not good yet', .5); s.w(1); });
  }
};

SC.tempo = {
  h: 428, alt: 'Pieces of traces are sorted by trace id, then read separately by the live-store and the block-builder',
  build(s) {
    const N = ['browser', 'shop-api', 'payments'].map((t, i) => s.box(6 + i * 131, 6, 126, 36, t, null, 'pbox', { c: 1 })), D = s.box(110, 78, 180, 38, 'distributor', null, 'mbox', { c: 1 }), Y = [160, 192, 224]; s.box(6, 140, 388, 104, null, null, 'chan'); s.t(14, 136, 'Kafka', 'lb', 'start'); Y.forEach(y => s.slots(80, y, 8, 38, 30, 24));
    const Lv = s.node(98, 312, 'zap', 'live-store', 'last hour', 'mbox', 150, 78), Bb = s.node(302, 312, 'package' in ICONS ? 'package' : 'box', 'block-builder', 'then S3', 'chip', 150, 78), foot = s.t(200, 412, '', 'big'), w1 = s.wire('M98 244V273'), w2 = s.wire('M302 244V273');
    const T = [['A', 'vio', 0], ['B', 'ready', 1], ['C', 'hot', 2]], c = [0, 0, 0], its = []; const go = (t, src, at) => { const k = c[t]++, o = s.item(T[t][0], 69 + src * 131, 24, T[t][1], 26); s.hide(o); s.fade(o, 1, .1, at); s.via(o, [[200, 97], [80 + k * 38, Y[t]]], .35, at); its.push(o); s.pop(N[src], at, 1.05); };
    s.step('A trace never arrives in one piece. Every service sends its own part, at its own time, in any order.', null, () => { N.forEach((n, i) => s.cls(n, 'pbox on', i * .2)); go(0, 1, .4); s.txt(foot, 'a puzzle in pieces', .4); s.w(1.3); });
    s.step('The distributor looks only at the trace id. All pieces of request A go to the same line, B to another.', null, () => { s.cls(N, 'pbox'); s.cls(D, 'mbox on'); [[1, 0], [0, 2], [2, 1], [1, 1], [0, 0], [2, 0], [1, 2], [2, 2]].forEach(([t, r], i) => go(t, r, .1 + i * .25)); s.txt(foot, 'same id, same line', .5); s.w(2.9); });
    s.step('Two readers follow these lines. The live-store keeps the newest traces ready, so you can search them within seconds.', null, () => { s.cls(D, 'mbox'); s.cls(w1, 'on'); its.forEach((o, i) => { const q = s.item(o.v.t, 98, 240, T['ABC'.indexOf(o.v.t)][1], 26); s.hide(q); s.fade(q, 1, .08, .1 + i * .08); s.mv(q, 98, 300, .35, .1 + i * .08); s.fade(q, 0, .1, .45 + i * .08); }); s.cls(Lv, 'mbox on', .5); s.txt(foot, 'fresh traces from memory', .4); s.w(1.5); });
    s.step('The block-builder reads the same lines, packs traces into column files and stores them for weeks.', 'blocks', () => { s.cls(w1, ''); s.cls(w2, 'on'); its.forEach((o, i) => { s.mv(o, 302, 300, .5, .1 + i * .06); s.fade(o, 0, .1, .6 + i * .06); }); s.cls(Bb, 'chip ok', .8); s.txt(foot, 'old traces from cheap storage', .5); s.w(1.6); });
    s.step('Kafka already keeps the pieces safe. So Tempo 3 stores one copy, where older versions stored three.', null, () => { s.cls(w2, ''); const a = [0, 1, 2].map(i => s.item('copy', 236 + i * 64, 374, i ? 'err' : 'done', 50)); s.hide(a); s.show(a, .1); s.fade(a.slice(1), .12, .5, .9); s.txt(foot, 'less storage, lower bill', .9); s.w(1.6); });
  }
};

SC.red = {
  h: 420, alt: 'Spans pass the metrics generator, which counts requests, errors and duration and draws a service map',
  build(s) {
    const gen = s.box(130, 58, 140, 44, 'generator', null, 'mbox', { c: 1 }); s.wire('M8 80H130', 'pipe'); s.wire('M270 80H392', 'pipe'); s.t(8, 22, 'spans on their way into Tempo', 'lb', 'start');
    const B = [['Rate', 'requests'], ['Errors', 'failed'], ['Duration', 'slowest']].map(([t, u], i) => ({ b: s.box(6 + i * 131, 128, 126, 88, t, null, 'parkbox'), v: s.t(69 + i * 131, 186, '0', 'val'), u: s.t(69 + i * 131, 206, u, 'lb') }));
    const X = [60, 200, 340], nd = ['browser', 'shop-api', 'payments'].map((t, i) => s.tok('', X[i], 300, 'idle', 22)), nl = ['browser', 'shop-api', 'payments'].map((t, i) => s.t(X[i], 342, t, 'nm sm')), e = [s.wire('M84 300H176'), s.wire('M224 300H316')], el = [s.t(130, 286, '', 'mono'), s.t(270, 286, '', 'mono')], foot = s.t(200, 404, '', 'big'); s.hide([...nd, ...nl, ...e]);
    s.step('Every span already knows three things: who did it, how long it took, and whether it failed.', null, () => { s.pkt([20, 80], [116, 80], '60 ms ok', 'vio', 1, .1); s.pop(gen, 1.1, 1.05); s.txt(foot, 'why measure twice?', .4); s.w(1.4); });
    s.step('So Tempo can count them while they pass. Six checkouts go through, and two of them are slow and broken.', ['traces_spanmetrics_calls_total{'], () => { let b = 0; [0, 0, 1, 0, 0, 1].forEach((x, i) => { const t = .1 + i * .42; s.pkt([20, 80], [130, 80], x ? '1802' : '60', x ? 'err' : 'vio', .35, t); s.pkt([270, 80], [380, 80], '', x ? 'err' : 'vio', .35, t + .4); s.cls(gen, 'mbox on', t + .35); s.txt(B[0].v, i + 1, t + .4); b += x; s.txt(B[1].v, b, t + .4); s.txt(B[2].v, i > 1 ? '1.8 s' : '60 ms', t + .4); if (x) { s.cls(B[1].b, 'parkbox err', t + .4); s.cls(B[2].b, 'parkbox err', t + .4); } }); s.txt(foot, 'R, E, D: the three key numbers', .8); s.w(3.25); });
    s.step('These counters go to Mimir as normal metrics. You get graphs and alerts without writing any measuring code.', 'histogram_quantile', () => { B.forEach((o, i) => s.pop(o.b, i * .15, 1.05)); s.txt(foot, '6 requests, 2 failed = 33%', .2); s.w(.9); });
    s.step('Spans also tell who called whom. A caller and its answer make one line, and the lines become a map.', 'by (client, server)', () => { s.show([nd[0], nl[0], nd[1], nl[1]], .1); s.cls([nd[0], nd[1]], 'vio', .1); s.show(e[0], .4); s.cls(e[0], 'on', .4); s.txt(el[0], '6 calls', .6); s.show([nd[2], nl[2]], .9); s.cls(nd[2], 'vio', .9); s.show(e[1], 1.1); s.cls(e[1], 'on', 1.1); s.txt(el[1], '6 calls', 1.3); s.txt(foot, 'nobody had to draw this', .8); s.w(1.6); });
    s.step('The map shows where it hurts: two of six calls to payments fail, and the trouble travels back to the browser.', null, () => { s.cls(nd[2], 'err', .1); s.pop(nd[2], .1); s.txt(el[1], '2 failed', .2); s.cls(e[1], 'warn', .3); s.cls(nd[1], 'block', .6); s.txt(el[0], '2 failed', .7); s.cls(e[0], 'warn', .7); s.cls(nd[0], 'block', 1); s.txt(foot, 'follow the red dot', .5); s.w(1.3); });
    s.step('One condition: the generator must see all traces. If you throw most of them away earlier, it counts only the rest.', null, () => { s.cls(gen, 'mbox warn'); s.pkt([20, 80], [130, 80], '1 of 10', 'hot', .6, .2); s.txt(B[0].v, '?', .8); B.forEach(o => s.cls(o.b, 'parkbox warn', .8)); [B[1].v, B[2].v].forEach(v => s.txt(v, '?', .8)); s.txt(foot, 'count first, sample later', .4); s.w(1.4); });
  }
};

/* Grafana guide, part 3: using it, and the whole system */
SC.correlation = {
  h: 436, alt: 'From a dot in a graph to the trace, and from the slow span to its log line',
  build(s) {
    const a = s.box(6, 6, 388, 128, 'Mimir: response time', null, 'parkbox'), b = s.box(6, 146, 388, 118, 'Tempo: one trace', null, 'mbox'), c = s.box(6, 276, 388, 104, 'Loki: its log lines', null, 'chan'), foot = s.t(200, 420, '', 'big');
    const pts = [[30, 104], [80, 98], [130, 102], [180, 96], [230, 100], [280, 58], [330, 48], [376, 52]], ln = s.over(s.wire('M' + pts.map(p => p.join(' ')).join('L'), 'warn')); s.drawable(ln, 0); const ex = [[62, 88, 'idle'], [150, 86, 'idle'], [214, 84, 'idle'], [306, 40, 'run'], [352, 38, 'idle']].map(([x, y, k]) => s.tok('', x, y, k, 7)); s.hide(ex);
    const S = [['browser', 0, 250, 'vio'], ['shop-api', 6, 244, 'vio'], ['payments', 12, 238, 'err']].map(([t, x, w, k], i) => ({ t: s.hide(s.t(18, 198 + i * 24, t, 'lb', 'start')), b: s.bar(110 + x, 188 + i * 24, 0, 12, k), w }));
    const L = ['info   charge o-1 ok', 'error  gateway timeout after 1800 ms', 'info   charge o-3 ok'].map((t, i) => s.hide(s.t(18, 322 + i * 22, t, 'mono', 'start')));
    s.step('The response time jumps. The graph knows that it is slow, but not which request, and not why.', null, () => { s.draw1(ln, 1, 1.2, .1); s.cls(a, 'parkbox warn', 1.1); s.txt(foot, 'when did it start?', .8); s.w(1.5); });
    s.step('The small dots are exemplars: real requests that were saved next to the numbers. Each dot carries a trace id.', 'exemplarTraceIdDestinations', () => { ex.forEach((o, i) => { s.show(o, i * .12); s.pop(o, .1 + i * .12); }); s.txt(foot, 'a dot = one real person waiting', .5); s.w(1); });
    s.step('Click a slow dot. Grafana takes its id, asks Tempo, and shows this one request from start to end.', 'datasourceUid: tempo', () => { s.pop(ex[3], 0, 2); s.flow([[306, 44], [306, 160]], 'ed4fa8', 'vio', .7, .3); s.cls(a, 'parkbox', .9); s.cls(b, 'mbox on', .9); S.forEach((o, i) => { s.show(o.t, 1 + i * .15); s.wd(o.b, o.w, .4, 1.1 + i * .15); }); s.txt(foot, 'click 1: which request?', .4); s.w(2); });
    s.step('Payments used nearly all of the time. Click on its bar, and Grafana opens the log lines from that moment.', 'filterByTraceID', () => { s.pop(S[2].t, 0, 1.2); s.flow([[240, 242], [240, 290]], 'ed4fa8', 'vio', .6, .4); s.cls(b, 'mbox', 1); s.cls(c, 'chan on', 1); L.forEach((o, i) => s.show(o, 1.1 + i * .1)); s.txt(foot, 'click 2: which service?', .4); s.w(1.6); });
    s.step('Only lines with the same trace id stay. Here it is just one: gateway timeout after 1800 ms. Two clicks, no guessing.', null, () => { s.fade([L[0], L[2]], .15, .4, .1); s.pop(L[1], .5, 1.05); s.cls(c, 'chan err', .5); s.txt(foot, 'the bank gateway was too slow', .6); s.w(1.1); });
    s.step('It only works if the id is written everywhere: in the header, in the span, in the log line, in the exemplar.', 'matcherRegex: trace_id', () => { s.pop(ex[3], 0, 1.8); s.cls(a, 'parkbox warn', 0); s.cls(b, 'mbox on', .4); s.cls(c, 'chan on', .8); s.txt(foot, 'one id ties it together', .4); s.w(1.3); });
  }
};

SC.alerting = {
  h: 420, alt: 'An error rate over 24 minutes, a pending period and the resulting alert state',
  params: [{ k: 'f', label: 'Wait before alarm, minutes', opts: [0, 5, 10], def: 5 }],
  build(s) {
    const F = s.p.f, x = m => 24 + m * 14.6, bad = [[3, 5], [9, 18]], y0 = 170, V = m => bad.some(([a, b]) => m >= a && m < b) ? 72 : 10; s.t(8, 22, 'failed checkouts', 'nm sm', 'start');
    const thr = s.wire('M24 128H384', 'warn'); s.t(384, 120, 'limit 5%', 'lb', 'end'); s.wire(`M24 ${y0}H384`); const cols = Array.from({ length: 24 }, (_, m) => s.col(x(m) + 6, y0, 10, 0, V(m) > 40 ? 'err' : 'done')); [0, 5, 10, 15, 20].forEach(m => s.t(x(m) + 6, 188, m + '', 'lb'));
    const ST = [['Normal', 'done', 62], ['Pending', 'warn', 200], ['Alerting', 'err', 338]].map(([t, c, px]) => ({ b: s.box(px - 56, 214, 112, 44, t, null, 'pbox', { c: 1 }), c })), pb = s.bar(110, 276, 0, 10, 'hot', 180), pt = s.t(200, 306, '', 'lb'), ph = s.node(200, 348, 'bell', 'on call', null, 'chip', 110, 60), foot = s.t(200, 408, '', 'big'), clk = s.t(392, 22, '', 'val', 'end'); s.wire('M118 236H144'); s.wire('M256 236H282');
    const set = (i, at) => ST.forEach((o, k) => s.cls(o.b, k === i ? 'pbox ' + (o.c === 'done' ? 'ok' : o.c) : 'pbox', at)); let fired = [], missed = [];
    const run = (from, to) => { const u = .2; let t = 0, p = run.p || 0, al = run.a || false; for (let m = from; m < to; m++, t += u) { s.ht(cols[m], V(m), .15, t); s.txt(clk, `minute ${m}`, t); if (V(m) > 40) { if (!al) { if (p >= F) { al = true; set(2, t); s.cls(ph, 'chip err', t); s.pop(ph, t); fired.push(m); s.txt(pt, 'phone rings', t); s.wd(pb, F ? 180 : 0, .1, t); } else { set(1, t); s.wd(pb, 180 * (p + 1) / F, u, t); s.txt(pt, `bad for ${p + 1} of ${F} minutes`, t); } p++; } } else { if (p && !al) missed.push(m); if (p) { s.wd(pb, 0, .1, t); s.txt(pt, '', t); } p = 0; if (al || m === from) { set(0, t); s.cls(ph, 'chip', t); } else set(0, t); al = false; } } run.p = p; run.a = al; return t + .15; };
    let d = 0; s.step('Grafana asks the same question again and again: do more than 5% of the checkouts fail right now?', 'expr: |', () => { set(0, 0); d = run(0, 3); s.txt(foot, 'all good', .1); s.w(d); });
    s.step(F ? 'A short hiccup. The rule goes to Pending and starts a timer, but the problem ends before the timer does.' : 'A short hiccup of two minutes. There is no waiting time, so the phone rings at once, and for nothing.', 'for: 5m', () => { d = run(3, 9); s.txt(foot, F ? 'nobody was woken up' : 'false alarm', .6); s.w(d); });
    s.step(F === 10 ? 'Now a real outage of nine minutes. The timer needs ten, so it is still counting when the outage is over.' : F ? 'Now a real outage. The timer runs full after five minutes, and only then the phone rings.' : 'Now a real outage. The phone rings in the first minute. Fast, but by now nobody trusts it any more.', '> 0.05', () => { d = run(9, 18); s.txt(foot, '', 0); s.txt(foot, F === 10 ? 'a real outage, and no alarm' : F ? 'a real alarm' : 'quick, but ignored', 1.3); s.w(d); });
    s.step('The payments work again. The alert closes by itself, and the team gets a short all-clear message.', 'severity: page', () => { d = run(18, 24); s.txt(foot, 'solved', .4); s.w(d); });
    s.step(F === 10 ? 'Too patient: you miss real trouble. Try 5 minutes.' : F ? 'Five minutes is a fair middle: no false alarm, and the real one arrives. Try 0 and 10 to see both mistakes.' : 'Too nervous: people start to ignore alarms. Try 5 minutes.', 'severity: page', () => { s.pop(pb, .1, 1.06); s.txt(foot, F === 10 ? 'too slow' : F ? 'not too fast, not too slow' : 'too nervous', .1); s.w(.6); });
  }
};

SC.incident = {
  h: 448, alt: 'Five stations from the alarm to the fix, with the tool used at each one',
  build(s) {
    const R = [['bell', '20:04', 'Alert', '30% of checkouts fail', 'pbox'], ['chart-line', '20:05', 'Mimir', 'only since version 1.8.2', 'parkbox'], ['route', '20:07', 'Tempo', 'payments waits 1.8 s', 'mbox'], ['file-text', '20:09', 'Loki', 'gateway timeout, one bank', 'chan'], ['refresh-cw', '20:12', 'Fix', 'back to version 1.8.1', 'donebox']];
    const Y = i => 40 + i * 74, ln = s.wire(`M40 ${Y(0)}V${Y(4)}`, 'pipe'), B = R.map(([ic, tm, t, f, c], i) => { const b = s.box(84, Y(i) - 30, 310, 60, t, null, c), k = s.t(96, Y(i) + 17, '', 'lb', 'start'); const ic2 = s.icon(370, Y(i), ic, 24); if (i) s.hide(ic2); const h = s.t(344, Y(i) - 9, '', 'mono', 'end'); return { b, k, h, f, tm, c, ic2 }; }), me = s.tok('you', 40, Y(0), 'run', 20), foot = s.t(200, 434, '', 'big'); s.hide(B.slice(1).map(o => o.b));
    const go = (i, st, at = .1) => { if (i) { s.mv(me, 40, Y(i), .6, at); s.show([B[i].b, B[i].ic2], at + .3); } s.cls(B[i].b, B[i].c + ' ' + st, at + .5); s.txt(B[i].h, B[i].tm, at + .5); s.txt(B[i].k, B[i].f, at + .7); s.pop(B[i].k, at + .7, 1.05); };
    s.step('Four minutes past eight. Your phone rings: 30% of the checkouts fail. That is a number, not a reason.', null, () => { go(0, 'err'); s.txt(foot, 'how bad is it?', .4); s.w(1.2); });
    s.step('First the overview. Split the error graph by version: 1.8.1 is clean, 1.8.2 is not. It went live at 19:58.', null, () => { s.cls(B[0].b, 'pbox'); go(1, 'warn'); s.txt(foot, 'since when, and who?', .4); s.w(1.3); });
    s.step('Click a dot in the bad part. The trace shows shop-api waiting for payments, and payments waiting for a bank.', null, () => { s.cls(B[1].b, 'parkbox'); go(2, 'on'); s.txt(foot, 'where?', .4); s.w(1.3); });
    s.step('From the slow bar to its log lines. All of them name the same bank gateway: the new version uses a new address.', null, () => { s.cls(B[2].b, 'mbox'); go(3, 'on'); s.txt(foot, 'why?', .4); s.w(1.3); });
    s.step('Do not repair under stress. Go back to the old version first, watch the graph fall, and find the clean fix tomorrow.', null, () => { s.cls(B[3].b, 'chan'); go(4, 'ok'); s.cls(me, 'done', .7); s.txt(foot, 'eight minutes instead of two hours', .6); s.w(1.3); });
  }
};

SC.failure = {
  h: 396, alt: 'Tempo is down for some minutes. Alloy keeps trace batches, retries, and drops those that waited longer than five minutes',
  params: [{ k: 'm', label: 'Tempo is down, minutes', opts: [3, 10], def: 3 }],
  build(s) {
    const M = s.p.m, X = i => 24 + i * 32, lost = t => t >= 1 && t < 1 + M && 1 + M - t > 5, wait = t => t >= 1 && t < 1 + M, nLost = Array.from({ length: 12 }, (_, t) => t).filter(lost).length;
    const web = s.node(56, 50, 'shopping-cart', 'shop', 'selling', 'pbox ok', 96, 76), al = s.node(200, 50, 'inbox', 'Alloy', null, 'mbox', 96, 76), te = s.node(344, 50, 'route', 'Tempo', 'up', 'mbox ok', 96, 76), w1 = s.wire('M104 50H152'), w2 = s.wire('M248 50H296'); s.box(6, 108, 388, 82, 'waiting in Alloy’s memory', null, 'parkbox'); s.box(6, 206, 388, 70, 'arrived', null, 'donebox'); const foot = s.t(200, 380, '', 'big'), clk = s.t(382, 128, '', 'val', 'end'), lostT = s.t(16, 304, '', 'nm sm', 'start');
    const P = Array.from({ length: 12 }, (_, t) => s.tok(t, 200, 50, 'vio', 12)); s.hide(P);
    s.step('Each ball is one minute of traces. Alloy receives them from the shop and passes them on.', null, () => { s.cls(w1, 'on'); s.cls(w2, 'on'); s.fade(P[0], 1, .1, .2); s.mv(P[0], X(0), 254, .6, .3); s.cls(P[0], 'done', .9); s.txt(clk, 'minute 0'); s.w(1.1); });
    s.step(`Tempo goes down for ${M} minutes. Alloy does not give up: it keeps the balls in memory and tries again and again.`, 'exporter.otlphttp "tempo"', () => { s.cls(te, 'mbox err'); s.shake(te); s.txt(te.s, 'down'); s.cls(w2, 'bad', .1); for (let t = 1; t < 1 + M; t++) { const a = (t - 1) * .32 + .2; s.fade(P[t], 1, .1, a); s.cls(P[t], 'block', a); s.mv(P[t], X(t), 164, .3, a); s.txt(clk, 'minute ' + t, a); for (let q = 1; q < t; q++) if (t - q === 5) { s.cls(P[q], 'err', a); s.mv(P[q], X(q), 334, .4, a); s.txt(lostT, 'gave up after 5 minutes:', a); } } s.txt(foot, 'the shop notices nothing', .5); s.w(M * .32 + .7); });
    s.step(M > 5 ? 'The default is to retry a batch for five minutes. Older ones are thrown away, or the memory would fill up.' : 'Three minutes is less than the five that Alloy retries by default. So nothing has been thrown away yet.', null, () => { for (let q = 1; q < 1 + M; q++) if (lost(q)) s.pop(P[q], (q - 1) * .1); s.txt(foot, M > 5 ? `about ${nLost} minutes are gone` : 'everything is still there', .2); s.w(.9); });
    s.step('Tempo is back. What was waiting is delivered late, and new data flows as usual.', null, () => { s.cls(te, 'mbox ok'); s.txt(te.s, 'up'); s.cls(w2, 'on'); let k = 1; for (let t = 1; t < 12; t++) { if (lost(t)) continue; const a = .1 + k * .12; if (!wait(t)) s.fade(P[t], 1, .1, a); s.mv(P[t], X(t), 254, .5, a); s.cls(P[t], 'done', a + .4); k++; } s.txt(clk, 'minute 11', .5); s.txt(foot, nLost ? 'a gap in the traces, not in the sales' : 'no gap at all', .8); s.w(k * .12 + .7); });
    s.step('The golden rule: monitoring may fail, the shop may not. Never let a customer wait for telemetry.', null, () => { s.pop(web, .1, 1.08); s.txt(foot, 'telemetry is a passenger, not the driver', .1); s.w(.6); });
  }
};

/* the whole production system */
SC.design = {
  h: 640, alt: 'Production architecture: browser, CDN, API gateway, services, Alloy, Loki, Tempo, Mimir, object storage and Grafana',
  build(s) {
    const zone = (y, h, t) => s.box(4, y, 392, h, t, null, 'lane'); zone(4, 92, null); zone(106, 210, null); zone(326, 88, null); zone(424, 176, null);
    const n = (x, y, i, t, sub, c = 'pbox', w = 92, h = 70) => s.node(x, y, i, t, sub, c, w, h);
    const cdn = n(58, 50, 'cloud', 'CDN', 'the files', 'chip'), web = n(200, 50, 'smartphone', 'browser', 'with Faro', 'pbox', 104), ci = n(342, 50, 'git-branch', 'build', 'source maps', 'chip');
    const gw = n(200, 152, 'shield-check', 'gateway', 'one address', 'pbox', 108), sh = n(200, 262, 'server', 'shop-api', '3 copies', 'pbox', 108), pa = n(332, 262, 'credit-card', 'payments', '2 copies', 'pbox', 92), db = n(332, 152, 'database', 'Postgres', null, 'chip', 92, 64);
    const al = s.node(104, 370, 'inbox', 'Alloy', '2 copies', 'mbox', 150, 70), gen = s.node(294, 370, 'gauge', 'RED metrics', 'made in Tempo', 'mbox', 150, 70);
    const lo = n(66, 468, 'file-text', 'Loki', '14 days', 'chan', 108), te = n(200, 468, 'route', 'Tempo', '14 days', 'mbox', 108), mi = n(334, 468, 'chart-line', 'Mimir', '90 days', 'parkbox', 108), s3 = s.box(12, 518, 120, 36, 'S3 storage', null, 'chip', { c: 1 }), gr = s.box(142, 518, 246, 36, 'Grafana', null, 'pbox', { c: 1 }), oc = s.box(142, 560, 246, 32, 'phone of the person on call', null, 'chip', { c: 1 });
    const w = { cdn: s.wire('M104 50H148'), ci: s.wire('M342 85V101H387V321H104V335'), gw: s.wire('M200 85V117'), sh: s.wire('M200 187V227'), pa: s.wire('M254 262H286'), db: s.wire('M238 227L300 184'), tel: s.wire('M146 152H58V335'), shal: s.wire('M170 297L130 335'), paal: s.wire('M310 297L150 335') }; Object.values(w).forEach(o => s.over(o));
    const foot = s.t(200, 626, '', 'big'), on = (l, at = 0) => l.forEach(k => s.cls(w[k], 'on', at)), off = l => l.forEach(k => s.cls(w[k], ''));
    s.step('This is the whole system. A visitor opens the shop, and the CDN delivers the page with Faro already inside.', null, () => { on(['cdn']); s.flow([[104, 50], [148, 50]], 'page', 'val', .7, .1); s.cls(web, 'pbox on', .8); s.txt(foot, 'layer 1: the page', .2); s.w(1.3); });
    s.step('The visitor pays. The request passes the gateway to shop-api, then to payments and the database.', null, () => { off(['cdn']); on(['gw', 'sh', 'pa', 'db'], .1); s.flow([[200, 85], [200, 152], [200, 262], [338, 262]], 'Pay', 'val', .5, .1); s.flow([[238, 227], [310, 176]], 'save', 'val', .5, 1.5); [gw, sh, pa].forEach((o, i) => s.cls(o, 'pbox on', .5 + i * .5)); s.txt(foot, 'layer 2: the real work', .2); s.w(2.2); });
    s.step('Faro reports to the same address, under /telemetry. The gateway limits the traffic and passes it to Alloy.', null, () => { off(['gw', 'sh', 'pa', 'db']); s.cls([gw, sh, pa], 'pbox'); on(['tel']); s.cls(w.gw, 'on'); s.flow([[200, 85], [200, 152], [58, 152], [58, 340]], 'batch', 'ready', .5, .1); s.cls(al, 'mbox on', 1.6); s.txt(foot, 'no foreign address, fewer blocked reports', .3); s.w(2); });
    s.step('The services report to Alloy as well, with OpenTelemetry. The build puts source maps on its disk.', null, () => { off(['tel', 'gw']); on(['shal', 'paal'], .1); on(['ci'], .7); s.pkt([170, 297], [132, 338], 'spans', 'vio', .6, .1); s.pkt([310, 297], [160, 336], 'logs', 'ready', .6, .3); s.flow([[378, 110], [378, 321], [120, 326]], 'maps', 'done', .5, .7); s.txt(foot, 'layer 3: collect', .2); s.w(2); });
    s.step('Alloy fills three stores. Tempo makes metrics out of traces on the side. Everything old rests in object storage.', null, () => { off(['shal', 'paal', 'ci']); [[66, 'log', 'ready'], [200, 'span', 'vio'], [334, 'num', 'hot']].forEach(([x, l, c], i) => s.pkt([104, 400], [x, 440], l, c, .6, i * .25)); s.pkt([220, 440], [294, 396], 'span', 'vio', .5, 1); s.pkt([294, 400], [334, 440], 'RED', 'hot', .5, 1.6); s.cls(lo, 'chan on', .6); s.cls(te, 'mbox on', .9); s.cls(mi, 'parkbox warn', 1.1); s.cls(gen, 'mbox on', 1.5); s.cls(s3, 'chip ok', 2); s.txt(foot, 'layer 4: keep', .3); s.w(2.4); });
    s.step('Grafana reads all three. When too many checkouts fail, it rings the phone. This path is tested once a week.', null, () => { s.cls(lo, 'chan'); s.cls(te, 'mbox'); s.cls(mi, 'parkbox'); s.cls(gen, 'mbox'); s.cls(gr, 'pbox on', .2); [66, 200, 334].forEach((x, i) => s.pkt([x, 498], [265, 534], '', ['ready', 'vio', 'hot'][i], .5, .1 + i * .15)); s.cls(oc, 'chip err', 1); s.pop(oc, 1, 1.05); s.txt(foot, 'layer 5: look and wake', .3); s.w(1.5); });
    s.step('And if everything below the shop breaks? The upper half does not depend on it. The visitor still gets their tea.', null, () => { s.cls([al, gen, te], 'mbox err', .1); s.cls(lo, 'chan err', .2); s.cls(mi, 'parkbox err', .3); s.cls(gr, 'pbox err', .4); s.cls(oc, 'chip', .1); on(['gw', 'sh', 'pa', 'db'], .7); s.cls([web, gw, sh, pa], 'pbox ok', .8); s.flow([[200, 85], [200, 152], [200, 262], [338, 262]], 'Pay', 'done', .4, .8); s.txt(foot, 'blind, but still selling', .8); s.w(2.2); });
  }
};

/* Still diagrams of the Grafana guide */
DG.bigpicture = { h: 440, alt: 'Map: your app sends to Alloy, Alloy to Loki, Tempo and Mimir, Grafana reads all three',
  draw(s) {
    const row = (y, h, p, t) => { s.box(6, y, 388, h, null, null, 'lane'); s.t(16, y + 20, p, 'val', 'start'); s.t(384, y + 20, t, 'lb', 'end'); };
    row(6, 98, 'Part 2', 'your app'); s.node(110, 66, 'smartphone', 'browser', null, 'pbox', 120, 58); s.node(290, 66, 'server', 'services', null, 'pbox', 120, 58);
    row(118, 72, 'Part 3', 'collect and sort'); s.box(100, 144, 200, 36, 'Alloy', null, 'mbox', { c: 1 });
    row(204, 112, 'Part 4', 'keep it'); [['file-text', 'Loki', 'logs', 'chan', 76], ['route', 'Tempo', 'traces', 'mbox', 200], ['chart-line', 'Mimir', 'metrics', 'parkbox', 324]].forEach(([i, t, b, c, x]) => s.node(x, 270, i, t, b, c, 112, 74));
    row(330, 104, 'Part 5', 'look and wake'); s.node(120, 392, 'monitor', 'Grafana', null, 'pbox on', 150, 60); s.node(290, 392, 'bell', 'alerts', null, 'chip', 130, 60);
    ['M150 95V142', 'M250 95V142', 'M150 180L90 231', 'M200 180V231', 'M250 180L310 231', 'M100 307L112 360', 'M190 307L140 360', 'M290 307L180 360'].forEach(d => s.arrow(d, 'ar')); s.arrow('M195 392H224', 'ar on');
  } };

DG.signals = { h: 292, alt: 'Four questions and the signal that answers each of them',
  draw(s) {
    s.t(8, 20, 'your question', 'lb', 'start'); s.t(222, 20, 'signal', 'lb'); s.t(338, 20, 'lives in', 'lb'); [['Is something wrong?', 'metric', 'Mimir', 'parkbox'], ['Where is it stuck?', 'trace', 'Tempo', 'mbox'], ['What happened?', 'log', 'Loki', 'chan'], ['Which code is busy?', 'profile', 'Pyroscope', 'chip']].forEach(([q, g, l, c], i) => { const y = 54 + i * 56; s.t(8, y + 5, q, 'nm sm', 'start'); s.box(178, y - 20, 88, 40, g, null, c, { c: 1 }); s.arrow(`M156 ${y}H174`); s.arrow(`M268 ${y}H288`); s.box(292, y - 20, 100, 40, l, null, c, { c: 1 }); });
    s.t(200, 278, 'start at the top, go down only when needed', 'nm sm');
  } };

DG.cardinality = { h: 282, alt: 'Good labels with few values and bad labels with endless values',
  draw(s) {
    s.box(6, 8, 188, 232, 'good labels', null, 'donebox'); s.box(206, 8, 188, 232, 'bad labels', null, 'pbox err'); [['env', '3 values'], ['service', '20 values'], ['status', '5 values'], ['region', '4 values']].forEach(([a, b], i) => { s.t(20, 60 + i * 46, a, 'nm', 'start'); s.t(20, 77 + i * 46, b, 'lb', 'start'); s.icon(170, 62 + i * 46, 'circle-check', 20); }); [['user_id', 'one per customer'], ['session_id', 'one per visit'], ['trace_id', 'one per click'], ['full URL', 'never ends']].forEach(([a, b], i) => { s.t(220, 60 + i * 46, a, 'nm', 'start'); s.t(220, 77 + i * 46, b, 'lb', 'start'); s.icon(370, 62 + i * 46, 'circle-x', 20); });
    s.t(200, 268, 'can you list all values on one page? then it is good', 'nm sm');
  } };

DG.faro = { h: 300, alt: 'One Faro packet: meta data once on the envelope, and lists of signals inside',
  draw(s) {
    s.box(6, 8, 388, 246, 'one packet to /collect', null, 'lane'); s.box(18, 42, 168, 198, 'written once', null, 'pbox on'); [['session', 'kuNxCNJS04'], ['page', '/checkout'], ['browser', 'Chrome 159'], ['app', 'chaicart-web 1.8.2']].forEach(([a, b], i) => { s.t(30, 88 + i * 40, a, 'lb', 'start'); s.t(30, 104 + i * 40, b, 'nm sm', 'start'); });
    s.t(292, 62, 'then the lists', 'lb'); [['events', 'click, page view', 'ready'], ['measurements', 'LCP, INP, CLS', 'hot'], ['exceptions', 'with stack trace', 'err'], ['logs', 'console', 'ready'], ['traces', 'spans', 'vio']].forEach(([a, b, c], i) => { s.item('', 214, 84 + i * 34, c, 16); s.t(230, 82 + i * 34, a, 'nm sm', 'start'); s.t(230, 97 + i * 34, b, 'lb', 'start'); }); s.t(200, 286, 'the address on the envelope is never repeated', 'nm sm');
  } };

DG.sourcemaps = { h: 288, alt: 'The build sends the squeezed code to the public CDN and the source map only to Alloy',
  draw(s) {
    s.node(66, 128, 'git-branch', 'build', 'main.ts', 'pbox', 104, 80); s.node(214, 60, 'cloud', 'CDN', 'app.js', 'chip', 104, 80); s.node(214, 200, 'inbox', 'Alloy', 'app.js.map', 'mbox', 112, 80); s.node(346, 60, 'user', 'visitor', null, 'pbox', 84, 72); s.node(346, 200, 'terminal', 'you', null, 'pbox on', 84, 72);
    s.arrow('M118 112L158 78'); s.arrow('M118 146L154 184'); s.arrow('M266 60H300'); s.arrow('M270 200H300', 'ar on'); s.t(280, 126, 'public', 'lb'); s.wire('M150 134H392', 'dash'); s.t(280, 152, 'private', 'lb'); s.t(200, 278, 'the map stays on your side', 'nm sm');
  } };

DG.traceparent = { h: 300, alt: 'Same address needs no permission, another address asks first',
  draw(s) {
    const r = (y, t, a, cls) => { s.box(6, y, 388, 124, t, null, 'lane'); s.node(62, y + 76, 'smartphone', 'chaicart.in', null, 'pbox', 100, 66); s.node(330, y + 76, 'server', a, null, 'pbox', 116, 66); };
    r(6, 'one address: simple', 'chaicart.in/api'); s.arrow('M114 82H268', 'ar on'); s.t(191, 72, 'request + header', 'lb'); r(140, 'another address: permission needed', 'api.chaicart.in'); s.arrow('M114 200H268', 'ar warn'); s.t(191, 190, '1. may I?', 'lb'); s.arrow('M268 216H114', 'ar'); s.t(191, 230, '2. yes', 'lb'); s.arrow('M114 244H268', 'ar on'); s.t(191, 258, '3. request', 'lb'); s.t(200, 290, 'a gateway in front saves you the whole question', 'nm sm');
  } };

DG.sessions = { h: 268, alt: 'Random events give torn stories, whole sessions give complete ones',
  draw(s) {
    const film = (y, on) => ['open', 'cart', 'pay', 'error'].forEach((t, i) => { const k = on(i); s.box(110 + i * 70, y - 18, 64, 36, k ? t : '', null, k ? (t === 'error' ? 'pbox err' : 'pbox on') : 'chip', { c: 1, r: 6 }); });
    s.t(8, 24, 'random events: torn pages', 'nm', 'start'); [54, 96].forEach((y, r) => { s.t(100, y + 5, 'visit ' + (r + 1), 'lb', 'end'); film(y, i => (i + r * 2) % 3 === 1); });
    s.t(8, 148, 'whole sessions: complete stories', 'nm', 'start'); [178, 220].forEach((y, r) => { s.t(100, y + 5, 'visit ' + (r + 1), 'lb', 'end'); film(y, () => r === 0); }); s.t(200, 260, 'about the same amount of data, very different use', 'nm sm');
  } };

DG.alloy = { h: 288, alt: 'Without a collector every app talks to every store, with one there is a single meeting point',
  draw(s) {
    const col = (x0, t) => { s.t(x0 + 92, 20, t, 'nm'); [0, 1, 2].forEach(i => { s.tok('app', x0 + 24, 66 + i * 68, 'run', 17); s.tok(['L', 'T', 'M'][i], x0 + 160, 66 + i * 68, ['ready', 'vio', 'block'][i], 17); }); };
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) s.wire(`M49 ${66 + a * 68}L151 ${66 + b * 68}`); for (let a = 0; a < 3; a++) { s.wire(`M245 ${66 + a * 68}L290 134`, 'on'); s.wire(`M314 134L351 ${66 + a * 68}`, 'on'); }
    col(8, 'without: 9 lines'); col(208, 'with Alloy: 6'); s.tok('Alloy', 302, 134, 'vio', 22); s.wire('M200 36V232', 'dash'); s.t(200, 258, 'L = Loki, T = Tempo, M = Mimir', 'lb'); s.t(200, 280, 'change a store in one place, not in every app', 'nm sm');
  } };

DG['loki-write'] = { h: 268, alt: 'An index of every word is large, an index of labels is small',
  draw(s) {
    s.t(8, 24, 'classic log search: index every word', 'nm', 'start'); s.box(8, 38, 190, 52, 'text', null, 'chan', { c: 1 }); s.box(202, 38, 190, 52, 'index', 'fast and heavy', 'parkbox', { c: 1 }); s.t(8, 134, 'Loki: index only the labels', 'nm', 'start'); s.box(8, 148, 90, 52, 'text', 'squeezed', 'chan', { c: 1 }); s.box(102, 148, 26, 52, null, null, 'parkbox warn', { r: 6 }); s.arrow('M176 174H134'); s.t(182, 170, 'index: small', 'nm sm', 'start'); s.t(182, 187, 'so it needs good labels', 'lb', 'start'); s.t(200, 236, 'widths show the idea, they are not measured', 'lb'); s.t(200, 260, 'a trade: cheaper to keep, a bit slower to search', 'nm sm');
  } };

DG['loki-read'] = { h: 288, alt: 'Parts of a LogQL query and what each one does',
  draw(s) {
    [['{app="chaicart-web"}', 'which streams', 'uses the index', 'pbox on', 178], ['|= "502"', 'keep lines with this text', 'reads the text', 'chan', 100], ['| logfmt', 'cut the line into fields', 'only on what is left', 'mbox', 100], ['| status >= 500', 'filter on a field', 'exact and tidy', 'mbox', 150]].forEach(([q, a, b, c, w], i) => { const y = 34 + i * 60; s.box(8, y - 20, w, 40, null, null, c, { r: 8 }); s.t(18, y + 5, q, 'mono', 'start'); s.t(208, y, a, 'nm sm', 'start'); s.t(208, y + 16, b, 'lb', 'start'); if (i < 3) s.arrow(`M40 ${y + 22}V${y + 38}`); }); s.t(200, 276, 'each step gets fewer lines than the one before', 'nm sm');
  } };

DG.mimir = { h: 304, alt: 'Before, reading and writing met in the ingester, now Kafka stands between them',
  draw(s) {
    s.t(8, 22, 'classic', 'nm', 'start'); s.box(8, 48, 96, 48, 'writing', null, 'pbox', { c: 1 }); s.box(150, 36, 100, 72, 'ingester', 'does both', 'mbox err', { c: 1 }); s.box(296, 48, 96, 48, 'reading', null, 'pbox', { c: 1 }); s.arrow('M106 72H146', 'ar on'); s.arrow('M294 72H254', 'ar warn'); s.t(200, 130, 'heavy reading slows down writing', 'lb'); s.wire('M8 146H392', 'dash');
    s.t(8, 172, 'since Mimir 3: recommended', 'nm', 'start'); s.box(8, 196, 84, 48, 'writing', null, 'pbox', { c: 1 }); s.box(122, 190, 72, 60, 'Kafka', null, 'chan ok', { c: 1 }); s.box(224, 190, 84, 60, 'ingester', null, 'mbox', { c: 1 }); s.box(330, 196, 64, 48, 'read', null, 'pbox', { c: 1 }); s.arrow('M94 220H118', 'ar on'); s.arrow('M196 220H220'); s.arrow('M328 220H312', 'ar warn'); s.t(158, 272, 'safe here', 'nm sm'); s.t(200, 296, 'writing ends before reading begins', 'nm sm');
  } };

DG.vitals = { h: 276, alt: 'Three web vitals with their limits for good and poor',
  draw(s) {
    [['LCP', 'main content visible', '2.5 s', '4 s'], ['INP', 'reaction to a tap', '200 ms', '500 ms'], ['CLS', 'how much things jump', '0.1', '0.25']].forEach(([n, t, a, b], i) => { const y = 34 + i * 78; s.t(8, y - 4, n, 'nm', 'start'); s.t(54, y - 4, t, 'lb', 'start'); s.bar(8, y + 8, 126, 16, 'done'); s.bar(137, y + 8, 126, 16, 'hot'); s.bar(266, y + 8, 126, 16, 'err'); s.t(135, y + 42, a, 'mono'); s.t(264, y + 42, b, 'mono'); }); s.t(70, 248, 'good', 'lb'); s.t(200, 248, 'could be better', 'lb'); s.t(329, 248, 'poor', 'lb'); s.t(200, 270, 'measured at 75% of visits, not at the average', 'nm sm');
  } };

DG.tempo = { h: 268, alt: 'A trace as a tree of spans, each inside the one that called it',
  draw(s) {
    s.t(8, 22, 'one trace: ed4fa8…f882', 'nm', 'start'); s.t(392, 22, '1808 ms', 'val', 'end'); [['browser: POST', 8, 384, '1808', 'mbox'], ['shop-api: POST /api/checkout', 22, 370, '1804', 'mbox'], ['shop-api: call payments', 36, 356, '1803', 'mbox'], ['payments: POST /charge', 50, 342, '1802', 'pbox err']].forEach(([t, x, w, ms, c], i) => { s.box(x, 36 + i * 46, w, 38, null, null, c, { r: 6 }); s.t(x + 12, 60 + i * 46, t, 'nm sm', 'start'); s.t(x + w - 10, 60 + i * 46, ms, 'mono', 'end'); }); s.t(200, 238, 'each bar is a span: who, when, how long, called by whom', 'lb'); s.t(200, 260, 'real numbers from our test shop', 'nm sm');
  } };

DG.red = { h: 272, alt: 'Counting before sampling gives true numbers, counting after sampling does not',
  draw(s) {
    const r = (y, t, A, B, C, c, v) => { s.t(8, y, t, 'nm', 'start'); [[A, 8, 'mbox'], [B, 142, 'mbox'], [C, 276, 'mbox']].forEach(([l, x, k]) => s.box(x, y + 14, 116, 44, l, null, k, { c: 1 })); s.arrow(`M126 ${y + 36}H138`); s.arrow(`M260 ${y + 36}H272`); s.t(200, y + 80, v, c); };
    r(24, 'right order', 'all spans', 'count', 'keep 10%', 'nm sm', 'graph shows 1,000 requests: true'); s.wire('M8 122H392', 'dash'); r(148, 'wrong order', 'all spans', 'keep 10%', 'count', 'nm sm', 'graph shows 100 requests: false'); s.t(200, 262, 'first count everything, then keep a few examples', 'lb');
  } };

DG.correlation = { h: 304, alt: 'Three stores connected in a triangle by the trace id',
  draw(s) {
    s.node(200, 50, 'chart-line', 'Mimir', 'the graph', 'parkbox', 116, 80); s.node(72, 214, 'route', 'Tempo', 'the request', 'mbox', 116, 80); s.node(328, 214, 'file-text', 'Loki', 'the sentence', 'chan', 116, 80); s.arrow('M162 94L98 170', 'ar on'); s.t(100, 122, 'exemplar', 'nm sm', 'end'); s.arrow('M132 204H268', 'ar on'); s.t(200, 194, 'trace to logs', 'nm sm'); s.arrow('M268 228H132', 'ar'); s.t(200, 246, 'derived field', 'nm sm'); s.arrow('M106 170L176 94', 'ar'); s.t(168, 146, 'RED', 'nm sm', 'start'); s.t(200, 296, 'three links to click, and one that counts', 'nm sm');
  } };

DG.alerting = { h: 276, alt: 'An alarm about a cause and an alarm about what customers feel',
  draw(s) {
    s.box(6, 8, 188, 220, 'wakes you for nothing', null, 'pbox err'); s.box(206, 8, 188, 220, 'worth waking up for', null, 'donebox ok'); [['CPU at 90%', 'cpu'], ['a pod restarted', 'refresh-cw'], ['disk 70% full', 'hard-drive'], ['one single error', 'triangle-alert']].forEach(([t, i], k) => { s.icon(28, 62 + k * 42, i, 20); s.t(46, 67 + k * 42, t, 'nm sm', 'start'); }); [['5% cannot pay', 'credit-card'], ['page takes over 4 s', 'timer'], ['nobody can log in', 'lock'], ['no orders at all', 'shopping-cart']].forEach(([t, i], k) => { s.icon(228, 62 + k * 42, i, 20); s.t(246, 67 + k * 42, t, 'nm sm', 'start'); }); s.t(200, 262, 'left: put it on a dashboard. right: ring the phone', 'nm sm');
  } };

DG.incident = { h: 268, alt: 'A funnel from millions of requests to one sentence',
  draw(s) {
    [['all requests of the evening', 'millions', 384, 'pbox'], ['bad ones, since 19:58', 'Mimir', 310, 'parkbox'], ['one slow request', 'Tempo', 240, 'mbox'], ['one sentence', 'Loki', 170, 'chan on']].forEach(([a, b, w, c], i) => { const y = 10 + i * 56; s.box(200 - w / 2, y, w, 42, a, b, c, { c: 1 }); if (i < 3) s.arrow(`M200 ${y + 43}V${y + 54}`); }); s.t(200, 256, 'every tool makes the haystack smaller', 'nm sm');
  } };

DG.failure = { h: 286, alt: 'How long each place can hold data when the next one is down',
  draw(s) {
    [['smartphone', 'Faro', 'memory of the tab', 'seconds', 26, 'err'], ['inbox', 'Alloy, default', 'keeps trying', 'about 5 minutes', 80, 'hot'], ['hard-drive', 'Alloy with disk', 'write-ahead log', 'an hour or more', 150, 'ready'], ['list-ordered', 'Kafka', 'made for waiting', 'hours to days', 230, 'done']].forEach(([i, t, a, b, w, c], k) => { const y = 30 + k * 60; s.icon(24, y, i, 24); s.t(46, y - 4, t, 'nm sm', 'start'); s.t(46, y + 12, a, 'lb', 'start'); s.bar(164, y - 12, w, 14, c); s.t(164, y + 20, b, 'lb', 'start'); }); s.t(200, 276, 'how long can the next stop be down?', 'nm sm');
  } };

DG.design = { h: 330, alt: 'Three sizes of the same stack: one machine, three machines, a cluster',
  draw(s) {
    [['Start', 'one machine', ['all in one', 'Compose', 'local disk'], 'learning, small site', 'pbox on'], ['Grow', 'one of each', ['Loki × 3', 'Tempo, Mimir', 'S3 storage'], 'one product team', 'pbox'], ['Large', 'many parts', ['split roles', 'Kafka inside', 'S3 storage'], 'whole company', 'pbox']].forEach(([t, u, L, f, c], i) => { const x = 6 + i * 131; s.box(x, 8, 126, 254, t, u, c); L.forEach((l, k) => s.box(x + 8, 62 + k * 50, 110, 40, l, null, k === 2 ? 'chip' : 'mbox', { c: 1, r: 8 })); s.t(x + 63, 240, 'for', 'lb'); s.t(x + 63, 288, f, 'nm sm'); });
    [68, 199, 330].forEach(x => s.arrow(`M${x + 1} 246V270`)); s.t(200, 320, 'the browser code is the same in all three', 'nm sm');
  } };

/* Grafana guide, second round: SDKs, the pipeline station by station, rate(), AWS */
SC['sdk-family'] = {
  h: 420, alt: 'Faro packages stacked on each other: core, web-sdk, then tracing, react and replay as options',
  build(s) {
    const core = s.box(60, 282, 280, 50, 'faro-core', 'the engine', 'chip', { c: 1 }), web = s.box(60, 222, 280, 50, 'faro-web-sdk', 'ears for the browser', 'pbox', { c: 1 }), opt = [['web-tracing', 'traces', 'mbox'], ['react', 'components', 'chan'], ['replay', 'screen notes', 'parkbox']].map(([t, u, c], i) => ({ b: s.box(14 + i * 126, 150, 120, 58, t, u, c, { c: 1 }), c }));
    const app = s.box(60, 20, 280, 50, 'your page', 'chaicart.in', 'pbox', { c: 1 }), kb = s.t(200, 106, '', 'huge'), kl = s.t(200, 130, '', 'lb'), foot = s.t(200, 404, '', 'big'), rn = s.t(200, 362, 'other apps: faro-react-native, or OpenTelemetry on servers', 'lb'); s.hide([web, ...opt.map(o => o.b), rn]);
    s.step('Faro is not one big library but a small family. At the bottom is the core: it collects, bundles and sends.', null, () => { s.pop(core, .1, 1.05); s.cls(core, 'chip on', .1); s.txt(foot, 'the engine, without ears', .3); s.w(.9); });
    s.step('On top comes the web SDK. It knows browsers: errors, web vitals, clicks, page views. This is the one you install.', null, () => { s.cls(core, 'chip'); s.show(web, .1); s.pop(web, .3, 1.05); s.cls(web, 'pbox on', .2); s.count(kb, 0, 43, .8, .3, v => Math.round(v) + ' KB'); s.txt(kl, 'added to your page, compressed', .3); s.txt(foot, 'enough for day one', .5); s.w(1.3); });
    s.step('Do you want to see the way into your servers? Add web-tracing. It brings OpenTelemetry along, so it is the heaviest part.', null, () => { s.cls(web, 'pbox'); s.show(opt[0].b, .1); s.cls(opt[0].b, 'mbox on', .2); s.pop(opt[0].b, .3, 1.06); s.count(kb, 43, 103, .8, .3, v => Math.round(v) + ' KB'); s.txt(foot, 'connects browser and server', .5); s.w(1.3); });
    s.step('With React, add the react package. It catches errors in components and knows the names of your routes.', null, () => { s.cls(opt[0].b, 'mbox'); s.show(opt[1].b, .1); s.cls(opt[1].b, 'chan on', .2); s.pop(opt[1].b, .3, 1.06); s.txt(foot, '/order/:id instead of /order/8842', .5); s.w(1); });
    s.step('Replay records how the page changed, so you can watch a visit later. It is heavy too, and it needs care with privacy.', null, () => { s.cls(opt[1].b, 'chan'); s.show(opt[2].b, .1); s.cls(opt[2].b, 'parkbox warn', .2); s.pop(opt[2].b, .3, 1.06); s.txt(foot, 'only if you really need it', .5); s.w(1); });
    s.step('All of them speak the same language and send to the same address. You can start small and add a piece later.', null, () => { s.cls(opt[2].b, 'parkbox'); s.show(rn, .2); s.pkt([200, 218], [200, 76], '', 'val', .01, 0); s.cls(app, 'pbox ok', .3); s.pop(app, .3, 1.05); s.txt(foot, 'start with one, add when needed', .3); s.w(1); });
  }
};

SC['faro-api'] = {
  h: 416, alt: 'Calls of the Faro API on the left and the log line each one produces on the right',
  build(s) {
    const C = [['setUser', 'user_id=u-4821', 'val'], ['pushEvent', 'kind=event coupon_used', 'ready'], ['pushMeasurement', 'kind=measurement items=3', 'hot'], ['pushLog', 'kind=log level=info', 'ready'], ['pushError', 'exception type=handled', 'err']]; s.t(8, 20, 'you call', 'lb', 'start'); s.t(180, 20, 'Loki gets', 'lb', 'start');
    const R = C.map(([f, l, c], i) => { const y = 48 + i * 56; return { b: s.box(6, y - 20, 148, 42, f, null, 'pbox', { c: 1, r: 8 }), w: s.wire(`M154 ${y}H174`), l: s.box(174, y - 20, 220, 42, null, null, c === 'hot' ? 'parkbox' : c === 'err' ? 'pbox err' : 'chan', { r: 8 }), t: s.t(182, y + 5, l, 'mono', 'start'), c, y }; }); s.hide(R.flatMap(r => [r.l, r.t])); const foot = s.t(200, 400, '', 'big'), tag = s.t(200, 350, '', 'val');
    const go = (i, at = .1) => { const r = R[i]; s.cls(r.b, 'pbox on', at); s.pop(r.b, at, 1.05); s.cls(r.w, 'on', at + .2); s.show([r.l, r.t], at + .4); s.pop(r.t, at + .5, 1.05); s.cls(r.b, 'pbox', at + 1); s.cls(r.w, '', at + 1); };
    s.step('Faro notes a lot by itself. But only you know what matters in your shop, and for that you have a handful of calls.', null, () => { R.forEach((r, i) => s.pop(r.b, i * .15, 1.05)); s.txt(foot, 'five calls are enough', .4); s.w(1.1); });
    s.step('First say who it is. From now on this id is on every line. Use an internal number, never a name or an e-mail.', 'api.setUser', () => { go(0); s.txt(tag, 'on every line: user_id=u-4821', .8); s.txt(foot, 'who?', .3); s.w(1.3); });
    s.step('An event says: this happened. A coupon was used, a filter was changed. Give it a fixed name, and put details beside it.', "api.pushEvent('coupon_used'", () => { go(1); s.txt(foot, 'what happened?', .3); s.w(1.3); });
    s.step('A measurement is a number of your own: how many things are in the cart, how long did the map take to load?', 'api.pushMeasurement', () => { go(2); s.txt(foot, 'how much?', .3); s.w(1.3); });
    s.step('A log is a sentence for later. Use it sparingly: ten good sentences help more than a thousand.', 'api.pushLog', () => { go(3); s.txt(foot, 'in words', .3); s.w(1.3); });
    s.step('Errors that you catch yourself are invisible to Faro. Hand them over, and say which step it was.', 'api.pushError', () => { go(4); s.txt(foot, 'what went wrong, and where?', .3); s.w(1.3); });
    s.step('In Loki they are all lines of the same visit. One query for this user shows them in the right order.', null, () => { R.forEach((r, i) => { s.cls(r.w, 'on', i * .12); s.pop(r.t, i * .12, 1.04); }); s.txt(tag, '{app="chaicart-web"} |= "user_id=u-4821"', .3); s.txt(foot, 'one visitor, one story', .6); s.w(1.2); });
  }
};

SC.stations = {
  h: 440, alt: 'One error passes six stations and changes its form at each of them',
  build(s) {
    const N = [['your code', 'code'], ['Faro', 'smartphone'], ['Alloy', 'inbox'], ['Loki', 'file-text'], ['S3', 'cloud'], ['Grafana', 'monitor']], Y = i => 34 + i * 62, ln = s.wire(`M20 ${Y(0)}V${Y(5)}`, 'pipe'), B = N.map(([t, i], k) => ({ i: s.icon(52, Y(k), i, 20), t: s.t(68, Y(k) + 5, t, 'nm sm', 'start') })), me = s.tok('!', 20, Y(0), 'err', 15); s.hide(me);
    const P = s.box(142, 10, 252, 340, 'what it looks like here', null, 'pbox'), L = Array.from({ length: 10 }, (_, i) => s.t(154, 66 + i * 27, '', 'mono', 'start')), foot = s.t(200, 420, '', 'big'), sz = s.t(382, 336, '', 'val', 'end');
    const show = (k, rows, size, at = .1) => { if (k) s.mv(me, 20, Y(k), .6, at); s.pop(B[k].i, at + .5, 1.3); s.pop(B[k].t, at + .5, 1.08); L.forEach((o, i) => { s.fade(o, 0, .12, at); s.txt(o, rows[i] || '', at + .2); s.fade(o, 1, .2, at + .35 + i * .05); }); s.txt(sz, size, at + .5); };
    s.step('Let us follow one single error through the whole pipeline. It begins as a line in your code.', null, () => { s.show(me, .1); s.pop(me, .3, 1.3); show(0, ['throw new Error(', "  'Checkout failed: 502'", ');'], '1 line'); s.txt(foot, 'station 1: it happens', .4); s.w(1.4); });
    s.step('Faro catches it and makes a small package. It adds what it knows about the visit, the browser and the release.', null, () => { show(1, ['type:    Error', 'value:   Checkout failed: 502', 'frame:   app.js:30:172555', 'session: kuNxCNJS04', 'app:     chaicart-web 1.8.2', 'browser: Chrome 159'], 'JSON'); s.txt(foot, 'station 2: noted', .4); s.w(1.5); });
    s.step('Alloy unpacks it, translates the position with the source map, and sticks two labels on it.', null, () => { show(2, ['{kind="exception",', ' app="chaicart-web"}', '', 'app.js:30:172555', '   becomes', 'main.ts:18:90'], '2 labels'); s.txt(foot, 'station 3: translated and labelled', .4); s.w(1.5); });
    s.step('Loki receives one line of text. It puts it into the open chunk that has the same two labels.', null, () => { show(3, ['timestamp="2026-12-23 …"', 'kind=exception type=Error', 'value="Checkout failed: 502"', 'stacktrace="… main.ts:18:90"', 'app_version=1.8.2', 'session_id=kuNxCNJS04', '…'], '1 line'); s.txt(foot, 'station 4: filed', .4); s.w(1.5); });
    s.step('Later the chunk is squeezed and moved to S3. From now on your error is a few bytes inside a small file.', null, () => { show(4, ['bucket: chaicart-loki', '', 'fake/', ' 68487df15f9e286c/', '  1a2a383640c:1a2a384c1ce', '', '“fake” is the name Loki', 'uses without tenants'], '1.6 KB'); s.txt(foot, 'station 5: stored', .4); s.w(1.5); });
    s.step('You ask in Grafana. The way goes backwards: labels find the chunk, the text is searched, the line comes back.', null, () => { show(5, ['{app="chaicart-web",', ' kind="exception"}', '|= "502"', '', '→ Checkout failed: 502', '  at main.ts:18:90'], 'found'); s.cls(me, 'done', .6); B.forEach((b, i) => s.pop(b.i, .8 + (5 - i) * .1, 1.3)); s.txt(foot, 'station 6: read by you', .4); s.w(1.7); });
  }
};

SC.rate = {
  h: 410, alt: 'A counter that only climbs is turned into a speed by rate',
  build(s) {
    const x = t => 40 + t * 28, V = [0, 3, 6, 9, 12, 20, 28, 36, 0, 3, 6, 9, 12], y = v => 136 - v * 2.6; s.t(8, 22, 'the counter: checkouts so far', 'nm sm', 'start'); s.wire('M34 40V140H390'); const segs = [[0, 7], [8, 12]].map(([a, b]) => s.over(s.wire('M' + V.slice(a, b + 1).map((v, i) => `${x(a + i)} ${y(v)}`).join('L'), 'warn'))); segs.forEach(o => s.drawable(o, 0)); const rs = s.over(s.wire(`M${x(7.5)} 36V140`, 'bad')), rt = s.t(x(7.5) + 6, 48, 'restart', 'lb', 'start'); s.hide([rs, rt]);
    s.t(8, 190, 'rate(): checkouts per minute', 'nm sm', 'start'); s.wire('M34 206V300H390'); const D = V.map((v, i) => i === 0 ? 0 : i === 8 ? 3 : v - V[i - 1]), cols = D.map((d, i) => s.col(x(i), 300, 18, 0, d > 5 ? 'block' : 'hot')); [0, 5, 10].forEach(m => s.t(x(m), 318, m + ' min', 'lb')); const win = s.over(s.wire('M0 0H56V-104H0Z', 'on')); s.hide(win); const wl = s.t(200, 346, '', 'mono'), foot = s.t(200, 394, '', 'big');
    s.step('Most metrics are counters. A counter knows only one direction: up. Right now it says 36. Is that a lot?', null, () => { s.draw1(segs[0], 1, 1.4, .1); s.txt(foot, '“36” alone says nothing', .8); s.w(1.7); });
    s.step('What counts is how fast it climbs. rate() looks at a window and asks: how much was added here?', null, () => { s.show(win, .1); s.mv(win, x(0), 138, .01, .1); s.mv(win, x(2), 138, .9, .3); s.ht(cols[1], 21, .3, .5); s.ht(cols[2], 21, .3, .9); s.ht(cols[3], 21, .3, 1.2); s.txt(wl, 'rate(checkouts_total[2m])', .3); s.txt(foot, 'steep line = high speed', .5); s.w(1.6); });
    s.step('The window slides on. From minute 5 the line gets steeper, and the speed jumps up. Now you can see the rush.', null, () => { s.mv(win, x(5), 138, 1.2, .1); [4, 5, 6, 7].forEach((i, k) => s.ht(cols[i], D[i] * 7 > 80 ? 80 : D[i] * 7, .3, .3 + k * .25)); s.txt(foot, 'from a mountain to a pulse', .6); s.w(1.6); });
    s.step('The service restarts, and the counter falls to zero. rate() knows this trick and does not show a crash.', null, () => { s.fade(win, 0, .2); s.show([rs, rt], .1); s.draw1(segs[1], 1, .8, .3); [8, 9, 10, 11, 12].forEach((i, k) => s.ht(cols[i], D[i] * 7, .3, .4 + k * .15)); s.txt(foot, 'a restart is not a drop in sales', .6); s.w(1.5); });
    s.step('Divide two speeds and you get a share: failed per minute, divided by all per minute. That is your error rate.', null, () => { s.txt(wl, 'rate(failed[5m]) / rate(all[5m])', .2); s.pop(wl, .3, 1.05); s.txt(foot, 'first rate, then sum, then divide', .3); s.w(.9); });
    s.step('Choose a window at least four times as long as the pause between two measurements. Otherwise the graph gets holes.', null, () => { s.txt(wl, 'measured every 60 s → at least [4m]', .2); s.pop(wl, .3, 1.05); s.txt(foot, 'too short: holes. too long: sleepy', .3); s.w(.9); });
  }
};

SC['aws-map'] = {
  h: 620, alt: 'The Grafana stack on AWS: CloudFront, load balancer, EKS with the shop and the stack, RDS, and S3 buckets',
  build(s) {
    s.box(4, 88, 392, 316, 'VPC', null, 'lane'); const n = (x, y, i, t, u, c = 'pbox', w = 112, h = 68) => s.node(x, y, i, t, u, c, w, h);
    const u = n(66, 44, 'user', 'visitor', null, 'chip', 104), cf = n(200, 44, 'cloud', 'CloudFront', 'page from S3', 'pbox', 124), se = n(336, 44, 'key-round', 'IAM roles', 'no keys', 'chip', 112), lb = n(110, 154, 'split', 'ALB', '/api and /telemetry', 'pbox', 150), rds = n(318, 154, 'database', 'RDS', 'Postgres', 'chip', 124);
    s.box(12, 204, 376, 190, 'EKS', null, 'pbox'); const sh = n(82, 268, 'server', 'shop', '3 pods', 'pbox', 112, 70), al = n(82, 346, 'inbox', 'Alloy', '2 pods', 'mbox', 112, 70), st = [['Loki', 'chan'], ['Tempo', 'mbox'], ['Mimir', 'parkbox']].map(([t, c], i) => ({ b: s.box(172, 232 + i * 52, 100, 44, t, null, c, { c: 1 }), c, y: 254 + i * 52 })), gf = n(330, 306, 'monitor', 'Grafana', null, 'pbox', 96, 70);
    const s3 = ['chunks', 'traces', 'blocks'].map((t, i) => s.box(12 + i * 128, 452, 120, 48, t, 'S3 bucket', 'chip', { c: 1 })), cw = s.box(12, 526, 184, 44, 'CloudWatch', 'AWS’s own data', 'pbox', { c: 1 }), fh = s.box(204, 526, 184, 44, 'Firehose', null, 'pbox', { c: 1 }), foot = s.t(200, 604, '', 'big');
    const w = { a: s.wire('M118 44H138'), b: s.wire('M66 78V120'), c: s.wire('M82 188V233'), d: s.wire('M138 270H156V200H318V188'), e: s.wire('M44 188V197H19V346H26'), s1: s.wire('M138 346H164V254H172'), s2: s.wire('M164 306H172'), s3: s.wire('M164 346V358H172'), g: s.wire('M272 306H282'), o: s.wire('M222 380V452'), o1: s.wire('M222 424H72V452'), o2: s.wire('M222 424H328V452') }; Object.values(w).forEach(k => s.over(k)); const on = (l, at = 0) => l.forEach(k => s.cls(w[k], 'on', at)), off = l => l.forEach(k => s.cls(w[k], ''));
    s.step('Now the same system at Amazon. Nothing about the idea changes. Every box just gets a real address.', null, () => { [cf, lb, rds].forEach((o, i) => s.pop(o, i * .2, 1.05)); s.txt(foot, 'same design, real addresses', .3); s.w(1); });
    s.step('The page is files, so it lies in S3, and CloudFront delivers it from a place near the visitor.', null, () => { on(['a'], .1); s.pkt([138, 44], [118, 44], '', 'val', .5, .1); s.cls(cf, 'pbox on', .1); s.txt(foot, 'the page: CloudFront', .3); s.w(.9); });
    s.step('Orders go to the load balancer, ALB. It leads /api to the shop and /telemetry to Alloy, both under one address.', null, () => { off(['a']); s.cls(cf, 'pbox'); on(['b'], .1); s.cls(lb, 'pbox on', .4); on(['c', 'd'], .6); s.flow([[82, 188], [82, 262]], 'pay', 'val', .5, .6); on(['e'], 1.2); s.flow([[44, 190], [44, 197], [19, 197], [19, 346], [60, 346]], '', 'ready', .3, 1.2); s.cls(sh, 'pbox on', 1.1); s.cls(al, 'mbox on', 1.8); s.txt(foot, 'one door, two ways', .6); s.w(2.7); });
    s.step('The stack runs in the same Kubernetes service, EKS, but on machines of its own. Alloy fills the three stores.', null, () => { off(['b', 'c', 'd', 'e']); s.cls(lb, 'pbox'); s.cls(sh, 'pbox'); on(['s1', 's2', 's3'], .1); st.forEach((o, i) => { s.pkt([140, 346], [186, o.y], '', ['ready', 'vio', 'hot'][i], .5, .2 + i * .25); s.cls(o.b, o.c + ' on', .7 + i * .25); }); s.txt(foot, 'separate machines for shop and stack', .4); s.w(1.6); });
    s.step('The stores keep only fresh data on small disks. Everything else goes into three S3 buckets, cheap and safe.', null, () => { off(['s1', 's2', 's3']); s.cls(al, 'mbox'); on(['o', 'o1', 'o2'], .1); st.forEach(o => s.cls(o.b, o.c)); [72, 200, 328].forEach((x, i) => { s.flow([[222, 384], [222, 424], [x, 424], [x, 448]], '', ['ready', 'vio', 'hot'][i], .3, .1 + i * .15); s.cls(s3[i], 'chip ok', 1.1 + i * .15); }); s.cls(se, 'chip on', .6); s.txt(foot, 'access by role, not by password', .8); s.w(1.7); });
    s.step('And AWS’s own data? Load balancer and database report to CloudWatch. From there it comes to us through two doors.', null, () => { off(['o', 'o1', 'o2']); s.cls(se, 'chip'); s.cls(lb, 'pbox warn', .1); s.cls(rds, 'chip on', .1); s.cls(cw, 'pbox on', .5); s.cls(fh, 'pbox on', .9); s.txt(foot, 'next animation: the two doors', .6); s.w(1.3); });
    s.step('Grafana asks the stores as before. For you as a user nothing has changed at all.', null, () => { s.cls([lb, cw, fh], 'pbox'); s.cls(rds, 'chip'); on(['g'], .1); s.cls(gf, 'pbox on', .2); st.forEach((o, i) => s.cls(o.b, o.c + ' ok', .3 + i * .15)); s.txt(foot, 'the ground is new, the house is the same', .4); s.w(1.1); });
  }
};

SC['aws-doors'] = {
  h: 420, alt: 'AWS numbers are fetched by Alloy, AWS logs are pushed through Firehose',
  build(s) {
    const src = [['split', 'ALB'], ['database', 'RDS'], ['zap', 'Lambda']].map(([i, t], k) => s.node(66 + k * 134, 44, i, t, null, 'chip', 112, 62)), cw = s.box(6, 104, 388, 74, 'CloudWatch', null, 'pbox'), m = s.box(20, 134, 170, 34, 'numbers', null, 'parkbox', { c: 1, r: 8 }), l = s.box(210, 134, 170, 34, 'logs', null, 'chan', { c: 1, r: 8 });
    const fh = s.node(295, 230, 'route', 'Firehose', null, 'pbox', 120, 60), al = s.box(6, 290, 388, 56, 'Alloy', null, 'mbox'), d1 = s.box(60, 300, 100, 36, 'door 1', null, 'parkbox', { c: 1, r: 8 }), d2 = s.box(245, 300, 100, 36, 'door 2', null, 'chan', { c: 1, r: 8 }), w1 = s.wire('M110 290V168'), w2 = s.wire('M295 168V200'), w3 = s.wire('M295 260V290'), foot = s.t(200, 402, '', 'big'), tm = s.t(120, 240, '', 'val', 'start'), ws = src.map((_, k) => s.wire(`M${66 + k * 134} 75V104`));
    s.step('You cannot install Alloy on a load balancer or a managed database. AWS runs them, and they report to CloudWatch.', null, () => { src.forEach((o, i) => { s.cls(o, 'chip on', i * .15); s.cls(ws[i], 'on', .2 + i * .15); s.pkt([66 + i * 134, 78], [66 + i * 134, 120], '', i === 1 ? 'ready' : 'hot', .4, .3 + i * .15); }); s.cls(cw, 'pbox on', .8); s.txt(foot, 'AWS writes its own diary', .4); s.w(1.3); });
    s.step('Door one is for numbers, and here Alloy goes to fetch them. Every five minutes it asks: how many 5xx errors were there?', 'prometheus.exporter.cloudwatch', () => { src.forEach((o, i) => { s.cls(o, 'chip'); s.cls(ws[i], ''); }); s.cls(cw, 'pbox'); s.cls(w1, 'on', .1); s.cls(d1, 'parkbox warn', .1); s.pkt([110, 300], [110, 160], '?', 'val', .6, .1); s.cls(m, 'parkbox warn', .7); s.pkt([110, 160], [110, 300], '7', 'hot', .6, .8); s.txt(tm, 'every 5 min', .3); s.txt(foot, 'numbers: we fetch them', .4); s.w(1.6); });
    s.step('Each question costs a little money. So name exactly what you need, instead of taking everything there is.', 'metric {', () => { [0, .25, .5, .75].forEach(t => s.pkt([110, 300], [110, 160], '₹', 'err', .4, t)); s.cls(m, 'parkbox err', .5); s.txt(foot, 'five good metrics, not five hundred', .5); s.w(1.4); });
    s.step('Door two is for logs, and here AWS delivers. CloudWatch passes every line to Firehose, and Firehose brings it to Alloy.', 'loki.source.awsfirehose', () => { s.cls(w1, ''); s.cls(m, 'parkbox'); s.cls(d1, 'parkbox'); s.cls(l, 'chan on', .1); s.cls(w2, 'on', .2); s.cls(w3, 'on', .6); [0, .3, .6].forEach(t => s.flow([[295, 160], [295, 230], [295, 312]], 'line', 'ready', .5, .1 + t)); s.cls(fh, 'pbox on', .6); s.cls(d2, 'chan on', 1.1); s.txt(foot, 'logs: they are brought to us', .4); s.w(2); });
    s.step('Alloy turns the name of the log group into a label. After that a slow database query is a line like any other.', '__aws_cw_log_group', () => { s.cls([w2, w3], ''); s.cls(fh, 'pbox'); s.cls(l, 'chan'); s.txt(d2.t, 'log_group', .2); s.pop(d2, .3, 1.1); s.cls(d2, 'chan ok', .3); s.cls(al, 'mbox ok', .5); s.txt(foot, 'AWS data next to your own', .5); s.w(1); });
  }
};

SC['aws-iam'] = {
  h: 420, alt: 'A pod exchanges its identity for a short-lived key and opens one S3 bucket with it',
  build(s) {
    const pod = s.node(64, 176, 'file-text', 'Loki pod', 'account: loki', 'chan', 116, 84), eks = s.node(200, 60, 'shield-check', 'EKS', 'checks the pod', 'pbox', 128, 80), b1 = s.node(336, 132, 'boxes', 'chaicart-loki', null, 'chip', 116, 66), b2 = s.node(336, 224, 'boxes', 'other bucket', null, 'chip', 116, 66), w1 = s.wire('M100 134L148 90'), w2 = s.wire('M122 166L278 136'), w3 = s.wire('M122 186L278 220'); const key = s.item('key', 200, 60, 'val', 50), t = s.t(72, 240, '', 'val'); s.hide(key);
    const bad = s.box(6, 284, 388, 68, 'the old way', null, 'pbox'), bt = s.hide(s.t(20, 332, 'aws_secret_access_key = "wJalr…"', 'mono', 'start')), foot = s.t(200, 402, '', 'big');
    s.step('Loki wants to write into S3. The old way was a password in the file. It never expires, and sooner or later it is in Git.', null, () => { s.show(bt, .2); s.cls(bad, 'pbox err', .2); s.shake(bad, .4); s.txt(foot, 'a key under the doormat', .4); s.w(1); });
    s.step('The better way is an identity card. The pod says who it is: I am the service account called loki.', null, () => { s.fade([bad, bt], .25, .3); s.cls(bad, 'pbox'); s.cls(w1, 'on', .2); s.cls(pod, 'chan on', .1); s.pkt([100, 134], [160, 84], 'I am loki', 'ready', .7, .2); s.cls(eks, 'pbox on', .9); s.txt(foot, 'show your card', .4); s.w(1.3); });
    s.step('AWS checks the card and hands out a key that works only for a short time. The program renews it by itself.', null, () => { s.show(key, .1); s.mv(key, 64, 116, .7, .2); s.txt(t, 'expires by itself', .9); s.cls(eks, 'pbox ok', .3); s.txt(foot, 'a day pass, not a master key', .6); s.w(1.2); });
    s.step('With this key the pod can open exactly one bucket. The role says so, in four lines.', null, () => { s.cls(w1, ''); s.cls(w2, 'on', .1); s.pkt([122, 166], [276, 136], 'chunk', 'ready', .7, .2); s.cls(b1, 'chip ok', .9); s.pop(b1, .9, 1.05); s.txt(foot, 'list, read, write, delete: here only', .5); s.w(1.3); });
    s.step('If someone breaks into this pod, the other buckets stay closed, and the stolen key soon stops working.', null, () => { s.cls(w2, ''); s.cls(w3, 'bad', .1); s.pkt([122, 186], [270, 218], 'chunk?', 'err', .6, .1); s.cls(b2, 'chip err', .7); s.shake(b2, .8); s.txt(foot, 'small damage, short damage', .6); s.w(1.3); });
  }
};

/* Still diagrams for the second round */
DG['sdk-family'] = { h: 292, alt: 'Which package for which app',
  draw(s) {
    s.t(8, 20, 'what do you have?', 'lb', 'start'); s.t(392, 20, 'what do you install?', 'lb', 'end'); [['globe', 'any website', 'faro-web-sdk', 'pbox on'], ['atom', 'a React app', '+ faro-react', 'chan'], ['smartphone', 'React Native', 'faro-react-native', 'chan'], ['server', 'Node, Java, Python, Go', 'OpenTelemetry', 'mbox'], ['lock', 'code you can’t edit', 'Beyla', 'chip']].forEach(([i, a, b, c], k) => { const y = 50 + k * 46; s.icon(22, y, i, 22); s.t(42, y + 5, a, 'nm sm', 'start'); s.arrow(`M204 ${y}H226`); s.box(232, y - 18, 160, 36, b, null, c, { c: 1, r: 8 }); }); s.t(200, 284, 'browser: Faro. servers: OpenTelemetry', 'nm sm');
  } };
DG['faro-api'] = { h: 256, alt: 'What Faro records by itself and what you add',
  draw(s) {
    s.box(6, 8, 188, 208, 'Faro does this', null, 'pbox'); s.box(206, 8, 188, 208, 'only you know this', null, 'pbox on'); ['uncaught errors', 'page views', 'web vitals', 'clicks in anger', 'requests'].forEach((t, i) => { s.icon(26, 58 + i * 31, 'circle-check', 18); s.t(42, 63 + i * 31, t, 'nm sm', 'start'); }); ['who the visitor is', 'coupon was used', 'cart is worth ₹240', 'payment opened', 'an error you handled'].forEach((t, i) => { s.icon(226, 58 + i * 31, 'message-square', 18); s.t(242, 63 + i * 31, t, 'nm sm', 'start'); }); s.t(200, 246, 'technology on the left, your business on the right', 'nm sm');
  } };
DG.stations = { h: 262, alt: 'Each station adds something to the error',
  draw(s) {
    [['code', 'the message', 'chip'], ['Faro', '+ who, where, which browser', 'pbox'], ['Alloy', '+ real line, labels', 'mbox'], ['Loki', '+ a fixed place', 'chan'], ['Grafana', '+ links to trace and graph', 'pbox on']].forEach(([a, b, c], i) => { const y = 8 + i * 45, w = 236 + i * 37; s.box(8, y, w, 38, null, null, c, { r: 8 }); s.t(20, y + 24, a, 'nm sm', 'start'); s.t(82, y + 24, b, 'lb', 'start'); }); s.t(200, 252, 'nothing is lost on the way, and each stop adds a little', 'nm sm');
  } };
DG.rate = { h: 250, alt: 'Three kinds of metrics and the function that fits',
  draw(s) {
    [['counter', 'only goes up', 'rate(x[5m])', 'how fast?', 'M20 0L60 -14L100 -34'], ['gauge', 'goes up and down', 'x', 'how much now?', 'M20 -10L45 -30L70 -8L100 -26'], ['histogram', 'values in buckets', 'histogram_quantile', 'how slow for 95%?', 'M20 0V-14H45V-34H72V-10H100V0']].forEach(([a, b, f, q, p], i) => { const y = 14 + i * 70; s.box(8, y, 384, 60, null, null, 'parkbox'); s.t(20, y + 26, a, 'nm', 'start'); s.t(20, y + 44, b, 'lb', 'start'); const g = s.over(s.wire(p, 'warn')); g.v.x = 118; g.v.y = y + 48; s.t(236, y + 26, f, 'mono', 'start'); s.t(236, y + 44, q, 'lb', 'start'); }); s.t(200, 242, 'first ask: which kind of metric is it?', 'nm sm');
  } };
DG['aws-map'] = { h: 300, alt: 'Three places to run on AWS and how Alloy gets there',
  draw(s) {
    [['EKS', 'Kubernetes', 'one Alloy per machine', 'plus two in the middle', 'boxes', 'pbox on'], ['ECS / Fargate', 'containers', 'Alloy next to the app', 'in the same task', 'box', 'pbox'], ['Lambda', 'single functions', 'OpenTelemetry layer', 'sends to Alloy', 'zap', 'pbox']].forEach(([a, b, c, d, i, k], n) => { const y = 8 + n * 88; s.box(8, y, 150, 78, null, null, k); s.icon(32, y + 28, i, 24); s.t(52, y + 26, a, 'nm sm', 'start'); s.t(52, y + 43, b, 'lb', 'start'); s.arrow(`M160 ${y + 39}H188`); s.box(194, y, 198, 78, c, d, 'mbox', { c: 1 }); }); s.t(200, 290, 'the stores do not care where the data comes from', 'nm sm');
  } };
DG['aws-doors'] = { h: 268, alt: 'Fetching and delivering compared',
  draw(s) {
    [['door 1: fetch', ['Alloy asks', 'a few minutes late', 'paid per question', 'for numbers'], 8, 'parkbox'], ['door 2: deliver', ['AWS sends', 'about a minute late', 'paid per gigabyte', 'for logs'], 206, 'chan']].forEach(([t, L, x, c]) => { s.box(x, 8, 186, 206, t, null, c); L.forEach((l, i) => { s.icon(x + 22, 60 + i * 38, [x > 100 ? 'route' : 'search', 'clock', 'coins', 'inbox'][i], 20); s.t(x + 42, 65 + i * 38, l, 'nm sm', 'start'); }); }); s.t(200, 246, 'same source, two ways: choose by the kind of data', 'nm sm');
  } };
DG['aws-iam'] = { h: 262, alt: 'A long-lived key compared with a role',
  draw(s) {
    [['key in a file', ['works for ever', 'easy to copy', 'used by whom?', 'renewed by hand'], 8, 'pbox err', 'circle-x'], ['role for the pod', ['expires soon', 'never written down', 'every use is logged', 'renews itself'], 206, 'donebox ok', 'circle-check']].forEach(([t, L, x, c, ic]) => { s.box(x, 8, 186, 206, t, null, c); L.forEach((l, i) => { s.icon(x + 20, 62 + i * 38, ic, 18); s.t(x + 36, 67 + i * 38, l, 'nm sm', 'start'); }); }); s.t(200, 246, 'if you can write it down, someone can lose it', 'nm sm');
  } };

/* ---------- page ---------- */
document.querySelectorAll('.dia').forEach(el => { const d = DG[el.dataset.dia]; if (!d) return el.remove(); el.s = new Scene({ h: d.h, alt: d.alt, build: d.draw }); el.append(el.s.svg); el.s.draw(0); });
document.querySelectorAll('.player').forEach(el => { const d = SC[el.dataset.scene]; if (d) el.p = new Player(el, d); else el.remove(); });
const away = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && e.target.p.playing) e.target.p.pause(); }), { threshold: 0 });
document.querySelectorAll('.player').forEach(el => away.observe(el));
[...seen].forEach(markSeen); if (!seen.size) document.querySelectorAll('.prog').forEach(p => p.textContent = `0 of ${document.querySelectorAll('#side a[data-t]').length} watched`);
const dlg = document.getElementById('menu');
document.getElementById('open').addEventListener('click', () => dlg.showModal());
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('a,.x')) dlg.close(); });
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { document.querySelectorAll('#side a[aria-current],#menu a[aria-current]').forEach(a => a.removeAttribute('aria-current')); document.querySelectorAll(`nav a[href="#${e.target.id}"]`).forEach(a => { a.setAttribute('aria-current', 'true'); const s = a.closest('#side'); if (s && s.offsetParent !== null) { const r = a.getBoundingClientRect(), q = s.getBoundingClientRect(); if (r.top < q.top + 40 || r.bottom > q.bottom - 40) s.scrollTop += r.top - q.top - q.height / 2; } }); } }), { rootMargin: '-20% 0px -70% 0px' });
document.querySelectorAll('.topic').forEach(s => spy.observe(s));
document.addEventListener('click', async e => {
  const b = e.target.closest('.cp'); if (!b) return;
  try { await navigator.clipboard.writeText([...b.closest('.code').querySelectorAll('.ln')].map(l => l.textContent.trimEnd()).join('\n')); b.textContent = 'Copied'; } catch { b.textContent = 'Select and copy'; }
  setTimeout(() => b.textContent = 'Copy', 1600);
});
if (!reduce && !location.hash) setTimeout(() => { const h = document.querySelector('.hero .player').p; if (!current) h.play(); }, 700);

}
