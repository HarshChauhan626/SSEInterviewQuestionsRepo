{
const GUIDE = {"key":"guide-go-concurrency"};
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
/* ---------- scenes: machine and scheduler ---------- */

const G = (s, n, x, y, c = 'ready', r) => s.tok('G' + n, x, y, c, r);

/* Hero: a small discrete-event simulation of the Go scheduler */
SC.playground = {
  h: 384, alt: 'Goroutines moving from a run queue onto Ps, parking for I/O and finishing',
  params: [{ k: 'g', label: 'Goroutines', opts: [5, 10, 20], def: 20 }, { k: 'p', label: 'Cores (GOMAXPROCS)', opts: [1, 2, 4], def: 4 }],
  build(s) {
    const { g: N, p: P } = s.p, r = 13, qx = i => 27 + (i % 10) * 38.4, qy = i => 35 + Math.floor(i / 10) * 29;
    s.box(6, 6, 388, 88, 'Ready to run'); const nq = s.t(384, 26, '0', 'val', 'end');
    const gap = 8, w = (388 - gap * (P - 1)) / P, ps = [];
    for (let i = 0; i < P; i++) {
      const x = 6 + i * (w + gap), b = s.box(x, 104, w, 112, 'P' + i, null, 'pbox');
      s.t(x + w - 10, 124, 'M' + i, 'lb', 'end');
      const cx = x + w / 2; s.slots(cx, 156, 1, 0, 36, 36, 'round');
      const bar = s.bar(x + 12, 182, 0, 6, 'run', w - 24);
      s.t(cx, 206, 'core ' + i, 'lb'); ps.push({ b, cx, bar, w: w - 24 });
    }
    s.box(6, 226, 388, 54, 'Parked, waiting on I/O', null, 'parkbox'); const nw = s.t(384, 246, '0', 'val', 'end');
    s.box(6, 290, 388, 88, 'Finished', null, 'donebox'); const nd = s.t(384, 310, '0', 'val', 'end');
    const gs = Array.from({ length: N }, (_, i) => G(s, i + 1, 200, 156, 'ready', r)); s.hide(gs);
    let ready = [], parked = [], done = 0;
    const count = at => { s.txt(nq, ready.length, at); s.txt(nw, parked.length, at); s.txt(nd, done, at); };
    s.step(`\`go fetch(i)\` runs ${N} times. ${N} goroutines now exist, and each one lands in a queue, ready to run. No new threads yet.`, 'go fetch(i)', () => {
      gs.forEach((g, i) => { s.fade(g, 1, .2, i * .05); s.mv(g, qx(i), qy(i) + 12, .5, i * .05); ready.push(i); s.txt(nq, i + 1, i * .05 + .3); });
      s.w(N * .05 + .6);
    });
    let end = 0;
    s.step(`${P === 1 ? 'One P means one goroutine runs' : P + ' Ps means at most ' + P + ' goroutines run'} at any instant. When one waits for the network it parks (orange) and its core picks up another straight away.`, 'go fetch(i)', () => {
      const ev = [], push = (t, f) => { ev.push({ t, f }); ev.sort((a, b) => a.t - b.t); }, idle = [...ps], sl = .62;
      const plan = gs.map((_, i) => i % 4 === 3 ? [1] : [1, 1.1 + (i * 7 % 5) * .25, 1]);
      const relayout = t => ready.forEach((g, k) => s.mv(gs[g], qx(k), qy(k) + 12, .25, t));
      const relayP = t => parked.forEach((g, k) => s.mv(gs[g], 27 + k * (parked.length > 10 ? 360 / parked.length : 36), 265, .25, t));
      const pump = t => {
        while (idle.length && ready.length) {
          idle.sort((a, b) => a.cx - b.cx); const p = idle.shift(), g = ready.shift(), o = gs[g];
          s.mv(o, p.cx, 156, .22, t); s.cls(o, 'run', t + .15); s.cls(p.b, 'pbox on', t + .1);
          s.wd(p.bar, 0, .01, t); s.wd(p.bar, p.w, sl, t + .2);
          push(t + .22 + sl, u => {
            plan[g].shift(); s.wd(p.bar, 0, .05, u); s.cls(p.b, 'pbox', u); idle.push(p);
            if (plan[g].length) { const io = plan[g].shift(); parked.push(g); s.cls(o, 'block', u); relayP(u); push(u + io, z => { parked.splice(parked.indexOf(g), 1); ready.push(g); s.cls(o, 'ready', z); relayP(z); relayout(z); count(z); pump(z); }); }
            else { s.cls(o, 'done', u); s.mv(o, qx(done), qy(done) + 296, .4, u); done++; }
            count(u); pump(u); end = Math.max(end, u);
          });
        }
        relayout(t); count(t);
      };
      pump(0); while (ev.length) { const e = ev.shift(); e.f(e.t); }
      s.w(end + .5);
    });
    s.step(`All ${N} done on ${P} thread${P > 1 ? 's' : ''} running Go code. Try ${P === 1 ? '4 cores' : '1 core'} with the same goroutines and compare how long the queue takes to drain.`, null, () => { s.pop(nd); s.w(.4); });
  }
};

SC.cores = {
  h: 330, alt: 'One core interleaving three tasks compared with three cores running them in parallel',
  build(s) {
    const col = { A: 'run', B: 'ready', C: 'vio' }, lane = (y, n) => { s.box(8, y, 64, 36, n, null, 'chip', { c: 1, r: 8 }); s.box(80, y, 312, 36, null, null, 'lane', { r: 8 }); };
    s.t(8, 18, 'One core', 'nm', 'start'); lane(28, 'core 0');
    s.t(8, 116, 'Three cores', 'nm', 'start');[126, 170, 214].forEach((y, i) => lane(y, 'core ' + i));
    const blk = (k, x, y, w, at, d) => { const b = s.bar(x, y + 5, 0, 26, col[k]); s.wd(b, w, d, at); const t = s.t(x + w / 2, y + 23, k, 'dark'); s.hide(t); s.show(t, at + d * .6, .15); };
    const note = s.t(392, 86, '', 'lb', 'end'), note2 = s.t(392, 272, '', 'lb', 'end');
    const cur = s.t(200, 312, '', 'big');
    s.step('Three tasks, one core. The core runs a slice of A, then B, then C, then A again. All three make progress: that is **concurrency**.'.replace(/\*\*/g, ''), 'go task(name)', () => {
      s.txt(cur, 'Taking turns');
      for (let i = 0; i < 9; i++) blk('ABC'[i % 3], 82 + i * 34.2, 28, 32, i * .34, .3); s.w(3.2);
    });
    s.step('Freeze any moment and only one task is actually running. The core just switches fast enough to look simultaneous.', null, () => { s.txt(note, '9 time units'); s.pop(note); s.w(.6); });
    s.step('Three cores: A, B and C run at the same instant. That is parallelism. Same amount of work, a third of the time.', 'GOMAXPROCS', () => {
      s.txt(cur, 'Truly at the same time');
      'ABC'.split('').forEach((k, i) => blk(k, 82, 126 + i * 44, 100, 0, 1.02)); s.w(1.1); s.txt(note2, '3 time units'); s.pop(note2); s.w(.4);
    });
    s.step('Your code stays the same in both cases. You write concurrent goroutines, and the number of cores decides how much runs in parallel.', 'always concurrent', () => { s.txt(cur, 'Same code, different hardware'); s.w(.4); });
  }
};

/* One scene builder for both kinds of context switch, so they can be compared */
const switchScene = go => ({
  h: 372, alt: go ? 'A goroutine switch saves three registers without entering the kernel' : 'An OS thread switch goes through the kernel',
  build(s) {
    const [n1, n2] = go ? ['G1', 'G2'] : ['T1', 'T2'], regs = go ? ['PC', 'SP', 'BP'] : ['PC', 'SP', 'AX…'];
    const v1 = ['0x4a1', '0xc10', go ? '0xc48' : '42'], v2 = ['0x7f3', '0xe80', go ? '0xec8' : '7'];
    s.box(8, 8, 384, 96, go ? 'Thread M0, on core 0 the whole time' : 'Core 0', null, 'chip');
    const who = s.tok(n1, 366, 32, 'run');
    const cells = regs.map((r, i) => { const b = s.box(20 + i * 122, 54, 116, 40, null, null, 'cell', { r: 8 }); s.t(-48, 5, r, 'lb', 'start', b.g); b.val = s.t(48, 5, v1[i], 'mono', 'end', b.g); return b; });
    const band = s.box(8, 114, 384, 34, go ? 'Kernel: not involved' : 'User mode', null, 'band', { c: 1, r: 8 });
    const save = [[n1, 8], [n2, 206]].map(([n, x], k) => {
      const b = s.box(x, 160, 186, 158, null, null, 'save'); s.t(x + 12, 182, go ? `${n} struct, in your heap` : `${n} record, in the kernel`, 'nm sm', 'start');
      const st = s.t(x + 12, 202, k ? (go ? 'runnable' : 'ready, off core') : 'running', 'lb', 'start');
      const v = regs.map((r, i) => { const y = 222 + i * 32; s.t(x + 12, y + 5, r, 'lb', 'start'); return s.t(x + 174, y + 5, k ? v2[i] : '–', 'mono', 'end'); });
      return { b, st, v, x };
    });
    const foot = s.t(200, 348, '', 'big');
    const copy = (from, to, vals, set, cls) => vals.forEach((v, i) => { s.pkt(from(i), to(i), v, cls, .6, i * .18); s.txt(set[i], v, i * .18 + .6); });
    const up = i => [100 + i * 122, 74], dn = k => i => [save[k].x + 140, 222 + i * 32];
    if (go) {
      s.step('M0 is running G1. The registers hold where G1 is in its code (PC) and where its stack is (SP).', 'x := 21', () => { s.pop(who); s.w(.6); });
      s.step('G1 receives from an empty channel. It cannot continue, so the runtime parks it. This is a plain function call inside your program.', '<-ch', () => { s.txt(save[0].st, 'waiting'); s.cls(who, 'block'); s.pop(who); s.w(.6); });
      s.step('Save three values into the G1 struct: program counter, stack pointer, base pointer. The rest already sits on G1’s stack.', null, () => { copy(up, dn(0), v1, save[0].v, 'hot'); s.w(1.2); });
      s.step('The scheduler picks the next goroutine from the local run queue: G2. Load its three values.', null, () => { s.txt(save[1].st, 'running', .2); copy(dn(1), up, v2, cells.map(c => c.val), 'val'); s.w(1.2); s.txt(who, 'G2'); s.cls(who, 'run'); s.pop(who); s.w(.4); });
      s.step('G2 is running. The thread never slept and the kernel never knew. One switch measured about 180 ns, wake-up through a channel included.', 'ch <- 21', () => { s.txt(foot, 'about 180 ns'); s.pop(foot); s.cls(band, 'band ok'); s.w(.5); });
    } else {
      s.step('Thread T1 is running. Its whole position lives in the core’s registers: next instruction (PC), stack (SP) and working values.', null, () => { s.pop(who); s.w(.6); });
      s.step('A hardware timer fires, or T1 makes a blocking call. The CPU jumps into the kernel.', null, () => { s.txt(band.t, 'Kernel mode'); s.cls(band, 'band on'); s.pop(band, 0, 1.05); s.cls(who, 'block', .2); s.w(.7); });
      s.step('The kernel saves every register of T1 to memory, vector registers included, so T1 can continue later as if nothing happened.', null, () => { copy(up, dn(0), v1, save[0].v, 'hot'); s.txt(save[0].st, 'ready, off core', .6); s.w(1.2); });
      s.step('The kernel scheduler chooses T2 and loads its saved registers into the core.', null, () => { copy(dn(1), up, v2, cells.map(c => c.val), 'val'); s.txt(save[1].st, 'running', .8); s.w(1.2); s.txt(who, 'T2'); s.cls(who, 'run'); s.pop(who); s.w(.3); });
      s.step('Back to user mode. T2 continues from its exact old spot, but the caches still hold T1’s data, so it starts slowly.', null, () => { s.txt(band.t, 'User mode'); s.cls(band, 'band'); s.txt(foot, 'roughly 1 to 5 µs, then cold caches'); s.pop(foot); s.w(.5); });
    }
  }
});
SC.oswitch = switchScene(false);
SC.gswitch = switchScene(true);

SC.stack = {
  h: 350, alt: 'A goroutine stack doubling by copying into a larger block',
  build(s) {
    s.t(56, 20, 'OS thread', 'nm'); s.box(12, 32, 88, 268, null, null, 'ghost'); const used = s.bar(18, 38, 76, 14, 'mut'); s.t(56, 160, '8 MB', 'big'); s.t(56, 180, 'reserved', 'lb'); s.t(56, 197, 'up front', 'lb'); s.t(56, 320, 'fixed limit', 'lb');
    s.t(256, 20, 'Goroutine stack', 'nm');
    const A = s.box(126, 32, 104, 116, null, null, 'save'), At = s.t(178, 168, '2 KB', 'big');
    const B = s.box(260, 32, 120, 228, null, null, 'save'), Bt = s.t(320, 282, '4 KB', 'big'); s.hide([B, Bt]);
    const fr = ['main', 'depth', 'depth'].map((n, i) => { const o = s.item(n, 178, 50 + i * 34, 'val', 88); s.hide(o); return o; });
    const more = [3, 4, 5].map(i => { const o = s.item('depth', 320, 50 + i * 34, 'val', 100); s.hide(o); return o; });
    const foot = s.t(256, 324, '', 'lb big2');
    s.step('A new goroutine starts with a 2 KB stack. An OS thread typically reserves 8 MB of address space on Linux.', 'starts at 2 KB', () => { s.pop(At); s.w(.6); });
    s.step('Each function call pushes a frame. The recursion fills the small stack quickly.', 'return depth', () => { fr.forEach((f, i) => { s.fade(f, 1, .15, i * .35); s.pop(f, i * .35, 1.1); }); s.w(1.3); });
    s.step('The next call does not fit. Most functions begin with a tiny check for this, and here it fails.', 'var pad', () => { s.cls(A, 'save err'); s.shake(A); s.txt(foot, 'not enough stack'); s.w(.7); });
    s.step('The runtime allocates a block twice as big, copies every frame over and fixes the pointers into the stack.', null, () => { s.show([B, Bt]); s.txt(foot, 'copying'); fr.forEach((f, i) => s.mv(f, 320, 50 + i * 34, .6, .4 + i * .2)); s.w(1.6); });
    s.step('The old block is freed and the call continues. Doubling repeats as needed (8 KB, 16 KB…) up to a 1 GB limit on 64-bit.', 'return depth', () => { s.fade([A, At], .15); more.forEach((f, i) => { s.fade(f, 1, .15, .2 + i * .25); }); s.txt(foot, 'grows only when needed', .2); s.w(1.1); });
    s.step('So memory follows real use. Parking 100,000 goroutines measured about 2.7 KB each, roughly 270 MB in total.', null, () => { s.txt(foot, '100,000 goroutines ≈ 270 MB'); s.pop(foot); s.w(.5); });
  }
};

/* shared parts for the G-M-P scenes */
const procBox = (s, i, x, y, w = 188) => {
  const b = s.box(x, y, w, 84, 'P' + i, null, 'pbox'); s.t(x + w - 10, y + 20, 'local queue', 'lb', 'end');
  s.slots(x + 26, y + 56, 4, 45, 34, 34, 'round'); b.q = k => [x + 26 + k * 45, y + 56]; return b;
};
const mBox = (s, i, x, y, w = 188) => { const b = s.box(x, y, w, 46, 'M' + i, 'thread', 'mbox', { r: 23 }); b.t.v.x = -w / 2 + 20; b.s.v.x = -w / 2 + 20; b.t.v.y = -2; b.s.v.y = 13; const sl = s.slots(x + w - 26, y + 23, 1, 0, 34, 34, 'round')[0]; b.run = [x + w - 26, y + 23]; return b; };

SC.gmp = {
  h: 356, alt: 'Goroutines in local queues of Ps, executed by Ms on CPU cores',
  build(s) {
    s.box(8, 6, 384, 48, 'Global queue', null, 'lane'); const gq = i => [150 + i * 36, 30];
    const x = [8, 204], P = x.map((v, i) => procBox(s, i, v, 72)), M = x.map((v, i) => mBox(s, i, v, 188)), C = x.map((v, i) => s.box(v, 270, 188, 40, 'core ' + i, null, 'chip', { c: 1, r: 8 }));
    const w1 = x.map(v => s.wire(`M${v + 94} 156V188`)), w2 = x.map(v => s.wire(`M${v + 94} 234V270`));
    const main = s.tok('main', ...M[0].run, 'run', 16); s.fade([P[1], M[1], C[1], w1[1], w2[1]], .35, .01);
    const g = [1, 2, 3].map(i => { const o = G(s, i, ...M[0].run); s.hide(o); return o; });
    const foot = s.t(200, 338, '', 'big');
    s.step('G is a goroutine, M is an OS thread, P is a permit to run Go code plus a queue. An M must hold a P to run a G.', 'func main', () => { [P[0], M[0], C[0]].forEach((b, i) => s.pop(b, i * .4, 1.05)); s.txt(foot, 'G + M + P'); s.w(1.4); });
    s.step('Each `wg.Go` creates a G in P0’s own queue. No lock is needed there, which is why starting one costs well under a microsecond.', 'wg.Go', () => {
      g.forEach((o, i) => { s.fade(o, 1, .1, i * .5); s.mv(o, ...P[0].q(i), .45, i * .5); }); s.txt(foot, 'three new goroutines queued'); s.w(1.6);
    });
    s.step('There is work and an idle P, so the runtime wakes another thread. M1 takes P1 and grabs G1.', null, () => {
      s.fade([P[1], M[1], C[1], w1[1], w2[1]], 1, .3); s.pop(M[1], .1, 1.05); s.mv(g[0], ...M[1].run, .7, .5); s.cls(g[0], 'run', 1.1); s.txt(foot, 'two goroutines in parallel', 1); s.w(1.4);
    });
    s.step('`main` waits for the group and parks. M0 is free, so it takes the newest one first: G3 sits in P0’s "run next" slot. Then G2.', 'wg.Wait', () => {
      s.cls(main, 'block'); s.mv(main, 200, 30, .5); s.txt(foot, 'main is parked'); s.mv(g[2], ...M[0].run, .5, .5); s.cls(g[2], 'run', .8);
      s.cls(g[0], 'done', 1.3); s.fade(g[0], 0, .4, 1.4); s.cls(g[2], 'done', 1.7); s.fade(g[2], 0, .4, 1.8); s.mv(g[1], ...M[0].run, .5, 2.1); s.cls(g[1], 'run', 2.4); s.w(2.8);
    });
    s.step('The last G calls Done, which makes `main` runnable again. That is why the program usually prints 3 first.', 'hello from', () => {
      s.cls(g[1], 'done'); s.fade(g[1], 0, .4, .2); s.cls(main, 'ready', .3); s.mv(main, ...M[0].run, .6, .5); s.cls(main, 'run', 1); s.txt(foot, 'main continues', .9); s.w(1.3);
    });
    s.step('A local queue holds 256 goroutines. When it is full, half of it moves to the global queue, where any P can pick it up.', null, () => {
      const many = [0, 1, 2, 3].map(i => { const o = s.tok('', ...P[0].q(i), 'ready'); s.hide(o); s.fade(o, 1, .15, i * .08); return o; });
      many.slice(0, 2).forEach((o, i) => s.mv(o, ...gq(i), .7, .8 + i * .15)); s.txt(foot, 'overflow: half goes global', .8); s.w(1.8);
    });
  }
};

SC.states = {
  h: 300, alt: 'State diagram: runnable, running, waiting, dead',
  build(s) {
    const n = { R: s.box(8, 34, 132, 62, 'Runnable', 'in a queue', 'st ready', { c: 1 }), X: s.box(260, 34, 132, 62, 'Running', 'on a thread', 'st run', { c: 1 }), W: s.box(260, 200, 132, 62, 'Waiting', 'parked', 'st block', { c: 1 }), D: s.box(8, 200, 132, 62, 'Dead', 'struct reused', 'st done', { c: 1 }) };
    const W = { sch: s.wire('M140 54H256', 'ar'), pre: s.wire('M260 78H144', 'ar'), blk: s.wire('M340 96V196', 'ar'), rdy: s.wire('M262 206L132 100', 'ar'), ret: s.wire('M276 98L142 206', 'ar') };
    s.t(200, 46, 'scheduled', 'lb'); s.t(200, 96, 'preempted', 'lb'); s.t(348, 152, 'blocks', 'lb', 'start'); s.t(160, 145, 'woken', 'lb', 'end'); s.t(178, 192, 'returns', 'lb', 'start');
    const g = G(s, 1, 74, 14, 'ready'); s.hide(g);
    const hot = (w, at) => { s.cls(w, 'ar on', at); s.cls(w, 'ar', at + 1.1); };
    const go = (pts, st, w, at = 0) => { hot(w, at); s.via(g, pts, .7 / pts.length, at); s.cls(g, st, at + .5); s.pop(g, at + .7); };
    s.step('`go func()` creates the goroutine. It is runnable: able to run, but standing in a queue.', 'go func()', () => { s.fade(g, 1, .2); s.mv(g, 118, 34, .5); s.pop(n.R, .3, 1.06); s.w(.9); });
    s.step('A P picks it up. Running: a thread is now executing its code.', 'x := 21', () => { go([[274, 34]], 'run', W.sch); s.pop(n.X, .7, 1.06); s.w(1.1); });
    s.step('It receives from an empty channel and parks. Waiting goroutines sit in the channel’s wait list, use no CPU and are in no run queue.', '<-ch', () => { go([[340, 200]], 'block', W.blk); s.pop(n.W, .7, 1.06); s.w(1.1); });
    s.step('`main` sends the value. That marks our goroutine runnable. It does not run yet: it goes back in line first.', 'ch <- 21', () => { go([[118, 96]], 'ready', W.rdy); s.w(1.1); });
    s.step('Scheduled again. It may also be preempted after about 10 ms, which sends it back to runnable without waiting for anything.', 'x + y', () => { go([[274, 34]], 'run', W.sch); go([[118, 84]], 'ready', W.pre, 1.3); go([[274, 34]], 'run', W.sch, 2.6); s.w(3.6); });
    s.step('The function returns. The goroutine is dead, and Go keeps its struct on a free list for the next `go` statement.', 'returns: dead', () => { go([[118, 202]], 'done', W.ret); s.pop(n.D, .7, 1.06); s.w(1.1); });
  }
};

SC.steal = {
  h: 330, alt: 'An idle P steals half of the goroutines from a busy P',
  build(s) {
    const gl = s.box(8, 6, 384, 40, 'Global queue', null, 'lane'); const ge = s.t(380, 31, 'empty', 'lb', 'end');
    const col = [8, 204].map((x, i) => { const b = s.box(x, 60, 188, 150, 'P' + i, null, 'pbox'); s.t(x + 178, 80, 'local queue', 'lb', 'end'); s.slots(x + 34, 114, 4, 40, 34, 34, 'round'); s.slots(x + 34, 156, 4, 40, 34, 34, 'round'); b.q = k => [x + 34 + (k % 4) * 40, 114 + Math.floor(k / 4) * 42]; return b; });
    const M = [8, 204].map((x, i) => mBox(s, i, x, 226)); [102, 298].forEach(x => s.wire(`M${x} 210V226`));
    const r0 = G(s, 1, ...M[0].run, 'run'), r1 = G(s, 2, ...M[1].run, 'run'), q = [3, 4, 5, 6, 7, 8].map((n, i) => G(s, n, ...col[0].q(i)));
    const foot = s.t(200, 304, '', 'big');
    s.step('P0 is busy with six more waiting. P1 is about to finish its last goroutine.', null, () => { s.txt(foot, 'unbalanced'); q.forEach((o, i) => s.pop(o, i * .08, 1.1)); s.w(.9); });
    s.step('G2 finishes and P1’s queue is empty. Its thread starts spinning, which means actively looking for work.', null, () => { s.cls(r1, 'done'); s.fade(r1, 0, .4, .2); s.cls(col[1], 'pbox warn', .5); s.txt(foot, 'M1 is spinning', .5); s.w(1); });
    s.step('It checks its local queue, then the global queue, then the network poller. Nothing anywhere.', null, () => { s.pop(col[1], 0, 1.04); s.cls(gl, 'lane warn', .6); s.pop(gl, .6, 1.03); s.pop(ge, .6); s.cls(gl, 'lane', 1.4); s.w(1.6); });
    s.step('So it steals. It visits the other Ps in random order and takes half of the first queue it finds: three of six.', null, () => {
      q.slice(0, 3).forEach((o, i) => { s.pop(o, i * .1); s.mv(o, ...col[1].q(i), .8, .4 + i * .18); }); q.slice(3).forEach((o, i) => s.mv(o, ...col[0].q(i), .4, 1.3)); s.txt(foot, 'half the queue moves', .5); s.w(1.9);
    });
    s.step('P1 runs one right away and keeps the rest. Both cores are busy again without a central lock deciding everything.', null, () => { s.cls(col[1], 'pbox'); s.mv(q[2], ...M[1].run, .5); s.cls(q[2], 'run', .35); s.txt(foot, 'balanced', .4); s.pop(foot, .4); s.w(.9); });
  }
};

SC.syscall = {
  h: 350, alt: 'A thread blocked in a system call loses its P to another thread',
  build(s) {
    const P = procBox(s, 0, 106, 58), M0 = mBox(s, 0, 8, 172), M1 = mBox(s, 1, 204, 172); s.fade(M1, .35, .01);
    const wa = s.wire('M150 142L102 172', 'on'), wb = s.wire('M250 142L298 172'); s.hide(wb);
    const K = s.box(8, 250, 384, 48, 'Kernel', null, 'band'); const kt = s.t(380, 279, '', 'lb', 'end');
    const sys = s.item('sysmon', 60, 30, 'val', 74), foot = s.t(200, 330, '', 'big');
    s.t(384, 34, 'one P, so one runner at a time', 'lb', 'end');
    const g1 = G(s, 1, ...M0.run, 'run'), q = [2, 3].map((n, i) => G(s, n, ...P.q(i)));
    s.step('M0 holds P0 and runs G1. G2 and G3 wait in the queue.', 'go func()', () => { s.pop(g1); s.w(.6); });
    s.step('G1 reads a file. That is a blocking system call, so the whole thread M0 is now stuck inside the kernel, and P0 with it.', 'os.ReadFile', () => { s.cls(g1, 'block'); s.cls(M0, 'mbox warn'); s.cls(K, 'band on', .2); s.txt(kt, 'reading from disk', .2); s.txt(foot, 'P0 is stuck too'); s.w(.9); });
    s.step('`sysmon`, a runtime thread that needs no P, notices the call has lasted more than one of its checks (20 µs at the least).', null, () => { s.pop(sys); s.pkt([60, 30], [150, 90], '?', 'hot', .6, .3); s.pop(P, .9, 1.04); s.w(1.3); });
    s.step('It takes P0 away from M0 and hands it to another thread. M1 comes from the idle list, or is created if there is none.', null, () => { s.fade(wa, 0, .3); s.fade(M1, 1, .3, .2); s.show(wb, .5); s.cls(wb, 'on', .5); s.pop(M1, .5, 1.05); s.txt(foot, 'P0 handed to M1', .5); s.w(1); });
    s.step('G2 and G3 run on M1. The slow disk no longer holds anyone else up.', null, () => {
      s.mv(q[0], ...M1.run, .5); s.cls(q[0], 'run', .3); s.mv(q[1], ...P.q(0), .4, .4); s.cls(q[0], 'done', 1.3); s.fade(q[0], 0, .3, 1.4); s.mv(q[1], ...M1.run, .5, 1.6); s.cls(q[1], 'run', 1.9); s.txt(foot, 'work continues'); s.w(2.2);
    });
    s.step('The read returns, but M0 has no P now. G1 becomes runnable and queues up, and M0 goes to sleep as a spare thread.', 'handle(data)', () => { s.cls(K, 'band'); s.txt(kt, 'done'); s.cls(g1, 'ready', .2); s.mv(g1, ...P.q(0), .7, .3); s.cls(M0, 'mbox', .3); s.fade(M0, .35, .4, .9); s.txt(foot, 'G1 waits for its turn', .6); s.w(1.4); });
  }
};

SC.netpoll = {
  h: 336, alt: 'A network read parks the goroutine in the poller while the thread keeps working',
  build(s) {
    const P = procBox(s, 0, 8, 10), M = mBox(s, 0, 8, 118); s.wire('M102 94V118', 'on');
    const N = s.box(226, 10, 166, 154, 'Network poller', 'epoll on Linux', 'parkbox'), nq = i => [256 + i * 36, 100];
    const K = s.box(8, 190, 384, 84, 'Sockets', null, 'band'); const so = [0, 1, 2].map(i => s.box(24 + i * 122, 222, 108, 40, 'conn ' + (i + 1), null, 'cell', { c: 1, r: 8 }));
    const g = [1, 2, 3].map((n, i) => G(s, n, ...(i ? P.q(i - 1) : M.run), i ? 'ready' : 'run')), foot = s.t(200, 312, '', 'big');
    s.step('Three goroutines each serve one connection. One thread runs them all.', 'for {', () => { g.forEach((o, i) => s.pop(o, i * .15)); s.w(.8); });
    s.step('G1 calls `conn.Read`. No data yet. Go’s sockets are non-blocking underneath, so the kernel says "nothing yet" at once.', 'conn.Read', () => { s.pkt(M.run, [78, 242], 'read?', 'val', .6); s.pkt([78, 242], M.run, 'nothing', 'hot', .6, .8); s.w(1.6); });
    s.step('G1 is parked in the network poller. The thread M0 is not blocked and picks up G2 immediately.', 'only the', () => { s.cls(g[0], 'block'); s.mv(g[0], ...nq(0), .7); s.mv(g[1], ...M.run, .5, .4); s.cls(g[1], 'run', .7); s.mv(g[2], ...P.q(0), .4, .4); s.txt(foot, 'goroutine waits, thread works', .5); s.w(1.3); });
    s.step('G2 and G3 read as well, and they park too. Thousands of idle connections would look just like this: parked, using no thread.', 'conn.Read', () => { s.cls(g[1], 'block', .1); s.mv(g[1], ...nq(1), .6, .1); s.mv(g[2], ...M.run, .5, .5); s.cls(g[2], 'run', .8); s.cls(g[2], 'block', 1.4); s.mv(g[2], ...nq(2), .6, 1.4); s.txt(foot, 'all parked, zero threads blocked', 1.6); s.w(2.2); });
    s.step('Data arrives on conn 2. The scheduler asks the poller which sockets are ready and gets G2 back.', null, () => { s.cls(so[1], 'cell on'); s.pop(so[1]); s.pkt([200, 242], [292, 120], 'data', 'val', .6, .3); s.cls(g[1], 'ready', 1); s.mv(g[1], ...P.q(0), .7, 1); s.txt(foot, 'G2 is runnable', 1.1); s.w(1.8); });
    s.step('G2 continues on the next line as if `Read` had simply blocked. Simple code, event-loop efficiency.', 'handle(buf', () => { s.mv(g[1], ...M.run, .5); s.cls(g[1], 'run', .3); s.txt(foot, 'G2 has its data'); s.w(.8); });
  }
};

SC.preempt = {
  h: 316, alt: 'sysmon interrupts a goroutine that has run for ten milliseconds',
  build(s) {
    s.box(8, 6, 384, 48, 'Global queue', null, 'lane'); const P = procBox(s, 0, 8, 70), M = mBox(s, 0, 8, 178); s.wire('M102 154V178', 'on');
    const sys = s.box(226, 70, 166, 84, 'sysmon', 'watches every P', 'mbox'), bar = s.bar(238, 128, 0, 8, 'hot', 142);
    s.t(226, 200, 'time on CPU', 'lb', 'start'); const tm = s.t(392, 200, '0 ms', 'val', 'end');
    const hog = s.tok('loop', ...M.run, 'run', 16), main = s.tok('main', ...P.q(0), 'ready', 16), foot = s.t(200, 284, '', 'big');
    const clock = (d, a = 0) => { s.wd(bar, 142, d, a); for (let i = 0; i <= 10; i++) s.txt(tm, i + ' ms', a + d * i / 10); };
    s.step('One P. A goroutine enters an endless loop with no function calls. `main` is ready but has no way in.', 'for {', () => { s.pop(hog); s.pop(main, .2); s.w(.8); });
    s.step('`sysmon` keeps an eye on how long each P has stayed on the same goroutine.', 'for {', () => { clock(1.8); s.txt(foot, 'loop is hogging the core', .5); s.w(1.9); });
    s.step('At 10 ms it sends the thread a signal (SIGURG). The signal handler interrupts the loop, even in the middle of it.', null, () => { s.cls(sys, 'mbox warn'); s.pkt([300, 154], [M.run[0] + 18, M.run[1]], 'SIGURG', 'hot', .6); s.shake(hog, .6); s.cls(hog, 'block', .6); s.txt(foot, 'interrupted', .7); s.w(1.1); });
    s.step('The loop’s registers are saved and it goes to the back of the global queue, still runnable.', null, () => { s.cls(hog, 'ready'); s.mv(hog, 160, 30, .7); s.wd(bar, 0, .2); s.txt(tm, '0 ms'); s.cls(sys, 'mbox', .2); s.txt(foot, 'back in line'); s.w(.9); });
    s.step('`main` gets its turn and prints. Before Go 1.14 this program could hang forever, because switches happened only at function calls.', 'still gets', () => { s.mv(main, ...M.run, .5); s.cls(main, 'run', .3); s.txt(foot, 'main runs', .3); s.pop(foot, .3); s.w(.9); });
  }
};

/* ---------- scenes: channels and sync ---------- */
SC.unbuffered = {
  h: 262, alt: 'Sender and receiver meeting at an unbuffered channel',
  build(s) {
    s.wire('M70 110H330', 'pipe'); const ch = s.box(140, 78, 120, 64, 'ch', 'no buffer', 'chan', { c: 1 });
    s.t(56, 60, 'sender', 'lb'); s.t(344, 60, 'receiver', 'lb');
    const a = s.tok('G1', 56, 110, 'run', 20), b = s.tok('main', 344, 110, 'run', 20), sa = s.t(56, 156, 'running', 'mono'), sb = s.t(344, 156, 'running', 'mono'), foot = s.t(200, 226, '', 'big');
    s.step('An unbuffered channel stores nothing. It is a meeting point: a value passes only when both sides are present.', 'make(chan int)', () => { s.pop(ch, 0, 1.08); s.w(.6); });
    s.step('G1 reaches the send first. Nobody is receiving, so G1 parks right there, holding its 42.', 'ch <- 42', () => { const v = s.item('42', 56, 110, 'val', 30); s.hide(v); s.fade(v, 1, .15); s.mv(v, 118, 110, .5); s.fade(v, 0, .01, 6); s.cls(a, 'block', .4); s.txt(sa, 'waiting', .4); s.txt(foot, 'G1 waits', .4); s.w(.9); s.v = v; });
    s.step('`main` arrives at the receive. A sender is already waiting, so the value is copied straight from one stack to the other.', 'v := <-ch', () => { s.v.tr.o.pop(); s.pop(ch, .1, 1.08); s.mv(s.v, 312, 110, .7, .1); s.fade(s.v, 0, .15, .85); s.pop(b, .85); s.txt(foot, '42 handed over', .6); s.w(1.1); });
    s.step('The handover makes G1 runnable again. After this line both know the other one got there: a send is also a synchronisation.', '"sent"', () => { s.cls(a, 'ready'); s.txt(sa, 'runnable'); s.cls(a, 'run', .8); s.txt(sa, 'running', .8); s.w(1); });
    s.step('The other order works the same way. If the receiver comes first, it is the one that parks until a sender shows up.', 'v := <-ch', () => {
      s.cls(b, 'block'); s.txt(sb, 'waiting'); s.txt(foot, 'receiver waits'); s.pkt([88, 110], [312, 110], '7', 'val', .8, 1); s.cls(b, 'run', 1.9); s.txt(sb, 'running', 1.9); s.txt(foot, 'and gets its value', 1.9); s.w(2.1);
    });
  }
};

SC.buffered = {
  h: 262, alt: 'A buffered channel with three slots filling, blocking and draining',
  build(s) {
    s.wire('M70 100H330', 'pipe'); s.box(118, 66, 164, 68, null, null, 'chan'); const sx = i => 248 - i * 48; s.slots(sx(2), 100, 3, 48, 38, 38);
    s.t(200, 54, 'make(chan int, 3)', 'mono'); const a = s.tok('G1', 52, 100, 'run', 20), b = s.tok('main', 348, 100, 'idle', 20);
    const sa = s.t(52, 146, 'running', 'mono'), sb = s.t(348, 146, 'busy', 'mono'), len = s.t(200, 158, 'len 0 of 3', 'lb'), foot = s.t(200, 226, '', 'big');
    const it = [1, 2, 3, 4, 5].map(n => { const o = s.item(n, 52, 100, 'val', 30); s.hide(o); return o; });
    const put = (i, slot, at) => { s.fade(it[i], 1, .1, at); s.mv(it[i], sx(slot), 100, .5, at); }, get = (i, at) => { s.mv(it[i], 322, 100, .45, at); s.fade(it[i], 0, .12, at + .42); };
    s.step('The channel has room for three values. While there is space, the sender drops a value and carries on without waiting.', 'ch <- i', () => { [0, 1, 2].forEach(i => { put(i, i, i * .5); s.txt(len, `len ${i + 1} of 3`, i * .5 + .5); }); s.w(1.6); });
    s.step('The buffer is full. The fourth send has nowhere to go, so G1 parks in the channel’s send queue.', 'ch <- i', () => { s.fade(it[3], 1, .1); s.mv(it[3], 92, 100, .4); s.cls(a, 'block', .3); s.txt(sa, 'waiting', .3); s.txt(foot, 'full: sender blocks', .3); s.shake(it[3], .5); s.w(1); });
    s.step('`main` receives 1. The waiting 4 slides into the free slot and G1 wakes up. This slowdown is called backpressure.', 'range ch', () => {
      s.cls(b, 'run'); s.txt(sb, 'running'); get(0, .1); [1, 2].forEach((i, k) => s.mv(it[i], sx(k), 100, .4, .4)); s.mv(it[3], sx(2), 100, .5, .6); s.cls(a, 'run', 1); s.txt(sa, 'running', 1); s.txt(foot, 'one out, one in', .6); s.w(1.3);
    });
    s.step('Producer and consumer now flow. 5 goes in as soon as 2 leaves.', 'range ch', () => { get(1, 0); [2, 3].forEach((i, k) => s.mv(it[i], sx(k), 100, .4, .3)); put(4, 2, .5); s.txt(foot, 'steady flow', .5); s.w(1.2); });
    s.step('G1 closes the channel. Closing means "no more values", and what is already buffered can still be read.', 'close(ch)', () => { s.cls(a, 'done'); s.txt(sa, 'done'); s.txt(foot, 'closed, 3 values left'); [2, 3, 4].forEach((i, k) => s.pop(it[i], k * .1)); s.w(.8); });
    s.step('`range` drains the rest and then ends by itself. Without the close, it would wait here forever.', 'range ch', () => { [2, 3, 4].forEach((i, k) => { get(i, k * .55); s.txt(len, `len ${2 - k} of 3`, k * .55 + .3); }); s.txt(foot, 'loop ends', 1.8); s.cls(b, 'done', 1.8); s.txt(sb, 'done', 1.8); s.w(2); });
  }
};

SC.select = {
  h: 316, alt: 'select waiting on several channels at once',
  build(s) {
    const nm = ['orders', 'emails', 'timeout'], y = i => 46 + i * 78, w = nm.map((n, i) => s.wire(`M150 ${y(i)}C220 ${y(i)} 230 124 296 124`)), ch = nm.map((n, i) => s.box(10, y(i) - 24, 140, 48, n, null, 'chan', { c: 1 }));
    const sel = s.box(296, 78, 96, 92, null, null, 'mbox'); s.t(344, 100, 'select', 'mono'); const g = s.tok('main', 344, 136, 'run', 19); const foot = s.t(200, 286, '', 'big');
    const fire = (i, v, at = 0) => { s.pop(ch[i], at, 1.07); s.cls(ch[i], 'chan on', at); s.cls(w[i], 'on', at); s.pkt([140, y(i)], [306, 124], v, 'val', .7, at + .2); s.cls(g, 'run', at + .9); s.cls(ch[i], 'chan', at + 1.2); s.cls(w[i], '', at + 1.2); };
    s.step('`select` looks at all its cases at once. Which channel can go ahead right now?', 'select {', () => { ch.forEach((c, i) => s.pop(c, i * .2, 1.05)); s.w(.9); });
    s.step('None is ready. The goroutine puts itself in the wait list of every channel at the same time, then parks.', 'select {', () => { s.cls(g, 'block', .4); w.forEach(k => s.cls(k, 'warn', .3)); s.txt(foot, 'waiting on all three', .4); s.w(.9); });
    s.step('An email arrives first. That one case runs, and the goroutine is removed from the other lists.', 'case e := <-emails', () => { [0, 2].forEach(i => s.cls(w[i], '', .3)); fire(1, 'hi'); s.txt(foot, 'emails wins', .9); s.w(1.3); });
    s.step('If two are ready together, `select` picks one at random. This stops a busy channel from starving a quiet one.', ['case o := <-orders', 'case e := <-emails'], () => { [0, 1].forEach(i => { s.cls(ch[i], 'chan on'); s.pop(ch[i], 0, 1.07); }); s.cls(ch[1], 'chan', .8); fire(0, '#81', .9); s.txt(foot, 'random choice', .9); s.w(2.3); });
    s.step('A timer is just another channel. If two quiet seconds pass, the timeout case runs. This is how Go does timeouts.', 'time.After', () => { s.cls(g, 'block'); const b = s.bar(24, y(2) + 14, 112, 4, 'hot'); s.hide(b); s.fade(b, 1, .1); s.wd(b, 0, 1.5, .1); s.fade(b, 0, .1, 1.6); fire(2, 'time', 1.6); s.txt(foot, 'gave up after 2s', 2.4); s.w(2.9); });
    s.step('Add a `default` case and `select` never waits at all: if nothing is ready, default runs. Useful for "try, else skip".', null, () => { s.txt(foot, 'default = do not wait'); s.pop(foot); s.w(.5); });
  }
};

const twoG = (s, label, val) => {
  const m = s.box(130, 8, 140, 66, null, null, 'chan'); s.t(200, 28, label, 'lb'); const v = s.t(200, 58, val, 'huge');
  const mk1 = (n, x) => { const b = s.box(x, 116, 180, 112, null, null, 'save'); const t = G(s, n, x + 26, 142, 'run'); s.t(x + 50, 139, 'own register', 'lb', 'start'); const r = s.t(x + 90, 188, '–', 'huge'), a = s.t(x + 90, 214, '', 'mono'); return { b, t, r, a, x: x + 90 }; };
  return { m, v, A: mk1(1, 8), B: mk1(2, 212), foot: s.t(200, 268, '', 'big') };
};

SC.race = {
  h: 290, alt: 'Two goroutines both read 5, both write 6, and one increment is lost',
  build(s) {
    const { m, v, A, B, foot } = twoG(s, 'count in memory', '5');
    const load = (q, x, at = 0) => { s.pkt([200, 52], [q.x, 176], x, 'val', .6, at); s.txt(q.r, x, at + .6); s.txt(q.a, 'load', at); }, add = (q, x, at = 0) => { s.txt(q.r, x, at + .1); s.pop(q.r, at + .1); s.txt(q.a, 'add 1', at); }, store = (q, x, at = 0) => { s.pkt([q.x, 176], [200, 52], x, 'hot', .6, at); s.txt(v, x, at + .6); s.pop(v, at + .6); s.txt(q.a, 'store', at); };
    s.step('`count++` looks like one action. The CPU does three: load the value, add one, store it back.', 'count++', () => { s.pop(v); s.w(.6); });
    s.step('G1 loads 5 into its register.', 'count++', () => { load(A, '5'); s.w(.9); });
    s.step('Before G1 stores anything, G2 on another core loads too. It also sees 5.', 'count++', () => { load(B, '5'); s.txt(foot, 'both hold 5', .7); s.w(1); });
    s.step('Both add one in their own register. Both now hold 6.', 'count++', () => { add(A, '6'); add(B, '6', .3); s.txt(foot, 'both hold 6', .4); s.w(.8); });
    s.step('G1 stores 6. Then G2 stores 6 over it.', 'count++', () => { store(A, '6'); store(B, '6', .9); s.txt(foot, 'G2 overwrites G1', 1.4); s.w(1.8); });
    s.step('Two increments, but count went from 5 to 6. One update vanished. Three test runs with 1000 goroutines gave 997, 912 and 997.', '997, 912', () => { s.cls(m, 'chan err'); s.shake(m); s.txt(foot, 'expected 7, got 6'); s.pop(foot); s.w(.7); });
  }
};

SC.mutex = {
  h: 320, alt: 'Goroutines taking turns in a critical section guarded by a mutex',
  build(s) {
    const R = s.box(118, 44, 164, 116, null, null, 'room'); s.t(200, 34, 'critical section', 'lb'); const v = s.t(200, 146, 'n = 5', 'mono');
    const L = s.box(160, 170, 80, 36, 'unlocked', null, 'lock ok', { c: 1, r: 18 }); const g = [1, 2, 3].map((n, i) => G(s, n, 44, 60 + i * 42, 'run', 16)); s.t(44, 34, 'running', 'lb');
    s.box(8, 224, 384, 46, null, null, 'parkbox'); s.t(384, 252, 'wait queue', 'lb', 'end'); const q = i => [34 + i * 44, 247], foot = s.t(200, 300, '', 'big');
    const lock = (o, at) => { s.txt(L.t, 'locked', at); s.cls(L, 'lock err', at); s.mv(o, 200, 92, .5, at); s.cls(o, 'run', at); }, un = (o, i, at) => { s.txt(L.t, 'unlocked', at); s.cls(L, 'lock ok', at); s.mv(o, 350, 60 + i * 42, .5, at); s.cls(o, 'done', at + .2); };
    s.step('Three goroutines want to change `n`. The mutex allows one at a time into the section between Lock and Unlock.', 'mu sync.Mutex', () => { s.pop(R, 0, 1.04); s.w(.6); });
    s.step('G1 calls Lock and gets in. With nobody competing this is one compare-and-swap. Lock plus Unlock measured about 20 ns.', 'c.mu.Lock()', () => { lock(g[0], .1); s.w(.8); });
    s.step('G2 and G3 try too. They spin very briefly in case the lock frees up, then park in the mutex’s wait queue.', 'c.mu.Lock()', () => { [1, 2].forEach((i, k) => { s.mv(g[i], 100, 60 + i * 42, .3, k * .2); s.shake(g[i], .4 + k * .2); s.cls(g[i], 'block', .9 + k * .2); s.mv(g[i], ...q(k), .5, .9 + k * .2); }); s.txt(foot, 'no CPU used while parked', 1.3); s.w(1.7); });
    s.step('G1 changes `n` safely and unlocks. `defer` makes sure this happens even if the function panics.', ['c.n++', 'defer'], () => { s.txt(v, 'n = 6', .2); s.pop(v, .2); un(g[0], 0, .7); s.txt(foot, '', .2); s.w(1.3); });
    s.step('Unlock wakes the first waiter. G2 goes in, and G3 moves up.', 'c.n++', () => { lock(g[1], .1); s.mv(g[2], ...q(0), .4, .3); s.txt(v, 'n = 7', .8); s.pop(v, .8); un(g[1], 1, 1.3); s.w(1.9); });
    s.step('Then G3. The result is always 8, whatever order they arrive in. Keep this section short, because everybody waits for it.', 'c.n++', () => { lock(g[2], .1); s.txt(v, 'n = 8', .8); s.pop(v, .8); un(g[2], 2, 1.3); s.txt(foot, '5 + 3 = 8, every time', 1.5); s.w(1.9); });
  }
};

SC.rwmutex = {
  h: 316, alt: 'Readers share a lock while a writer waits for exclusive access',
  build(s) {
    const R = s.box(96, 40, 208, 126, null, null, 'room'); s.t(200, 30, 'config map', 'lb'); const L = s.box(150, 178, 100, 34, 'free', null, 'lock ok', { c: 1, r: 17 });
    const rd = ['R1', 'R2', 'R3', 'R4'].map((n, i) => s.tok(n, 44, 54 + i * 40, 'run', 16)), wr = s.tok('W', 356, 100, 'vio', 18), foot = s.t(200, 298, '', 'big');
    s.box(8, 226, 384, 44, null, null, 'parkbox'); s.t(384, 253, 'waiting', 'lb', 'end'); const v = s.t(200, 154, 'mode = "a"', 'mono');
    const st = (t, c, at) => { s.txt(L.t, t, at); s.cls(L, 'lock ' + c, at); };
    s.step('Reading at the same time is harmless. A plain mutex would still make readers queue. An RWMutex does not.', 'sync.RWMutex', () => { rd.slice(0, 3).forEach((o, i) => s.pop(o, i * .1)); s.w(.7); });
    s.step('Three readers call RLock. All three are inside together.', 'c.mu.RLock()', () => { [0, 1, 2].forEach(i => s.mv(rd[i], 140 + i * 60, 88, .5, i * .25)); st('3 readers', 'ok', .8); s.w(1.2); });
    s.step('A writer calls Lock. It needs the place to itself, so it waits for the readers inside to finish.', 'c.mu.Lock()', () => { s.cls(wr, 'block', .3); s.mv(wr, 36, 248, .7, .3); s.txt(foot, 'writer waits', .4); s.w(1.1); });
    s.step('A new reader arrives now. It has to wait behind the writer, otherwise a steady stream of readers would lock writers out forever.', 'c.mu.RLock()', () => { s.shake(rd[3]); s.cls(rd[3], 'block', .5); s.mv(rd[3], 84, 248, .6, .5); s.txt(foot, 'new reader queues behind it', .5); s.w(1.2); });
    s.step('The three readers leave. The writer enters alone and changes the map.', 'c.m[k] = v', () => { [0, 1, 2].forEach(i => { s.mv(rd[i], 356, 60 + i * 40, .5, i * .2); s.cls(rd[i], 'done', i * .2 + .2); }); st('1 writer', 'err', .9); s.mv(wr, 200, 88, .5, .9); s.cls(wr, 'vio', .9); s.txt(v, 'mode = "b"', 1.6); s.pop(v, 1.6); s.txt(foot, 'writer alone', 1); s.w(2); });
    s.step('Writer out, waiting reader in. Use this when reads greatly outnumber writes and take a while. For tiny sections a plain Mutex is often faster.', 'c.m[k]', () => { s.cls(wr, 'done', .1); s.mv(wr, 356, 180, .5); st('1 reader', 'ok', .4); s.cls(rd[3], 'run', .4); s.mv(rd[3], 200, 88, .5, .4); s.txt(foot, 'readers again', .5); s.w(1.1); });
  }
};

SC.atomic = {
  h: 290, alt: 'Compare and swap: the second goroutine fails, re-reads and succeeds',
  build(s) {
    const { m, v, A, B, foot } = twoG(s, 'n in memory', '5');
    const load = (q, x, at = 0) => { s.pkt([200, 52], [q.x, 176], x, 'val', .5, at); s.txt(q.r, x, at + .5); s.txt(q.a, 'Load', at); };
    s.step('Same starting point as the race: two goroutines want to add one. This time each checks before it writes.', 'old := n.Load()', () => { load(A, '5'); load(B, '5', .3); s.w(1); });
    s.step('G1 says: "if n is still 5, make it 6". The compare and the write are one indivisible CPU instruction.', 'CompareAndSwap', () => { s.txt(A.a, 'CAS 5 → 6'); s.pkt([A.x, 176], [200, 52], '5→6', 'val', .6, .2); s.txt(v, '6', .85); s.pop(v, .85); s.cls(m, 'chan on', .85); s.txt(foot, 'G1 succeeds', .9); s.cls(A.t, 'done', 1); s.w(1.3); });
    s.step('G2 tries the same: "if n is still 5, make it 6". But n is 6 now, so nothing is written and it gets `false`.', 'CompareAndSwap', () => { s.cls(m, 'chan'); s.txt(B.a, 'CAS 5 → 6'); s.pkt([B.x, 176], [240, 70], '5→6', 'hot', .6, .2); s.cls(m, 'chan err', .85); s.shake(m, .85); s.txt(foot, 'G2 fails: value changed', .9); s.w(1.4); });
    s.step('No harm done. G2 goes round the loop: read the fresh value and try again.', 'read again', () => { s.cls(m, 'chan'); load(B, '6'); s.txt(foot, 'G2 tries again'); s.w(.8); });
    s.step('"If n is 6, make it 7." It works, and both increments count. Nobody parked and there was no lock.', 'CompareAndSwap', () => { s.txt(B.a, 'CAS 6 → 7'); s.pkt([B.x, 176], [200, 52], '6→7', 'val', .6, .1); s.txt(v, '7', .75); s.pop(v, .75); s.cls(m, 'chan on', .75); s.cls(B.t, 'done', .9); s.txt(foot, '5 + 2 = 7', .8); s.w(1.2); });
  }
};

SC.waitgroup = {
  h: 290, alt: 'A wait group counter going up to three and back to zero',
  build(s) {
    const C = s.box(136, 8, 128, 76, null, null, 'chan'); s.t(200, 28, 'WaitGroup counter', 'lb'); const v = s.t(200, 68, '0', 'huge');
    const main = s.tok('main', 200, 246, 'run', 20), ms = s.t(236, 251, 'running', 'mono', 'start');
    const g = [1, 2, 3].map((n, i) => { const x = 68 + i * 132, b = s.box(x - 58, 108, 116, 84, null, null, 'save'), o = G(s, n, 200, 246, 'run'); s.hide(o); s.hide(b); return { b, o, x, bar: s.hide(s.bar(x - 46, 172, 0, 8, 'run', 92)) }; });
    s.step('Each `wg.Go` adds one to the counter and starts a goroutine.', 'wg.Go', () => { g.forEach((q, i) => { s.show(q.b, i * .5); s.show(q.bar, i * .5); s.fade(q.o, 1, .1, i * .5); s.mv(q.o, q.x, 138, .5, i * .5); s.txt(v, i + 1, i * .5 + .1); s.pop(v, i * .5 + .1); }); s.w(1.6); });
    s.step('`main` calls Wait. The counter is 3, so `main` parks. It does not loop or poll.', 'wg.Wait()', () => { s.cls(main, 'block'); s.txt(ms, 'waiting'); s.pop(main); s.w(.6); });
    s.step('The downloads take different times. Each finished goroutine calls Done, which subtracts one.', 'Done()', () => {
      [1.6, .8, 2.4].forEach((d, i) => s.wd(g[i].bar, 92, d)); [[1, .8, 2], [0, 1.6, 1]].forEach(([i, t, n]) => { s.cls(g[i].o, 'done', t); s.pkt([g[i].x, 130], [200, 60], '-1', 'val', .4, t); s.txt(v, n, t + .4); s.pop(v, t + .4); }); s.w(2.3);
    });
    s.step('The last one brings the counter to 0. That wakes `main`.', 'wg.Wait()', () => { s.cls(g[2].o, 'done', .1); s.pkt([g[2].x, 130], [200, 60], '-1', 'val', .4, .1); s.txt(v, '0', .5); s.pop(v, .5); s.cls(C, 'chan on', .5); s.pkt([200, 84], [200, 226], 'wake', 'val', .6, .7); s.cls(main, 'run', 1.4); s.txt(ms, 'running', 1.4); s.w(1.6); });
    s.step('Without Wait, `main` would return at once, and when `main` returns the whole program ends, unfinished goroutines included.', '"all three finished"', () => { s.pop(main); s.w(.5); });
  }
};

SC.once = {
  h: 286, alt: 'Three callers reach once.Do and only the first one runs the function',
  build(s) {
    const B = s.box(150, 40, 150, 130, null, null, 'room'); s.t(225, 30, 'once.Do', 'mono'); const st = s.t(225, 152, 'not done', 'lb'), bar = s.bar(168, 122, 0, 8, 'run', 114);
    const g = [1, 2, 3].map((n, i) => G(s, n, 40, 62 + i * 44, 'run', 16)), late = G(s, 9, 40, 106, 'run', 16); s.hide(late); const foot = s.t(200, 252, '', 'big'), db = s.box(330, 82, 62, 44, 'db', null, 'chip', { c: 1 }); s.hide(db);
    s.step('Three goroutines ask for the database at the same moment. Only one connection should be opened.', 'GetDB', () => { g.forEach((o, i) => s.pop(o, i * .12)); s.w(.7); });
    s.step('G1 gets in first and runs the function. G2 and G3 have to wait until it has finished, not just started.', 'once.Do', () => { s.mv(g[0], 225, 80, .5); [1, 2].forEach(i => { s.mv(g[i], 118, 62 + i * 44, .5); s.cls(g[i], 'block', .5); }); s.wd(bar, 114, 1.5, .5); s.txt(foot, 'connecting', .5); s.w(2.1); });
    s.step('Done. The flag is set, all three continue and share the same connection.', 'return db', () => { s.txt(st, 'done'); s.cls(B, 'room on'); s.show(db); s.pop(db, .1); g.forEach((o, i) => { s.cls(o, 'done', .3 + i * .12); s.mv(o, i ? 118 - i * 2 : 225, i ? 62 + i * 44 : 80, .1, .3); s.fade(o, 0, .4, .5 + i * .12); }); s.txt(foot, 'one connection, three users', .3); s.w(1.2); });
    s.step('Every later call only reads the flag and passes straight through. That costs about as much as one atomic load.', 'return db', () => { s.fade(late, 1, .1); s.mv(late, 306, 104, .8, .1); s.cls(late, 'done', .9); s.txt(foot, 'later calls skip it', .4); s.w(1.2); });
  }
};

SC.cond = {
  h: 286, alt: 'Three goroutines sleeping on a condition variable, woken by a broadcast',
  build(s) {
    const F = s.box(140, 8, 120, 52, null, null, 'chan'); const v = s.t(200, 40, 'ready = false', 'mono');
    const R = s.box(8, 88, 384, 74, 'cond wait list', null, 'parkbox'), g = [1, 2, 3].map((n, i) => G(s, n, 60 + i * 60, 210, 'run', 16)), boss = s.tok('boss', 344, 210, 'run', 20), foot = s.t(200, 264, '', 'big');
    s.step('Three goroutines need `ready` to be true. They lock, check it, and see false.', 'for !ready', () => { g.forEach((o, i) => s.pkt([200, 40], [60 + i * 60, 196], 'false', 'hot', .5, i * .3)); s.w(1.4); });
    s.step('`cond.Wait` does three things: release the mutex, park the goroutine, and take the mutex again when woken.', 'cond.Wait()', () => { g.forEach((o, i) => { s.cls(o, 'block', i * .15); s.mv(o, 60 + i * 60, 136, .5, i * .15); }); s.txt(foot, 'asleep, not looping', .5); s.w(1); });
    s.step('Another goroutine sets the flag and calls Broadcast. Signal would wake only one of them.', 'Broadcast', () => { s.pkt([344, 190], [230, 40], 'true', 'val', .5); s.txt(v, 'ready = true', .5); s.cls(F, 'chan on', .5); s.pop(F, .5); s.pkt([330, 200], [290, 130], 'wake all', 'val', .5, 1); s.w(1.8); });
    s.step('All three wake up, but one after another, because each needs the mutex back. They check again in the loop, and now it is true.', 're-check', () => { g.forEach((o, i) => { s.cls(o, 'ready', i * .4); s.mv(o, 60 + i * 60, 210, .5, i * .4); s.cls(o, 'run', i * .4 + .5); }); s.txt(foot, 'one by one', .4); s.w(1.8); });
    s.step('For a one-time event, closing a channel does the same and is simpler. Use Cond when the condition changes again and again.', null, () => { s.txt(foot, 'one-time event? close(ch)'); s.pop(foot); s.w(.5); });
  }
};

/* ---------- scenes: patterns ---------- */
SC.workerpool = {
  h: 392, alt: 'Jobs flowing from a channel through a fixed number of workers into a results channel',
  params: [{ k: 'w', label: 'Workers', opts: [1, 3, 5, 10], def: 3 }, { k: 'j', label: 'Jobs', opts: [5, 10, 20], def: 10 }],
  build(s) {
    const { w: W, j: J } = s.p, cx = i => 27 + (i % 10) * 38.4, dur = i => .75 + (i * 7 % 5) * .16, total = Array.from({ length: J }, (_, i) => dur(i)).reduce((a, b) => a + b);
    s.box(6, 6, 388, 92, 'jobs channel', null, 'chan'); const nj = s.t(384, 26, '0', 'val', 'end');
    s.box(6, 290, 388, 92, 'results channel', null, 'chan'); const nr = s.t(384, 310, '0', 'val', 'end');
    const rows = W > 5 ? 2 : 1, per = Math.min(W, 5), bw = Math.min(120, (388 - (per - 1) * 8) / per), bh = rows > 1 ? 80 : 104, x0 = 200 - (per * bw + (per - 1) * 8) / 2;
    const ws = Array.from({ length: W }, (_, i) => {
      const x = x0 + (i % 5) * (bw + 8), y = (rows > 1 ? 108 : 142) + Math.floor(i / 5) * 88, b = s.box(x, y, bw, bh, null, null, 'pbox'); s.t(x + bw / 2, y + 17, 'W' + (i + 1), 'nm sm');
      return { b, cx: x + bw / 2, cy: y + bh / 2 + 4, bar: s.bar(x + 10, y + bh - 14, 0, 6, 'run', bw - 20), w: bw - 20, free: 0, n: 0 };
    });
    const it = Array.from({ length: J }, (_, i) => s.item(i, cx(i), 50 + Math.floor(i / 10) * 30, 'ready', 28)); s.hide(it);
    s.step(`Start ${W} worker${W > 1 ? 's' : ''} once. ${W > 1 ? 'They all read' : 'It reads'} from the same jobs channel, and right now ${W > 1 ? 'they are' : 'it is'} parked because the channel is empty.`, 'three workers', () => { ws.forEach((q, i) => s.pop(q.b, i * .08, 1.05)); s.w(W * .08 + .6); });
    s.step(`${J} jobs come in. In the code they are handed over one by one; here you see the whole backlog.`, 'jobs <- j', () => { it.forEach((o, i) => { s.fade(o, 1, .15, i * .05); s.txt(nj, i + 1, i * .05); }); s.w(J * .05 + .4); });
    let left = J, dn = 0, end = 0;
    s.step(W === 1 ? 'One worker has to do everything, one job after another. Watch the queue.' : 'A free worker takes the next job. No one hands out work: receiving from a channel gives each job to exactly one worker.', ['range jobs', 'results <- work'], () => {
      const ev = []; let next = 0;
      const start = (q, t) => { if (next >= J) return; const i = next++, d = dur(i); s.mv(it[i], q.cx, q.cy, .3, t); s.cls(it[i], 'val', t + .1); s.txt(nj, --left, t); s.cls(q.b, 'pbox on', t + .1); s.wd(q.bar, 0, .01, t); s.wd(q.bar, q.w, d, t + .25); ev.push({ t: t + .25 + d, q, i }); };
      ws.forEach((q, i) => start(q, i * .03));
      while (ev.length) { ev.sort((a, b) => a.t - b.t); const { t, q, i } = ev.shift(); s.mv(it[i], cx(dn), 334 + Math.floor(dn / 10) * 30, .4, t); s.cls(it[i], 'done', t); dn++; s.txt(nr, dn, t + .3); s.cls(q.b, 'pbox', t); s.wd(q.bar, 0, .05, t); end = Math.max(end, t); start(q, t + .06); }
      s.w(end + .5);
    });
    s.step('The jobs channel is closed, so each worker’s `range` ends. When the last worker is done, `results` is closed too and the reader stops.', ['close(jobs)', 'close(results)'], () => { ws.forEach((q, i) => s.fade(q.b, .4, .3, i * .05)); s.w(.8); });
    const sp = (total + J * .31) / (end + .06);
    s.step(W === 1 ? `One worker, ${J} jobs, one after another. This is the baseline. Pick more workers and compare how fast the queue drains.` : `${W} workers, ${J} jobs: about ${sp.toFixed(1)} times as fast as one worker. ${W >= J ? 'More workers than jobs means some never got one.' : W === 10 ? 'More workers keep helping only while there are jobs and cores (or I/O waits) to fill.' : 'Change the numbers and compare.'}`, null, () => { s.pop(nr); s.w(.4); });
  }
};

SC.fan = {
  h: 372, alt: 'One input channel spreading to three workers and merging back into one output',
  build(s) {
    const x = [70, 200, 330]; const w1 = x.map(v => s.wire(`M200 66C200 100 ${v} 84 ${v} 118`)), w2 = x.map(v => s.wire(`M${v} 196C${v} 232 200 214 200 246`)); s.wire('M200 282V312');
    s.box(20, 12, 360, 54, 'in', null, 'chan'); const W = x.map((v, i) => s.box(v - 54, 118, 108, 78, null, null, 'pbox')); x.forEach((v, i) => s.t(v, 136, 'worker ' + (i + 1), 'nm sm'));
    const bars = x.map(v => s.bar(v - 42, 180, 0, 6, 'run', 84)), M = s.box(130, 246, 140, 36, 'merge', null, 'mbox', { c: 1, r: 18 }); s.box(20, 312, 360, 54, 'out', null, 'chan');
    const it = [0, 1, 2, 3, 4, 5].map(i => s.item(i, 80 + i * 44, 44, 'ready', 30)); let k = 0;
    const out = (i, at) => { s.cls(it[i], 'done', at); s.via(it[i], [[200, 262]], .4, at); s.mv(it[i], 80 + k++ * 44, 344, .4, at + .42); s.pop(M, at + .38, 1.05); };
    s.step('Six images to resize. One goroutine would do them one after another.', 'resize(v)', () => { it.forEach((o, i) => s.pop(o, i * .08)); s.w(.8); });
    s.step('Fan-out: start several goroutines that all read from the same channel. The work spreads by itself.', 'range in', () => { [0, 1, 2].forEach(i => { s.cls(w1[i], 'on', i * .15); s.mv(it[i], x[i], 160, .6, i * .15); s.cls(it[i], 'val', i * .15 + .3); }); s.w(1.1); });
    s.step('Each works at its own pace and sends results to its own output channel.', 'out <- resize', () => { [1.6, .8, 1.2].forEach((d, i) => s.wd(bars[i], 84, d)); s.w(.8); });
    s.step('Fan-in: `merge` runs one small goroutine per worker that copies into a single channel. The order is whoever finishes first.', 'range c', () => {
      w2.forEach((w, i) => s.cls(w, 'on', .1)); const order = [[1, 0, 3], [2, .4, 4], [0, .8, 5]]; order.forEach(([wk, t, nx]) => { out(wk, t); s.wd(bars[wk], 0, .05, t); s.mv(it[nx], x[wk], 160, .5, t + .25); s.cls(it[nx], 'val', t + .4); s.wd(bars[wk], 84, .9, t + .75); });
      [[3, 1.7], [4, 2.1], [5, 2.5]].forEach(([i, t]) => out(i, t)); s.w(3.5);
    });
    s.step('When every worker has closed its channel, the wait group reaches zero and `out` is closed. The results came back as 1, 2, 0, 3, 4, 5.', 'wg.Wait(); close(out)', () => { [...w1, ...w2].forEach(w => s.cls(w, '')); W.forEach(b => s.fade(b, .5, .3)); s.w(.6); });
  }
};

SC.pipeline = {
  h: 300, alt: 'Values moving through three connected stages at once',
  build(s) {
    const x = [66, 200, 334], nm = ['gen', 'square', 'print']; s.wire('M118 90H148', 'on'); s.wire('M252 90H282', 'on');
    const B = x.map((v, i) => s.box(v - 52, 40, 104, 100, null, null, 'pbox')); x.forEach((v, i) => s.t(v, 60, nm[i], 'nm')); x.forEach((v, i) => s.t(v, 128, 'goroutine ' + (i + 1), 'lb'));
    s.t(66, 180, 'waiting to enter', 'lb'); s.t(334, 180, 'printed', 'lb'); const foot = s.t(200, 272, '', 'big');
    const it = [1, 2, 3, 4].map((n, i) => s.item(n, 24 + i * 30, 208, 'ready', 26)), out = i => [276 + i * 34, 208];
    const enter = (i, t) => { s.mv(it[i], x[0], 92, .5, t); s.cls(it[i], 'val', t + .3); s.pop(B[0], t + .4, 1.04); }, sq = (i, t) => { s.mv(it[i], x[1], 92, .5, t); s.txt(it[i], (i + 1) ** 2, t + .7); s.pop(it[i], t + .7); }, pr = (i, t) => { s.mv(it[i], x[2], 92, .5, t); s.pop(B[2], t + .4, 1.04); s.mv(it[i], ...out(i), .4, t + .85); s.cls(it[i], 'done', t + .85); };
    s.step('A pipeline is a chain of stages. Each stage is a goroutine, and each arrow is a channel.', 'func gen', () => { B.forEach((b, i) => s.pop(b, i * .3, 1.06)); s.w(1.1); });
    s.step('1 enters the first stage and moves on. The moment it leaves, 2 can enter.', 'out <- n', () => { enter(0, 0); sq(0, .9); enter(1, 1.1); s.w(1.8); });
    s.step('Now all three stages are busy with different values at the same time, like an assembly line.', 'n * n', () => { pr(0, 0); sq(1, .2); enter(2, .4); s.txt(foot, 'three stages, three values', .5); s.w(1.5); });
    s.step('Total speed is set by the slowest stage. If one is slow, fan it out: run several copies of just that stage.', 'range in', () => { pr(1, 0); sq(2, .2); enter(3, .4); pr(2, 1.3); sq(3, 1.5); pr(3, 2.6); s.txt(foot, 'slowest stage sets the pace', .4); s.w(4); });
    s.step('Each stage closes its output when its input ends. The close travels down the chain and everything stops cleanly.', 'defer close(out)', () => { B.forEach((b, i) => { s.fade(b, .45, .3, i * .4); s.pkt([x[i], 92], [x[i] + 62, 92], 'close', 'hot', .4, i * .4); }); s.txt(foot, 'close travels downstream'); s.w(1.6); });
  }
};

SC.semaphore = {
  h: 336, alt: 'Eight goroutines sharing three permits',
  build(s) {
    s.box(8, 8, 384, 62, 'Want to fetch', null, 'parkbox'); const q = i => [150 + i * 30, 40]; s.box(8, 92, 384, 100, 'Fetching right now', null, 'room on'); s.t(200, 82, '', 'lb'); const act = i => [80 + i * 120, 146];
    s.slots(80, 146, 3, 120, 46, 46, 'round'); s.box(8, 214, 384, 62, 'Finished', null, 'donebox'); const fin = i => [122 + i * 34, 245], foot = s.t(200, 314, '', 'big');
    const g = Array.from({ length: 8 }, (_, i) => G(s, i + 1, ...q(i), 'ready', 13)), pm = [0, 1, 2].map(i => s.t(act(i)[0], 184, 'permit', 'lb'));
    s.step('Eight goroutines start at once, but the server allows three requests at a time. A channel with three slots acts as three permits.', 'permits', () => { g.forEach((o, i) => s.pop(o, i * .06)); pm.forEach((o, i) => s.pop(o, .5 + i * .1)); s.w(1.1); });
    s.step('Sending into the channel takes a permit. Three get through, and the other five park on the send.', 'take a permit', () => { [0, 1, 2].forEach(i => { s.mv(g[i], ...act(i), .5, i * .15); s.cls(g[i], 'run', i * .15 + .3); }); g.slice(3).forEach((o, i) => { s.cls(o, 'block', .7); s.mv(o, ...q(i), .4, .7); }); s.txt(foot, '3 running, 5 parked', .8); s.w(1.3); });
    s.step('When one finishes it takes a value back out. That frees a slot, and the next goroutine goes straight in.', 'give it back', () => {
      const seq = [[1, 1, 3, 0], [0, 0, 4, .7], [2, 2, 5, 1.4], [3, 1, 6, 2.1], [4, 0, 7, 2.8]]; seq.forEach(([a, slot, n, t], k) => { s.mv(g[a], ...fin(k), .5, t); s.cls(g[a], 'done', t); s.mv(g[n], ...act(slot), .5, t + .2); s.cls(g[n], 'run', t + .4); g.slice(n + 1).forEach((o, i) => s.mv(o, ...q(i), .3, t + .3)); });
      [3, 2, 1, 0].forEach((n, i) => s.txt(foot, `3 running, ${n + 1} parked`, .3 + i * .7)); s.txt(foot, '3 running, 0 parked', 3.1); s.w(3.6);
    });
    s.step('Never more than three at once, from start to finish. A worker pool has the same limit but keeps long-lived workers.', 'wg.Wait()', () => { [[5, 0], [6, .2], [7, .4]].forEach(([i, t], k) => { s.mv(g[i], ...fin(5 + k), .5, t); s.cls(g[i], 'done', t); }); s.txt(foot, 'all 8 done, limit never broken', .6); s.w(1.1); });
  }
};

SC.context = {
  h: 336, alt: 'Cancellation spreading down a tree of contexts',
  build(s) {
    const n = { r: [200, 34, 'request'], a: [100, 118, 'user API'], b: [300, 118, 'search'], c: [50, 202, 'cache'], d: [150, 202, 'database'], e: [250, 202, 'index 1'], f: [350, 202, 'index 2'] }, E = {}, B = {};
    [['r', 'a'], ['r', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'e'], ['b', 'f']].forEach(([p, q]) => E[q] = s.wire(`M${n[p][0]} ${n[p][1] + 20}C${n[p][0]} ${n[p][1] + 44} ${n[q][0]} ${n[q][1] - 44} ${n[q][0]} ${n[q][1] - 20}`));
    for (const k in n) { const [x, y, t] = n[k], w = k > 'b' && k !== 'r' ? 92 : 112; B[k] = s.box(x - w / 2, y - 20, w, 40, t, null, 'cell on', { c: 1 }); if (k !== 'r') s.hide(B[k]); }
    Object.values(E).forEach(w => s.hide(w)); s.t(20, 262, 'deadline', 'lb', 'start'); const bar = s.bar(90, 254, 290, 8, 'run', 290), foot = s.t(200, 310, '', 'big');
    s.step('A request comes in and gets a context with a 50 ms timeout. The bar shows the time left.', 'WithTimeout', () => { s.pop(B.r); s.w(.7); });
    s.step('It calls other services and passes `ctx` along. Each call can start its own goroutines and derive its own context, which forms a tree.', 'queryDB(ctx)', () => { ['a', 'b', 'c', 'd', 'e', 'f'].forEach((k, i) => { const t = i < 2 ? .1 : .7; s.show(E[k], t); s.show(B[k], t + .1); }); s.wd(bar, 190, 1.3); s.w(1.4); });
    s.step('Some parts finish in time. Search is slow.', null, () => { s.cls(B.c, 'cell ok', .2); s.cls(B.d, 'cell ok', .6); s.cls(B.a, 'cell ok', .9); s.wd(bar, 0, 1.6); s.w(1.7); });
    s.step('Time is up. The context is cancelled, and closing its Done channel reaches everything below it at once.', 'ctx.Done()', () => { s.cls(B.r, 'cell err'); s.shake(B.r); ['b', 'e', 'f'].forEach((k, i) => { const t = .4 + (i ? .5 : 0); s.cls(E[k], 'bad', t); s.cls(B[k], 'cell err', t + .2); s.pop(B[k], t + .2); }); s.txt(foot, 'context deadline exceeded', .4); s.w(1.4); });
    s.step('Each goroutine sees Done in its select, cleans up and returns. Cancelling is a request: code that never checks `ctx` keeps running.', 'cancelled: clean up', () => { s.fade([B.e, B.f, E.e, E.f], .15, .4); s.fade([B.b, E.b], .15, .4, .4); s.txt(foot, 'no work left behind', .5); s.w(1); });
  }
};

SC.errgroup = {
  h: 316, alt: 'Three calls in a group; one fails and the others are cancelled',
  build(s) {
    const nm = ['user', 'cart', 'stock'], y = i => 34 + i * 58, B = nm.map((n, i) => s.box(8, y(i) - 22, 384, 46, n, null, 'cell')), g = nm.map((n, i) => G(s, i + 1, 92, y(i), 'run')), bar = nm.map((_, i) => s.bar(122, y(i) - 4, 0, 8, 'run', 180)), st = nm.map((_, i) => s.t(382, y(i) + 5, 'running', 'mono', 'end'));
    B.forEach(b => { b.t.v.y = 5; }); const main = s.tok('main', 200, 224, 'run', 20), ms = s.t(236, 229, 'running', 'mono', 'start'), foot = s.t(200, 290, '', 'big');
    s.step('One page needs three calls. `g.Go` starts each in its own goroutine, and they share one context.', 'g.Go', () => { g.forEach((o, i) => { s.pop(o, i * .2); s.wd(bar[i], 40, .8, i * .1); }); s.w(1.1); });
    s.step('`g.Wait` parks until all of them have returned.', 'g.Wait()', () => { s.cls(main, 'block'); s.txt(ms, 'waiting'); bar.forEach((b, i) => s.wd(b, [90, 70, 110][i], .9)); s.w(1); });
    s.step('The stock service returns an error. The group remembers this first error and cancels the shared context.', 'stock.Get', () => { s.cls(B[2], 'cell err'); s.shake(B[2]); s.cls(g[2], 'err'); s.cls(bar[2], 'err'); s.txt(st[2], '500'); [0, 1].forEach(i => { s.pkt([92, y(2)], [92, y(i) + 16], 'cancel', 'hot', .5, .4); }); s.w(1.1); });
    s.step('The other two notice the cancellation and stop early. No point in finishing work for a page that will fail.', 'cart.Get', () => { [0, 1].forEach(i => { s.cls(g[i], 'idle', i * .2); s.cls(bar[i], 'mut', i * .2); s.txt(st[i], 'stopped', i * .2); }); s.w(.7); });
    s.step('Wait returns that first error. You get waiting, error handling and cancellation in one small tool.', 'return err', () => { s.cls(main, 'run'); s.txt(ms, 'running'); s.pop(main); s.txt(foot, 'inventory: 500', .2); s.pop(foot, .2); s.w(.8); });
  }
};

SC.ratelimit = {
  h: 330, alt: 'A token bucket letting bursts through and then limiting the rate',
  build(s) {
    const K = s.box(140, 60, 120, 84, 'tokens', null, 'chan'), tick = s.box(152, 8, 96, 34, 'ticker', null, 'mbox', { c: 1, r: 17 }); s.wire('M200 42V60');
    const gate = s.box(166, 176, 68, 50, 'send', null, 'lock ok', { c: 1 }); s.wire('M200 144V176'); s.wire('M12 201H388', 'pipe'); const tx = i => [168 + i * 32, 118];
    const T = n => { const o = s.tok('', ...tx(n), 'tk', 9); return o; }, tk = [0, 1, 2].map(T), rq = i => [138 - i * 30, 201], R = [1, 2, 3, 4, 5].map((n, i) => s.item(n, ...rq(i), 'ready', 24)), out = i => [262 + i * 30, 201], foot = s.t(200, 300, '', 'big');
    const use = (t, r, k, at) => { s.mv(t, 200, 190, .3, at); s.fade(t, 0, .1, at + .28); s.mv(R[r], ...out(r), .5, at + .25); s.cls(R[r], 'done', at + .3); R.slice(r + 1).forEach((o, i) => s.mv(o, ...rq(i), .25, at + .3)); };
    s.step('The API you call allows five requests a second. The bucket starts with three tokens, and each request costs one.', 'holds 3 tokens', () => { tk.forEach((o, i) => s.pop(o, i * .12)); s.w(.8); });
    s.step('Five requests arrive together. Three tokens are there, so three go out right away. Short bursts are fine.', 'go call(r)', () => { [2, 1, 0].forEach((k, i) => use(tk[k], i, k, i * .6)); s.w(2.1); });
    s.step('The bucket is empty. Request 4 waits on `<-tokens`.', '<-tokens', () => { s.cls(R[3], 'block'); s.cls(R[4], 'block'); s.cls(gate, 'lock err'); s.txt(gate.t, 'wait'); s.shake(R[3]); s.txt(foot, 'no token, no request'); s.w(.8); });
    s.step('Every 200 ms the ticker adds a token, and one request goes out for each. That is the steady rate.', 'refill', () => { [3, 4].forEach((r, i) => { const o = s.tok('', 200, 25, 'tk', 9); s.hide(o); const at = i * 1.3; s.pop(tick, at, 1.08); s.fade(o, 1, .1, at); s.mv(o, ...tx(1), .4, at + .1); s.cls(gate, 'lock ok', at + .5); s.txt(gate.t, 'send', at + .5); use(o, r, 1, at + .6); if (!i) { s.cls(gate, 'lock err', at + 1.1); s.txt(gate.t, 'wait', at + 1.1); } }); s.txt(foot, '5 per second', .3); s.w(2.6); });
    s.step('With no traffic the bucket fills up to three and extra ticks are dropped. In real services use `golang.org/x/time/rate`.', 'bucket full', () => { [0, 1, 2].forEach(i => { const o = s.tok('', 200, 25, 'tk', 9); s.hide(o); s.fade(o, 1, .1, i * .35); s.mv(o, ...tx(i), .4, i * .35); }); s.txt(foot, 'full again', 1); s.w(1.5); });
  }
};

SC.singleflight = {
  h: 320, alt: 'Five callers with the same key share one database query',
  build(s) {
    const x = i => 48 + i * 76, D = s.box(140, 220, 120, 46, 'Database', null, 'chip', { c: 1 }), F = s.box(8, 116, 384, 58, 'group.Do("user:7")', null, 'room'), nq = s.t(380, 151, '0 queries', 'val', 'end'); s.wire('M200 174V220');
    const w = [0, 1, 2, 3, 4].map(i => s.wire(`M${x(i)} 62V116`)), g = [1, 2, 3, 4, 5].map((n, i) => G(s, n, x(i), 44, 'run', 17)), foot = s.t(200, 300, '', 'big');
    s.step('The cache entry for user 7 has just expired and five requests want it. Unprotected, that is five identical queries.', 'GetUser', () => { g.forEach((o, i) => s.pop(o, i * .1)); s.w(.9); });
    s.step('All five call `Do` with the same key. G1 is first, so it runs the function.', 'group.Do', () => { s.cls(w[0], 'on'); s.pkt([x(0), 60], [200, 146], 'user:7', 'val', .5); s.pkt([200, 160], [200, 236], 'query', 'val', .5, .6); s.txt(nq, '1 query', .6); s.pop(D, 1.1, 1.06); s.w(1.3); });
    s.step('The others see a call for that key in flight. They park and wait for its result.', 'the rest wait', () => { g.slice(1).forEach((o, i) => { s.cls(w[i + 1], 'warn', i * .12); s.cls(o, 'block', i * .12 + .2); }); s.txt(foot, '1 working, 4 waiting', .5); s.w(1); });
    s.step('One answer comes back and everybody gets it.', 'return v', () => { s.pkt([200, 236], [200, 150], 'Asha', 'val', .5); g.forEach((o, i) => { s.pkt([200, 140], [x(i), 64], 'Asha', 'val', .5, .6); s.cls(o, 'done', 1.2); s.cls(w[i], 'on', .6); }); s.txt(foot, '5 answers, 1 query', 1.1); s.pop(foot, 1.1); s.w(1.5); });
    s.step('The key is then forgotten. Singleflight is not a cache: a later call runs a new query, so use it together with one.', null, () => { w.forEach(k => s.cls(k, '')); s.txt(foot, 'not a cache'); s.w(.5); });
  }
};

SC.shutdown = {
  h: 316, alt: 'A server stops accepting requests, finishes running ones and exits',
  build(s) {
    s.wire('M8 106H120', 'pipe'); const S = s.box(120, 34, 264, 146, 'HTTP server', null, 'room on'), door = s.box(112, 82, 16, 48, null, null, 'lock ok', { r: 5 }), sg = s.item('SIGTERM', 330, 14, 'hot', 84); s.hide(sg);
    const R = [0, 1, 2].map(i => ({ o: G(s, i + 1, -20, 106, 'run', 15), b: s.bar(196, 76 + i * 34, 0, 8, 'run', 170) })), late = G(s, 9, -20, 106, 'run', 15), foot = s.t(200, 288, '', 'big'); s.t(8, 220, 'grace period', 'lb', 'start'); const bar = s.bar(110, 212, 282, 8, 'hot', 282); s.fade(bar, .25, .01);
    s.step('The server is handling three requests, one goroutine each.', 'ListenAndServe', () => { R.forEach((r, i) => { s.mv(r.o, 100, 106, .4, i * .3); s.mv(r.o, 164, 80 + i * 34, .4, .4 + i * .3); s.wd(r.b, [90, 50, 25][i], 1, .8 + i * .3); }); s.w(2.2); });
    s.step('You deploy a new version. Kubernetes or Docker sends SIGTERM, and `ctx.Done()` fires.', 'wait for the signal', () => { s.show(sg, 0, .2); s.mv(sg, 330, 54, .4, .3); s.pop(sg, .7); s.w(1); });
    s.step('Shutdown closes the door first: no new connections. The late request is refused and goes to another instance.', 'srv.Shutdown', () => { s.cls(door, 'lock err'); s.pop(door); s.mv(late, 92, 106, .6, .2); s.shake(late, .8); s.cls(late, 'err', .8); s.mv(late, -20, 106, .5, 1.2); s.txt(foot, 'no new requests', .3); s.w(1.7); });
    s.step('Requests already inside may finish, as long as they do it within the grace period.', '10*time.Second', () => { s.fade(bar, 1, .1); s.wd(bar, 120, 2.2); R.forEach((r, i) => { s.wd(r.b, 170, [.6, 1.2, 1.9][i]); s.cls(r.o, 'done', [.6, 1.2, 1.9][i]); }); s.txt(foot, 'draining'); s.w(2.3); });
    s.step('All done, the process exits and no user saw an error. If time had run out, Shutdown would return the context’s error instead.', 'forced exit', () => { s.fade([S, door, sg, ...R.map(r => r.o), ...R.map(r => r.b)], .25, .4); s.txt(foot, 'clean exit'); s.pop(foot); s.w(.7); });
  }
};

/* ---------- scenes: what goes wrong ---------- */
SC.deadlock = {
  h: 336, alt: 'Two goroutines each hold one lock and wait for the other',
  build(s) {
    const A = s.box(150, 24, 100, 50, 'lock A', 'free', 'lock ok', { c: 1 }), B = s.box(150, 186, 100, 50, 'lock B', 'free', 'lock ok', { c: 1 }), g1 = s.tok('G1', 48, 130, 'run', 20), g2 = s.tok('G2', 352, 130, 'run', 20), foot = s.t(200, 306, '', 'big');
    s.t(6, 172, 'a → b', 'mono', 'start'); s.t(394, 172, 'b → a', 'mono', 'end');
    const h1 = s.wire('M60 112C78 70 110 52 148 50', 'on'), h2 = s.wire('M340 148C322 192 290 210 252 212', 'on'), w1 = s.wire('M60 148C78 192 110 210 144 212', 'bad ar2'), w2 = s.wire('M340 112C322 70 290 52 256 50', 'bad ar2'); s.hide([h1, h2, w1, w2]);
    const hold = (l, t, at) => { s.cls(l, 'lock err', at); s.txt(l.s, t, at); s.pop(l, at, 1.07); }, free = (l, at) => { s.cls(l, 'lock ok', at); s.txt(l.s, 'free', at); };
    s.step('Two transfers run at once. G1 moves money from a to b, G2 from b to a. Each needs both locks.', 'transfer(', () => { s.pop(g1); s.pop(g2, .2); s.w(.8); });
    s.step('G1 locks A. At the same moment G2 locks B. Both succeed.', 'from.mu.Lock()', () => { s.show(h1); hold(A, 'held by G1', .2); s.show(h2, .4); hold(B, 'held by G2', .6); s.w(1.1); });
    s.step('G1 now wants B, but G2 has it. G1 waits.', 'to.mu.Lock()', () => { s.show(w1); s.cls(g1, 'block', .2); s.w(.8); });
    s.step('G2 wants A, but G1 has it. G2 waits. The circle is closed: neither can release what the other needs.', 'to.mu.Lock()', () => { s.show(w2); s.cls(g2, 'block', .2);[g1, B, g2, A].forEach((o, i) => s.pop(o, .5 + i * .2, 1.08)); s.txt(foot, 'deadlock: both wait forever', .6); s.w(1.5); });
    s.step('The fix: always lock in the same order, for example the lower account ID first. Now both start with A, and G2 waits before holding anything.', null, () => { s.fade([w1, w2, h1, h2], 0, .3); free(A, .1); free(B, .1); s.cls(g1, 'run', .2); s.cls(g2, 'run', .2); s.show(h1, .7); hold(A, 'held by G1', .7); s.show(w2, 1.1); s.cls(g2, 'block', 1.2); s.txt(foot, 'same order: A, then B', .3); s.w(1.6); });
    s.step('G1 takes B as well, finishes and releases both. G2 then gets its turn. No circle can form.', null, () => { s.show(w1, 0, .01); s.cls(w1, 'on'); hold(B, 'held by G1', .1); s.fade([h1, w1], 0, .3, .9); free(A, .9); free(B, .9); s.cls(g1, 'done', .9); s.cls(w2, 'on', 1.2); hold(A, 'held by G2', 1.2); s.cls(g2, 'run', 1.2); s.show(h2, 1.5); hold(B, 'held by G2', 1.5); s.txt(foot, 'both transfers complete', 1.6); s.w(2.1); });
  }
};

SC.asleep = {
  h: 300, alt: 'The runtime notices that every goroutine is blocked',
  build(s) {
    s.wire('M72 72H200', 'pipe'); const ch = s.box(180, 40, 110, 64, 'ch', 'no buffer', 'chan', { c: 1 }), m = s.tok('main', 52, 72, 'run', 20), rt = s.box(8, 150, 384, 84, 'Go runtime check', null, 'mbox', { r: 14 }), a = s.t(24, 194, 'running Ms: 1', 'mono', 'start'), b = s.t(24, 218, 'pending timers: 0', 'mono', 'start'), foot = s.t(200, 276, '', 'big'), sv = s.tok('http', 344, 72, 'run', 20); s.hide(sv);
    s.step('`main` sends on an unbuffered channel. It needs someone on the other side.', 'ch <- 1', () => { s.pkt([72, 72], [168, 72], '1', 'val', .5); s.w(.7); });
    s.step('There is no other goroutine. `main` parks, and nothing in the program could ever wake it.', 'ch <- 1', () => { s.cls(m, 'block'); s.shake(m); s.txt(foot, 'nobody left to run', .3); s.w(.7); });
    s.step('Whenever a thread goes idle the runtime counts: does anything still run, and is any timer pending? Here both answers are zero.', null, () => { s.pop(rt, 0, 1.03); s.txt(a, 'running Ms: 0', .3); s.pop(a, .3, 1.08); s.pop(b, .7, 1.08); s.cls(rt, 'mbox warn', .9); s.w(1.2); });
    s.step('So it stops the program and prints where each goroutine is stuck. That output usually points straight at the bug.', 'fatal error', () => { s.cls(rt, 'mbox bad'); s.cls(m, 'err'); s.txt(foot, 'fatal error: … deadlock!'); s.pop(foot); s.w(.7); });
    s.step('But with one HTTP server goroutine alive, the check passes. In real services deadlocks are silent: requests just hang.', null, () => { s.show(sv); s.pop(sv, .2); s.cls(m, 'block'); s.cls(rt, 'mbox'); s.txt(a, 'server waits on network', .3); s.txt(b, 'so: not reported', .3); s.txt(foot, 'stuck, and no error at all', .4); s.w(1); });
  }
};

SC.leak = {
  h: 336, alt: 'Goroutines pile up because nobody receives their result',
  build(s) {
    const H = s.box(8, 10, 150, 66, 'search()', null, 'cell'), D = s.box(242, 10, 150, 66, 'slowQuery()', null, 'cell'); s.wire('M158 44H242', 'pipe'); const m = s.tok('req', 40, 54, 'run', 14), g = G(s, 1, 40, 54, 'run'); s.hide(g);
    s.box(8, 128, 384, 108, 'Goroutines stuck on send', null, 'parkbox'); const n = s.t(382, 148, '0', 'val', 'end'), foot = s.t(200, 306, '', 'big'), pos = i => [30 + (i % 10) * 37, 180 + Math.floor(i / 10) * 34]; s.t(8, 266, 'memory', 'lb', 'start'); const mem = s.bar(76, 257, 6, 8, 'hot', 316);
    s.step('A request starts a goroutine for a slow query and waits for its answer or for a timeout.', 'go func()', () => { s.fade(g, 1, .1); s.mv(g, 276, 54, .7); s.w(.9); });
    s.step('The timeout comes first. `search` returns an error and moves on. Nobody holds the receiving end of `ch` any more.', 'ctx.Err()', () => { s.cls(H, 'cell err'); s.pop(H, 0, 1.04); s.fade(m, 0, .4, .4); s.txt(foot, 'request timed out', .2); s.w(.9); });
    s.step('The query finishes and the goroutine tries to send. No receiver will ever come, so it waits forever.', 'ch <- slowQuery()', () => { s.cls(g, 'block', .2); s.shake(g, .2); s.mv(g, ...pos(0), .7, .6); s.txt(n, 1, 1.2); s.w(1.4); });
    s.step('Every timeout leaves another one behind. The garbage collector does not free them, nor anything they point to.', 'ch <- slowQuery()', () => { for (let i = 1; i < 20; i++) { const o = s.tok('', 276, 54, 'block', 13), t = i * .13; s.hide(o); s.fade(o, 1, .1, t); s.mv(o, ...pos(i), .5, t); s.txt(n, i + 1, t + .4); } s.wd(mem, 316, 2.6, .1); s.cls(mem, 'err', 2); s.txt(foot, 'memory climbs until a crash', 1.6); s.w(3); });
    s.step('The fix is tiny: `make(chan string, 1)`. The send now succeeds even with no receiver, and the goroutine ends.', 'bug: use 1', () => { s.cls(H, 'cell on'); s.cls(D, 'cell on'); const o = G(s, 21, 276, 54, 'run'); s.hide(o); s.fade(o, 1, .1, .2); s.pkt([260, 44], [180, 44], 'row', 'val', .5, .6); s.cls(o, 'done', 1.1); s.fade(o, 0, .4, 1.4); s.txt(foot, 'sends, then exits', .6); s.w(1.9); });
  }
};

SC.livelock = {
  h: 290, alt: 'Two goroutines keep stepping back for each other and never progress',
  build(s) {
    const A = s.box(110, 50, 74, 44, 'A', null, 'lock ok', { c: 1 }), B = s.box(216, 50, 74, 44, 'B', null, 'lock ok', { c: 1 }), g1 = s.tok('G1', 40, 150, 'run', 19), g2 = s.tok('G2', 360, 150, 'run', 19), n = s.t(200, 178, '0 tries', 'val'), foot = s.t(200, 256, '', 'big'); s.t(200, 32, 'both need A and B', 'lb');
    const round = (t, k) => { s.mv(g1, 130, 118, .28, t); s.mv(g2, 270, 118, .28, t); s.cls(A, 'lock err', t + .25); s.cls(B, 'lock err', t + .25); s.shake(g1, t + .35); s.shake(g2, t + .35); s.mv(g1, 40, 150, .28, t + .75); s.mv(g2, 360, 150, .28, t + .75); s.cls(A, 'lock ok', t + .8); s.cls(B, 'lock ok', t + .8); s.txt(n, k + (k > 1 ? ' tries' : ' try'), t + .75); };
    s.step('These two avoid deadlock by being polite: if the second lock is taken, give the first one back and retry.', 'step back', () => { s.pop(g1); s.pop(g2, .2); s.w(.7); });
    s.step('G1 takes A, G2 takes B. Each sees that the other lock is taken, and both step back.', 'other.TryLock()', () => { round(0, 1); s.w(1.2); });
    s.step('Both wait exactly as long and try again. Same collision, over and over. The CPU is busy but no work gets done.', 'time.Sleep', () => { [2, 3, 4].forEach((k, i) => round(i * 1.15, k)); s.txt(foot, 'moving, but going nowhere', .6); s.w(3.5); });
    s.step('Add a random wait. One of them comes back slightly earlier, gets both locks and finishes.', 'a random time', () => { s.mv(g1, 130, 118, .3); s.cls(A, 'lock err', .25); s.mv(g1, 200, 118, .3, .4); s.cls(B, 'lock err', .6); s.txt(foot, 'random delay breaks the pattern', .3); s.cls(g1, 'done', 1.2); s.mv(g1, 40, 150, .4, 1.3); s.cls(A, 'lock ok', 1.3); s.cls(B, 'lock ok', 1.3); s.mv(g2, 200, 118, .4, 1.6); s.cls(A, 'lock err', 1.9); s.cls(B, 'lock err', 1.9); s.cls(g2, 'done', 2.5); s.w(2.7); });
  }
};

SC.starvation = {
  h: 300, alt: 'A greedy goroutine keeps retaking a mutex until starvation mode hands it over',
  build(s) {
    const R = s.box(140, 30, 120, 84, null, null, 'room'); s.t(200, 22, 'critical section', 'lb'); const md = s.box(130, 126, 140, 34, 'normal mode', null, 'lock ok', { c: 1, r: 17 }), a = s.tok('greedy', 60, 72, 'run', 27), b = s.tok('patient', 340, 72, 'run', 27), foot = s.t(200, 276, '', 'big');
    s.t(8, 200, 'patient has waited', 'lb', 'start'); const bar = s.bar(8, 212, 0, 10, 'hot', 384), tm = s.t(392, 200, '0 ms', 'val', 'end'); s.t(392, 240, '1 ms limit', 'lb', 'end');
    s.step('One goroutine locks and unlocks in a tight loop. Another just wants the lock once.', 'greedy', () => { s.mv(a, 200, 72, .4); s.w(.6); });
    s.step('Patient finds the mutex locked and parks. Unlocking wakes it, but waking up takes a moment, and greedy is already on the CPU.', 'patient', () => { s.cls(b, 'block'); s.mv(a, 110, 72, .25, .4); s.pkt([200, 72], [318, 72], 'wake', 'val', .5, .5); s.mv(a, 200, 72, .25, .75); s.shake(b, 1.1); s.txt(foot, 'too late, taken again', 1); s.w(1.5); });
    s.step('This happens again and again. In normal mode a running goroutine may overtake sleepers, because that gives the best throughput.', 'grabs it right back', () => { for (let i = 0; i < 4; i++) { s.mv(a, 110, 72, .22, i * .6); s.mv(a, 200, 72, .22, i * .6 + .28); s.shake(b, i * .6 + .3); } s.wd(bar, 384, 2.4); [.2, .4, .6, .8, 1].forEach((v, i) => s.txt(tm, v + ' ms', .45 + i * .48)); s.w(2.6); });
    s.step('After 1 ms of waiting the mutex switches to starvation mode. The next Unlock hands the lock directly to the longest waiter.', 'starvation mode', () => { s.txt(md.t, 'starvation mode'); s.cls(md, 'lock err'); s.pop(md); s.mv(a, 60, 72, .4, .5); s.cls(a, 'block', .8); s.mv(b, 200, 72, .4, .8); s.cls(b, 'run', .8); s.txt(foot, 'handed over directly', .8); s.w(1.4); });
    s.step('Newcomers must queue at the back. Once the queue is empty or waits are short again, the mutex returns to normal mode.', null, () => { s.cls(b, 'done', .2); s.mv(b, 340, 72, .4, .2); s.txt(md.t, 'normal mode', .7); s.cls(md, 'lock ok', .7); s.wd(bar, 0, .3, .5); s.txt(tm, '0 ms', .5); s.mv(a, 200, 72, .4, .7); s.cls(a, 'run', .7); s.txt(foot, 'fair again', .8); s.w(1.2); });
  }
};

/* ---------- scenes: worker pool patterns ---------- */
/* Settings may be words as well as numbers. The player turns the pressed value into a number, so read the word back from the button. */
{ const build = Player.prototype.build; Player.prototype.build = function () { for (const p of this.def.params || []) if (Number.isNaN(this.params[p.k])) this.params[p.k] = this.el.querySelector(`button[data-k="${p.k}"][aria-pressed="true"]`).dataset.v; build.call(this); }; }
/* keep the "watched" list from the first version of this page */
GUIDE.key = 'goconc-seen'; try { seen = new Set(JSON.parse(localStorage.getItem(GUIDE.key) || '[]')); } catch {}

SC.poolstop = {
  h: 336, alt: 'Three workers, a queue with six jobs, and a stop signal',
  params: [{ k: 'm', label: 'Shutdown', opts: ['finish first', 'stop now'], def: 'finish first' }],
  build(s) {
    const fin = s.p.m === 'finish first', x = [70, 200, 330], qx = i => 34 + i * 36, dx = i => 34 + i * 36;
    const Q = s.box(6, 8, 388, 66, 'jobs channel', null, 'chan'), st = s.t(384, 28, 'open', 'mono', 'end');
    const W = x.map((v, i) => { const b = s.box(v - 58, 96, 116, 88, null, null, 'pbox on'); s.t(v, 114, 'worker ' + (i + 1), 'nm sm'); return b; }), bar = x.map(v => s.bar(v - 46, 168, 30, 6, 'run', 92));
    s.box(6, 208, 388, 66, 'handled', null, 'donebox'); const foot = s.t(200, 314, '', 'big');
    const it = Array.from({ length: 9 }, (_, i) => i < 3 ? s.item(i + 1, x[i], 140, 'val', 28) : s.item(i + 1, qx(i - 3), 54, 'ready', 28)); let dn = 0;
    const finish = (i, w, t) => { s.wd(bar[w], 92, .35, t); s.mv(it[i], dx(dn++), 254, .4, t + .4); s.cls(it[i], 'done', t + .4); s.wd(bar[w], 0, .05, t + .42); };
    const take = (i, w, t) => { s.mv(it[i], x[w], 140, .35, t); s.cls(it[i], 'val', t + .15); it.slice(i + 1).forEach((o, k) => s.mv(o, qx(k), 54, .25, t + .1)); };
    const home = (w, t) => { s.cls(W[w], 'pbox', t); s.fade(W[w], .4, .3, t); };
    s.step('Nine jobs were accepted. Three are being worked on, six still wait in the queue. Now the program has to stop.', 'case j, ok := <-jobs', () => { it.forEach((o, i) => s.pop(o, i * .05)); s.w(.8); });
    if (fin) {
      s.step('Finish first: `close(jobs)`. Nobody may add a job any more, but the six that are inside can still be received.', 'close(jobs)', () => { s.txt(st, 'closed'); s.cls(Q, 'chan warn'); s.pop(st); s.txt(foot, 'closed, but not empty', .3); s.w(.8); });
      s.step('The workers carry on as if nothing had happened, until the queue is empty.', 'handle(ctx, j)', () => { let t = 0; [[0, 0, 3], [1, 1, 4], [2, 2, 5], [3, 0, 6], [4, 1, 7], [5, 2, 8]].forEach(([d, w, n], k) => { t = k * .45; finish(d, w, t); take(n, w, t + .5); }); [6, 7, 8].forEach((d, k) => finish(d, k, 3.3 + k * .25)); s.txt(foot, 'draining', .2); s.w(4.7); });
      s.step('Closed and empty: the receive now returns `ok == false`. Each worker returns, and `wg.Wait()` lets the program go on.', '!ok', () => { [0, 1, 2].forEach(w => home(w, w * .25)); s.txt(foot, '9 accepted, 9 handled', .6); s.pop(foot, .6); s.w(1.1); });
      s.step('Nothing is lost, but you cannot say how long it takes. One slow job can hold up the whole exit.', 'finish first', () => { s.w(.4); });
    } else {
      s.step('Stop now: `cancel()`. The context’s Done channel closes. A worker sees it when it comes back to its `select`.', 'cancel()', () => { s.pop(W, .1, 1.05); x.forEach(v => s.pkt([v, 86], [v, 110], 'done', 'hot', .4, .1)); s.txt(foot, 'cancelled', .3); s.w(.9); });
      s.step('The three jobs in hand get finished, because this `handle` does not look at `ctx`. Then the workers return.', '<-ctx.Done()', () => { [0, 1, 2].forEach(w => { finish(w, w, w * .2); home(w, w * .2 + .9); }); s.w(1.8); });
      s.step('Six jobs are still in the queue and no one is left to take them. When the program ends, they are gone.', 'queue is left', () => { it.slice(3).forEach((o, i) => { s.cls(o, 'err', i * .08); s.shake(o, i * .08); }); s.txt(foot, '9 accepted, 3 handled, 6 lost', .5); s.pop(foot, .5); s.w(1.1); });
      s.step('Fast, and right for work nobody needs any more, such as a request whose user has left. Wrong for payments or e-mails.', 'stop now', () => { s.w(.4); });
    }
  }
};

SC.backpressure = {
  h: 330, alt: 'A fast producer, a queue with three places and a slow worker',
  params: [{ k: 'm', label: 'When full', opts: ['wait', 'reject', 'drop oldest'], def: 'reject' }],
  build(s) {
    const m = s.p.m, fn = { wait: 'func SubmitWait', reject: 'func TrySubmit', 'drop oldest': 'func SubmitLatest' }[m], sx = i => 256 - i * 52, y = 104;
    const P = s.node(48, y, 'server', 'producer', null, 'pbox', 84, 78), Q = s.box(124, 52, 160, 86, 'queue, 3 places', null, 'chan'), W = s.node(350, y, 'settings', 'worker', null, 'pbox on', 84, 78); s.slots(sx(2), 112, 3, 52, 40, 36);
    s.wire('M90 112H124'); s.wire('M284 112H308'); const bin = m === 'wait' ? null : s.box(124, 184, 160, 62, m === 'reject' ? 'rejected' : 'thrown away', null, 'cell'), foot = s.t(200, 304, '', 'big'), bar = s.bar(314, 154, 0, 6, 'run', 72);
    const it = [1, 2, 3, 4, 5, 6].map(n => s.item(n, 48, 32, 'ready', 28)); s.hide(it); let nb = 0;
    const born = (i, t) => s.show(it[i], t, .15), inq = (i, k, t) => { s.mv(it[i], sx(k), 112, .4, t); }, work = (i, t) => { s.mv(it[i], 350, 32, .4, t); s.cls(it[i], 'val', t + .1); s.wd(bar, 0, .02, t); };
    const trash = (i, t) => { s.cls(it[i], 'err', t); s.mv(it[i], 164 + nb++ * 40, 225, .5, t + .3); }, finish = (i, t) => { s.wd(bar, 72, .6, t); s.cls(it[i], 'done', t + .6); s.fade(it[i], 0, .3, t + .75); };
    s.step('The producer is faster than the worker. Job 1 is in progress, and jobs 2, 3 and 4 fill the queue.', null, () => { born(0, 0); work(0, .2); s.wd(bar, 20, 1.6, .5); [1, 2, 3].forEach((i, k) => { born(i, .5 + k * .4); inq(i, k, .65 + k * .4); }); s.w(2.2); });
    s.step('Job 5 arrives and every place is taken. A bigger queue only delays this moment, so you have to decide what happens now.', fn, () => { born(4, 0); s.cls(Q, 'chan warn', .3); s.pop(it[4], .3); s.txt(foot, 'full', .3); s.w(.9); });
    if (m === 'wait') {
      s.step('The send blocks, so the producer is parked. Job 5 stays in its hand.', ['WAIT', 'ctx.Err()'], () => { s.cls(P, 'pbox warn'); s.cls(it[4], 'block'); s.txt(foot, 'the producer waits'); s.w(.7); });
      s.step('Job 1 is done, the worker takes job 2, one place is free. Now job 5 gets in and the producer continues.', 'case queue <- j', () => { finish(0, 0); work(1, 1.1); inq(2, 0, 1.3); inq(3, 1, 1.4); inq(4, 2, 1.7); s.cls(it[4], 'ready', 1.7); s.cls(P, 'pbox', 1.8); s.txt(foot, 'nothing lost, everyone slower', 1.8); s.w(2.2); });
      s.step('This is called backpressure: the slow part slows the fast part down. Good for files and pipelines. Bad inside a web request, where a user would be waiting.', fn, () => { s.pop(foot); s.w(.4); });
    } else if (m === 'reject') {
      s.step('The `select` has a `default`, so the send gives up at once. Job 5 is rejected, and the producer knows it.', ['return ErrFull', 'REJECT'], () => { trash(4, 0); s.pkt([124, 150], [70, 150], 'ErrFull', 'hot', .6, .4); s.cls(bin, 'cell err', .5); s.txt(foot, 'told at once', .6); s.w(1.2); });
      s.step('Job 1 is done, the worker takes job 2, and one place is free. Job 6 comes at the right moment and gets in.', 'case queue <- j', () => { finish(0, 0); work(1, 1.1); inq(2, 0, 1.3); inq(3, 1, 1.4); s.cls(Q, 'chan', 1.4); born(5, 1.5); inq(5, 2, 1.8); s.txt(foot, 'job 5 rejected, 6 accepted', 1.9); s.w(2.3); });
      s.step('Right for web APIs: answer `429` or `503` within a millisecond and let the client try again later. The service itself stays healthy.', fn, () => { s.pop(foot); s.w(.4); });
    } else {
      s.step('The oldest waiting job, number 2, is taken out and thrown away. Then there is room for job 5.', ['<-queue: //', 'DROP OLDEST'], () => { trash(1, 0); s.cls(bin, 'cell err', .4); inq(2, 0, .5); inq(3, 1, .6); inq(4, 2, .9); s.txt(foot, 'job 2 gives way', .4); s.w(1.4); });
      s.step('The same again for job 6: now job 3 has to go. The worker always finds fresh data when it is ready.', 'TrySubmit(j) != nil', () => { born(5, 0); trash(2, .3); inq(3, 0, .8); inq(4, 1, .9); inq(5, 2, 1.2); s.txt(foot, 'the newest three stay', .8); s.w(1.7); });
      s.step('Right when only the latest value counts: live positions, prices, sensor readings. Never for orders.', fn, () => { s.pop(foot); s.w(.4); });
    }
  }
};

SC.retry = {
  h: 330, alt: 'One job on a time line: attempts, and longer and longer waits between them',
  params: [{ k: 'f', label: 'Times it fails', opts: [0, 1, 2, 4], def: 2 }],
  build(s) {
    const F = s.p.f, wait = [.8, 1.5, 3.1], full = [1, 2, 4], K = 43, y = 128, xs = [40]; wait.forEach(w => xs.push(xs.at(-1) + 26 + w * K)); s.wire(`M14 ${y}H386`, 'pipe');
    s.t(14, 24, 'time', 'lb', 'start'); s.arrow('M48 20H110');
    const D = s.box(6, 216, 188, 58, 'done', null, 'donebox'), X = s.box(206, 216, 188, 58, 'failed jobs', null, 'cell'), foot = s.t(200, 312, '', 'big'), job = s.item('job', 40, 78, 'val', 40), n = Math.min(F, 3) + 1;
    const tr = xs.map((x, i) => s.tok(i + 1, x, y, 'idle', 13)); s.hide(tr);
    const wb = wait.map((w, i) => s.bar(xs[i] + 15, y - 5, 0, 10, 'hot')), wl = wait.map((w, i) => s.t((xs[i] + xs[i + 1]) / 2, y + 28, w + ' s', 'mono')), fl = full.map((w, i) => s.t((xs[i] + xs[i + 1]) / 2, y + 46, `of ${w} s`, 'lb')); s.hide([...wl, ...fl]);
    const attempt = (i, t) => { const bad = i < F; s.show(tr[i], t, .1); s.cls(tr[i], 'run', t); s.pop(tr[i], t + .1); s.cls(tr[i], bad ? 'err' : 'done', t + .5); s.cls(job, bad ? 'err' : 'done', t + .5); if (bad) s.shake(job, t + .5); };
    s.step(F ? 'The first try fails. The other service answers `503`. Trying again straight away would most likely fail too.' : 'The first try works. Most jobs never see the retry code.', F ? 'err := do(ctx)' : 'return nil', () => { attempt(0, .2); s.txt(foot, F ? 'try 1 failed' : 'worked first time', .8); s.w(1.2); });
    const cap = ['So it waits. The base is 1 second, and jitter picks a random moment in its second half.', 'The wait doubles: up to 2 seconds. A struggling service gets more and more room to recover.', 'Doubled again, up to 4 seconds. This is the last try that is allowed.'];
    for (let i = 0; i < n - 1; i++) s.step(cap[i] + (i + 1 < F ? ' It fails again.' : ' This time it works.'), i ? 'base << n' : ['wait/2 +', 'time.After'], () => { const d = .5 + wait[i] * .5; s.cls(job, 'block'); s.show([wl[i], fl[i]], 0); s.wd(wb[i], xs[i + 1] - xs[i] - 30, d); s.mv(job, xs[i + 1], 78, d, 0, linear); attempt(i + 1, d + .1); s.txt(foot, 'waiting'); s.txt(foot, i + 1 < F ? `try ${i + 2} failed` : `try ${i + 2} worked`, d + .6); s.w(d + 1.1); });
    if (F === 4) s.step('Four tries, four failures. It goes to a separate list, often called a dead letter queue, where a person can look at it.', 'gave up', () => { s.mv(job, 330, 250, .6); s.cls(X, 'cell err', .5); s.txt(foot, 'stored, not forgotten', .5); s.w(1); });
    else s.step(F ? 'Done. The caller never noticed the trouble. It only took a little longer.' : 'No waiting, no extra cost. Pick a higher number to see what happens on a bad day.', 'return nil', () => { s.mv(job, 130, 250, .6); s.pop(D, .6, 1.03); s.txt(foot, `done after ${n} ${n > 1 ? 'tries' : 'try'}`, .5); s.w(1); });
    s.step('Why the random part? If a thousand clients fail together, they would all come back together. Jitter spreads them out.', '// jitter', () => { s.pop(wl.slice(0, n - 1)); s.w(.5); });
  }
};

SC.ordered = {
  h: 372, alt: 'Six inputs, three workers and an output list with one fixed place per input',
  build(s) {
    const D = [5, 1, 4, 2, 3, 1], cx = i => 50 + i * 60, x = [70, 200, 330];
    s.box(6, 8, 388, 72, 'in', null, 'chan'); s.box(6, 212, 388, 88, 'out', null, 'donebox'); s.slots(50, 256, 6, 60, 44, 30); D.forEach((_, i) => s.t(cx(i), 290, `[${i}]`, 'mono'));
    const W = x.map((v, i) => { const b = s.box(v - 56, 102, 112, 84, null, null, 'pbox'); s.t(v, 120, 'worker ' + (i + 1), 'nm sm'); return b; }), bar = x.map(v => s.bar(v - 44, 170, 0, 6, 'run', 88));
    const it = D.map((d, i) => s.item(d, cx(i), 54, 'ready', 34)), foot = s.t(200, 350, '', 'big'), order = []; let next = 0, ev = [];
    const start = (w, t) => { if (next >= 6) return; const i = next++, d = D[i] * .55; s.mv(it[i], x[w], 146, .35, t); s.cls(it[i], 'val', t + .1); s.cls(W[w], 'pbox on', t + .1); s.wd(bar[w], 0, .02, t); s.wd(bar[w], 88, d, t + .3); ev.push({ t: t + .3 + d, w, i }); };
    const run = n => { let end = 0; while (n-- && ev.length) { ev.sort((a, b) => a.t - b.t); const { t, w, i } = ev.shift(); order.push(i); s.txt(it[i], D[i] ** 2, t); s.cls(it[i], 'done', t); s.mv(it[i], cx(i), 256, .45, t); s.cls(W[w], 'pbox', t); s.wd(bar[w], 0, .04, t); s.txt(foot, 'finished: ' + order.map(k => `[${k}]`).join(' '), t); start(w, t + .1); end = t + .55; } return end; };
    s.step('Six numbers to square. A bigger number takes longer here, so the workers will finish in a different order than they started.', 'in []T', () => { it.forEach((o, i) => s.pop(o, i * .07)); s.w(.8); });
    s.step('First make the result list at full size: one empty place for every input.', 'one slot per input', () => { s.pop(it, 0, 1.05); D.forEach((_, i) => s.pkt([cx(i), 200], [cx(i), 250], `[${i}]`, 'ready', .4, i * .08)); s.w(1.1); });
    s.step('The channel carries positions, not values. A worker that gets position 1 knows where to read and where to write.', ['next <- i', 'range next'], () => { const w0 = [0, 1, 2]; w0.forEach((w, k) => start(w, k * .1)); const e = run(1); s.w(e); ev.forEach(q => q.t -= e); });
    s.step('Position 1 was finished first, and it went to place 1. Whoever finishes, the result lands where it belongs.', 'out[i] = f(in[i])', () => { s.w(run(9)); });
    s.step('No lock is needed: every place has exactly one writer, and `wg.Wait()` makes all of them visible to the reader.', ['only I touch', 'wg.Wait()'], () => { s.pop(it, 0, 1.12); s.txt(foot, 'same order as the input', .1); s.w(.6); });
  }
};

SC.keyed = {
  h: 388, alt: 'Events of four users are sent to three lanes by a hash of the user name',
  build(s) {
    const U = { A: ['Asha', 2, 'val'], R: ['Ravi', 1, 'ready'], M: ['Meera', 1, 'vio'], K: ['Kabir', 0, 'block'] }, E = ['A1', 'R1', 'M1', 'A2', 'K1', 'R2', 'A3', 'M2'], ly = l => 178 + l * 58, lx = k => 252 - k * 42;
    s.box(6, 8, 388, 72, 'events, oldest on the right', null, 'chip'); const H = s.box(130, 100, 140, 36, 'hash(user) % 3', null, 'mbox', { c: 1, r: 18 }), L = [0, 1, 2].map(l => s.box(66, ly(l) - 23, 214, 46, null, null, 'lane')); [0, 1, 2].forEach(l => s.t(34, ly(l) + 5, 'lane ' + l, 'lb'));
    const W = [0, 1, 2].map(l => s.box(292, ly(l) - 23, 102, 46, 'worker ' + l, null, 'pbox', { c: 1 })), foot = s.t(200, 366, '', 'big'), it = E.map((e, i) => s.item(e, 366 - i * 46, 56, U[e[0]][2], 34)), n = [0, 0, 0], q = [[], [], []];
    const send = (i, t) => { const l = U[E[i][0]][1]; s.mv(it[i], 200, 118, .35, t); s.pop(H, t + .3, 1.06); s.mv(it[i], 60, ly(l), .3, t + .4); s.mv(it[i], lx(n[l]), ly(l), .3, t + .7); q[l].push(i); n[l]++; };
    s.step('Events of four users: A is Asha, R is Ravi, M is Meera, K is Kabir. For one user the order matters: A1 "created" must come before A2 "paid".', null, () => { it.forEach((o, i) => s.pop(o, i * .07)); s.w(.8); });
    s.step('With one shared queue, two workers could take A1 and A2 at the same moment, and A2 might finish first. So the user name picks the lane.', 'fnv.New32a', () => { s.pop([it[0], it[3]], .2, 1.35); s.pop(H, .9); s.w(1.3); });
    s.step('Asha always lands in lane 2. The hash of the same name is always the same number.', ['h.Sum32()', 'same user'], () => { send(0, 0); send(1, 1); send(2, 1.6); send(3, 2.4); s.txt(foot, 'A1, A2 → lane 2', 2.8); s.w(3.6); });
    s.step('The rest is spread the same way. Ravi and Meera share a lane by chance. That is fine, each of them is still in order.', 'l.ch[h.Sum32()', () => { [4, 5, 6, 7].forEach((i, k) => send(i, k * .6)); s.txt(foot, 'R and M share lane 1', 2.2); s.w(3); });
    s.step('One worker per lane, one event at a time. Different users still run in parallel.', 'range l.ch[i]', () => { let end = 0; q.forEach((Q, l) => Q.forEach((i, k) => { const t = k * .75 + l * .1; s.mv(it[i], 268, ly(l), .25, t); s.cls(W[l], 'pbox on', t + .1); s.fade(it[i], 0, .25, t + .4); s.pop(W[l], t + .4, 1.06); Q.slice(k + 1).forEach((o, z) => s.mv(it[o], lx(z), ly(l), .25, t + .3)); s.cls(W[l], 'pbox', t + .7); end = Math.max(end, t + .8); })); s.txt(foot, 'in order for every user', .5); s.w(end); });
    s.step('The price: lane 0 had one event and lane 1 had four. One very busy user can fill a lane while other workers have nothing to do.', null, () => { s.cls(L[1], 'lane warn'); s.pop(L[1], 0, 1.03); s.txt(foot, 'order costs balance'); s.w(.6); });
  }
};

SC.batch = {
  h: 330, alt: 'Rows collect in a tray and are written to the database together',
  build(s) {
    const sx = i => 48 + i * 42, y = 124, T = s.box(16, 78, 234, 84, 'buffer, max 5', null, 'chan'); s.slots(sx(0), 132, 5, 42, 36, 32); const DB = s.node(346, y, 'database', 'database', null, 'chip', 92, 84); s.wire(`M250 ${y}H300`);
    s.t(16, 194, 'timer', 'lb', 'start'); const bar = s.bar(60, 186, 0, 8, 'hot', 190), trips = s.t(346, 196, '0 trips', 'val'), foot = s.t(200, 304, '', 'big'); let n = 0, tr = 0;
    const row = (k, t) => { const o = s.item(++n, 24, 30, 'ready', 30); s.hide(o); s.show(o, t, .1); s.mv(o, sx(k), 30, .25, t + .05); s.mv(o, sx(k), 132, .25, t + .3); return o; };
    const flush = (os, t) => { os.forEach((o, i) => { s.cls(o, 'val', t); s.mv(o, 200 + i * 6, y + 8, .3, t); s.mv(o, 346, y, .4, t + .32); s.fade(o, 0, .1, t + .7); }); s.pop(DB, t + .7, 1.08); s.txt(trips, ++tr + (tr > 1 ? ' trips' : ' trip'), t + .75); s.wd(bar, 0, .05, t); };
    let b = [];
    s.step('Every trip to the database costs about the same, for one row or for a hundred. So collect rows and send them together.', null, () => { s.pop(T, 0, 1.03); s.pop(DB, .4); s.w(.8); });
    s.step('The first row starts a timer. It is a promise: no row waits longer than this.', 'time.After(wait)', () => { b = [row(0, 0)]; s.wd(bar, 60, 1.2, .5); s.w(1.7); });
    s.step('Four more arrive quickly and the buffer is full. It is sent straight away, and the timer is switched off.', 'len(buf) == max', () => { [1, 2, 3, 4].forEach((k, i) => b.push(row(k, i * .3))); s.wd(bar, 100, 1.4); flush(b, 1.7); s.txt(foot, '5 rows, 1 trip', 2.4); s.w(2.7); });
    s.step('Now a quiet moment. Only two rows come in, and the buffer would never fill up.', 'append(buf, r)', () => { b = [row(0, 0), row(1, .5)]; s.wd(bar, 120, 2, .5); s.txt(foot, 'waiting for more'); s.w(2.5); });
    s.step('The timer fires, and the two rows are sent as they are. Size keeps it efficient, time keeps it fresh.', 'case <-timer', () => { s.wd(bar, 190, .6); flush(b, .8); s.txt(foot, '2 rows, 1 trip', 1.5); s.w(1.8); });
    s.step('When the input closes, what is left is sent before the function returns. Forgetting this is the classic batching bug.', 'the last few rows', () => { b = [row(0, 0)]; s.wd(bar, 20, .4, .5); flush(b, 1.1); s.txt(foot, 'all 8 rows, 3 trips', 1.9); s.w(2.1); });
  }
};

SC.autoscale = {
  h: 372, alt: 'Workers appear when jobs come in and disappear when it is quiet',
  build(s) {
    const x = i => 54 + i * 97, wy = 180; s.box(6, 8, 388, 74, 'jobs coming in', null, 'chip'); s.box(6, 104, 388, 138, 'slots: at most 4 workers', null, 'room'); s.slots(x(0), 188, 4, 97, 84, 84);
    const W = [0, 1, 2, 3].map(i => s.box(x(i) - 42, 146, 84, 84, null, null, 'pbox')), wn = [0, 1, 2, 3].map(i => s.t(x(i), 164, 'W' + (i + 1), 'nm sm')), bar = [0, 1, 2, 3].map(i => s.bar(x(i) - 32, 216, 0, 6, 'run', 64)); s.hide([...W, ...wn, ...bar]);
    s.t(12, 276, 'workers alive', 'lb', 'start'); const cols = [0, 1, 2, 3].map(i => s.bar(112 + i * 70, 268, 62, 10, 'run', 62)); cols.forEach(c => s.fade(c, .16, .01)); const foot = s.t(200, 344, '', 'big');
    const J = Array.from({ length: 9 }, (_, i) => s.item(i + 1, 40 + (i < 3 ? i : (i - 3)) * 50, 56, 'ready', 30)); s.hide(J);
    const hire = (w, t) => { s.show([W[w], wn[w], bar[w]], t, .2); s.pop(W[w], t + .1, 1.08); s.fade(cols[w], 1, .2, t); }, go = (j, w, t) => { s.mv(J[j], x(w), 192, .4, t); s.cls(J[j], 'val', t + .1); s.cls(W[w], 'pbox on', t + .2); s.wd(bar[w], 0, .02, t); }, end = (j, w, t) => { s.wd(bar[w], 64, .5, t); s.cls(J[j], 'done', t + .5); s.fade(J[j], 0, .2, t + .6); s.cls(W[w], 'pbox', t + .6); s.wd(bar[w], 0, .02, t + .6); }, leave = (w, t) => { s.fade([W[w], wn[w], bar[w]], 0, .3, t); s.fade(cols[w], .16, .3, t); };
    s.step('No jobs, no workers. An idle pool costs nothing.', 'most workers', () => { s.txt(foot, '0 workers'); s.w(.5); });
    s.step('Job 1 comes in. Nobody is free to take it, but a slot is, so a worker is started for it. The same for job 2.', 'room for one more', () => { s.show(J[0], 0); hire(0, .4); go(0, 0, .6); s.show(J[1], 1); hire(1, 1.4); go(1, 1, 1.6); s.txt(foot, '1 worker', .5); s.txt(foot, '2 workers', 1.5); s.w(2.2); });
    s.step('Worker 1 has finished and is waiting. Job 3 goes straight to it: reuse before hiring.', 'someone is free', () => { end(0, 0, 0); s.show(J[2], .8); go(2, 0, 1.2); s.txt(foot, 'still 2 workers', 1.4); s.w(1.8); });
    s.step('A burst of four jobs. Two more workers start, and then all slots are taken. Jobs 6 and 7 have to wait.', 'at the limit', () => { [3, 4, 5, 6].forEach((j, k) => s.show(J[j], k * .1)); hire(2, .6); go(3, 2, .8); hire(3, 1.1); go(4, 3, 1.3); [5, 6].forEach(j => s.cls(J[j], 'block', 1.8)); s.txt(foot, '4 workers, that is the limit', 1.6); s.w(2.2); });
    s.step('As soon as a worker is free it takes the next job. The limit protects the database behind it.', 'case job = <-p.jobs', () => { end(1, 1, 0); go(5, 1, .8); end(2, 0, .4); go(6, 0, 1.2); end(3, 2, 1.2); end(4, 3, 1.5); end(5, 1, 1.7); end(6, 0, 2.1); s.w(3); });
    s.step('It gets quiet. Each worker waits for its idle time, then returns and gives its slot back.', ['p.idle', 'defer'], () => { [2, 3, 1, 0].forEach((w, k) => { leave(w, .3 + k * .45); s.txt(foot, `${3 - k} worker${k === 2 ? '' : 's'}`, .4 + k * .45); }); s.w(2.2); });
  }
};

/* ---------- scenes: classic examples ---------- */
SC.lru = {
  h: 372, alt: 'A map with keys and a list of entries ordered by last use',
  params: [{ k: 'c', label: 'Capacity', opts: [2, 3, 4], def: 3 }],
  build(s) {
    const C = s.p.c, K = ['A', 'B', 'C', 'D'], V = { A: 'Asha', B: 'Ben', C: 'Chen', D: 'Dev' }, mx = k => 62 + K.indexOf(k) * 92, gap = C === 4 ? 92 : 112, lx = i => 200 - (C - 1) * gap / 2 + i * gap, ly = 206;
    s.t(8, 22, 'map: key → place in the list', 'lb', 'start'); const M = {}; K.forEach(k => M[k] = s.box(mx(k) - 38, 34, 76, 40, k, null, 'cell', { c: 1 }));
    s.t(8, 258, 'list: used last', 'lb', 'start'); s.t(392, 258, 'unused longest', 'lb', 'end'); s.slots(lx(0), ly, C, gap, 80, 54);
    for (let i = 0; i < C - 1; i++) { s.over(s.wire(`M${lx(i) + 41} ${ly - 7}H${lx(i + 1) - 41}`)); s.over(s.wire(`M${lx(i) + 41} ${ly + 7}H${lx(i + 1) - 41}`)); }
    const N = {}, op = s.t(200, 292, '', 'mono'), foot = s.t(200, 330, '', 'big'); K.forEach(k => { N[k] = s.box(lx(0) - 38, ly - 25, 76, 50, k, V[k], 'pbox', { c: 1, par: s.top }); s.hide(N[k]); });
    let L = [], wires = []; const links = at => { wires.forEach(w => s.fade(w, 0, .15, at)); wires = L.map((k, i) => { const w = s.wire(`M${mx(k)} 74C${mx(k)} 120 ${lx(i)} 124 ${lx(i)} ${ly - 27}`, i ? '' : 'on'); s.hide(w); s.show(w, at + .3, .2); return w; }); };
    const place = (at, d = .5) => L.forEach((k, i) => s.mv(N[k], lx(i), ly, d, at)), front = (k, at) => { L = [k, ...L.filter(q => q !== k)]; s.mv(N[k], null, ly + 52, .25, at); L.forEach((q, i) => q !== k && s.mv(N[q], lx(i), ly, .35, at + .3)); s.mv(N[k], lx(0), null, .4, at + .3); s.mv(N[k], null, ly, .25, at + .72); };
    const put = (k, at) => { let out = null, t = at; if (L.length === C) { out = L.pop(); s.cls(N[out], 'pbox err', t); s.shake(N[out], t + .05); s.mv(N[out], null, ly + 90, .4, t + .5); s.fade(N[out], 0, .25, t + .7); s.cls(M[out], 'cell', t + .8); s.fade(M[out], .4, .2, t + .8); t += .9; } L = [k, ...L]; L.slice(1).forEach((q, i) => s.mv(N[q], lx(i + 1), ly, .35, t)); s.show(N[k], t + .2, .2); s.cls(N[k], 'pbox on', t + .2); s.fade(M[k], 1, .2, t + .2); s.cls(M[k], 'cell ok', t + .3); s.cls(N[k], 'pbox', t + 1.1); links(t + .1); return [out, t + 1.2]; };
    const say = (t, r, at) => { s.txt(op, t); s.txt(foot, '', 0); s.txt(foot, r, at); };
    K.forEach(k => s.fade(M[k], .4, .01));
    s.step(`A cache with room for ${C}. The map finds an entry at once. The list remembers the order of use.`, ['items map', 'order *list'], () => { K.slice(0, C).forEach((_, i) => s.pkt([lx(i), ly - 40], [lx(i), ly], i + 1, 'ready', .4, i * .1)); s.w(1); });
    let ev = [];
    s.step(C > 2 ? 'Put A, B and C. Each new entry goes to the front, and the older ones move back.' : 'Put A, B and C. Each new entry goes to the front. With room for two, A already has to leave.', 'PushFront', () => { s.txt(op, 'Put(A)  Put(B)  Put(C)'); let t = 0; ['A', 'B', 'C'].forEach(k => { const [o, e] = put(k, t); if (o) ev.push(o); t = e; }); s.txt(foot, `order: ${L.join(' ')}`, t - .3); s.w(t); });
    const get = (k, hit, miss, code) => { const h = L.includes(k); s.step(h ? hit : miss, h ? code : 'return v, false', () => { s.txt(op, `Get(${k})`); s.pop(M[k]); if (h) { s.cls(N[k], 'pbox on', .2); front(k, .3); links(.8); s.cls(N[k], 'pbox', 1.6); s.txt(foot, `hit, order: ${L.join(' ')}`, 1.3); s.w(1.7); } else { s.cls(M[k], 'cell err', .1); s.shake(M[k], .4); s.cls(M[k], 'cell', 1.1); s.txt(foot, 'miss: load it from the database', .4); s.w(1.2); } }); };
    get('A', 'Get A: the map gives its place directly, with no searching. A was just used, so it moves to the front.', 'Get A: it is not in the map any more, so this is a miss.', 'MoveToFront(e)');
    { const last = L.at(-1), full = L.length === C; s.step(full ? `Put D: the cache is full. The last in the list is ${last}, unused for the longest time. It leaves the list and the map.` : 'Put D: there is still room for a fourth entry, so nobody has to leave.', full ? ['c.order.Back()', 'delete(c.items'] : 'PushFront', () => { s.txt(op, 'Put(D)'); s.txt(foot, full ? `${last} has to go` : ''); const [, t] = put('D', .3); s.txt(foot, `order: ${L.join(' ')}`, t - .2); s.w(t); }); }
    get('B', 'Get B: still there, because this cache is big enough for all four.', C === 3 ? 'Get B: gone. A would have been the victim, but the earlier `Get A` saved it. That is LRU in one sentence.' : 'Get B: gone as well. A cache that is too small throws out what you need next.', 'MoveToFront(e)');
    s.step('Every operation is one map lookup and a few pointer changes. It takes the same time with ten entries or ten million.', 'c.mu.Lock()', () => { s.txt(op, 'Get and Put: O(1)'); s.txt(foot, 'map to find, list to order'); s.pop(foot); s.w(.6); });
  }
};

SC.shardmap = {
  h: 372, alt: 'Eight goroutines write to a map that is split into parts with their own locks',
  params: [{ k: 'n', label: 'Shards', opts: [1, 2, 4], def: 4 }],
  build(s) {
    const n = s.p.n, hash = [0, 1, 2, 3, 1, 0, 3, 2], w = Math.min(120, (388 - (n - 1) * 8) / n), sx = i => 200 - (n * w + (n - 1) * 8) / 2 + w / 2 + i * (w + 8), gx = i => 32 + i * 48;
    s.t(8, 22, 'eight goroutines, each wants to write one key', 'lb', 'start'); const H = s.box(130, 76, 140, 34, 'hash(key)', null, 'mbox', { c: 1, r: 17 });
    const S = Array.from({ length: n }, (_, i) => s.box(sx(i) - w / 2, 206, w, 88, null, null, 'chan')), lk = S.map((_, i) => s.box(sx(i) - 34, 214, 68, 26, 'free', null, 'lock ok', { c: 1, r: 8 })), bar = S.map((_, i) => s.bar(sx(i) - w / 2 + 10, 280, 0, 6, 'run', w - 20)); S.forEach((_, i) => s.t(sx(i), 312, n > 1 ? 'shard ' + i : 'one map', 'lb'));
    const g = Array.from({ length: 8 }, (_, i) => G(s, i + 1, gx(i), 50, 'ready', 14)), foot = s.t(200, 352, '', 'big'), q = S.map(() => []); g.forEach((_, i) => q[hash[i] % n].push(i));
    const spot = (i, k, m) => { if (n > 1) return [sx(i) + (m > 1 ? (k % 2 ? 17 : -17) : 0), 186 - Math.floor(k / 2) * 32]; return [200 + (k - (m - 1) / 2) * 34, 182]; };
    s.step(n > 1 ? `A map cut into ${n} smaller maps. Each one has its own lock.` : 'One map, one lock. This is the simple version, and often good enough.', n > 1 ? 's    [shards]shard[V]' : 'mu sync.RWMutex', () => { S.forEach((b, i) => s.pop(b, i * .12, 1.05)); s.w(.9); });
    s.step(n > 1 ? 'The hash of the key picks the shard. The same key always goes to the same one.' : 'All eight goroutines want the same lock, whatever their key is.', n > 1 ? 'maphash.String' : 's.mu.Lock()', () => { g.forEach((o, i) => { const t = i * .22, l = hash[i] % n, k = q[l].indexOf(i); s.mv(o, 200, 92, .3, t); s.mv(o, ...spot(l, k, q[l].length), .35, t + .32); s.cls(o, 'block', t + .6); }); s.txt(foot, n > 1 ? `about ${8 / n} per lock` : '8 in one line', 2); s.w(2.5); });
    let end = 0; s.step(n > 1 ? `Now ${n} goroutines write at the same moment, each in its own part.` : 'One writes, seven wait. Then the next one. The other CPU cores have nothing to do.', ['s.mu.Lock()', 's.m[k] = v'], () => {
      q.forEach((Q, l) => Q.forEach((i, k) => { const t = k * .8; s.mv(g[i], sx(l), 260, .25, t); s.cls(g[i], 'run', t + .1); s.cls(lk[l], 'lock err', t + .1); s.txt(lk[l].t, 'locked', t + .1); s.wd(bar[l], 0, .02, t); s.wd(bar[l], w - 20, .4, t + .2); s.fade(g[i], 0, .12, t + .64); s.cls(lk[l], 'lock ok', t + .7); s.txt(lk[l].t, 'free', t + .7); s.wd(bar[l], 0, .02, t + .7); Q.slice(k + 1).forEach((o, z) => s.mv(g[o], ...spot(l, z, Math.max(2, Q.length - k - 1)), .2, t + .3)); end = Math.max(end, k + 1); })); s.txt(foot, `${end} rounds for 8 writes`, end * .8); s.w(end * .8 + .2);
    });
    s.step(n > 1 ? `Eight writes in ${end} rounds instead of eight. Two keys in the same shard still wait for each other.` : 'Eight writes, eight rounds. Now choose 4 shards and compare.', null, () => { s.pop(foot); s.w(.5); });
    s.step('The price: anything about the whole map, such as counting all keys, has to visit every shard. Measure first, and split only if the lock is really the problem.', 'const shards', () => { S.forEach((b, i) => s.pop(b, i * .2, 1.05)); s.w(n * .2 + .4); });
  }
};

SC.pubsub = {
  h: 372, alt: 'A publisher, a broker, and three subscribers with their own buffers',
  build(s) {
    const x = [70, 200, 330], nm = ['mail', 'search', 'reports'], P = s.box(140, 8, 120, 40, 'publisher', null, 'pbox', { c: 1 }), B = s.box(100, 78, 200, 46, 'broker', null, 'mbox', { c: 1 }); s.wire('M200 48V78');
    const w = x.map(v => s.wire(`M200 124C200 148 ${v} 136 ${v} 164`)), Q = x.map(v => s.box(v - 56, 164, 112, 58, null, null, 'chan')); x.forEach(v => s.t(v, 180, 'buffer', 'lb')); x.forEach(v => s.slots(v - 20, 202, 2, 40, 34, 28));
    const S = x.map((v, i) => s.box(v - 56, 246, 112, 62, nm[i], i === 1 ? 'slow' : 'fast', 'pbox', { c: 1 })), foot = s.t(200, 350, '', 'big'), qd = [[], [], []];
    const pub = (n, t) => { s.pkt([200, 30], [200, 100], 'E' + n, 'val', .35, t); s.pop(B, t + .35, 1.05); x.forEach((v, i) => { if (!w[i].off) { const o = s.item('E' + n, 200, 116, 'ready', 32); s.hide(o); s.show(o, t + .4, .05); if (qd[i].length < 2) { s.mv(o, v - 20 + qd[i].length * 40, 202, .35, t + .42); qd[i].push(o); if (i !== 1) { s.mv(o, v, 262, .3, t + .95); s.cls(o, 'done', t + .95); s.fade(o, 0, .15, t + 1.2); qd[i].pop(); } } else { s.mv(o, v, 148, .3, t + .42); s.cls(o, 'err', t + .7); s.shake(o, t + .74); s.fade(o, 0, .25, t + 1.15); s.cls(Q[i], 'chan err', t + .7); } } }); };
    s.step('Three services want to hear about orders. Each subscribes and gets its own channel with a small buffer.', 'make(chan T, buf)', () => { Q.forEach((b, i) => { s.pop(b, i * .2, 1.06); s.cls(w[i], 'on', i * .2); }); s.w(.9); });
    s.step('One event is published. The broker sends a copy to every subscriber. The publisher does not know who they are.', ['range b.subs', 'case ch <- v'], () => { pub(1, 0); s.txt(foot, '1 event, 3 copies', .8); s.w(1.5); });
    s.step('Mail and reports read quickly. Search is slow, so its events stay in the buffer. After E2 it is full.', 'case ch <- v', () => { pub(2, 0); s.cls(Q[1], 'chan warn', .9); s.txt(foot, 'search is falling behind', .9); s.w(1.5); });
    s.step('E3 does not fit any more. Search misses it, but nobody else has to wait. That is what `default` is for.', 'default:', () => { pub(3, 0); s.txt(foot, 'only search misses E3', .8); s.w(1.6); });
    s.step('Without `default`, one slow subscriber would stop the publisher and with it everybody else.', 'default:', () => { s.pop(S[1]); s.w(.5); });
    s.step('Reports unsubscribes. Its channel is closed under the full lock, so no `Publish` can be sending to it at that moment.', ['delete(b.subs, ch)', 'close(ch)'], () => { s.cls(w[2], ''); s.fade([w[2], Q[2], S[2]], .25, .4, .3); s.txt(foot, 'closed safely', .4); s.w(.9); });
  }
};

SC.turns = {
  h: 360, alt: 'Goroutines in a ring pass a number around and print in order',
  params: [{ k: 'n', label: 'Goroutines', opts: [2, 3, 4], def: 3 }],
  build(s) {
    const n = s.p.n, MAX = 8, cx = 200, cy = 124, R = 84, a = i => -Math.PI / 2 + i * 2 * Math.PI / n + (n === 2 ? -Math.PI / 2 : 0), P = i => [cx + (n === 2 ? 1.5 : 1.35) * R * Math.cos(a(i)), cy + R * Math.sin(a(i))], cv = (p, q) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [mx + dy / l * 26, my - dx / l * 26]; };
    const W = Array.from({ length: n }, (_, i) => { const p = P(i), q = P((i + 1) % n), c = cv(p, q); return s.wire(`M${p[0]} ${p[1]}Q${c[0]} ${c[1]} ${q[0]} ${q[1]}`); }), T = W.map((_, i) => s.tok('G' + (i + 1), ...P(i), 'block', 23));
    s.box(6, 240, 388, 66, 'printed', null, 'donebox'); const ox = i => 40 + i * 46, foot = s.t(200, 342, '', 'big'), num = s.item(1, cx, cy, 'val', 30); s.hide(num);
    const pos = i => { const p = P(i), k = n === 2 ? .66 : .56; return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]; };
    const turn = (v, t) => { const i = (v - 1) % n, b = (i + n - 1) % n; if (v > 1) { s.cls(T[b], 'block', t); s.cls(W[b], 'on', t); s.cls(W[b], '', t + .5); } s.txt(num, v, t); s.mv(num, ...pos(i), .35, t); s.cls(T[i], 'run', t + .3); s.pkt(P(i), [ox(v - 1), 286], v, 'done', .35, t + .4); const o = s.item(v, ox(v - 1), 286, 'done', 30); s.hide(o); s.show(o, t + .78, .05); };
    s.step(`${n} goroutines should print 1 to ${MAX} strictly in turn. All of them start, and all of them wait on their own channel.`, 'range in', () => { T.forEach((o, i) => s.pop(o, i * .12)); s.txt(foot, 'everybody waits'); s.w(.9); });
    s.step('`main` puts the number 1 into the first channel. Holding the number means: it is your turn.', 'ring[0] <- 1', () => { s.show(num, 0, .1); turn(1, .3); s.txt(foot, 'G1 has the number', .6); s.w(1.3); });
    s.step('G1 prints, adds one and passes the number on. Then it waits again. Only the holder may print.', 'out <- n + 1', () => { turn(2, 0); turn(3, 1); s.txt(foot, 'the number is the permission', .3); s.w(2); });
    s.step('Round and round. The order is guaranteed by the channels. No sleep, no lock, no luck.', ['fmt.Printf', 'out <- n + 1'], () => { for (let v = 4; v <= MAX; v++) turn(v, (v - 4) * .9); s.w((MAX - 4) * .9 + .95); });
    s.step(`${MAX} is the last number. That goroutine returns and closes the next channel. The next one stops and closes too, all the way round.`, ['n == max', 'defer close(out)'], () => { s.fade(num, 0, .2); const l = (MAX - 1) % n; for (let k = 0; k < n; k++) { const i = (l + k) % n; s.cls(T[i], 'done', k * .4); s.pop(T[i], k * .4); s.cls(W[i], 'warn', k * .4 + .1); s.fade(W[i], .2, .2, k * .4 + .4); } s.txt(foot, 'all stopped, no leak', n * .4); s.w(n * .4 + .5); });
  }
};

SC.breaker = {
  h: 372, alt: 'Three states of a circuit breaker above, calls to a service below',
  build(s) {
    const sx = [66, 200, 334], St = ['closed', 'open', 'half-open'].map((t, i) => s.box(sx[i] - 54, 38, 108, 48, t, ['calls pass', 'calls stop', 'one test call'][i], i ? 'cell' : 'cell on', { c: 1 }));
    s.arrow('M122 62H142'); s.arrow('M256 62H276'); s.wire('M334 38V16H66V34', 'ar'); s.t(200, 32, 'the test worked', 'lb');
    const A = s.node(46, 196, 'server', 'shop', null, 'pbox', 80, 74), D = s.node(354, 196, 'credit-card', 'payment', null, 'pbox', 80, 74), gate = s.box(180, 150, 40, 92, null, null, 'lock ok', { r: 8 }); s.wire('M88 196H312', 'pipe'); s.icon(200, 196, 'zap', 22); s.t(200, 134, 'breaker', 'lb');
    s.t(8, 282, 'failures in a row', 'lb', 'start'); const f = [0, 1, 2].map(i => s.tok('', 146 + i * 28, 278, 'idle', 9)), cool = s.t(250, 282, 'cool-down', 'lb', 'start'), bar = s.bar(318, 274, 0, 8, 'hot', 74), foot = s.t(200, 344, '', 'big');
    const good = t => { s.flow([[96, 184], [304, 184]], 'pay', 'val', .5, t); s.flow([[304, 210], [96, 210]], 'ok', 'done', .5, t + .55); }, bad = (t, k) => { s.flow([[96, 184], [304, 184]], 'pay', 'val', .5, t); s.shake(D, t + .55); s.flow([[304, 210], [96, 210]], '503', 'err', .5, t + .75); s.cls(f[k], 'err', t + 1.2); s.pop(f[k], t + 1.2); };
    const state = (i, c, t) => { St.forEach((b, k) => s.cls(b, k === i ? c : 'cell', t)); s.pop(St[i], t); };
    s.step('Closed is the normal state, as with a fuse at home: current flows. Every call goes through to the payment service.', 'err := call()', () => { good(0); s.txt(foot, 'all is well', .9); s.w(1.3); });
    s.step('The payment service gets into trouble. The breaker counts failures in a row. A success would set the count back to zero.', 'b.fails++', () => { s.cls(D, 'pbox err'); [0, 1, 2].forEach(k => bad(k * 1.1, k)); s.txt(foot, '3 failures in a row', 3.4); s.w(3.7); });
    s.step('Three is the limit, so the breaker opens. From now on calls are refused right here, without even trying.', ['b.fails >= b.limit {', 'return ErrOpen'], () => { state(1, 'cell err', 0); s.cls(gate, 'lock err'); s.pop(gate); [0, 1, 2].forEach(k => { const o = s.flow([[96, 184], [160, 184], [96, 210]], 'pay', 'hot', .3, .5 + k * .7); }); s.wd(bar, 40, 2.4, .2); s.txt(foot, 'fail fast: answer in microseconds', .6); s.w(2.7); });
    s.step('Both sides win. The shop does not hang in timeouts, and the payment service gets a quiet moment to recover.', 'time.Now().Before(b.until)', () => { s.wd(bar, 74, 1.4); s.cls(D, 'pbox', 1.2); s.w(1.5); });
    s.step('The cool-down is over: half-open. Exactly one call may go through as a test. All others are still refused.', 'half-open', () => { state(2, 'cell warn', 0); s.cls(gate, 'lock'); s.wd(bar, 0, .2); good(.5); s.txt(foot, 'one test call', .5); s.w(1.8); });
    s.step('It worked, so the breaker closes and the count is back at zero. If it had failed, the breaker would open for another cool-down.', 'b.fails = 0', () => { state(0, 'cell on', 0); s.cls(gate, 'lock ok'); f.forEach(o => s.cls(o, 'idle', .1)); good(.5); s.txt(foot, 'back to normal', .3); s.w(1.8); });
  }
};

/* ---------- scenes: the full problem ---------- */
SC.jobqueue = {
  h: 398, alt: 'Jobs enter a queue, go to three workers, and end as done or failed; failed tries wait and come back',
  build(s) {
    const qx = i => 34 + i * 44, wx = [70, 200, 330], wy = 134, rx = i => 34 + i * 40, dx = i => 27 + i * 34.6;
    s.box(6, 8, 250, 66, 'queue', null, 'chan'); s.slots(qx(0), 52, 5, 44, 34, 30); const R = s.box(264, 8, 130, 66, 'rejected', null, 'cell');
    const W = wx.map((v, i) => { const b = s.box(v - 58, 90, 116, 78, null, null, 'pbox'); s.t(v, 107, 'worker ' + (i + 1), 'nm sm'); return b; }), bar = wx.map(v => s.bar(v - 46, 155, 0, 6, 'run', 92));
    const K = s.box(6, 184, 388, 60, 'waiting for another try', null, 'parkbox'), D = s.box(6, 260, 250, 66, 'done', null, 'donebox'), X = s.box(264, 260, 130, 66, 'failed list', null, 'cell'), foot = s.t(200, 368, '', 'big');
    const it = Array.from({ length: 9 }, (_, i) => s.item(i + 1, -20, 52, 'ready', 30)); let dn = 0;
    const inq = (i, k, t, d = .4) => s.mv(it[i], qx(k), 52, d, t), take = (i, w, t) => { s.mv(it[i], wx[w], wy, .35, t); s.cls(it[i], 'val', t + .15); s.cls(W[w], 'pbox on', t + .2); s.wd(bar[w], 0, .02, t); }, work = (w, t, d = .7) => s.wd(bar[w], 92, d, t), ok = (i, w, t) => { s.cls(it[i], 'done', t); s.mv(it[i], dx(dn++), 306, .4, t + .05); s.cls(W[w], 'pbox', t + .1); s.wd(bar[w], 0, .02, t + .1); }, fail = (i, w, k, t) => { s.cls(it[i], 'err', t); s.shake(it[i], t); s.mv(it[i], rx(k), 226, .4, t + .4); s.cls(it[i], 'block', t + .6); s.cls(W[w], 'pbox', t + .4); s.wd(bar[w], 0, .02, t + .4); };
    s.step('Jobs 1, 2 and 3 go straight to the three workers. Jobs 4 to 8 fill the queue. `Submit` answers `nil`: accepted.', ['p.pending.Add(1)', 'case p.queue <- j'], () => { [0, 1, 2].forEach(i => { inq(i, 0, i * .3); take(i, i, i * .3 + .4); }); [3, 4, 5, 6, 7].forEach((i, k) => inq(i, k, 1.1 + k * .2)); s.txt(foot, '8 accepted', 1.8); s.w(2.4); });
    s.step('Job 9 finds the queue full. `Submit` does not wait. It says `ErrFull`, and the producer decides what to do.', 'return ErrFull', () => { s.mv(it[8], 330, -14, .01, 0); s.mv(it[8], 330, 52, .5, .1); s.cls(it[8], 'err', .5); s.shake(it[8], .65); s.cls(R, 'cell err', .5); s.txt(foot, '8 accepted, 1 rejected', .6); s.w(1.2); });
    s.step('Job 1 works. Job 2 fails. It does not go back at once, it waits in a small goroutine of its own. Worker 2 is free again straight away.', ['go p.retryLater', 'err == nil'], () => {
      [0, 1, 2].forEach(w => work(w, 0)); ok(0, 0, .8); fail(1, 1, 0, .8); ok(2, 2, 1); take(3, 0, 1.5); take(4, 1, 1.7); take(5, 2, 1.9); [6, 7].forEach((i, k) => inq(i, k, 1.9)); s.txt(foot, 'job 2: try 1 of 4 failed', 1); s.w(2.5);
    });
    s.step('After about a second job 2 joins the queue again, like any other job. Then it gets its second try.', 'range p.queue', () => {
      [0, 1, 2].forEach(w => work(w, 0)); inq(1, 2, .3, .5); s.cls(it[1], 'ready', .5); ok(3, 0, .8); ok(4, 1, .9); ok(5, 2, 1); take(6, 0, 1.3); take(7, 1, 1.45); take(1, 2, 1.6); s.txt(foot, 'job 2: second try', 1.8); s.w(2.2);
    });
    s.step('It fails again, and again. The waits get longer: 1, 2, then 4 seconds. After the fourth try there is no other one.', 'job.Attempt > p.maxRetry', () => {
      [0, 1, 2].forEach(w => work(w, 0)); ok(6, 0, .8); ok(7, 1, .9); let t = .8; [3, 4].forEach(n => { fail(1, 2, 0, t); s.txt(foot, `job 2: try ${n - 1} failed`, t); inq(1, 0, t + 1.5); s.cls(it[1], 'ready', t + 1.6); take(1, 2, t + 2); work(2, t + 2.35, .5); t += 2.95; });
      s.cls(it[1], 'err', t); s.shake(it[1], t); s.mv(it[1], 330, 306, .5, t + .4); s.cls(X, 'cell err', t + .7); s.cls(W[2], 'pbox', t + .5); s.wd(bar[2], 0, .02, t + .5); s.txt(foot, 'job 2: try 4 failed, stored', t + .4); s.w(t + 1.1);
    });
    s.step('8 accepted = 7 done + 1 failed. This sum must always work out. If it does not, the program is losing jobs.', ['p.settle(job, nil)', 'p.settle(job, err)'], () => { s.pop([D, X], .1, 1.04); s.txt(foot, '8 = 7 done + 1 failed'); s.pop(foot, .2); s.w(.8); });
  }
};

/* The same numbers as in the program: a job every 300 ms, 700 ms of work, 10 places, 3 retries. A small event simulation, played at real speed. */
const jobSim = (W, f, N = 50) => {
  const rnd = (j, a) => { let h = Math.imul(j * 8 + a + 2017, 2654435761) >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; h = Math.imul(h, 3266489917) >>> 0; h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  const ev = Array.from({ length: N }, (_, j) => ({ t: (j + 1) * .3, k: 'new', j })), log = [], Q = [], late = [], free = Array(W).fill(true), tries = Array(N).fill(0), END = N * .3 + .05;
  const pump = t => { while (late.length && Q.length < 10) { const j = late.shift(); Q.push(j); log.push({ t, k: 'back', j }); } for (let w = 0; w < W; w++) if (free[w] && Q.length) { const j = Q.shift(); free[w] = false; tries[j]++; log.push({ t, k: 'take', j, w, q: [...Q] }); ev.push({ t: t + .7, k: 'end', j, w }); if (late.length) { const l = late.shift(); Q.push(l); log.push({ t, k: 'back', j: l }); } } };
  while (ev.length) {
    ev.sort((a, b) => a.t - b.t); const e = ev.shift(); if (e.t > END) break; const { t, j, w } = e;
    if (e.k === 'new') { if (Q.length >= 10) log.push({ t, k: 'reject', j }); else { Q.push(j); log.push({ t, k: 'in', j, p: Q.length - 1 }); } }
    if (e.k === 'wake') { if (Q.length >= 10) late.push(j); else { Q.push(j); log.push({ t, k: 'back', j, p: Q.length - 1 }); } }
    if (e.k === 'end') { free[w] = true; if (rnd(j, tries[j]) >= f) log.push({ t, k: 'done', j, w }); else if (tries[j] > 3) log.push({ t, k: 'dead', j, w }); else { log.push({ t, k: 'fail', j, w }); const d = 2 ** (tries[j] - 1); ev.push({ t: t + d / 2 + rnd(j, tries[j] + 4) * d / 2, k: 'wake', j }); } }
    pump(t);
  }
  return log;
};
SC.jobload = {
  h: 366, alt: 'A simulation of the job queue with counters for done, failed and rejected jobs',
  params: [{ k: 'w', label: 'Workers', opts: [2, 3, 5], def: 3 }, { k: 'f', label: 'Failures in %', opts: [0, 40, 70], def: 40 }],
  build(s) {
    const W = s.p.w, f = s.p.f / 100, log = jobSim(W, f), N = 50, qx = i => 30 + i * 37.8, bw = Math.min(96, (388 - (W - 1) * 8) / W), wx = i => 200 - (W * bw + (W - 1) * 8) / 2 + bw / 2 + i * (bw + 8), px = i => 26 + i * 31.6;
    s.box(6, 8, 388, 66, 'queue, 10 places', null, 'chan'); s.slots(qx(0), 53, 10, 37.8, 28, 28, 'round'); const nq = s.t(384, 28, '0', 'val', 'end');
    const B = Array.from({ length: W }, (_, i) => s.box(wx(i) - bw / 2, 88, bw, 70, null, null, 'pbox')), bar = B.map((_, i) => s.bar(wx(i) - bw / 2 + 10, 144, 0, 6, 'run', bw - 20)); B.forEach((_, i) => s.t(wx(i), 104, 'W' + (i + 1), 'nm sm'));
    s.box(6, 172, 388, 60, 'waiting for another try', null, 'parkbox'); const st = ['done', 'failed', 'rejected'].map((n, i) => { s.box(6 + i * 132, 246, 124, 62, null, null, ['donebox', 'cell', 'cell'][i]); s.t(68 + i * 132, 299, n, 'lb'); return s.t(68 + i * 132, 278, '0', 'big'); }), foot = s.t(200, 344, '', 'big');
    const it = Array.from({ length: N }, (_, j) => s.tok(j + 1, 420, 53, 'ready', 12)), park = Array(12).fill(null), at = {}, enter = (j, t) => s.fade(it[j], 1, .05, t), c = { done: 0, dead: 0, reject: 0 }; let Q = []; s.hide(it);
    const show = t => { Q.forEach((j, i) => { if (at[j] !== i) { at[j] = i; s.mv(it[j], qx(i), 53, .22, t); } }); s.txt(nq, Q.length, t); }, leave = (j, x, y, t, cl) => { s.cls(it[j], cl, t); s.mv(it[j], x, y, .35, t + .03); s.fade(it[j], 0, .12, t + .4); };
    const play = (a, b) => { for (const e of log) { if (e.t < a || e.t >= b) continue; const { j, w } = e, t = e.t - a;
      if (e.k === 'in') { enter(j, t); Q.push(j); show(t); } if (e.k === 'back') { const k = park.indexOf(j); if (k >= 0) park[k] = null; Q.push(j); s.cls(it[j], 'ready', t); show(t); }
      if (e.k === 'take') { Q = Q.filter(q => q !== j); delete at[j]; s.mv(it[j], wx(w), 126, .2, t); s.cls(it[j], 'run', t + .05); s.cls(B[w], 'pbox on', t); s.wd(bar[w], 0, .01, t); s.wd(bar[w], bw - 20, .66, t + .02); show(t); }
      if (e.k === 'reject') { enter(j, t); c.reject++; s.mv(it[j], 384, 84, .2, t); s.cls(it[j], 'err', t); s.mv(it[j], 332, 276, .35, t + .2); s.fade(it[j], 0, .1, t + .55); s.txt(st[2], c.reject, t + .5); }
      if (['done', 'dead', 'fail'].includes(e.k)) s.cls(B[w], 'pbox', t);
      if (e.k === 'done') { c.done++; leave(j, 68, 276, t, 'done'); s.txt(st[0], c.done, t + .4); } if (e.k === 'dead') { c.dead++; leave(j, 200, 276, t, 'err'); s.txt(st[1], c.dead, t + .4); }
      if (e.k === 'fail') { let k = park.indexOf(null); if (k < 0) k = 11; park[k] = j; s.cls(it[j], 'block', t); s.mv(it[j], px(k), 214, .3, t); } } };
    const tries = [0, 1, 2, 3].reduce((q, k) => q + f ** k, 0), need = tries * .7 / .3;
    s.step(`The numbers from the program: a new job every 0.3 seconds, 0.7 seconds of work, 10 places. Here with ${W} workers and ${s.p.f}% failures.`, null, () => { B.forEach((b, i) => s.pop(b, i * .1, 1.06)); s.w(.9); });
    s.step(f ? 'Real speed. Watch the orange jobs: every failed try comes back and needs a worker a second time.' : 'Real speed. No failures, so every job needs exactly one visit to a worker.', null, () => { play(0, 7); s.w(7.6); });
    const inn = () => N - c.done - c.dead - c.reject;
    s.step('Another eight seconds. Look at the queue: does it stay short, or does it fill up?', null, () => { play(7, 15.06); s.w(8.6); });
    s.step(c.reject ? `50 jobs came in and ${c.reject} ${c.reject > 1 ? 'were' : 'was'} rejected. ${Q.length >= 9 ? 'The queue is full and stays full, so this goes on.' : 'The queue is under pressure.'}` : `50 jobs came in and none was rejected. ${Q.length >= 9 ? 'But now the queue is full, so the next ones will be.' : Q.length > 5 ? 'But the queue is long and still growing.' : 'The queue stays short.'}`, null, () => { s.txt(foot, `${c.done} done, ${c.dead} failed, ${c.reject} rejected, ${inn()} inside`); s.pop(st, 0, 1.2); s.w(.6); });
    s.step(`${f ? `With ${s.p.f}% failures a job needs ${tries.toFixed(1)} tries on average` : 'One try per job'}. That is work for ${need.toFixed(1)} workers, and you have ${W}. ${need > W ? 'No queue is long enough to fix that.' : need > W * .9 ? 'Just enough, with little room for bursts.' : 'Enough, with some room for bursts.'}`, null, () => { s.txt(foot, `needs ${need.toFixed(1)}, has ${W}`); s.pop(foot); s.w(.6); });
  }
};

SC.jobstop = {
  h: 372, alt: 'What happens to jobs in the queue, at the workers and in retry when the program is told to stop',
  params: [{ k: 'v', label: 'Version', opts: ['first', 'fixed'], def: 'first' }],
  build(s) {
    const old = s.p.v === 'first', wx = [70, 200, 330], Q = s.box(6, 8, 250, 62, 'queue', null, 'chan'), P = s.box(266, 8, 128, 62, 'producer', 'sends jobs', 'pbox'); s.arrow('M264 48H238', 'ar');
    const W = wx.map((v, i) => { const b = s.box(v - 58, 84, 116, 78, null, null, 'pbox on'); s.t(v, 101, 'worker ' + (i + 1), 'nm sm'); return b; }), bar = wx.map((v, i) => s.bar(v - 46, 149, [60, 35, 15][i], 6, 'run', 92));
    const K = s.box(6, 176, 388, 60, 'asleep until the next try', null, 'parkbox'), D = s.box(6, 250, 250, 60, 'done', null, 'donebox'), X = s.box(266, 250, 128, 60, old ? 'lost' : 'failed list', null, 'cell'), foot = s.t(200, 346, '', 'big');
    const ids = [11, 12, 13, 14, 15, 8, 9], pos = [[70, 128], [200, 128], [330, 128], [40, 50], [84, 50], [40, 218], [84, 218]], it = ids.map((n, i) => s.item(n, ...pos[i], i < 3 ? 'val' : i < 5 ? 'ready' : 'block', 34)); let dn = 0;
    const ok = (i, w, t) => { s.wd(bar[w], 92, .4, t); s.cls(it[i], 'done', t + .4); s.mv(it[i], 34 + dn++ * 38, 292, .4, t + .45); s.wd(bar[w], 0, .02, t + .45); }, home = (w, t) => { s.cls(W[w], 'pbox', t); s.fade(W[w], .35, .3, t); }, take = (i, w, t) => { s.mv(it[i], wx[w], 128, .35, t); s.cls(it[i], 'val', t + .1); }, sig = s.item('Ctrl+C', 200, -16, 'hot', 72);
    s.step('Seven accepted jobs are inside: three at the workers, two in the queue, two asleep before their next try. Then somebody presses Ctrl+C.', null, () => { it.forEach((o, i) => s.pop(o, i * .06)); s.mv(sig, 200, 76, .4, .8); s.pop(sig, 1.3); s.fade(sig, 0, .2, 1.8); s.txt(foot, '7 jobs inside', .4); s.w(2.1); });
    if (old) {
      s.step('The first version calls `cancel()`. The producer stops, and every worker leaves after the job it has in hand.', null, () => { s.txt(P.s, 'stopped'); s.fade(P, .4, .3); [0, 1, 2].forEach(w => { ok(w, w, w * .2); home(w, w * .2 + .9); }); s.txt(foot, '3 done, 4 still inside', 1.4); s.w(1.8); });
      s.step('Jobs 14 and 15 are still in the queue. Nobody will take them out again.', null, () => { [3, 4].forEach((i, k) => { s.cls(it[i], 'err', k * .1); s.shake(it[i], k * .1); s.mv(it[i], 296 + k * 40, 292, .5, .7 + k * .1); }); s.cls(X, 'cell err', 1); s.w(1.5); });
      s.step('Jobs 8 and 9 are asleep in `time.Sleep`, which does not listen to the context. The program ends while they sleep.', null, () => { s.shake(K); [5, 6].forEach((i, k) => { s.cls(it[i], 'err', .4); s.fade(it[i], .35, .3, .7 + k * .1); }); s.txt(foot, '4 accepted jobs lost, no message', .6); s.pop(foot, .6); s.w(1.3); });
      s.step('Measured with the original numbers: in 60 of 60 test runs jobs were lost, 4 of about 63 on average. Now choose "fixed".', null, () => { s.w(.5); });
    } else {
      s.step('Step 1: close the door. `Submit` now answers `ErrClosed`. Everything already inside is still welcome.', 'p.closed = true', () => { s.txt(P.s, 'ErrClosed'); s.cls(P, 'pbox err'); s.fade(P, .5, .3, .5); s.txt(foot, 'no new jobs', .3); s.w(.9); });
      s.step('Step 2: wait until every accepted job is settled. `pending` counts them: seven at the start, one less for each that ends.', 'p.pending.Wait()', () => {
        [0, 1, 2].forEach(w => ok(w, w, w * .15)); take(3, 0, 1); take(4, 1, 1.15); [5, 6].forEach((i, k) => { s.mv(it[i], 40 + k * 44, 50, .5, 1.5); s.cls(it[i], 'ready', 1.6); }); ok(3, 0, 1.45); ok(4, 1, 1.6); take(5, 2, 2.2); take(6, 0, 2.4); ok(5, 2, 2.7); ok(6, 0, 2.95); [[4, .9], [2, 2.2], [0, 3.6]].forEach(([n, t]) => s.txt(foot, `pending: ${n}`, t)); s.txt(foot, 'pending: 7', 0); s.w(3.9);
      });
      s.step('Step 3: with nothing pending, nobody can send any more. So it is safe to close the queue, and the workers’ `range` ends.', ['close(p.queue)', 'p.workers.Wait()'], () => { s.cls(Q, 'chan warn'); [0, 1, 2].forEach(w => home(w, .3 + w * .2)); s.txt(foot, '7 inside, 7 settled', .5); s.pop(foot, .5); s.w(1.2); });
      s.step('And if a job hangs? After the grace period the context is cancelled. Whatever is left goes to the failed list, with the reason. Still nothing is lost.', 'time.AfterFunc', () => { s.pop(X, .1, 1.06); s.cls(X, 'cell warn', .1); s.w(.7); });
    }
  }
};

/* Still diagrams for the topics added with the worker pool chapters */
DG.poolstop = { h: 250, alt: 'Time line of a stop: first finish, then stop now, then the platform kills the process',
  draw(s) {
    s.t(200, 24, 'a good service uses both, one after the other', 'nm sm'); s.wire('M20 120H380', 'pipe');
    s.box(28, 92, 170, 56, 'finish first', 'close(jobs)', 'donebox', { c: 1 }); s.box(204, 92, 96, 56, 'stop now', 'cancel()', 'parkbox warn', { c: 1 }); s.box(306, 92, 78, 56, 'killed', 'too late', 'cell err', { c: 1 });
    [[28, '0 s', 'SIGTERM'], [201, '10 s', 'grace is over'], [303, '30 s', 'SIGKILL']].forEach(([x, a, b], i) => { s.arrow(`M${x} 72V88`, 'ar'); s.t(x + (i ? 0 : 4), 64, a, 'mono', i ? 'middle' : 'start'); s.t(i > 1 ? 390 : x + (i ? 0 : -8), 172, b, 'lb', i > 1 ? 'end' : i ? 'middle' : 'start'); });
    s.t(200, 212, '10 s is your choice, 30 s is the default of Kubernetes', 'lb'); s.t(200, 236, 'most days only the green part happens', 'lb');
  } };

DG.backpressure = { h: 290, alt: 'Who pays when the queue is full: the producer, the new job or the oldest job',
  draw(s) {
    s.t(200, 24, 'the queue is full: who pays for it?', 'nm sm'); [['wait', 'the producer', 'it stands still', 'clock', 'parkbox', 'files, pipelines'], ['reject', 'the new job', 'it is sent away', 'circle-x', 'cell err', 'web APIs'], ['drop oldest', 'the oldest job', 'it is thrown out', 'inbox', 'chip', 'live positions']].forEach(([a, b, c, ic, k, u], i) => { const y = 72 + i * 74; s.box(8, y - 30, 384, 62, null, null, k); s.icon(36, y, ic, 26); s.t(66, y - 3, a, 'nm', 'start'); s.t(66, y + 16, u, 'lb', 'start'); s.t(380, y - 3, b, 'nm sm', 'end'); s.t(380, y + 16, c, 'lb', 'end'); });
    s.t(200, 278, 'there is no free option, only a fitting one', 'lb');
  } };

DG.retry = { h: 268, alt: 'Two groups of errors: those worth another try and those that will never work',
  draw(s) {
    s.box(8, 12, 188, 206, 'try again', 'it may work later', 'donebox'); s.box(204, 12, 188, 206, 'give up at once', 'it will never work', 'cell err');
    [['timeout', 'network'], ['503', 'service is down'], ['429', 'too many calls'], ['deadlock', 'in the database']].forEach(([a, b], i) => { s.t(22, 82 + i * 35, a, 'mono', 'start'); s.t(184, 82 + i * 35, b, 'lb', 'end'); });
    [['400', 'bad input'], ['401', 'not logged in'], ['404', 'does not exist'], ['no money', 'card refused']].forEach(([a, b], i) => { s.t(218, 82 + i * 35, a, 'mono', 'start'); s.t(380, 82 + i * 35, b, 'lb', 'end'); }); s.t(200, 250, 'ask first: could the same call work in a minute?', 'nm sm');
  } };

DG.ordered = { h: 262, alt: 'Appending gives the order of finishing, writing to a position gives the order of the input',
  draw(s) {
    const inn = ['a', 'b', 'c', 'd'], fin = ['b', 'd', 'a', 'c']; s.t(8, 40, 'input', 'lb', 'start'); inn.forEach((v, i) => s.item(v, 160 + i * 60, 35, 'ready', 34));
    s.t(8, 110, 'append', 'nm sm', 'start'); s.t(8, 128, 'who is first?', 'lb', 'start'); fin.forEach((v, i) => s.item(v, 160 + i * 60, 114, 'err', 34)); s.t(8, 190, 'out[i] =', 'nm sm', 'start'); s.t(8, 208, 'own place', 'lb', 'start'); s.slots(160, 194, 4, 60, 42, 32); inn.forEach((v, i) => s.item(v, 160 + i * 60, 194, 'done', 34));
    s.arrow('M382 60C396 90 396 150 378 178', 'ar on'); s.t(200, 248, 'append also needs a lock, the fixed place does not', 'lb');
  } };

DG.keyed = { h: 292, alt: 'With a shared queue paid finishes before created, with lanes it cannot',
  draw(s) {
    s.t(8, 22, 'one shared queue', 'nm sm', 'start'); s.t(56, 56, 'worker 1', 'lb'); s.t(56, 90, 'worker 2', 'lb'); s.box(100, 38, 230, 28, 'A1 created', null, 'cell', { c: 1, r: 8 }); s.box(116, 72, 110, 28, 'A2 paid', null, 'cell err', { c: 1, r: 8 }); s.t(236, 91, 'finished first: wrong', 'lb', 'start');
    s.wire('M8 122H392', 'dash'); s.t(8, 150, 'one lane per user', 'nm sm', 'start'); s.t(56, 184, 'worker 1', 'lb'); s.t(56, 218, 'worker 2', 'lb'); s.box(100, 166, 120, 28, 'R1 created', null, 'cell', { c: 1, r: 8 }); s.box(100, 200, 160, 28, 'A1 created', null, 'cell ok', { c: 1, r: 8 }); s.box(266, 200, 110, 28, 'A2 paid', null, 'cell ok', { c: 1, r: 8 });
    s.arrow('M100 250H376'); s.t(238, 270, 'time', 'lb');
  } };

DG.batch = { h: 236, alt: 'Eight single trips compared with one shared trip',
  draw(s) {
    s.t(8, 26, 'one by one: 8 trips', 'nm sm', 'start'); for (let i = 0; i < 8; i++) { s.bar(10 + i * 47, 42, 32, 14, 'hot'); s.bar(42 + i * 47, 42, 8, 14, 'run'); } s.t(8, 114, 'together: 1 trip', 'nm sm', 'start'); s.bar(10, 130, 32, 14, 'hot'); s.bar(42, 130, 64, 14, 'run');
    s.bar(10, 180, 32, 10, 'hot'); s.t(50, 189, 'the way there and back', 'lb', 'start'); s.bar(222, 180, 16, 10, 'run'); s.t(246, 189, 'writing the rows', 'lb', 'start'); s.t(200, 222, 'the way costs the same, however many rows travel', 'lb'); s.arrow('M388 137H118', 'ar dash'); s.t(262, 128, 'time saved', 'lb');
  } };

DG.autoscale = { h: 268, alt: 'Workers follow the load up to a limit, a fixed pool stays at the same height',
  draw(s) {
    const f = v => .06 + .95 * Math.exp(-(((v - .45) / .17) ** 2)), p = s.plot(34, 26, 350, 160, f, { cls: 'ready' }); s.t(262, 40, 'jobs coming in', 'lb', 'start'); s.wire('M34 96H384', 'dash'); s.t(382, 88, 'limit: 4', 'lb', 'end');
    s.arrow('M34 180H92V163H114V141H134V118H152V97H246V118H262V141H280V163H300V180H384', 'on'); s.t(116, 112, 'workers', 'nm sm', 'end'); s.t(190, 72, 'waits', 'nm sm'); s.t(210, 206, 'time', 'lb'); s.t(200, 236, 'steps up when jobs come, steps down when it is quiet', 'nm sm'); s.t(200, 256, 'above the limit, jobs wait', 'lb');
  } };

DG.lru = { h: 292, alt: 'A map alone cannot tell what is old, a list alone is slow to search, both together solve it',
  draw(s) {
    [['only a map', 'finds a key at once', 'which one is oldest?', 'hash', 70], ['only a list', 'knows the order', 'search all to find one', 'list-ordered', 330]].forEach(([a, g, b, ic, x]) => { s.box(x - 62, 14, 124, 58, null, null, 'chan'); s.icon(x, 34, ic, 22); s.t(x, 63, a, 'nm sm'); s.t(x, 96, g, 'lb'); s.t(x, 116, b, 'lb'); s.icon(x - 74 + (x > 200 ? -10 : 4), 91, 'circle-check', 0.01); });
    s.t(200, 50, '+', 'huge'); s.arrow('M70 128V152H176V172', 'ar on'); s.arrow('M330 128V152H224V172', 'ar on'); s.box(60, 176, 280, 68, 'map + list', 'find at once, and know who is oldest', 'donebox ok', { c: 1 }); s.t(200, 276, 'each one covers the weak point of the other', 'nm sm');
  } };

DG.shardmap = { h: 256, alt: 'One checkout with a long line next to four checkouts with short lines',
  draw(s) {
    s.t(86, 24, 'one counter', 'nm'); s.node(86, 66, 'shopping-cart', '1 lock', null, 'chan err', 96, 60); for (let i = 0; i < 8; i++) s.tok('', 38 + (i % 4) * 32, 124 + Math.floor(i / 4) * 32, 'block', 11); s.t(86, 196, 'eight in one line', 'lb'); s.wire('M178 20V206', 'dash');
    s.t(290, 24, 'four counters', 'nm'); for (let i = 0; i < 4; i++) { const x = 212 + i * 52; s.node(x, 66, 'shopping-cart', '', null, 'chan ok', 46, 60); s.t(x, 90, 'lock', 'lb'); s.tok('', x, 124, 'run', 11); s.tok('', x, 156, 'block', 11); } s.t(290, 196, 'two in each line', 'lb'); s.t(200, 240, 'the work is the same, the waiting is not', 'nm sm');
  } };

DG.pubsub = { h: 262, alt: 'In a worker pool each job goes to one worker, in publish and subscribe each event goes to everyone',
  draw(s) {
    [[100, 'worker pool', 'each job to ONE', [['1', 0], ['2', 1], ['3', 2]]], [300, 'pub/sub', 'each event to ALL', null]].forEach(([c, a, b, j], h) => { s.t(c, 24, a, 'nm'); s.t(c, 42, b, 'lb'); s.box(c - 70, 58, 140, 36, h ? 'broker' : 'queue', null, h ? 'mbox' : 'chan', { c: 1 }); [-60, 0, 60].forEach((d, i) => { s.arrow(`M${c} 94L${c + d} 146`, h ? 'ar vio' : 'ar ready'); s.item(h ? 'E1' : i + 1, c + d, 168, h ? 'vio' : 'ready', 32); s.box(c + d - 27, 188, 54, 30, ['A', 'B', 'C'][i], null, 'pbox', { c: 1, r: 8 }); }); });
    s.wire('M200 14V222', 'dash'); s.t(200, 250, 'share the work, or share the news', 'nm sm');
  } };

DG.turns = { h: 226, alt: 'Three lanes in time: exactly one goroutine is active at any moment',
  draw(s) {
    [0, 1, 2].forEach(r => { const y = 44 + r * 46; s.tok('G' + (r + 1), 26, y, 'ready', 15); s.bar(50, y - 9, 336, 18, 'idle', 336); s.fade; }); for (let i = 0; i < 7; i++) { const y = 44 + (i % 3) * 46, x = 52 + i * 48; s.bar(x, y - 9, 44, 18, 'run'); s.over(s.wire(i < 6 ? (i % 3 < 2 ? `M${x + 46} ${y + 9}V${y + 37}` : `M${x + 46} ${y - 9}V${y - 83}`) : `M${x} ${y}H${x}`, 'warn')); s.item(i + 1, x + 22, y, 'val', 26); }
    s.t(218, 184, 'grey: waiting on its own channel', 'lb'); s.t(200, 212, 'exactly one is awake at any time', 'nm sm');
  } };

DG.breaker = { h: 258, alt: 'Without a breaker every call waits for the timeout, with a breaker only the first three do',
  draw(s) {
    s.t(8, 22, 'without a breaker', 'nm sm', 'start'); for (let i = 0; i < 5; i++) { s.t(12, 45 + i * 15, 'call ' + (i + 1), 'lb', 'start'); s.bar(58, 36 + i * 15, 210, 9, 'err'); } s.t(280, 75, 'each one hangs 3 s', 'lb', 'start');
    s.t(8, 138, 'with a breaker', 'nm sm', 'start'); for (let i = 0; i < 5; i++) { s.t(12, 161 + i * 15, 'call ' + (i + 1), 'lb', 'start'); s.bar(58, 152 + i * 15, i < 3 ? 210 : 8, 9, i < 3 ? 'err' : 'run'); } s.t(280, 176, 'three hang', 'lb', 'start'); s.t(280, 214, 'then: no waiting', 'lb', 'start'); s.t(200, 248, 'example with a timeout of 3 seconds', 'lb');
  } };

DG.jobqueue = { h: 306, alt: 'The life of one job: accepted, queued, running, then done, or asleep and back, or failed',
  draw(s) {
    s.t(200, 22, 'the life of one job', 'nm'); s.box(8, 52, 92, 46, 'Submit', null, 'pbox', { c: 1 }); s.box(142, 52, 92, 46, 'queued', null, 'chan', { c: 1 }); s.box(276, 52, 108, 46, 'running', null, 'pbox on', { c: 1 }); s.arrow('M100 75H138', 'ar on'); s.arrow('M234 75H272', 'ar on');
    s.arrow('M54 98V206', 'ar'); s.box(8, 210, 92, 50, 'rejected', 'queue full', 'cell err', { c: 1 }); s.box(142, 130, 92, 46, 'asleep', '1, 2, 4 s', 'parkbox', { c: 1 }); s.arrow('M296 98V153H238', 'ar warn'); s.arrow('M188 130V102', 'ar warn'); s.t(276, 124, 'failed', 'lb', 'end');
    s.arrow('M330 98V206', 'ar on'); s.box(284, 210, 92, 50, 'done', 'it worked', 'donebox ok', { c: 1 }); s.box(142, 210, 100, 50, 'failed list', '4 tries', 'cell err', { c: 1 }); s.arrow('M312 98V190H192V206', 'ar'); s.t(200, 292, 'three ways out, and no other one', 'nm sm');
  } };

DG.jobload = { h: 262, alt: 'Jobs per second times tries per job times seconds per try gives the number of busy workers',
  draw(s) {
    [['3.3', 'jobs', 'per second'], ['1.6', 'tries', 'per job'], ['0.7', 'seconds', 'per try']].forEach(([a, b, c], i) => { const x = 68 + i * 132; s.box(x - 54, 16, 108, 88, null, null, i === 1 ? 'parkbox warn' : 'pbox'); s.t(x, 54, a, 'huge'); s.t(x, 76, b, 'nm sm'); s.t(x, 93, c, 'lb'); if (i) s.t(x - 66, 68, '×', 'nm'); }); s.arrow('M200 108V136', 'ar on');
    s.box(86, 140, 228, 54, '= 3.8 busy workers', 'so 3 are too few, 5 are fine', 'donebox ok', { c: 1 }); s.t(200, 224, 'retries are the part people forget', 'nm sm'); s.t(200, 246, 'without failures it would be 2.3', 'lb');
  } };

DG.jobstop = { h: 304, alt: 'The order of a clean shutdown in five steps',
  draw(s) {
    s.t(200, 22, 'first the ones who send, then the ones who receive', 'nm sm'); [['stop the producer', 'no new jobs'], ['refuse in Submit', 'ErrClosed'], ['wait for all accepted jobs', 'with a time limit'], ['close the queue', 'nobody sends now'], ['wait for the workers', 'range has ended']].forEach(([a, b], i) => { const y = 58 + i * 46; s.box(8 + i * 14, y - 18, 328, 36, null, null, i === 2 ? 'parkbox warn' : 'pbox'); s.tok(i + 1, 30 + i * 14, y, 'run', 12); s.t(52 + i * 14, y + 5, a, 'nm sm', 'start'); s.t(326 + i * 14, y + 5, b, 'lb', 'end'); });
    s.t(200, 290, 'any other order loses jobs or panics', 'lb');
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
