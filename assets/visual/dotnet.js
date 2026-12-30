{
const GUIDE = {"key":"guide-dotnet"};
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
/* shared by all system design pages */
const PLAN = rows => ({ h: 420, alt: 'The 45 minutes of the interview: ask, draw, go deep, harder questions, close', draw(s) {
  s.wire('M40 34V392', 'pipe'); rows.forEach(([m, a, b, i], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + (k === 2 ? ' on' : '')); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); }); } });
/* points where the straight line between two boxes leaves the first and meets the second */
const EDGE = (a, b, gap = 4) => { const f = (p, q) => { const dx = q.cx - p.cx, dy = q.cy - p.cy, k = Math.min(dx ? (p.w / 2 + gap) / Math.abs(dx) : 9, dy ? (p.h / 2 + gap) / Math.abs(dy) : 9); return [p.cx + dx * k, p.cy + dy * k]; }; return [f(a, b), f(b, a)]; };
const LINK = (s, a, b, cls = 'ar') => { const [p, q] = EDGE(a, b, 5); return s.wire(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`, cls); };
const GO = (s, a, b, label, cls = 'val', d = .5, at = 0) => { const [p, q] = EDGE(a, b, 0); return s.pkt(p, q, label, cls, d, at); };
/* architecture: nodes {id: [x, y, icon, title, sub, cls, w]}, links [['a','b', number, cls]] */
const ARCH = (h, alt, N, L, foot) => ({ h, alt, draw(s) { const B = {};
  for (const k in N) { const [x, y, i, t, sub, c = 'pbox', w = 88] = N[k]; B[k] = s.node(x, y, i, t, sub ?? null, c, w, sub ? 76 : 64); }
  for (const [a, b, n, c] of L) { LINK(s, B[a], B[b], c || 'ar'); if (n) { const [p, q] = EDGE(B[a], B[b], 5); s.tok(n, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 'ready', 9); } }
  if (foot) s.t(200, h - 14, foot, 'nm sm'); } });
/* the big drawing, box by box. N as in ARCH. stages: {cap, add: [ids], cut: [[a, b]], drop: [ids], link: [[a, b, cls]], go: [[a, b, label, cls]], foot} */
const GROW = (alt, N, stages, h = 446) => ({ h, alt, build(s) { const B = {}, W = {}, base = {}, foot = s.t(200, h - 14, '', 'nm sm');
  for (const k in N) { const [x, y, i, t, sub, c = 'pbox', w = 88] = N[k]; base[k] = c; B[k] = s.hide(s.node(x, y, i, t, sub ?? null, c, w, sub ? 76 : 64)); }
  stages.forEach(g => (g.link || []).forEach(([a, b, c]) => { W[a + b] ||= s.hide(LINK(s, B[a], B[b], c || 'ar')); }));
  let last = []; stages.forEach(g => s.step(g.cap, null, () => { last.forEach(k => s.cls(B[k], base[k], .02)); last = g.add || [];
    s.txt(foot, g.foot || '', .1); (g.cut || []).forEach(([a, b]) => s.fade(W[a + b], 0, .3, .1)); (g.drop || []).forEach(k => s.fade(B[k], 0, .3, .1)); last.forEach((k, i) => { s.show(B[k], .2 + i * .25); s.pop(B[k], .25 + i * .25, 1.08); s.cls(B[k], (base[k].startsWith('chan') ? 'chan' : base[k].startsWith('mbox') ? 'mbox' : 'pbox') + ' on', .2); });
    const n = .3 + last.length * .25; (g.link || []).forEach(([a, b], i) => s.show(W[a + b], n + i * .12)); const m = n + (g.link || []).length * .12 + .1; (g.go || []).forEach(([a, b, l, c], i) => GO(s, B[a], B[b], l, c || 'val', .5, m + i * .55)); s.w(m + (g.go || []).length * .55 + .3); }));
  s.step('This is the whole drawing. Every box is there because of a problem that you can name.', null, () => { last.forEach(k => s.cls(B[k], base[k], .02)); s.txt(foot, 'no box without a reason', .1); s.pop(foot, .2, 1.08); s.w(.8); }); } });
/* one box fails. rows: what people do. cases: {label: [{cap, dead: [ids], back: [ids], hot: [ids], go: [[a, b, label, cls]], rows: ['works' | 'slower' | 'waits' | 'old' | 'stops'], foot}]} */
const FAILS = (alt, N, L, rows, cases, ok = 'All is well. Remember these three lines and watch what happens to them.', h = 442) => ({ h, alt, params: [{ k: 'x', label: 'What fails?', opts: Object.keys(cases), def: Object.keys(cases)[0] }], build(s) { const B = {}, base = {}, CL = { works: 'pbox ok', stops: 'pbox err', slower: 'pbox warn', waits: 'pbox warn', old: 'pbox warn', hidden: 'pbox warn', empty: 'pbox warn', 'only small': 'pbox warn' };
  for (const k in N) { const [x, y, i, t, sub, c = 'pbox', w = 88] = N[k]; base[k] = c; B[k] = s.node(x, y, i, t, sub ?? null, c, w, sub ? 76 : 64); } L.forEach(([a, b, c]) => LINK(s, B[a], B[b], c || 'ar'));
  const y0 = h - 192, R = rows.map((t, i) => { const y = y0 + i * 48, b = s.box(12, y, 376, 40, null, null, 'pbox ok'); s.t(28, y + 25, t, 'nm sm', 'start'); return [b, s.t(372, y + 25, 'works', 'mono', 'end')]; }), foot = s.t(200, h - 18, '', 'nm'); let now = rows.map(() => 'works');
  s.step(ok, null, () => { R.forEach(([b], i) => s.pop(b, .1 + i * .15, 1.04)); s.w(.8); });
  cases[s.p.x].forEach(g => s.step(g.cap, null, () => { s.txt(foot, g.foot || '', .1); (g.dead || []).forEach(k => { s.cls(B[k], base[k].split(' ')[0] + ' err', .1); s.shake(B[k], .15); }); (g.back || []).forEach(k => { s.cls(B[k], base[k].split(' ')[0] + ' ok', .2); s.pop(B[k], .2, 1.08); }); (g.hot || []).forEach(k => { s.cls(B[k], base[k].split(' ')[0] + ' on', .1); });
    const m = g.dead || g.back ? .7 : .3; (g.go || []).forEach(([a, b, l, c], i) => GO(s, B[a], B[b], l, c || 'val', .5, m + i * .5)); const e = m + (g.go || []).length * .5; if (g.rows) g.rows.forEach((r, i) => { if (r !== now[i]) { s.cls(R[i][0], CL[r], e + i * .15); s.txt(R[i][1], r, e + i * .15); s.pop(R[i][1], e + i * .15); } }), now = g.rows; s.w(e + .8); })); } });

/* .NET guide, part 1: runtime, async, LINQ */
const TH = (s, x, y, w, name, h = 84) => { const b = s.box(x, y, w, h, name, null, 'save'); s.icon(x + w - 18, y + 18, 'cpu', 18); b.st = s.t(x + w / 2, y + h - 10, 'free', 'lb'); return b; };

SC.threads = {
  h: 384, alt: 'Requests handled by two threads that either wait or go on with other work',
  params: [{ k: 'how', label: 'The code uses', opts: ['await', 'blocking'], def: 'await' }, { k: 'n', label: 'Requests', opts: [4, 6, 8], def: 6 }],
  build(s) {
    const N = s.p.n, A = s.p.how === 'await', Q = 1.7, px = i => 34 + i * 47;
    s.box(6, 6, 388, 60, 'Requests', null, 'chan'); const T = [TH(s, 24, 84, 168, 'Thread 1'), TH(s, 208, 84, 168, 'Thread 2')];
    s.box(6, 184, 388, 66, 'Database is working on', null, 'parkbox'); s.box(6, 266, 388, 60, 'Answered', null, 'donebox'); const nd = s.t(384, 286, '0', 'val', 'end'), foot = s.t(200, 356, '', 'big');
    const r = Array.from({ length: N }, (_, i) => s.tok(i + 1, px(i), 46, 'ready', 12)); s.hide(r);
    s.step(`${N} requests arrive. Each one needs the database for 300 ms. The server has only two threads.`, 'SetMaxThreads', () => { r.forEach((o, i) => s.fade(o, 1, .15, i * .08)); s.w(N * .08 + .4); });
    s.step(A ? 'With `await`, a thread sends the query and leaves. During the wait it serves the next request.' : 'A blocking call keeps its thread for the whole wait. The thread does nothing, but nobody else can use it.', A ? 'await Task.Delay(300)' : 'Thread.Sleep(300)', () => {
      const free = [0, 0], jobs = r.map((_, i) => ({ i, at: 0, p: 1 })); let dn = 0, end = 0;
      while (jobs.length) {
        const k = free[0] <= free[1] ? 0 : 1; jobs.sort((a, b) => Math.max(a.at, free[k]) - Math.max(b.at, free[k]) || a.p - b.p || a.i - b.i); const j = jobs.shift(), t = Math.max(j.at, free[k]) + .02, o = r[j.i], cx = T[k].cx;
        s.mv(o, cx, 128, .25, t); s.cls(o, 'run', t); s.cls(T[k], 'save on', t + .1);
        if (A && j.p === 1) { s.txt(T[k].st, 'sends query ' + (j.i + 1), t + .1); s.mv(o, px(j.i), 226, .25, t + .5); s.cls(o, 'block', t + .5); s.cls(T[k], 'save', t + .6); s.txt(T[k].st, 'free', t + .6); free[k] = t + .62; jobs.push({ i: j.i, at: t + .75 + Q, p: 2 }); }
        else if (A) { s.txt(T[k].st, 'finishes ' + (j.i + 1), t + .1); s.mv(o, px(j.i), 306, .25, t + .4); s.cls(o, 'done', t + .4); s.cls(T[k], 'save', t + .5); s.txt(T[k].st, 'free', t + .5); s.txt(nd, ++dn, t + .6); free[k] = t + .52; end = t + .7; }
        else { s.cls(o, 'block', t + .4); s.cls(T[k], 'save warn', t + .4); s.txt(T[k].st, 'waits for the database', t + .4); s.mv(o, px(j.i), 306, .25, t + .4 + Q); s.cls(o, 'done', t + .4 + Q); s.cls(T[k], 'save', t + .5 + Q); s.txt(T[k].st, 'free', t + .5 + Q); s.txt(nd, ++dn, t + .6 + Q); free[k] = t + .52 + Q; end = Math.max(end, t + .7 + Q); }
      } s.w(end + .1);
    });
    s.step(A ? `All ${N} are answered after about 300 ms. The measured time for 6 was 315 ms. Now choose “blocking”.` : `Two at a time, so ${N} requests need ${N / 2} rounds: about ${N / 2 * 300} ms. For 6, 901 ms were measured. The fix is not more threads. It is \`await\`.`, A ? 'Time(Awaiting)' : 'Time(Block)', () => { s.txt(foot, A ? 'about 300 ms' : `about ${N / 2 * 300} ms`); s.pop(foot); s.w(.5); });
  }
};

SC.jit = {
  h: 330, alt: 'C# is compiled to IL, then twice to machine code',
  build(s) {
    const a = s.node(50, 62, 'file-text', 'C#', 'you write it', 'pbox', 84, 78), b = s.node(200, 62, 'box', 'IL', 'app.dll', 'chan', 84, 78), j = s.node(350, 62, 'wrench', 'JIT', 'compiler', 'mbox', 84, 78);
    s.wire('M92 62H158', 'ar'); s.wire('M242 62H308', 'ar'); s.t(125, 50, 'build', 'lb'); s.t(275, 50, 'first call', 'lb');
    const q = s.box(16, 150, 176, 70, 'Quick code', 'made fast, runs slower', 'pbox'), f = s.box(208, 150, 176, 70, 'Fast code', 'made slowly, runs fast', 'donebox'); s.hide([q, f, q.t, q.s, f.t, f.s]);
    s.t(80, 262, 'calls of Sum', 'lb'); const c = s.t(80, 292, '0', 'huge'), m = s.t(270, 262, 'time for one call', 'lb'), v = s.t(270, 292, '–', 'huge'), foot = s.t(200, 320, '', 'nm sm');
    s.step('`dotnet build` does not make machine code. It makes IL, a neutral language, which works on Windows, Linux and Mac.', 'static int Sum', () => { s.pop(a); s.flow([[92, 62], [158, 62]], 'IL', 'ready', .6, .3); s.pop(b, .9); s.w(1.3); });
    s.step('At the first call, the JIT compiler turns the IL of this one method into machine code. That costs time, once.', 'Micro(1)', () => { s.flow([[242, 62], [308, 62]], 'Sum', 'ready', .5); s.cls(j, 'mbox on', .5); s.show([q, q.t, q.s], 1); s.flow([[350, 101], [104, 150]], 'code', 'vio', .5, .9); s.txt(c, '1', 1.4); s.txt(v, '92 µs', 1.4); s.pop(v, 1.4); s.cls(j, 'mbox', 1.5); s.w(1.8); });
    s.step('This first version is made in a hurry, so that the app starts quickly. .NET counts how often it is called.', 'for (var i = 0; i < 40', () => { s.count(c, 1, 30, 1.4, 0, x => Math.round(x)); s.cls(q, 'pbox on', 0); s.w(1.6); });
    s.step('After 30 calls the method is “hot”. In the background, the JIT compiles it again, now with all its tricks.', 'Thread.Sleep(500)', () => { s.cls(j, 'mbox on'); s.pop(j, .1); s.show([f, f.t, f.s], .9); s.flow([[350, 101], [296, 150]], 'code', 'val', .5, .8); s.cls(j, 'mbox', 1.4); s.cls(q, 'pbox', 1.4); s.cls(f, 'donebox ok', 1.4); s.w(1.6); });
    s.step('New calls use the fast version: 1.3 µs instead of 92. That is why the first requests after a deployment are the slowest.', 'later {later:F2}', () => { s.count(c, 30, 1000, .8, 0, x => Math.round(x)); s.txt(v, '1.3 µs', .4); s.pop(v, .4); s.txt(foot, 'this is called tiered compilation', .6); s.w(1.1); });
  }
};

SC.memory = {
  h: 330, alt: 'Copying a struct copies the value, copying a class copies the reference',
  build(s) {
    s.box(6, 8, 176, 278, 'Stack', null, 'lane'); s.box(218, 8, 176, 278, 'Heap', null, 'chip');
    const row = (n, y, v, c) => { const b = s.box(18, y, 152, 46, null, null, c); b.n = s.t(32, y + 28, n, 'nm', 'start'); b.vt = s.t(156, y + 28, v, 'val', 'end'); s.hide([b, b.n, b.vt]); return b; }, sh = (b, at = 0) => s.show([b, b.n, b.vt], at);
    const a = row('a', 44, 'X = 1', 'pbox'), b = row('b', 98, 'X = 1', 'pbox'), c = row('c', 172, 'address', 'chan'), d = row('d', 226, 'address', 'chan'); const cl = s.hide(s.t(94, 163, 'class', 'lb'));
    const o = s.box(238, 168, 136, 74, 'PointClass', null, 'mbox'), ov = s.t(306, 224, 'X = 1', 'val'); s.hide([o, o.t, ov]); const w1 = s.over(s.wire('M170 195H234', 'ar on')), w2 = s.over(s.wire('M170 249C200 249 210 226 234 222', 'ar on')); s.hide([w1, w2]); const foot = s.t(200, 316, '', 'big');
    s.step('`a` is a struct, a value type. As a local variable, its value lies directly in the stack.', 'new PointStruct', () => { sh(a); s.pop(a, .4); s.w(.9); });
    s.step('`b = a` copies the whole value. Now there are two of them.', 'var b = a', () => { sh(b, .1); s.pkt([140, 66], [140, 120], 'X = 1', 'val', .5, .1); s.w(.9); });
    s.step('Changing `b` does not touch `a`. It is like a photocopy: writing on it leaves the original clean.', 'b.X = 9', () => { s.txt(b.vt, 'X = 9', .1); s.cls(b, 'pbox on', .1); s.pop(b, .1); s.txt(foot, 'a.X is still 1', .4); s.w(.8); });
    s.step('`c` is a class. The object lies on the heap, and the variable holds only its address.', 'new PointClass', () => { s.txt(foot, ''); s.show(cl); s.show([o, o.t, ov], .1); sh(c, .4); s.show(w1, .6); s.w(1.1); });
    s.step('`d = c` copies the address, not the object. Both now point to the same thing.', 'var d = c', () => { sh(d, .1); s.show(w2, .4); s.w(.9); });
    s.step('Change it through `d`, and `c` sees it too. This is the most common surprise when objects are passed to methods.', 'd.X = 9', () => { s.txt(ov, 'X = 9', .3); s.cls(o, 'mbox on', .3); s.pop(o, .3); s.txt(foot, 'c.X is now 9 as well', .6); s.w(1); });
  }
};

SC.boxing = {
  h: 330, alt: 'Numbers packed into boxes on the heap, and numbers lying next to each other',
  build(s) {
    s.t(12, 24, 'ArrayList, a list of object', 'nm', 'start'); s.t(12, 190, 'List<int>', 'nm', 'start');
    const n = [7, 3, 9, 4, 1], x = i => 54 + i * 73, up = s.slots(54, 54, 5, 73, 44, 30), bx = n.map((v, i) => { const b = s.box(x(i) - 28, 96, 56, 56, null, null, 'parkbox'); const h = s.t(x(i), 112, 'object', 'lb'), t = s.t(x(i), 140, v, 'val'); const w = s.wire(`M${x(i)} 66V94`, 'ar'); s.hide([b, h, t, w]); return [b, h, t, w]; });
    const ref = n.map((_, i) => s.hide(s.tok('', x(i), 54, 'block', 6))), dn = s.slots(54, 222, 5, 40, 38, 32), it = n.map((v, i) => s.hide(s.item(v, 54 + i * 40, 222, 'done', 32))); const foot = s.t(200, 312, '', 'big'), m1 = s.t(388, 24, '', 'val', 'end'), m2 = s.t(388, 190, '', 'val', 'end');
    s.step('An `int` is four bytes. The old `ArrayList` stores `object`, and an object must live on the heap.', 'new ArrayList', () => { s.pop(up); s.w(.6); });
    s.step('So .NET packs the number into a new object. This is called boxing. The list only keeps the address of the box.', 'list.Add(i)', () => { s.show(bx[0], .2); s.show(ref[0], .6); s.pop(bx[0][0], .6); s.w(1.1); });
    s.step('It happens again for each number. A thousand numbers become a thousand small objects, and all must be cleaned up later.', 'void Boxed', () => { bx.slice(1).forEach((q, i) => { s.show(q, i * .25); s.show(ref[i + 1], .15 + i * .25); }); s.txt(m1, '32,056 B', 1.2); s.w(1.5); });
    s.step('`List<int>` knows its type. The numbers lie next to each other, without any boxes.', 'new List<int>', () => { it.forEach((o, i) => s.show(o, i * .12)); s.txt(m2, '4,056 B', .8); s.w(1.1); });
    s.step('Measured for 1,000 numbers: 8 times less memory. The CPU also reads neighbours faster than things that are spread out.', 'Bytes(Generic)', () => { s.pop([m1, m2]); s.txt(foot, '32 KB against 4 KB'); s.pop(foot, .2); s.w(.8); });
  }
};

SC.gc = {
  h: 390, alt: 'Objects survive collections and move from generation 0 to 1 to 2',
  build(s) {
    const z = [['Generation 0', 'new objects', 'chan', 8], ['Generation 1', 'survived once', 'mbox', 106], ['Generation 2', 'live long', 'donebox', 204]].map(([t, u, c, y]) => { const b = s.box(8, y, 384, 88, t, null, c); s.t(384, y + 20, u, 'lb', 'end'); return b; });
    s.box(8, 302, 384, 48, 'Large objects', null, 'parkbox'); s.t(384, 330, '85,000 bytes and more', 'lb', 'end'); const foot = s.t(200, 376, '', 'big'), X = i => 34 + i * 48, L = [1, 4, 6];
    const mk1 = () => Array.from({ length: 8 }, (_, i) => s.hide(s.tok('', X(i), 66, 'ready', 13)));
    const a = mk1(), b = mk1(), big = s.hide(s.item('photo', 168, 330, 'hot', 56));
    s.step('Every `new` puts an object into generation 0. That is very fast: just move a pointer forward.', 'new byte[1000]', () => { a.forEach((o, i) => s.show(o, i * .12)); s.w(1.3); });
    s.step('When it is full, the garbage collector looks which objects somebody still uses. It starts from variables and static fields.', 'GC.Collect(0)', () => { s.cls(z[0], 'chan warn'); L.forEach((i, k) => { s.cls(a[i], 'run', .3 + k * .2); s.pop(a[i], .3 + k * .2); }); s.txt(foot, 'yellow = still in use', .3); s.w(1.2); });
    s.step('The rest is simply forgotten. The survivors move to generation 1, and generation 0 is empty again.', '// 1', () => { a.forEach((o, i) => { if (!L.includes(i)) s.fade(o, 0, .3, 0); }); L.forEach((i, k) => s.mv(a[i], X(k), 164, .5, .3 + k * .1)); s.cls(z[0], 'chan', .5); s.txt(foot, 'cleaned: 5 of 8', .2); s.w(1.1); });
    s.step('It fills up again. Most objects in a web app live only for one request, so nearly all of them die here, cheaply.', 'GC.Collect(1)', () => { b.forEach((o, i) => s.show(o, i * .08)); s.cls(b[3], 'run', .9); b.forEach((o, i) => { if (i !== 3) s.fade(o, 0, .3, 1.2); }); s.mv(b[3], X(3), 164, .5, 1.5); s.txt(foot, '', 0); s.w(2.1); });
    s.step('Whoever survives generation 1 too lands in generation 2. This part is checked rarely, because a full check costs the most.', '// 2', () => { s.fade(a[4], 0, .3); [a[1], a[6]].forEach((o, k) => { s.mv(o, X(k), 262, .5, .3); s.cls(o, 'done', .7); }); s.txt(foot, 'long life: caches, singletons', .5); s.w(1.1); });
    s.step('A large array skips all this and is only cleaned with generation 2. Many short-lived large arrays are therefore expensive.', 'new byte[85_000]', () => { s.show(big, .1); s.pop(big, .3); s.txt(foot, 'rent large arrays from ArrayPool', .4); s.w(.9); });
  }
};

SC.await = {
  h: 348, alt: 'A method pauses at await, saves a bookmark, and continues later on some thread',
  build(s) {
    s.t(12, 22, 'GetOrder', 'nm', 'start'); const P = [['before await', 'runs at once'], ['await LoadRow()', 'nothing runs here'], ['after await', 'runs later']].map(([a, b], i) => s.box(8, 32 + i * 60, 190, 52, a, b, i === 1 ? 'parkbox' : 'pbox'));
    const h = s.box(216, 32, 176, 78, 'Bookmark', null, 'chan'), l1 = s.t(228, 74, 'position: –', 'mono', 'start'), l2 = s.t(228, 96, 'variables: –', 'mono', 'start'), db = s.node(304, 172, 'database', 'database', null, 'chip', 110, 66);
    s.box(8, 226, 384, 74, 'Threads', null, 'lane'); const t1 = s.tok('T1', 120, 266, 'run', 16), t5 = s.tok('T5', 200, 266, 'idle', 16), ot = s.t(300, 271, '', 'lb'), foot = s.t(200, 332, '', 'big');
    s.step('The compiler cuts an `async` method into pieces at each `await`. Thread 1 starts the first piece like any other method.', '1 before await', () => { s.mv(t1, 176, 58, .5, .1); s.cls(P[0], 'pbox on', .5); s.w(.9); });
    s.step('At `await`, the query goes out. The answer is not there yet, so the method writes a bookmark: where it was, and its variables.', 'await LoadRow()', () => { s.cls(P[0], 'pbox'); s.mv(t1, 176, 118, .4); s.flow([[198, 118], [250, 172]], 'query', 'hot', .5, .4); s.txt(l1, 'position: 2', .8); s.txt(l2, 'variables: ok', .8); s.cls(h, 'chan on', .8); s.pop(h, .8); s.w(1.3); });
    s.step('Then thread 1 **leaves**. The caller gets a `Task`, a promise for later, and goes on.'.replace(/\*\*/g, ''), '2 caller goes on', () => { s.cls(h, 'chan'); s.mv(t1, 120, 266, .5); s.txt(ot, 'T1 serves others', .5); s.txt(foot, 'no thread is waiting', .6); s.pop(foot, .6); s.w(1.1); });
    s.step('The database answers. A free thread of the pool takes the bookmark. Here it is thread 5, not thread 1.', 'await LoadRow()', () => { s.txt(foot, ''); s.cls(t5, 'run', .4); s.flow([[250, 172], [198, 118]], 'tea', 'done', .5); s.mv(t5, 176, 178, .6, .6); s.txt(l1, 'position: 3', .6); s.w(1.4); });
    s.step('It runs the last piece and completes the `Task`. Whoever awaits it goes on in the same way.', '3 after await', () => { s.cls(P[2], 'pbox on'); s.pop(P[2]); s.txt(foot, 'before: thread 1, after: thread 5', .3); s.mv(t5, 200, 266, .4, 1); s.cls(P[2], 'donebox ok', 1); s.w(1.5); });
  }
};

SC.deadlock = {
  h: 336, alt: 'The UI thread waits for a task that itself needs the UI thread',
  build(s) {
    const ui = s.box(12, 40, 166, 112, 'The one UI thread', null, 'save'), us = s.t(95, 132, 'runs Button_Click', 'lb'), tk = s.box(222, 40, 166, 112, 'LoadAsync', null, 'save'), ts = s.t(305, 132, '', 'lb'); const g = s.tok('UI', 95, 92, 'run', 18), k = s.tok('task', 305, 92, 'idle', 18);
    const w1 = s.hide(s.wire('M178 72H218', 'ar warn')), w2 = s.hide(s.wire('M222 118H182', 'ar warn')); s.box(12, 186, 376, 60, 'Line in front of the UI thread', null, 'chan'); const c = s.hide(s.item('continue LoadAsync', 200, 230, 'hot', 160)), foot = s.t(200, 282, '', 'big'), f2 = s.t(200, 308, '', 'lb');
    s.step('Desktop apps and the old ASP.NET let only one thread at a time work on a window or a request.', 'void Button_Click', () => { s.pop(ui); s.w(.6); });
    s.step('`.Result` starts the task and blocks this thread until the result is there.', 'LoadAsync().Result', () => { s.cls(k, 'run', .1); s.txt(ts, 'waits 100 ms', .1); s.show(w1, .3); s.cls(g, 'block', .5); s.cls(ui, 'save warn', .5); s.txt(us, 'blocked by .Result', .5); s.w(1); });
    s.step('The 100 ms are over. The rest of `LoadAsync` wants to continue where it began: on the UI thread. So it queues up there.', 'return "done"', () => { s.cls(k, 'block', .1); s.txt(ts, 'needs the UI thread', .1); s.show(c, .4); s.show(w2, .4); s.pop(c, .6); s.w(1.1); });
    s.step('The thread waits for the task. The task waits for the thread. Nobody ever moves, and the window freezes.', 'LoadAsync().Result', () => { s.cls(ui, 'save err'); s.cls(tk, 'save err'); s.cls([w1, w2], 'bad'); s.shake(ui, .2); s.shake(tk, .2); s.txt(foot, 'deadlock', .3); s.pop(foot, .3); s.w(.9); });
    s.step('With `await`, the thread is free during the wait. It takes the rest from its line and finishes it.', 'await LoadAsync()', () => { s.fade([w1, w2], 0, .2); s.cls(ui, 'save'); s.cls(tk, 'save'); s.cls(g, 'run'); s.txt(us, 'free'); s.txt(foot, 'async all the way'); s.mv(c, 95, 60, .5, .4); s.fade(c, 0, .2, 1); s.cls(k, 'done', 1.1); s.txt(ts, 'done', 1.1); s.txt(f2, 'ASP.NET Core has no such line, but .Result still blocks threads', .8); s.w(1.5); });
  }
};

SC.whenall = {
  h: 316, alt: 'Three calls one after another take 600 ms, together 300 ms',
  build(s) {
    const X = t => 78 + t * .5, D = [['user', 300, 'run'], ['orders', 200, 'ready'], ['points', 100, 'vio']]; s.t(12, 24, 'One by one', 'nm', 'start'); s.t(12, 164, 'Together', 'nm', 'start');
    [0, 200, 400, 600].forEach(t => { s.wire(`M${X(t)} 32V122`, 'dash'); s.wire(`M${X(t)} 172V262`, 'dash'); s.t(X(t), 280, t + '', 'lb'); }); D.forEach(([n], i) => { s.t(70, 52 + i * 28, n, 'lb', 'end'); s.t(70, 192 + i * 28, n, 'lb', 'end'); });
    let at0 = 0; const a = D.map(([, d, c], i) => { const b = s.bar(X(at0), 40 + i * 28, 0, 16, c); at0 += d; return b; }), b = D.map(([, d, c], i) => s.bar(X(0), 180 + i * 28, 0, 16, c)), r1 = s.t(388, 24, '', 'val', 'end'), r2 = s.t(388, 164, '', 'val', 'end'), foot = s.t(200, 306, 'time in milliseconds', 'lb');
    s.step('A page needs three answers from other services. This code awaits the first one before it even starts the second.', 'await Call("user", 300)', () => { s.wd(a[0], 150, 1.2); s.w(1.3); });
    s.step('Then the second, then the third. The times add up: 300 + 200 + 100.', 'await Call("orders", 200)', () => { s.wd(a[1], 100, .8); s.wd(a[2], 50, .4, .85); s.txt(r1, '606 ms', 1.3); s.pop(r1, 1.3); s.w(1.5); });
    s.step('Now all three calls start first. A call begins when you call the method, not when you await it.', 'var user = Call', () => { b.forEach((o, i) => s.wd(o, 20, .3, i * .1)); s.w(.7); });
    s.step('`Task.WhenAll` waits for all of them. The total is the time of the slowest one.', 'Task.WhenAll', () => { s.wd(b[2], 50, .3); s.wd(b[1], 100, .7); s.wd(b[0], 150, 1.1); s.txt(r2, '300 ms', 1.2); s.pop(r2, 1.2); s.w(1.5); });
    s.step('This works only if the calls do not need each other. And never do it with one EF Core `DbContext`: it can do one thing at a time.', 'Task.WhenAll', () => { s.pop([r1, r2]); s.w(.6); });
  }
};

SC.cancel = {
  h: 320, alt: 'A cancelled request stops the report after three months',
  build(s) {
    const u = s.node(50, 56, 'user', 'user', null, 'pbox', 80, 70), a = s.node(200, 56, 'server', 'API', null, 'pbox', 80, 70), d = s.node(350, 56, 'database', 'database', null, 'chip', 80, 70), w1 = s.wire('M90 56H160', 'on'), w2 = s.wire('M240 56H310', ''); const X = i => 34 + (i % 6) * 66, Y = i => 152 + Math.floor(i / 6) * 48;
    s.box(8, 118, 384, 110, null, null, 'lane'); const m = Array.from({ length: 12 }, (_, i) => s.item(i + 1, X(i), Y(i), 'idle', 44)), foot = s.t(200, 262, '', 'big'), f2 = s.t(200, 290, '', 'lb'); const q = (i, at) => { s.cls(m[i], 'run', at); s.flow([[240, 56], [310, 56]], '', 'hot', .25, at); s.cls(m[i], 'done', at + .45); };
    s.step('Somebody asks for a report over twelve months. The API needs one query for each month.', 'month <= 12', () => { q(0, .2); q(1, .7); s.w(1.3); });
    s.step('The user gets impatient and closes the page. Nobody will read the answer.', 'cts.CancelAfter', () => { q(2, 0); s.cls(w1, 'bad', .3); s.cls(u, 'pbox err', .3); s.shake(u, .3); s.w(.9); });
    s.step('ASP.NET Core notices this and cancels the token of the request. The token is just a flag that everybody can look at.', 'cts.Token', () => { s.flow([[90, 80], [160, 80]], 'cancel', 'err', .6); s.cls(a, 'pbox warn', .6); s.pop(a, .6); s.w(1); });
    s.step('The next database call sees the flag, stops and throws `OperationCanceledException`. Nine queries are saved.', 'OperationCanceledException', () => { s.flow([[240, 80], [310, 80]], 'cancel', 'err', .5); s.cls(m[3], 'err', .4); s.txt(foot, 'stopped after 3 of 12', .6); s.pop(foot, .6); s.w(1); });
    s.step('Without the token, the server goes on for nobody. So pass it on into every call, down to the database.', 'Task.Delay(100, ct)', () => { m.slice(3).forEach((o, i) => s.cls(o, 'hot', i * .12)); s.txt(foot, 'without a token: 9 useless queries'); s.txt(f2, 'nothing stops by itself, somebody has to look at the token', .6); s.w(1.4); });
  }
};

SC.channel = {
  h: 320, alt: 'A producer fills a channel with three places and waits when it is full',
  build(s) {
    const p = s.node(54, 70, 'server', 'web request', null, 'pbox', 96, 74), c = s.node(346, 70, 'mail', 'mail worker', null, 'mbox', 96, 74), B = s.box(118, 40, 164, 60, null, null, 'chan'), sx = i => 252 - i * 52; s.slots(148, 70, 3, 52, 40, 34); s.t(200, 30, 'channel, 3 places', 'lb');
    s.box(8, 160, 384, 60, 'Sent', null, 'donebox'); const foot = s.t(200, 256, '', 'big'), f2 = s.t(200, 284, '', 'lb'), it = Array.from({ length: 5 }, (_, i) => s.hide(s.item(i + 1, 54, 132, 'ready', 32))), D = i => 100 + i * 56;
    s.step('A request must send mails, but the user should not wait for them. So the mails go into a channel, a queue in memory.', 'CreateBounded', () => { s.pop(B); s.w(.6); });
    s.step('The web side writes and goes on at once. Three mails fit.', 'Writer.WriteAsync', () => { [0, 1, 2].forEach(i => { s.show(it[i], i * .3); s.mv(it[i], sx(i), 70, .4, i * .3 + .1); }); s.w(1.3); });
    s.step('The fourth finds no place. `WriteAsync` waits, without blocking a thread. This is backpressure: the fast side is slowed down.', '// waits if full', () => { s.show(it[3]); s.cls(it[3], 'hot', .3); s.cls(p, 'pbox warn', .3); s.shake(it[3], .3); s.txt(foot, 'full: please wait', .4); s.w(.9); });
    s.step('The worker takes the oldest mail. A place is free, and the fourth one moves in.', 'Reader.ReadAllAsync', () => { s.mv(it[0], 346, 132, .4); s.cls(it[0], 'run', .1); s.mv(it[1], sx(0), 70, .3, .3); s.mv(it[2], sx(1), 70, .3, .4); s.mv(it[3], sx(2), 70, .4, .6); s.cls(it[3], 'ready', .6); s.cls(p, 'pbox', .7); s.txt(foot, '', .6); s.mv(it[0], D(0), 196, .4, 1); s.cls(it[0], 'done', 1.2); s.w(1.5); });
    s.step('So both work at their own speed. An unlimited channel would grow until the memory is full when the worker is slow.', 'CreateBounded', () => { [1, 2, 3].forEach((i, k) => { s.mv(it[i], 346, 132, .35, k * .5); s.cls(it[i], 'run', k * .5); s.mv(it[i], D(i), 196, .35, k * .5 + .5); s.cls(it[i], 'done', k * .5 + .7); }); s.txt(foot, 'in memory: lost when the app stops', 1.4); s.txt(f2, 'if a mail must never be lost, use a real queue', 1.4); s.w(2); });
  }
};

SC.race = {
  h: 336, alt: 'Two threads read the same number and one update is lost',
  build(s) {
    const m = s.box(130, 8, 140, 66, null, null, 'chan'); s.t(200, 28, 'plain, in memory', 'lb'); const v = s.t(200, 60, '5', 'huge'); const q = (n, x) => { const b = s.box(x, 112, 176, 112, 'Thread ' + n, null, 'save'); return { b, x: x + 88, r: s.t(x + 88, 184, '–', 'huge'), a: s.t(x + 88, 212, '', 'lb') }; }, A = q(1, 10), B = q(2, 214), foot = s.t(200, 262, '', 'big');
    const lk = s.box(140, 280, 120, 36, 'lock: free', null, 'lock ok', { c: 1, r: 18 }); s.hide([lk, lk.t]);
    const rd = (o, x, at = 0) => { s.pkt([200, 60], [o.x, 172], x, 'val', .5, at); s.txt(o.r, x, at + .5); s.txt(o.a, 'read', at); }, wr = (o, x, at = 0) => { s.pkt([o.x, 172], [200, 60], x, 'hot', .5, at); s.txt(v, x, at + .5); s.pop(v, at + .5); s.txt(o.a, 'write', at); };
    s.step('`plain++` looks like one action. The CPU does three: read the number, add one, write it back.', 'plain++', () => { s.pop(v); s.w(.6); });
    s.step('Thread 1 reads 5. Before it writes, thread 2 reads too. It also sees 5.', 'plain++', () => { rd(A, '5'); rd(B, '5', .6); s.txt(foot, 'both hold 5', 1.2); s.w(1.5); });
    s.step('Both add one and write 6. Two updates, but the number went up by one.', 'plain++', () => { s.txt(A.r, '6'); s.txt(B.r, '6', .1); wr(A, '6', .3); wr(B, '6', 1); s.cls(m, 'chan err', 1.6); s.txt(foot, 'one update is lost', 1.6); s.w(1.9); });
    s.step('In a test with a million updates, 994,678 were left. The number changes from run to run, which makes such bugs hard to find.', 'plain  {plain:N0}', () => { s.txt(v, '994,678'); s.pop(v); s.txt(foot, 'expected 1,000,000', .2); s.w(.8); });
    s.step('`Interlocked.Increment` does all three as one step that nobody can interrupt. For a single number, this is enough.', 'Interlocked.Increment', () => { s.cls(m, 'chan on'); s.txt(v, '5'); s.txt(foot, ''); [A, B].forEach(o => { s.txt(o.r, '+1'); s.txt(o.a, 'one step'); }); s.pkt([A.x, 172], [200, 60], '+1', 'val', .4, .2); s.txt(v, '6', .6); s.pop(v, .6); s.pkt([B.x, 172], [200, 60], '+1', 'val', .4, .8); s.txt(v, '7', 1.2); s.pop(v, 1.2); s.w(1.6); });
    s.step('A `lock` lets one thread at a time into several lines of code. The second one waits outside until the first is done.', 'lock (gate) locked++', () => { s.show([lk, lk.t]); s.txt(lk.t, 'lock: taken', .4); s.cls(lk, 'lock err', .4); s.txt(A.a, 'inside', .4); s.txt(B.a, 'waits', .4); s.cls(B.b, 'save warn', .4); s.cls(A.b, 'save on', .4); s.txt(foot, 'keep it short: others are waiting', .6); s.w(1.1); });
  }
};

SC.deferred = {
  h: 340, alt: 'Numbers are pulled one by one through Where and Select',
  build(s) {
    const P = [10, 60, 30, 80, 90], X = i => 46 + i * 77; s.box(6, 8, 388, 60, 'prices', null, 'chan'); const it = P.map((p, i) => s.item(p, X(i), 48, 'ready', 40)); s.hide(it[4]);
    const a = s.box(90, 92, 220, 50, 'Where: p > 50', null, 'pbox', { c: 1 }), b = s.box(90, 160, 220, 50, 'Select: p * 2', null, 'pbox', { c: 1 }); s.wire('M200 68V92', 'ar'); s.wire('M200 142V160', 'ar'); s.wire('M200 210V232', 'ar'); const fe = s.box(6, 234, 388, 58, 'foreach', null, 'donebox'), foot = s.t(200, 322, '', 'big');
    const cp = P.map((p, i) => s.hide(s.item(p, X(i), 48, 'run', 40))), one = (i, at) => { const ok = P[i] > 50, o = cp[i]; s.fade(o, 1, .05, at); s.mv(o, 340, 117, .35, at + .05); s.cls(a, 'pbox on', at + .3); if (!ok) { s.cls(o, 'err', at + .45); s.fade(o, 0, .2, at + .6); s.cls(a, 'pbox', at + .7); return at + .75; } s.cls(a, 'pbox', at + .5); s.mv(o, 340, 185, .3, at + .5); s.cls(b, 'pbox on', at + .7); s.txt(o, P[i] * 2, at + .8); s.cls(b, 'pbox', at + 1); s.mv(o, X(i), 270, .35, at + 1); s.cls(o, 'done', at + 1.2); return at + 1.4; };
    s.step('This line only writes down a plan: filter, then double. Nothing has run. This is called deferred execution.', 'var big = prices', () => { s.pop([a, b]); s.txt(foot, 'a plan, no result'); s.w(.7); });
    s.step('Then another price joins the list. It will be part of the result, as the plan has not been carried out yet.', 'prices.Add(90)', () => { s.show(it[4]); s.pop(it[4], .3); s.txt(foot, '', 0); s.w(.7); });
    s.step('`foreach` asks for the first result. It pulls 10 through, which is thrown away, and then 60, which passes.', 'foreach (var p in big)', () => { s.cls(fe, 'donebox ok'); const t = one(0, .1); s.w(one(1, t) + .05); });
    s.step('One number goes all the way before the next one starts. There is no list in between, so a million rows need no memory.', 'foreach (var p in big)', () => { let t = one(2, 0); t = one(3, t); s.w(one(4, t) + .05); });
    s.step('`Count()` runs the complete plan again. If it is a database query, that is a second query. `ToList()` runs once and keeps the result.', ['big.Count()', 'big.ToList()'], () => { s.cls([a, b], 'pbox warn'); s.pop([a, b]); s.txt(foot, 'each use runs it again'); s.pop(foot, .2); s.w(.8); });
  }
};

SC.iqueryable = {
  h: 340, alt: 'With IEnumerable all rows travel to the app, with IQueryable only the matching ones',
  build(s) {
    s.box(6, 8, 150, 250, 'Your app', null, 'pbox'); s.box(268, 8, 126, 250, 'Database', null, 'chip'); const T = [120, 900, 80, 40, 700, 60, 210, 90], pos = i => [296 + (i % 2) * 58, 68 + Math.floor(i / 2) * 42], ap = i => [46 + (i % 2) * 66, 68 + Math.floor(i / 2) * 42];
    T.forEach((v, i) => s.item(v, ...pos(i), 'idle', 46)); const cp = T.map((v, i) => s.hide(s.item(v, ...pos(i), 'hot', 46))), ql = s.t(212, 26, '', 'mono'), q2 = s.t(212, 44, '', 'mono'), foot = s.t(200, 288, '', 'big'), n = s.t(200, 318, '', 'lb');
    s.step('A table holds eight orders. You want those above 500. In C#, both versions look nearly the same.', 'o.Total > 500', () => { s.w(.5); });
    s.step('As `IEnumerable`, your filter is a piece of C#. The database cannot run it. So it sends every row.', 'IEnumerable<Order> all', () => { s.txt(ql, 'SELECT *'); cp.forEach((o, i) => { s.show(o, i * .12, .1); s.mv(o, ...ap(i), .6, i * .12 + .1); }); s.txt(foot, '8 rows travel', 1); s.w(1.7); });
    s.step('Only then the app throws six of them away. With a million orders, this brings the server down.', '// SELECT ... FROM Orders, no WHERE', () => { cp.forEach((o, i) => { if (T[i] <= 500) s.fade(o, .12, .3, .1); else s.cls(o, 'run', .1); }); s.txt(n, 'time, network and memory wasted', .3); s.w(.8); });
    s.step('`IQueryable` does not hold code, but a description of it. EF Core reads this description and writes SQL from it.', 'await db.Orders', () => { s.fade(cp, 0, .2); s.txt(ql, 'SELECT …', .3); s.txt(q2, 'Total > 500', .3); s.txt(foot, '', 0); s.txt(n, ''); s.pop(q2, .4); s.w(.9); });
    const g = T.map((v, i) => v > 500 ? s.hide(s.item(v, ...pos(i), 'run', 46)) : null);
    s.step('The database filters, with an index if there is one. Two rows travel.', '// SELECT TOP(20)', () => { let k = 0; g.forEach((o, i) => { if (o) { s.show(o, k * .2, .1); s.mv(o, ...ap(k++), .6, k * .2); } }); s.txt(foot, '2 rows travel', 1); s.pop(foot, 1); s.w(1.3); });
    s.step('The limit: only what has a match in SQL can be translated. Your own method cannot, and EF Core throws an exception.', 'IsBig(o)', () => { s.txt(q2, 'IsBig(o) ?'); s.shake(q2, .1); s.txt(foot, 'could not be translated'); s.w(.8); });
  }
};

SC.dictionary = {
  h: 344, alt: 'A key is turned into a number that says in which bucket the entry lies',
  build(s) {
    const y = i => 46 + i * 48, B = [0, 1, 2, 3, 4].map(i => { s.t(196, y(i) + 5, i, 'lb', 'end'); return s.box(206, y(i) - 19, 186, 38, null, null, 'chan'); }); s.t(298, 18, 'buckets', 'lb');
    const k = s.hide(s.item('TEA', 52, 60, 'run', 52)), h = s.box(16, 108, 150, 56, 'GetHashCode', null, 'mbox', { c: 1 }), n = s.t(91, 196, '', 'mono'), r = s.t(91, 222, '', 'val'), foot = s.t(200, 308, '', 'big');
    const e = [['TEA 40', 3], ['SALT 12', 1], ['RICE 7', 3]].map(([t, b], i) => s.hide(s.item(t, i === 2 ? 344 : 252, y(b), 'ready', 80)));
    s.step('You store 40 packets under the key TEA. The dictionary first asks the key for a number, its hash code.', 'stock[tea] = 40', () => { s.show(k); s.mv(k, 91, 90, .4, .2); s.cls(h, 'mbox on', .6); s.txt(n, '8,213', .8); s.pop(n, .8); s.w(1.1); });
    s.step('The number divided by the number of buckets leaves a rest. The rest is the bucket: 8,213 by 5 leaves 3.', 'stock[tea] = 40', () => { s.txt(r, '8213 % 5 = 3'); s.pop(r); s.cls(B[3], 'chan on', .4); s.show(e[0], .5); s.pop(e[0], .6); s.w(1); });
    s.step('Reading goes the same way: compute, jump to bucket 3, done. It takes the same time with 10 or 10 million entries.', 'stock[new Sku', () => { s.flow([[166, 136], [212, 190]], 'TEA', 'val', .5); s.cls(e[0], 'run', .5); s.pop(e[0], .5); s.txt(foot, 'no searching', .6); s.w(1); });
    s.step('SALT lands in bucket 1. RICE also gives 3: a collision. Both lie in one bucket, and `Equals` decides which one you meant.', 'record Sku', () => { s.cls(e[0], 'ready'); s.cls(B[3], 'chan'); s.txt(k, 'RICE'); s.txt(n, '4,408'); s.txt(r, '4408 % 5 = 3'); s.show(e[1], .1); s.show(e[2], .4); s.cls(B[3], 'chan warn', .5); s.txt(foot, 'same bucket, then Equals', .6); s.w(1.1); });
    s.step('A class without its own `GetHashCode` gives a different number for each object. Same text, other bucket: not found.', 'bad.ContainsKey', () => { s.cls(B[3], 'chan'); s.txt(k, 'TEA'); s.txt(n, '6,120'); s.txt(r, 'bucket 0'); s.flow([[166, 136], [212, 46]], 'TEA', 'err', .5, .2); s.cls(B[0], 'chan err', .7); s.shake(B[0], .7); s.txt(foot, 'use a record as key', .8); s.w(1.3); });
  }
};

/* .NET guide, part 2: ASP.NET Core, data from SQL, performance */
SC.pipeline = {
  h: 348, alt: 'A request passes through middleware to the endpoint and back out again',
  build(s) {
    const L = [['timing', 8, 34, 384, 252, 'mbox'], ['login', 52, 74, 296, 172, 'chan'], ['endpoint /orders', 104, 120, 192, 80, 'donebox']].map(([t, x, y, w, h, c]) => { const b = s.box(x, y, w, h, t, null, c); b.k = c; return b; });
    const r = s.tok('GET', 200, 18, 'ready', 15), foot = s.t(200, 310, '', 'big'), f2 = s.t(200, 336, '', 'lb'), on = (i, at) => s.cls(L[i], L[i].k + ' on', at), no = (i, at, c = '') => s.cls(L[i], L[i].k + c, at);
    s.step('Middleware are layers around your code. Each one gets the request, may do something, and calls the next one.', 'app.Use(async', () => { s.pop(r, .1); s.w(.6); });
    s.step('The request goes in. The timing layer starts its clock and calls `next()`.', 'Console.WriteLine("> timing")', () => { s.cls(r, 'run'); s.mv(r, 200, 54, .4); on(0, .3); s.w(.7); });
    s.step('The login layer finds the user in the header and calls `next()` as well. The endpoint makes the answer.', ['X-User', 'app.MapGet'], () => { s.mv(r, 200, 97, .4); on(1, .3); s.mv(r, 200, 176, .5, .6); on(2, 1); s.txt(foot, '200: 3 orders', 1.1); s.w(1.5); });
    s.step('The answer goes out through the same layers, in the opposite order. So timing sees the whole duration.', '< timing', () => { s.txt(r, '200'); s.cls(r, 'done'); no(2, .1); s.mv(r, 200, 224, .5); no(1, .6); s.mv(r, 200, 268, .4, .7); no(0, 1.2); s.w(1.5); });
    s.step('Now a request without a login. This layer does not call `next()`. The endpoint never sees it.', ['StatusCode = 401', 'return;'], () => { s.fade(r, 0, .1); s.txt(foot, ''); s.mv(r, 200, 18, .05, .15); s.txt(r, 'GET', .2); s.cls(r, 'ready', .2); s.fade(r, 1, .1, .25); s.mv(r, 200, 54, .35, .5); on(0, .7); s.mv(r, 200, 97, .35, 1); s.cls(L[1], 'chan err', 1.3); s.txt(r, '401', 1.4); s.cls(r, 'err', 1.4); s.shake(r, 1.4); s.mv(r, 200, 268, .5, 2); no(0, 2.5); s.txt(foot, '401: stopped at the login', 1.6); s.w(2.6); });
    s.step('That is why the order matters. A check that stands after the endpoint protects nothing.', 'await next()', () => { no(1, 0); s.txt(foot, 'errors, HTTPS, login, rights, endpoint'); s.txt(f2, 'the usual order, from outside to inside'); s.pop(foot); s.w(.6); });
  }
};

SC.lifetimes = {
  h: 352, alt: 'Singleton, scoped and transient services in two requests',
  build(s) {
    s.t(16, 50, 'Singleton', 'nm', 'start'); s.t(16, 146, 'Scoped', 'nm', 'start'); s.t(16, 246, 'Transient', 'nm', 'start'); const R = [1, 2].map((n, i) => s.box(110 + i * 144, 86, 136, 206, 'Request ' + n, null, 'room')); s.hide(R.flatMap(b => [b, b.t]));
    const one = s.hide(s.tok('1', 248, 46, 'run', 20)), sc = [['2', 0], ['5', 1]].map(([v, i]) => s.hide(s.tok(v, 178 + i * 144, 146, 'ready', 20))), tr = [['3', 0, -28], ['4', 0, 28], ['6', 1, -28], ['7', 1, 28]].map(([v, i, d]) => s.hide(s.tok(v, 178 + i * 144 + d, 246, 'vio', 18))), foot = s.t(200, 328, '', 'big');
    s.step('Three small services, each with a number. Whoever is created next gets the next number. You see who is shared.', 'class Numbered', () => { s.w(.5); });
    s.step('A singleton is created once and lives as long as the app. Everybody gets number 1.', 'AddSingleton', () => { s.show(one); s.pop(one, .2); s.w(.7); });
    s.step('Request 1 arrives. A scoped service is created once for this request. Two classes that ask for it get the same one: 2 and 2.', 'AddScoped', () => { s.show([R[0], R[0].t]); s.show(sc[0], .3); s.pop(sc[0], .5); s.txt(foot, '11  22', .6); s.w(1); });
    s.step('A transient service is new each time somebody asks: 3 and 4.', 'AddTransient', () => { s.show(tr[0]); s.show(tr[1], .3); s.txt(foot, '11  22  34', .5); s.w(.9); });
    s.step('Request 2 has its own scope: a new scoped one, 5, two new transient ones, and still the same singleton.', '{b1.Id}{b2.Id}', () => { s.show([R[1], R[1].t]); s.show(sc[1], .3); s.show([tr[2], tr[3]], .6); s.pop(one, .9); s.txt(foot, '11  55  67', .8); s.w(1.3); });
    s.step('When a request ends, its scoped and transient services are cleaned up. `DbContext` is scoped, so each request gets its own.', 'AddScoped', () => { [0, 1].forEach(i => s.fade([R[i], R[i].t, sc[i], tr[i * 2], tr[i * 2 + 1]], .15, .4, i * .5)); s.txt(foot, 'only the singleton stays'); s.w(1.2); });
  }
};

SC.captive = {
  h: 338, alt: 'A singleton holds on to a scoped service long after its request',
  build(s) {
    const P = s.box(120, 14, 160, 110, 'Prices', null, 'pbox'); s.t(200, 116, 'singleton, for ever', 'lb'); const R = [0, 1, 2].map(i => s.box(10 + i * 130, 160, 120, 100, 'Request ' + (i + 1), null, 'room')); s.hide(R.slice(1).flatMap(b => [b, b.t])); const c = s.hide(s.tok('cart', 70, 214, 'ready', 22)), foot = s.t(200, 292, '', 'big'), f2 = s.t(200, 318, '', 'lb');
    s.step('`Prices` is a singleton. It asks for a `Cart`, which is meant for one request only.', 'class Prices(Cart cart)', () => { s.show(c); s.pop(c, .3); s.w(.7); });
    s.step('Request 1 creates `Prices` and gives it its cart. The singleton keeps it in a field.', 'AddSingleton<Prices>', () => { s.mv(c, 200, 70, .6); s.cls(P, 'pbox on', .5); s.w(.9); });
    s.step('The request ends, but its cart cannot go. Request 2 and 3 now work with the cart of a stranger.', 'AddScoped<Cart>', () => { s.fade([R[0], R[0].t], .2, .3); R.slice(1).forEach((b, i) => s.show([b, b.t], .3 + i * .3)); [200, 330].forEach((x, i) => s.pkt([200, 80], [x, 214], 'cart', 'err', .6, .8 + i * .3)); s.cls(c, 'err', .8); s.cls(P, 'pbox err', .8); s.txt(foot, 'a captive dependency', 1); s.w(2.2); });
    s.step('With a `DbContext` it is worse: one context for all requests, at the same time. It is not made for that and throws errors.', 'class Prices(Cart cart)', () => { s.shake(P); s.txt(f2, '“A second operation was started on this context”', .2); s.w(.7); });
    s.step('.NET can find this at the start. In Development the check is on, and the app refuses to start.', ['ValidateScopes', 'ValidateOnBuild'], () => { s.txt(foot, 'cannot consume scoped from singleton'); s.pop(foot); s.txt(f2, ''); s.w(.7); });
    const fr = [1, 2].map(i => s.hide(s.tok('new', 70 + i * 130, 214, 'done', 20)));
    s.step('The fix: the singleton asks for a new scope when it needs one, uses the service, and gives it back.', 'CreateScope()', () => { s.fade(c, 0, .3); s.cls(P, 'pbox ok', .2); fr.forEach((o, i) => s.show(o, .3 + i * .3)); s.txt(foot, 'a fresh one, each time'); s.w(1.1); });
  }
};

SC.jwt = {
  h: 336, alt: 'A token with a signature is changed, and the server notices',
  build(s) {
    const y = 60, H = s.box(8, y, 100, 66, 'header', 'HS256', 'chan', { c: 1 }), P = s.box(116, y, 150, 66, 'who you are', 'role: user', 'pbox', { c: 1 }), S = s.box(274, y, 118, 66, 'signature', 'k3Yx…', 'donebox', { c: 1 }); s.t(200, 40, 'the token', 'lb');
    const k = s.node(66, 196, 'key-round', 'secret key', 'only the server', 'mbox', 110, 80), f = s.box(150, 166, 110, 60, 'compute', 'HMAC-SHA256', 'mbox', { c: 1 }), r = s.box(290, 166, 102, 60, '–', 'expected', 'pbox', { c: 1 }); s.wire('M121 196H148', 'ar'); s.wire('M260 196H288', 'ar'); const w = s.wire('M190 126V166', 'ar'), foot = s.t(200, 272, '', 'big'), f2 = s.t(200, 300, '', 'lb');
    s.step('After the login, the server writes down who you are and signs it with a key that only the server knows.', 'Sign(body)', () => { s.cls(f, 'mbox on', .2); s.txt(r.t, 'k3Yx…', .6); s.flow([[341, 166], [333, 126]], 'sign', 'done', .5, .7); s.pop(S, 1.2); s.cls(f, 'mbox', 1.2); s.w(1.5); });
    s.step('The browser sends the token with each request. The server computes the signature again and compares. No database is needed.', 'Sign(t[..cut])', () => { s.txt(r.t, '–'); s.cls(f, 'mbox on', .2); s.txt(r.t, 'k3Yx…', .7); s.cls(r, 'pbox ok', .8); s.txt(foot, 'equal: this is really you', .8); s.cls(f, 'mbox', .9); s.w(1.2); });
    s.step('The middle part is not encrypted. Anybody can read it. So never put a secret into it.', 'sub = "42"', () => { s.cls(P, 'pbox warn'); s.pop(P); s.txt(foot, 'signed, not secret'); s.cls(r, 'pbox'); s.w(.7); });
    s.step('Now somebody changes “user” to “admin”. But without the key they cannot make the matching signature.', 'role = "admin"', () => { s.txt(P.s, 'role: admin'); s.cls(P, 'pbox err'); s.shake(P, .1); s.txt(foot, ''); s.w(.7); });
    s.step('The server computes another value than the one in the token. Not equal, so the answer is 401.', 'Valid(fake)', () => { s.cls(f, 'mbox on'); s.txt(r.t, 'p9Qa…', .5); s.cls(r, 'pbox err', .6); s.cls(S, 'donebox err', .6); s.txt(foot, '401: signature is wrong', .7); s.pop(foot, .7); s.cls(f, 'mbox', .8); s.w(1); });
    s.step('The price: a valid token cannot be taken back before it expires. So let it live for minutes, and use a refresh token.', 'Valid(token)', () => { s.txt(foot, 'short life, for example 15 minutes'); s.txt(f2, 'in ASP.NET Core: AddAuthentication().AddJwtBearer()', .2); s.w(.6); });
  }
};

SC.reader = {
  h: 352, alt: 'A connection, a command and rows that are read one by one',
  build(s) {
    const a = s.node(52, 58, 'code', 'your code', null, 'pbox', 88, 70), p = s.node(176, 58, 'boxes', 'pool', 'connections', 'chan', 88, 78), d = s.node(340, 58, 'database', 'SQL Server', null, 'chip', 100, 70), w = s.hide(s.wire('M220 58H290', 'on'));
    s.box(180, 124, 212, 72, 'Rows that match', null, 'chip'); const rw = [120, 90, 700, 45].map((v, i) => s.hide(s.item(v, 206 + i * 53, 172, 'ready', 44))); s.box(8, 214, 384, 72, 'List in memory', null, 'donebox'); const st = s.t(20, 150, '', 'nm', 'start'), s2 = s.t(20, 172, '', 'lb', 'start'), foot = s.t(200, 318, '', 'big');
    s.step('Everything in .NET that talks to a database is built on this: ADO.NET. First you borrow an open connection.', 'OpenAsync', () => { s.txt(st, '1  SqlConnection'); s.txt(s2, 'the phone line'); s.flow([[96, 58], [132, 58]], 'open', 'val', .4); s.cls(p, 'chan on', .4); s.show(w, .6); s.w(1); });
    s.step('A command holds the SQL text, and the values separately. The value never becomes part of the text.', ['new SqlCommand', 'Parameters.Add'], () => { s.txt(st, '2  SqlCommand'); s.txt(s2, 'what you say'); s.flow([[96, 40], [176, 24], [290, 40]], '@customer', 'vio', .4, .1); s.w(1.1); });
    s.step('The database finds the rows. The reader does not fetch all of them at once. It holds a place in the stream.', 'ExecuteReaderAsync', () => { s.txt(st, '3  SqlDataReader'); s.txt(s2, 'a finger on a line'); rw.forEach((o, i) => s.show(o, .1 + i * .12)); s.pop(d, .1); s.w(.9); });
    s.step('Each `ReadAsync` moves on by one row. You take the columns out and build an object.', ['r.ReadAsync', 'r.GetInt32'], () => { rw.forEach((o, i) => { s.cls(o, 'run', i * .4); s.mv(o, 60 + i * 60, 260, .4, i * .4 + .1); s.cls(o, 'done', i * .4 + .5); }); s.w(2); });
    s.step('At the end, `await using` closes everything. The connection is not cut. It goes back into the pool for the next one.', 'await using var con', () => { s.fade(w, 0, .3); s.flow([[290, 58], [220, 58]], 'back', 'done', .5); s.cls(p, 'chan', .6); s.txt(st, ''); s.txt(s2, ''); s.txt(foot, 'Dapper and EF Core do exactly this for you', .5); s.w(1); });
  }
};

SC.pool = {
  h: 372, alt: 'Four pooled connections are reused, and a leak empties the pool',
  build(s) {
    s.box(6, 8, 388, 62, 'Requests that wait', null, 'parkbox'); const X = i => 58 + i * 95; s.box(6, 92, 388, 112, 'Pool', null, 'chan'); s.t(384, 112, 'Max Pool Size = 4 here, 100 by default', 'lb', 'end'); const c = [0, 1, 2, 3].map(i => s.box(X(i) - 40, 126, 80, 64, null, null, 'pbox')); const ct = c.map((_, i) => s.t(X(i), 182, 'free', 'lb')); s.node(200, 262, 'database', 'SQL Server', null, 'chip', 110, 64); const foot = s.t(200, 328, '', 'big'), f2 = s.t(200, 354, '', 'lb');
    const w = c.map((_, i) => s.wire(`M${X(i)} 190L${170 + i * 20} 230`, '')), r = Array.from({ length: 9 }, (_, i) => s.hide(s.tok(i + 1, 36 + (i % 9) * 40, 48, 'ready', 13)));
    const take = (k, i, at) => { s.show(r[k], at, .1); s.mv(r[k], X(i), 150, .3, at + .15); s.cls(r[k], 'run', at + .2); s.cls(c[i], 'pbox on', at + .3); s.cls(w[i], 'on', at + .3); s.txt(ct[i], 'in use', at + .3); }, back = (k, i, at) => { s.cls(r[k], 'done', at); s.fade(r[k], 0, .25, at + .1); s.cls(c[i], 'pbox', at + .1); s.cls(w[i], '', at + .1); s.txt(ct[i], 'free', at + .1); };
    s.step('Opening a real connection is slow: network, encryption, login. So .NET keeps open connections in a pool and lends them out.', 'Max Pool Size=100', () => { s.pop(c); s.w(.6); });
    s.step('A request takes one, runs its query and gives it back after a few milliseconds. `OpenAsync` often costs nearly nothing.', 'await using var con', () => { take(0, 0, 0); take(1, 1, .2); back(0, 0, 1); back(1, 1, 1.2); take(2, 0, 1.3); back(2, 0, 2.1); s.txt(foot, 'borrowed and returned', 1.4); s.w(2.5); });
    s.step('Now code that forgets to close. Each call takes a connection and never returns it.', 'CountLeaking', () => { s.txt(foot, ''); [3, 4, 5, 6].forEach((k, i) => { take(k, i, i * .35); s.cls(r[k], 'err', i * .35 + .7); s.fade(r[k], .35, .2, i * .35 + .7); s.cls(c[i], 'pbox err', i * .35 + .8); s.txt(ct[i], 'lost', i * .35 + .8); }); s.w(2.2); });
    s.step('The pool is empty. New requests wait up to 15 seconds and then fail, although the database has nothing to do.', 'new SqlConnection(cs)', () => { [7, 8].forEach((k, i) => { s.show(r[k], i * .2); s.cls(r[k], 'block', .3 + i * .2); s.shake(r[k], .5 + i * .2); }); s.txt(foot, 'Timeout … obtaining a connection', .8); s.txt(f2, '“… from the pool”: look for a missing using first', .8); s.w(1.3); });
    s.step('`await using` returns it in every case, also after an exception. Making the pool bigger only hides a leak for some hours.', 'await using var con', () => { [3, 4, 5, 6].forEach((k, i) => { s.fade(r[k], 0, .2, i * .1); s.cls(c[i], 'pbox ok', i * .1); s.cls(w[i], '', i * .1); s.txt(ct[i], 'free', i * .1); }); s.cls([r[7], r[8]], 'run', .5); s.mv(r[7], X(0), 150, .4, .5); s.mv(r[8], X(1), 150, .4, .6); [0, 1].forEach(i => { s.txt(ct[i], 'in use', .9); s.cls(c[i], 'pbox on', .9); s.cls(w[i], 'on', .9); }); s.txt(foot, 'open late, close early', .4); s.txt(f2, ''); s.w(1.3); });
  }
};

SC.params = {
  h: 344, alt: 'Input glued into SQL becomes code, a parameter stays a value',
  build(s) {
    s.t(12, 26, 'Glued together', 'nm', 'start'); const a = s.box(8, 36, 384, 74, null, null, 'pbox'), t1 = s.t(20, 62, 'SELECT * FROM Users', 'mono', 'start'), t2 = s.t(20, 90, "WHERE Name = 'meera'", 'mono', 'start'); s.t(12, 160, 'With a parameter', 'nm', 'start'); const b = s.box(8, 170, 238, 74, null, null, 'pbox'); s.t(20, 196, 'SELECT * FROM Users', 'mono', 'start'); s.t(20, 224, 'WHERE Name = @name', 'mono', 'start'); const c = s.box(262, 170, 130, 74, '@name', null, 'mbox'), cv = s.t(327, 226, 'meera', 'mono'); const n1 = s.t(388, 26, '1 user', 'val', 'end'), n2 = s.t(388, 160, '1 user', 'val', 'end'), foot = s.t(200, 288, '', 'big'), f2 = s.t(200, 316, '', 'lb');
    s.step('A search form asks for a name. With “meera”, both ways find the same user.', "WHERE Name = '\"", () => { s.pop([n1, n2]); s.w(.6); });
    s.step("Now somebody types a piece of SQL: `x' OR '1'='1`. In the glued text, it becomes part of the command.", '+ name +', () => { s.txt(t2, "WHERE Name = 'x' OR '1'='1'"); s.cls(a, 'pbox warn'); s.pop(t2); s.w(.8); });
    s.step('“1 = 1” is always true, so the database returns every user. The same trick can change or delete data.', '+ name +', () => { s.cls(a, 'pbox err'); s.shake(a); s.txt(n1, 'all 3 users', .2); s.pop(n1, .2); s.txt(foot, 'SQL injection', .2); s.w(.8); });
    s.step('A parameter travels separately. The database has already read the command when the value arrives. It is only compared.', '@name', () => { s.txt(cv, "x' OR '1'='1", .1); s.cls(c, 'mbox on', .1); s.flow([[262, 224], [180, 224]], 'value', 'vio', .5, .3); s.txt(n2, '0 users', .9); s.cls(b, 'pbox ok', .9); s.txt(foot, 'nobody has this strange name', .9); s.w(1.3); });
    s.step('And it is faster. The command text stays the same, so the database can use its stored plan again.', 'new { name }', () => { s.txt(foot, 'one text, one plan, used again'); s.txt(f2, 'EF Core does this for you, also in FromSql($"…")', .2); s.pop(foot); s.w(.7); });
  }
};

SC.mapping = {
  h: 372, alt: 'Which jobs you do yourself with ADO.NET, Dapper and EF Core',
  build(s) {
    const J = ['write the SQL', 'open, close', 'add parameters', 'read rows', 'fill objects', 'notice changes', 'write UPDATE'], C = [['ADO.NET', [1, 1, 1, 1, 1, 1, 1]], ['Dapper', [1, 0, 0, 0, 0, 1, 1]], ['EF Core', [0, 0, 0, 0, 0, 0, 0]]], cx = i => 176 + i * 84, y = j => 62 + j * 36;
    J.forEach((t, j) => s.t(12, y(j) + 5, t, 'nm sm', 'start')); C.forEach(([n], i) => s.t(cx(i), 28, n, 'nm sm')); const g = C.map(([, v], i) => v.map((u, j) => s.hide(s.item(u ? 'you' : 'library', cx(i), y(j), u ? 'hot' : 'done', 72)))), foot = s.t(200, 330, '', 'big'), f2 = s.t(200, 356, '', 'lb');
    s.step('Getting data out of a database and into objects takes seven jobs. The libraries differ in how many they do for you.', null, () => { s.w(.6); });
    s.step('ADO.NET is the ground floor. You do everything. Most control, least overhead, most code.', null, () => { g[0].forEach((o, j) => s.show(o, j * .1)); s.w(1.1); });
    s.step('Dapper adds methods to the connection. You write the SQL, and it opens, binds and fills the objects.', 'con.QueryAsync', () => { g[1].forEach((o, j) => s.show(o, j * .1)); s.txt(foot, 'you keep the SQL', .7); s.w(1.1); });
    s.step('EF Core does all of it. You write LINQ, it writes the SQL. It also notices what you change and saves it.', ['db.Orders', 'SaveChangesAsync'], () => { g[2].forEach((o, j) => s.show(o, j * .1)); s.txt(foot, 'you keep the C#', .7); s.w(1.1); });
    s.step('Many teams use both: EF Core for normal work and saving, Dapper for the few reports with difficult SQL.', 'con.QueryAsync', () => { s.txt(foot, 'they share one connection'); s.txt(f2, 'both sit on top of ADO.NET, so nobody has to choose for ever'); s.pop(foot); s.w(.6); });
  }
};

SC.tracking = {
  h: 356, alt: 'EF Core compares the entity with its snapshot and writes only the difference',
  build(s) {
    const E = s.box(10, 34, 170, 98, 'Order 42', null, 'pbox'), e1 = s.t(24, 82, 'Total: 250', 'mono', 'start'), e2 = s.t(24, 108, 'City: Pune', 'mono', 'start'), S = s.box(220, 34, 170, 98, 'Snapshot', null, 'chan'), s1 = s.t(234, 82, 'Total: 250', 'mono', 'start'), s2 = s.t(234, 108, 'City: Pune', 'mono', 'start'); s.t(95, 24, 'your object', 'lb'); s.t(305, 24, 'kept by DbContext', 'lb'); s.hide([E, E.t, e1, e2, S, S.t, s1, s2]);
    const st = s.box(130, 148, 140, 34, 'Unchanged', null, 'chip', { c: 1, r: 17 }); s.hide([st, st.t]); const N = s.box(10, 196, 170, 50, 'Order (new)', 'Added', 'pbox'); s.hide([N, N.t, N.s]); const d = s.node(326, 232, 'database', 'database', null, 'chip', 100, 64), q = s.t(200, 292, '', 'mono'), q2 = s.t(200, 316, '', 'mono'), foot = s.t(200, 344, '', 'nm sm');
    s.step('EF Core loads the order. It gives you the object, and keeps a second copy of the values for itself.', 'FindAsync(42)', () => { s.flow([[326, 200], [326, 132]], 'row', 'ready', .5); s.show([E, E.t, e1, e2], .4); s.show([S, S.t, s1, s2], .7); s.show([st, st.t], .9); s.w(1.3); });
    s.step('You change a property. No SQL yet. It is just an object in memory.', 'order!.Total = 300', () => { s.txt(e1, 'Total: 300', .1); s.cls(E, 'pbox on', .1); s.pop(e1, .1); s.w(.7); });
    s.step('You add a new order. `Add` only notes it down.', 'db.Orders.Add', () => { s.show([N, N.t, N.s]); s.cls(N, 'pbox on', .2); s.w(.6); });
    s.step('`SaveChangesAsync` compares each object with its snapshot. Total differs, City does not.', 'SaveChangesAsync', () => { s.cls([e1, s1], 'mono warn'); s.pop([e1, s1], .1); s.txt(st.t, 'Modified', .4); s.cls(st, 'chip warn', .4); s.pop([e2, s2], .5); s.w(1); });
    s.step('It writes only the difference. Both statements run in one transaction: all or nothing.', ['UPDATE Orders', 'INSERT INTO'], () => { s.txt(q, 'UPDATE … SET Total = 300'); s.txt(q2, 'INSERT INTO Orders …', .3); s.flow([[180, 220], [276, 232]], 'SQL', 'val', .5, .2); s.txt(s1, 'Total: 300', .8); s.txt(st.t, 'Unchanged', .8); s.cls(st, 'chip ok', .8); s.txt(N.s, 'Unchanged', .8); s.w(1.2); });
    s.step('For a list that is only shown, the snapshots are wasted work. `AsNoTracking` leaves them out.', 'AsNoTracking', () => { s.fade([S, S.t, s1, s2], .15, .3); s.txt(q, ''); s.txt(q2, ''); s.txt(foot, 'only reading? AsNoTracking, or Select into a small record'); s.w(.7); });
  }
};

SC.nplus1 = {
  h: 356, alt: 'One query for the list and one more for every row',
  params: [{ k: 'm', label: 'Code', opts: ['lazy loading', 'Include'], def: 'lazy loading' }, { k: 'n', label: 'Orders', opts: [3, 5, 8], def: 5 }],
  build(s) {
    const N = s.p.n, bad = s.p.m !== 'Include', a = s.node(52, 60, 'server', 'app', null, 'pbox', 84, 70), d = s.node(348, 60, 'database', 'database', null, 'chip', 84, 70); s.wire('M94 60H306'); const q = s.t(200, 118, '0', 'huge'); s.t(200, 140, 'trips to the database', 'lb'); const X = i => 32 + i * 48;
    s.box(6, 158, 388, 112, 'Orders and their customers', null, 'lane'); const o = Array.from({ length: N }, (_, i) => s.hide(s.item('#' + (i + 1), X(i), 200, 'ready', 40))), c = o.map((_, i) => s.hide(s.tok('', X(i), 242, 'done', 11))), foot = s.t(200, 306, '', 'big'), f2 = s.t(200, 334, '', 'lb'), trip = (at, l, k) => { s.flow([[94, 60], [306, 60]], l, 'val', .22, at); s.flow([[306, 78], [94, 78]], 'rows', 'ready', .22, at + .24); s.txt(q, k, at + .1); };
    s.step(`The page shows ${N} orders with the name of each customer.`, 'db.Orders.Take(5)', () => { s.w(.4); });
    s.step(bad ? 'The first query brings the orders. So far, all is well.' : 'With `Include`, EF Core writes a JOIN. Orders and customers come together.', bad ? 'db.Orders.Take(5)' : 'Include(o => o.Customer)', () => { trip(0, 'SQL', 1); o.forEach((x, i) => s.show(x, .5 + i * .04)); if (!bad) c.forEach((x, i) => s.show(x, .6 + i * .04)); s.w(1.1); });
    if (bad) s.step('In the loop, `o.Customer` is not loaded yet. So EF Core quietly asks the database. Once for each order.', 'o.Customer.Name', () => { c.forEach((x, i) => { trip(i * .5, '#' + (i + 1), i + 2); s.cls(o[i], 'hot', i * .5); s.show(x, i * .5 + .45); }); s.cls(q, 'huge', 0); s.w(N * .5 + .2); });
    s.step(bad ? `1 + ${N} = ${N + 1} trips. With 2 ms for each trip and 200 orders, this is 0.4 seconds only for waiting.` : `One trip, for ${N} or for 200 orders. Loading only the needed columns with \`Select\` is even better.`, bad ? 'foreach' : 'Select(o => new', () => { s.txt(foot, bad ? `N + 1 = ${N + 1} queries` : '1 query'); s.pop(foot); s.txt(f2, bad ? 'you do not see it in the code, only in the SQL log' : 'choose “lazy loading” to compare', .2); s.w(.6); });
  }
};

SC.cartesian = {
  h: 368, alt: 'Two included lists multiply, separate queries only add up',
  build(s) {
    const g = s.box(6, 8, 388, 246, 'One query with two JOINs', null, 'lane'), I = ['tea', 'salt', 'rice', 'soap'], P = ['card', 'cash', 'UPI'], x = i => 121 + i * 78, y = j => 100 + j * 50; const ih = I.map((t, i) => s.item(t, x(i), 58, 'ready', 58)), ph = P.map((t, j) => s.item(t, 46, y(j), 'vio', 58)), cell = I.flatMap((a, i) => P.map((b, j) => s.hide(s.item(`${a} ${b}`, x(i), y(j), 'hot', 72)))), n = s.t(384, 28, '', 'val', 'end'), foot = s.t(200, 292, '', 'big'), f2 = s.t(200, 322, '', 'lb'), f3 = s.t(200, 344, '', 'lb');
    s.step('One order has 4 items and 3 payments. You want to load both lists with it.', ['Include(o => o.Items)', 'Include(o => o.Payments)'], () => { s.pop([...ih, ...ph]); s.w(.6); });
    s.step('A result of SQL is one flat table. Two JOINs side by side combine each item with each payment.', '.Include(o => o.Items)', () => { cell.forEach((o, k) => s.show(o, k * .1)); s.w(1.5); });
    s.step('Seven things became 12 rows, and all columns of the order are repeated in each. This is a cartesian explosion.', '// 20 x 10 x 5', () => { s.txt(n, '4 × 3 = 12 rows'); s.pop(n); s.txt(foot, 'they multiply', .2); s.w(.7); });
    s.step('With 20 orders, 10 items and 5 payments, PostgreSQL returned 1,000 rows. A third list with 10 entries would make it 10,000.', '= 1,000 rows', () => { s.txt(foot, '20 × 10 × 5 = 1,000 rows'); s.shake(g); s.w(.7); });
    s.step('`AsSplitQuery` sends one query for each list. Now the numbers add up instead of multiplying.', 'AsSplitQuery', () => { cell.forEach((o, k) => s.fade(o, 0, .2, k * .04)); s.txt(g.t, 'Three queries', .5); s.txt(n, '1 + 4 + 3 = 8 rows', .6); s.pop([...ih, ...ph], .7); s.txt(foot, '20 + 200 + 100 = 320 rows', .8); s.w(1.2); });
    s.step('The price: three trips, and data can change in between. For a single list, one query is usually right.', 'AsSplitQuery', () => { s.txt(f2, 'one list: one query'); s.txt(f3, 'two or more lists: compare both', .2); s.w(.6); });
  }
};

SC.conflict = {
  h: 356, alt: 'Two people save the same product, and the version number shows the conflict',
  build(s) {
    const d = s.box(126, 8, 148, 88, 'Tea', null, 'chip'), dv = s.t(200, 62, 'stock 5', 'val'), dn = s.t(200, 84, 'version 1', 'lb'), u = (n, x) => { const b = s.box(x, 146, 176, 92, n, null, 'pbox'); return { b, x: x + 88, a: s.t(x + 88, 202, '', 'val'), v: s.t(x + 88, 226, '', 'lb') }; }, A = u('Meera', 10), B = u('Amit', 214), foot = s.t(200, 282, '', 'big'), f2 = s.t(200, 312, '', 'mono'); s.icon(160, 164, 'user', 20); s.icon(364, 164, 'user', 20);
    s.step('Meera and Amit open the same product. Both see 5 packets and version 1.', 'FindAsync(id)', () => { [A, B].forEach((o, i) => { s.pkt([200, 70], [o.x, 196], '5', 'ready', .5, i * .3); s.txt(o.a, 'stock 5', .5 + i * .3); s.txt(o.v, 'version 1', .5 + i * .3); }); s.w(1.2); });
    s.step('Both sell one. Each app now holds stock 4.', 'Stock -= 1', () => { [A, B].forEach((o, i) => { s.txt(o.a, 'stock 4', i * .2); s.pop(o.a, i * .2); }); s.w(.7); });
    s.step('Meera saves first. The UPDATE has a condition: only if the version is still 1. It is. The database raises it to 2.', 'AND Version', () => { s.txt(f2, 'WHERE Id = 7 AND Version = 1'); s.pkt([A.x, 196], [200, 70], '4', 'val', .5, .2); s.txt(dv, 'stock 4', .8); s.txt(dn, 'version 2', .8); s.cls(d, 'chip ok', .8); s.pop(d, .8); s.cls(A.b, 'pbox ok', .9); s.txt(foot, '1 row changed', .9); s.w(1.3); });
    s.step('Amit saves with the same condition. But the version is 2 now. No row fits, nothing is changed.', 'AND Version', () => { s.cls(d, 'chip'); s.pkt([B.x, 196], [240, 88], '4', 'hot', .5, .1); s.cls(d, 'chip err', .7); s.shake(d, .7); s.txt(foot, '0 rows changed', .8); s.cls(B.b, 'pbox err', .9); s.w(1.3); });
    s.step('EF Core turns “0 rows” into an exception. The app loads the new value and asks Amit, or tries again.', 'DbUpdateConcurrencyException', () => { s.cls(d, 'chip'); s.pkt([200, 70], [B.x, 196], '4', 'ready', .5, .1); s.txt(B.v, 'version 2', .7); s.cls(B.b, 'pbox warn', .7); s.txt(f2, ''); s.txt(foot, 'nobody was blocked', .7); s.w(1.1); });
    s.step('Without the version, Amit’s 4 would overwrite Meera’s 4: two sold, one counted. That is a lost update.', '[Timestamp]', () => { s.txt(foot, 'this is optimistic locking'); s.pop(foot); s.w(.6); });
  }
};

SC.transaction = {
  h: 350, alt: 'Two changes in one transaction are undone together when something fails',
  build(s) {
    const T = s.box(70, 34, 260, 146, null, null, 'room'); s.t(200, 24, 'transaction', 'lb'); const a = s.box(86, 50, 228, 50, 'Order saved', 'waiting for commit', 'pbox'), b = s.box(86, 114, 228, 50, 'Stock minus 1', 'waiting for commit', 'pbox'); s.hide([a, a.t, a.s, b, b.t, b.s]); const D = s.box(30, 206, 340, 62, 'What others can see', null, 'donebox'), dv = s.t(200, 254, 'nothing new', 'nm sm'), foot = s.t(200, 304, '', 'big'), f2 = s.t(200, 332, '', 'lb'), all = [a, a.t, a.s, b, b.t, b.s];
    s.step('Creating an order takes two steps: save the order, and reduce the stock. Only one of them would be a wrong state.', 'BeginTransactionAsync', () => { s.pop(T); s.w(.6); });
    s.step('Inside a transaction, the first change is written, but not final. Others do not see it yet.', 'db.Orders.Add', () => { s.show([a, a.t, a.s]); s.pop(a, .2); s.w(.7); });
    s.step('Then the connection breaks before the second step. The database throws the first change away too.', '// no commit', () => { s.cls(T, 'room err'); s.shake(T, .1); s.txt(foot, 'rollback', .2); s.fade([a, a.t, a.s], 0, .4, .5); s.w(1.1); });
    s.step('The execution strategy tries again. It must repeat the complete block, so everything stands inside of it.', 'strategy.ExecuteAsync', () => { s.cls(T, 'room'); s.txt(foot, 'second try'); s.fade([a, a.t, a.s], 1, .3, .2); s.fade([b, b.t, b.s], 1, .3, .6); s.w(1.1); });
    s.step('`CommitAsync` makes both final in one moment. Now everybody sees them.', 'CommitAsync', () => { all.filter(o => o === a || o === b).forEach(o => s.cls(o, 'pbox ok')); s.txt(a.s, 'final'); s.txt(b.s, 'final'); s.flow([[200, 180], [200, 236]], 'commit', 'done', .5, .1); s.txt(dv, 'order and new stock', .6); s.cls(D, 'donebox ok', .6); s.txt(foot, 'both or none', .7); s.w(1.1); });
    s.step('Keep it short. While it is open, it holds locks and a connection. Never call another service or send a mail inside.', 'BeginTransactionAsync', () => { s.txt(foot, 'no HTTP calls in here'); s.txt(f2, 'one SaveChanges alone is already a transaction', .2); s.pop(foot); s.w(.6); });
  }
};

SC.paging = {
  h: 344, alt: 'OFFSET reads past all old rows, keyset jumps to the right place',
  build(s) {
    const N = 24, X = i => 16 + i * 16, row = y => Array.from({ length: N }, (_, i) => { const b = s.box(X(i) - 6, y, 12, 30, null, null, 'chip', { r: 3 }); return b; }); s.t(12, 28, 'Skip and Take', 'nm', 'start'); s.t(12, 158, 'Where Id > last', 'nm', 'start'); const a = row(42), b = row(172), r1 = s.t(388, 28, '', 'val', 'end'), r2 = s.t(388, 158, '', 'val', 'end'), m1 = s.tok('', 16, 92, 'block', 7), m2 = s.hide(s.tok('', 200, 232, 'run', 7)); s.t(200, 118, 'a million orders, sorted by Id', 'lb'); const foot = s.t(200, 284, '', 'big'), f2 = s.t(200, 312, '', 'lb');
    s.step('A user opens a page deep in a long list: 20 orders, after 900,000 others.', 'Skip(page * 20)', () => { s.w(.5); });
    s.step('`Skip` becomes OFFSET. The database cannot jump there. It walks over all 900,000 rows and throws them away.', 'Skip(page * 20)', () => { for (let i = 0; i < 21; i++) { s.cls(a[i], 'parkbox', i * .1); } s.mv(m1, X(20), 92, 2.1); [21, 22].forEach(i => s.cls(a[i], 'donebox ok', 2.2)); s.mv(m1, X(22), 92, .2, 2.15); s.txt(r1, '40 ms', 2.3); s.pop(r1, 2.3); s.w(2.5); });
    s.step('Keyset paging remembers the last ID that was shown, and asks for the ones after it.', 'o.Id > lastId', () => { s.show(m2); s.txt(f2, 'WHERE Id > 900000 ORDER BY Id LIMIT 20'); s.w(.7); });
    s.step('The index is a tree. Three or four steps lead to the right place, whether it is page 2 or page 45,000.', 'o.Id > lastId', () => { s.mv(m2, X(21), 212, .5); [21, 22].forEach(i => s.cls(b[i], 'donebox ok', .5)); s.txt(r2, '0.4 ms', .6); s.pop(r2, .6); s.w(1); });
    s.step('Measured on PostgreSQL 16 with a million rows: 40 ms against 0.4 ms. OFFSET also shows rows twice when new ones arrive.', 'Take(20)', () => { s.txt(foot, '100 times faster on deep pages'); s.txt(f2, 'but you can only go to the next page, not to page 500'); s.pop(foot); s.w(.6); });
  }
};

SC.bulk = {
  h: 360, alt: 'Loading and saving many rows compared with one statement',
  build(s) {
    const a = s.node(62, 76, 'server', 'app', null, 'pbox', 100, 84), d = s.node(338, 76, 'database', 'database', null, 'chip', 100, 84); s.wire('M112 60H288'); s.wire('M112 96H288'); const q = s.t(200, 28, '', 'mono'), c1 = s.t(62, 146, 'objects: 0', 'lb'), c2 = s.t(338, 146, 'statements: 0', 'lb'); s.box(6, 168, 388, 104, '10,000 old orders to archive', null, 'lane'); const g = Array.from({ length: 20 }, (_, i) => s.item('', 28 + (i % 10) * 38.4, 216 + Math.floor(i / 10) * 32, 'idle', 30)), foot = s.t(200, 304, '', 'big'), f2 = s.t(200, 334, '', 'lb');
    s.step('10,000 old orders get a flag. The obvious way: load them, change them, save them.', 'Archived = true', () => { s.pop(g); s.w(.6); });
    s.step('First, all rows travel to the app. Each becomes an object, with a snapshot.', 'ToListAsync', () => { s.txt(q, 'SELECT …'); [0, 1, 2, 3].forEach(i => s.flow([[288, 60], [112, 60]], 'rows', 'hot', .4, i * .3)); s.count(c1, 0, 10000, 1.4, .1, v => 'objects: ' + Math.round(v).toLocaleString('en')); s.w(1.7); });
    s.step('Then EF Core writes one UPDATE for each row. It packs them in groups of up to 42, which still makes 239 trips.', 'SaveChangesAsync', () => { s.txt(q, 'UPDATE … × 10,000'); [0, 1, 2, 3, 4].forEach(i => s.flow([[112, 96], [288, 96]], '42', 'hot', .4, i * .28)); s.count(c2, 0, 10000, 1.6, .1, v => 'statements: ' + Math.round(v).toLocaleString('en')); g.forEach((o, i) => s.cls(o, 'done', .2 + i * .07)); s.txt(foot, '10,000 / 42 = 239 trips', 1.5); s.w(1.9); });
    s.step('`ExecuteUpdateAsync` sends one statement. Nothing is loaded. The database does it where the data lies.', 'ExecuteUpdateAsync', () => { g.forEach(o => s.cls(o, 'idle', 0)); s.txt(foot, ''); s.txt(c1, 'objects: 0'); s.txt(c2, 'statements: 0'); s.txt(q, 'UPDATE … WHERE Total < 10', .2); s.flow([[112, 96], [288, 96]], '1', 'val', .5, .3); g.forEach(o => s.cls(o, 'done', .9)); s.txt(c2, 'statements: 1', .9); s.txt(foot, '1 trip', 1); s.pop(foot, 1); s.w(1.3); });
    s.step('For many new rows there is `SqlBulkCopy`, or `COPY` in PostgreSQL. They stream rows without single INSERTs.', 'new SqlBulkCopy', () => { s.txt(q, 'bulk insert'); [0, 1, 2, 3, 4, 5, 6].forEach(i => s.flow([[112, 96], [288, 96]], '', 'val', .5, i * .1)); s.txt(foot, 'they skip the change tracker', .4); s.txt(f2, 'objects that are already loaded do not notice the change', .4); s.w(1.3); });
  }
};

SC.strings = {
  h: 348, alt: 'Each plus on a string copies everything, a builder writes into one buffer',
  build(s) {
    s.t(12, 26, 'csv += "tea;"', 'nm', 'start'); const r1 = s.t(388, 26, '', 'val', 'end'), U = 52, b = [1, 2, 3, 4, 5].map((n, i) => { const o = s.bar(16, 38 + i * 24, 0, 18, 'block'); return o; }), nt = [1, 2, 3, 4, 5].map((n, i) => s.t(24 + n * U, 52 + i * 24, '', 'lb', 'start')); s.t(12, 190, 'StringBuilder', 'nm', 'start'); const r2 = s.t(388, 190, '', 'val', 'end'); s.box(14, 202, 372, 42, null, null, 'chan'); const c = [0, 1, 2, 3, 4, 5].map(i => s.hide(s.item('tea;', 48 + i * 61, 223, 'done', 54))), foot = s.t(200, 288, '', 'big'), f2 = s.t(200, 318, '', 'lb');
    s.step('A string in .NET never changes. `+=` cannot add to it. It creates a new string and copies the old text into it.', 'csv += "tea;"', () => { s.wd(b[0], U, .3); s.wd(b[1], 2 * U, .5, .5); s.cls(b[0], 'idle', .9); s.txt(nt[0], 'garbage', .9); s.w(1.3); });
    s.step('The third time it copies three pieces, then four, then five. All older versions are garbage at once.', 'csv += "tea;"', () => { [2, 3, 4].forEach((i, k) => { s.wd(b[i], (i + 1) * U, .4, k * .5); s.cls(b[i - 1], 'idle', k * .5 + .4); s.txt(nt[i - 1], 'garbage', k * .5 + .4); }); s.w(1.7); });
    s.step('For 1,000 pieces, 4 MB were allocated, to build a text of 4,000 letters.', 'Bytes(Plus)', () => { s.txt(r1, '4,027,968 B'); s.pop(r1); s.txt(foot, 'the work grows with the square', .2); s.w(.7); });
    s.step('A `StringBuilder` has a buffer with free space. It writes the next piece behind the last one, without copying.', 'sb.Append', () => { c.forEach((o, i) => s.show(o, i * .15)); s.txt(foot, ''); s.w(1.2); });
    s.step('The same text needs 17 KB, about 240 times less. For two or three pieces, `$"{a} {b}"` is fine. It matters in loops.', 'Bytes(Builder)', () => { s.txt(r2, '16,864 B'); s.pop(r2); s.txt(foot, '4 MB against 17 KB', .2); s.txt(f2, 'or string.Join(";", parts)', .4); s.w(.8); });
  }
};

SC.span = {
  h: 346, alt: 'Split creates new strings, a span is only a window on the old one',
  build(s) {
    const L = '2026-12-30;ORD-1042;250', x = i => 16 + i * 16.7; s.t(200, 22, 'one line of a file', 'lb'); const ch = [...L].map((c, i) => { const b = s.box(x(i) - 7.6, 34, 15.2, 30, null, null, c === ';' ? 'chan' : 'chip', { r: 3 }); s.t(x(i), 54, c, 'mono'); return b; }); s.box(6, 100, 388, 96, 'Heap', null, 'lane'); const h = [['string[]', 54, 64], ['2026-12-30', 154, 92], ['ORD-1042', 260, 82], ['250', 344, 46]].map(([t, X, w]) => s.hide(s.item(t, X, 154, 'hot', w))), win = s.hide(s.over(s.wire(`M${x(20) - 9} 30H${x(22) + 9}V68H${x(20) - 9}Z`, 'on'))), foot = s.t(200, 236, '', 'big'), a = s.t(110, 284, '–', 'huge'), b = s.t(290, 284, '–', 'huge'); s.t(110, 308, 'Split, bytes per line', 'lb'); s.t(290, 308, 'Span, bytes per line', 'lb');
    s.step('A file has a million lines like this one. From each, you need only the last number.', 'var line', () => { s.pop(ch.slice(20)); s.w(.6); });
    s.step('`Split` cuts it into pieces. For each piece it creates a new string, and an array to hold them.', 'line.Split', () => { h.forEach((o, i) => s.show(o, i * .2)); s.w(1.1); });
    s.step('Two of the three strings are never used. All of it is garbage after a moment: 168 bytes for each line.', 'int.Parse(parts[2])', () => { h.slice(0, 3).forEach(o => s.cls(o, 'idle', .1)); s.txt(a, '168', .3); s.pop(a, .3); s.txt(foot, 'a million lines: 168 MB', .3); s.w(.8); });
    s.step('A span copies nothing. It is a window: a start and a length, laid over the existing text.', 'ReadOnlySpan<char>', () => { s.fade(h, 0, .2); s.txt(foot, 'start 20, length 3', .3); s.show(win, .3); s.w(.8); });
    s.step('`int.Parse` can read directly from the window. Nothing is allocated, so the garbage collector has nothing to do.', 's[(last + 1)..]', () => { ch.slice(20).forEach(o => s.cls(o, 'chip on')); s.txt(b, '0', .3); s.pop(b, .3); s.txt(foot, 'no garbage at all', .3); s.w(.8); });
    s.step('A span lives only on the stack. So it cannot be stored in a class or used across an `await`. For that there is `Memory<T>`.', 'ReadOnlySpan<char>', () => { s.txt(foot, 'use it in hot loops, not everywhere'); s.pop(foot); s.w(.6); });
  }
};

SC.stampede = {
  h: 356, alt: 'Many requests miss the cache at once and all ask the database',
  params: [{ k: 'm', label: 'Cache', opts: ['naive', 'one loads'], def: 'naive' }],
  build(s) {
    const bad = s.p.m === 'naive', N = 6, X = i => 40 + i * 64; const r = Array.from({ length: N }, (_, i) => s.tok(i + 1, X(i), 30, 'ready', 14)), C = s.box(100, 84, 200, 62, 'Cache', null, 'chan'), cv = s.t(200, 130, 'menu: expired', 'nm sm'), D = s.box(100, 212, 200, 64, 'Database', null, 'chip'), q = s.t(200, 262, '0 queries', 'val'), foot = s.t(200, 316, '', 'big'), f2 = s.t(200, 342, '', 'lb');
    s.step('The menu is in the cache for five minutes. Now it has expired, at the busiest moment of the day.', 'everybody who misses', () => { s.cls(C, 'chan warn', .1); s.pop(cv, .1); s.w(.6); });
    s.step('Six requests come at the same time. All of them find nothing in the cache.', 'TryGetValue', () => { r.forEach((o, i) => { s.mv(o, 75 + i * 50, 66, .35, i * .05); s.cls(o, 'block', .4 + i * .05); }); s.w(.9); });
    if (bad) s.step('Each one does the right thing by itself: ask the database. So the same slow query runs six times.', 'await Load()', () => { r.forEach((o, i) => { s.mv(o, 75 + i * 50, 186, .4, i * .1); s.txt(q, `${i + 1} quer${i ? 'ies' : 'y'}`, .4 + i * .1); }); s.cls(D, 'chip err', .9); s.shake(D, 1); s.w(1.5); });
    else s.step('The first one starts the query. The others find its task and wait for the same result.', 'once.GetOrAdd', () => { s.cls(r[0], 'run'); s.mv(r[0], 200, 186, .5); s.txt(q, '1 query', .5); s.cls(D, 'chip on', .5); s.txt(foot, 'five wait for number one', .5); s.w(1.1); });
    s.step(bad ? 'With 50 requests, 50 queries were counted. If the database gets slow from this, even more requests pile up: a stampede.' : 'One answer serves all. With 50 requests, one query was counted.', bad ? 'naive:' : 'shared:', () => { s.txt(cv, 'menu: fresh', .5); s.cls(C, 'chan ok', .5); s.cls(D, 'chip', .5); r.forEach((o, i) => { s.mv(o, X(i), 30, .4, .6); s.cls(o, 'done', .7); }); s.txt(foot, bad ? 'in a test: 50 requests, 50 queries' : 'in a test: 50 requests, 1 query'); s.w(1.2); });
    s.step(bad ? 'Choose “one loads” to see the fix.' : 'You do not have to write this. `HybridCache` does it, with a fast cache in memory and a shared one such as Redis behind it.', null, () => { s.pop(foot); s.txt(f2, bad ? '' : 'one loader for each server, not for all servers together'); s.w(.6); });
  }
};

SC.httpclient = {
  h: 356, alt: 'New clients leave closed connections behind, a factory reuses them',
  build(s) {
    s.node(48, 60, 'server', 'your app', null, 'pbox', 80, 70); s.node(352, 60, 'cloud', 'other API', null, 'chip', 80, 70); s.box(100, 14, 200, 92, 'Connections', null, 'lane'); const p = s.box(6, 128, 388, 96, 'Ports of your server', null, 'parkbox'), X = i => 32 + (i % 10) * 37.3, Y = i => 176 + Math.floor(i / 10) * 30, k = Array.from({ length: 20 }, (_, i) => s.hide(s.item('', X(i), Y(i), 'hot', 30))), w = [0, 1, 2].map(i => s.hide(s.over(s.wire(`M90 ${50 + i * 18}H310`, 'on')))), n = s.t(384, 148, '', 'val', 'end'), foot = s.t(200, 268, '', 'big'), f2 = s.t(200, 298, '', 'lb');
    s.step('Your API calls another API. The simple code creates a `new HttpClient()` for each request.', 'Wrong: new HttpClient()', () => { s.show(w[0], .1); s.flow([[90, 50], [310, 50]], 'GET', 'val', .5, .2); s.w(.9); });
    s.step('The client is thrown away after one call. But the system keeps the closed connection for some time, often 1 to 4 minutes.', 'Wrong: new HttpClient()', () => { s.fade(w[0], 0, .2); s.show(k[0], .2); s.txt(n, '1 in TIME_WAIT', .3); s.pop(k[0], .4); s.w(.9); });
    s.step('With 200 calls a second, thousands of dead connections pile up. At some point there is no free port left.', 'Wrong: new HttpClient()', () => { k.slice(1).forEach((o, i) => s.show(o, i * .06, .1)); s.count(n, 1, 12000, 1.3, 0, v => Math.round(v).toLocaleString('en') + ' waiting'); s.cls(p, 'parkbox err', 1.3); s.shake(p, 1.4); s.txt(foot, 'socket exhaustion', 1.4); s.w(1.9); });
    s.step('The factory keeps the part that owns the connections, the handler, and lends it to many short-lived clients.', 'AddHttpClient<Weather>', () => { k.forEach((o, i) => s.fade(o, 0, .1, i * .02)); s.cls(p, 'parkbox', .3); s.txt(n, '3 in use', .5); s.txt(foot, 'open connections are used again', .5); s.show(w, .4); [0, 1, 2, 0, 1].forEach((i, j) => s.flow([[90, 50 + i * 18], [310, 50 + i * 18]], 'GET', 'val', .35, .6 + j * .25)); s.w(2.1); });
    s.step('One static client for ever has another problem: it never notices when the address of the server changes in DNS.', 'class Weather(HttpClient http)', () => { s.txt(foot, 'handlers are renewed every 2 minutes'); s.txt(f2, 'so new addresses are found, and ports are saved', .2); s.pop(foot); s.w(.7); });
  }
};

SC.breaker = {
  h: 362, alt: 'A circuit breaker between closed, open and half-open',
  build(s) {
    const S = [['Closed', 'calls go through', 72, 60, 'donebox'], ['Open', 'fails at once', 328, 60, 'pbox'], ['Half-open', 'one test call', 200, 176, 'pbox']].map(([t, u, x, y, c]) => { const b = s.box(x - 62, y - 32, 124, 64, t, u, c, { c: 1 }); b.k = c; return b; }); s.wire('M134 48H262', 'ar'); s.t(198, 38, 'too many errors', 'lb'); s.wire('M328 92C328 140 300 176 266 176', 'ar'); s.t(352, 150, 'after 5 s', 'lb'); s.wire('M138 176C100 176 72 140 72 96', 'ar'); s.t(52, 150, 'it works', 'lb'); s.wire('M236 144L276 96', 'ar dash');
    s.box(6, 228, 388, 66, 'Calls to the payment service', null, 'lane'); const c = Array.from({ length: 10 }, (_, i) => s.hide(s.item('', 32 + i * 37.3, 274, 'done', 30))), foot = s.t(200, 330, '', 'big'), st = (i, cls, at = 0) => S.forEach((b, j) => s.cls(b, j === i ? cls : 'pbox', at));
    s.step('Normally the breaker is closed, like a switch that lets the current flow. Calls go through and are counted.', 'AddStandardResilienceHandler', () => { st(0, 'donebox ok'); [0, 1, 2].forEach(i => s.show(c[i], i * .25)); s.w(1); });
    s.step('The payment service gets into trouble. A retry helps with a single error, not when nearly every call fails.', '3 retries', () => { [3, 4, 5].forEach((i, k) => { s.show(c[i], k * .3); s.cls(c[i], 'err', k * .3); }); s.cls(S[0], 'donebox warn', .5); s.w(1.1); });
    s.step('The breaker opens. For some seconds no call goes out. Each one fails at once instead of after ten seconds.', 'circuit breaker', () => { st(1, 'pbox err'); s.pop(S[1], .1); [6, 7].forEach((i, k) => { s.show(c[i], .3 + k * .25); s.cls(c[i], 'idle', .3 + k * .25); }); s.txt(foot, 'your threads stay free, they get a rest', .4); s.w(1.1); });
    s.step('Then it lets one call through as a test.', 'BreakDuration', () => { st(2, 'pbox on'); s.pop(S[2], .1); s.show(c[8], .3); s.cls(c[8], 'hot', .3); s.txt(foot, ''); s.w(.8); });
    s.step('It works, so the breaker closes, and everything goes on. If it had failed, it would open again.', 'circuit breaker', () => { s.cls(c[8], 'done'); st(0, 'donebox ok', .3); s.pop(S[0], .4); s.show(c[9], .6); s.txt(foot, 'a retry plus a breaker, not only retries', .6); s.w(1); });
    s.step('Repeat only what is safe. A POST for a payment may have worked although the answer got lost. Repeating it pays twice.', 'DisableForUnsafeHttpMethods', () => { s.txt(foot, 'POST: only with an idempotency key'); s.pop(foot); s.w(.6); });
  }
};

SC.leak = {
  h: 350, alt: 'A static event keeps closed pages alive in memory',
  build(s) {
    const R = s.box(8, 40, 120, 170, 'Shop', null, 'mbox'); s.t(68, 82, 'static,', 'lb'); s.t(68, 98, 'lives for ever', 'lb'); s.t(68, 130, 'PriceChanged', 'mono'); const n = s.t(68, 180, '0', 'huge'); s.t(68, 200, 'listeners', 'lb'); s.box(190, 8, 202, 236, 'Heap', null, 'lane'); const y = i => 60 + i * 54, P = [0, 1, 2].map(i => { const b = s.box(208, y(i) - 22, 166, 44, 'Page ' + (i + 1), null, 'pbox'), t = s.t(362, y(i) + 5, '1 MB', 'val', 'end'), w = s.over(s.wire(`M128 126C160 126 170 ${y(i)} 204 ${y(i)}`, 'ar on')); s.hide([b, b.t, t, w]); return { b, t, w }; }), foot = s.t(200, 284, '', 'big'), f2 = s.t(200, 314, '', 'lb'), sh = (o, at) => s.show([o.b, o.b.t, o.t, o.w], at);
    s.step('A page opens and subscribes to an event. The event now holds a reference to the page, so that it can call it.', 'PriceChanged += page.Refresh', () => { sh(P[0], .1); s.txt(n, '1', .3); s.pop(P[0].b, .5); s.w(1); });
    s.step('The page is closed. No variable points to it any more. You would expect the garbage collector to remove it.', 'GC.Collect', () => { s.cls(P[0].b, 'pbox warn'); s.txt(foot, 'closed, but …', .2); s.w(.7); });
    s.step('But the event still points to it, and the event is static. For the collector, the page is in use.', 'leaked.IsAlive', () => { s.cls(P[0].w, 'bad'); s.pop(R, .1); s.cls(P[0].b, 'pbox err', .2); s.txt(foot, 'alive: True', .2); s.w(.8); });
    s.step('Each visit adds another one. Memory grows slowly, and after two days the app is restarted. This is a leak in .NET.', 'new byte[1_000_000]', () => { [1, 2].forEach((i, k) => { sh(P[i], k * .4); s.cls(P[i].b, 'pbox err', .3 + k * .4); s.cls(P[i].w, 'bad', .3 + k * .4); s.txt(n, i + 1, .2 + k * .4); }); s.txt(foot, 'garbage collection cannot help here', .9); s.w(1.3); });
    s.step('Unsubscribe when you are done. The arrow is gone, and the next collection takes the page.', 'PriceChanged -=', () => { P.forEach((o, i) => { s.fade(o.w, 0, .2, i * .2); s.txt(n, 2 - i, i * .2 + .1); s.fade([o.b, o.b.t, o.t], 0, .3, .8 + i * .1); }); s.txt(foot, 'alive: False', 1); s.w(1.5); });
    s.step('The other usual suspects: a static list or cache without a limit, timers that are not disposed, and captive services.', 'static event', () => { s.txt(foot, 'ask: who still points to it?'); s.txt(f2, 'dotnet-gcdump and dotnet-dump show the answer', .2); s.pop(foot); s.w(.6); });
  }
};

/* Still diagrams for the .NET guide */
const FOOT = (s, y, t) => s.t(200, y, t, 'nm sm');
/* two columns: bad and good */
const TWO = (s, h, a, b, ca = 'err', cb = 'ok') => { [[a, 8, ca], [b, 206, cb]].forEach(([[t, rows], x, c]) => { s.box(x, 8, 186, h, null, null, 'pbox ' + c); s.t(x + 93, 32, t, 'nm'); rows.forEach((r, i) => s.t(x + 93, 60 + i * 22, r, i === rows.length - 1 ? 'nm sm' : 'lb')); }); };

DG.bigpicture = { h: 440, alt: 'A request travels through ASP.NET Core, your code, EF Core and the pool to the database, on top of the runtime',
  draw(s) {
    s.node(48, 54, 'smartphone', 'request', null, 'chip', 76, 66); const B = [['Part 4', 'ASP.NET Core', 'middleware, services', 'mbox', 150], ['Part 3', 'your C#', 'LINQ, collections', 'pbox on', 250], ['Part 5', 'getting data', 'EF Core, Dapper', 'chan', 350]];
    B.forEach(([p, t, u, c, x], i) => { s.box(104, 14 + i * 84, 196, 68, t, u, c); s.t(290, 34 + i * 84, p, 'lb', 'end'); if (i) s.wire(`M202 ${82 + (i - 1) * 84}V${98 + (i - 1) * 84}`, 'ar'); }); s.wire('M86 54H100', 'ar'); s.node(350, 216, 'database', 'SQL', null, 'chip', 76, 66); s.wire('M300 216H308', 'ar');
    s.box(8, 276, 384, 66, 'The runtime', 'memory, garbage collector, JIT compiler', 'pbox'); s.t(384, 296, 'Part 1', 'lb', 'end'); s.box(8, 350, 188, 54, 'Threads', 'async, await', 'pbox'); s.t(188, 370, 'Part 2', 'lb', 'end'); s.box(204, 350, 188, 54, 'Performance', 'what makes it slow', 'parkbox'); s.t(384, 370, 'Part 6', 'lb', 'end'); FOOT(s, 430, 'one request, and everything it touches');
  } };

DG.jit = { h: 210, alt: 'Three ways to machine code: normal, ReadyToRun and Native AOT',
  draw(s) {
    [['Normal', 'compiled while running', 'slow start, very fast later', 'pbox on'], ['ReadyToRun', 'partly compiled before', 'quicker start, larger files', 'pbox'], ['Native AOT', 'all compiled before', 'starts at once, no reflection tricks', 'pbox']].forEach(([a, b, c, k], i) => { s.box(8, 8 + i * 56, 384, 48, null, null, k); s.t(20, 37 + i * 56, a, 'nm', 'start'); s.t(128, 28 + i * 56, b, 'lb', 'start'); s.t(128, 46 + i * 56, c, 'lb', 'start'); }); FOOT(s, 196, 'a web server that runs for days is fine with the first');
  } };

DG.memory = { h: 250, alt: 'When to use a struct, a class or a record',
  draw(s) {
    [['struct', 'a small value', 'point, money, date', 'copied', 'done'], ['class', 'a thing with a life', 'order, service', 'shared', 'vio'], ['record', 'data to compare', 'message, key, DTO', 'shared, equal by value', 'run']].forEach(([a, b, c, d, k], i) => { const y = 8 + i * 72; s.box(8, y, 384, 62, null, null, 'pbox'); s.item(a, 50, y + 31, k, 66); s.t(96, y + 26, b, 'nm sm', 'start'); s.t(96, y + 46, c, 'lb', 'start'); s.t(384, y + 36, d, 'lb', 'end'); }); FOOT(s, 240, 'a small struct of up to about 16 bytes is cheap to copy');
  } };

DG.boxing = { h: 226, alt: 'A number of 4 bytes grows to a boxed object of 24 bytes',
  draw(s) {
    s.t(12, 26, 'an int', 'nm', 'start'); s.box(12, 38, 60, 40, '4', null, 'donebox', { c: 1 }); s.t(84, 63, '4 bytes', 'lb', 'start'); s.t(12, 112, 'the same int in a box', 'nm', 'start'); [['header', 8, 'parkbox'], ['type', 8, 'parkbox'], ['value', 4, 'donebox'], ['', 4, 'chip']].forEach(([t, n, c], i) => s.box([12, 122, 232, 292][i], 124, [108, 108, 58, 58][i], 40, t, null, c, { c: 1, r: 4 })); s.t(360, 149, '24', 'val', 'start'); s.t(12, 184, 'plus 8 bytes for the address in the list: 32', 'lb', 'start'); FOOT(s, 214, 'the packing is larger than the content');
  } };

DG.gc = { h: 244, alt: 'Fridge, cupboard and cellar as generations with different cleaning intervals',
  draw(s) {
    [['0', 'very often', 'under 1 ms', 'chan', 130], ['1', 'sometimes', 'a buffer in between', 'mbox', 130], ['2', 'rarely', 'can take long', 'donebox', 130]].forEach(([g, a, b, c], i) => { const x = 8 + i * 131; s.box(x, 8, 122, 104, 'Gen ' + g, null, c); s.t(x + 61, 66, a, 'nm sm'); s.t(x + 61, 90, b, 'lb'); if (i) s.arrow(`M${x - 9} 60H${x - 1}`, 'ar'); }); s.box(8, 128, 384, 72, null, null, 'pbox warn'); s.t(200, 156, 'Bad: objects that live a bit too long', 'nm sm'); s.t(200, 180, 'they reach generation 2 and die there', 'lb'); FOOT(s, 230, 'die young or live for ever, both are cheap');
  } };

DG.await = { h: 250, alt: 'A cook who starts the oven and does other work until it rings',
  draw(s) {
    s.node(60, 60, 'user', 'thread', 'the cook', 'pbox on', 96, 84); s.node(200, 60, 'timer', 'query', 'the oven', 'parkbox', 96, 84); s.node(340, 60, 'bell', 'finished', 'it rings', 'donebox', 96, 84); s.arrow('M108 60H150', 'ar'); s.arrow('M248 60H290', 'ar'); s.arrow('M60 104V146', 'ar on'); s.box(8, 150, 250, 48, 'cuts vegetables for other tables', null, 'pbox', { c: 1 }); s.arrow('M340 104V174H262', 'ar on'); s.t(300, 164, 'any cook', 'lb'); FOOT(s, 232, 'await means: do not stand in front of the oven');
  } };

DG.deadlock = { h: 250, alt: 'Which kinds of apps can deadlock with .Result',
  draw(s) {
    [['WPF, WinForms, MAUI', 'deadlock', 'pbox err'], ['old ASP.NET (4.x)', 'deadlock', 'pbox err'], ['ASP.NET Core', 'blocks a thread', 'pbox warn'], ['console app', 'blocks a thread', 'pbox warn']].forEach(([a, b, c], i) => { s.box(8, 34 + i * 46, 384, 38, null, null, c); s.t(22, 58 + i * 46, a, 'nm sm', 'start'); s.t(378, 58 + i * 46, b, 'lb', 'end'); }); s.t(22, 22, 'app', 'lb', 'start'); s.t(378, 22, 'what .Result does', 'lb', 'end'); FOOT(s, 240, 'it is wrong in all four');
  } };

DG.whenall = { h: 214, alt: 'Which calls may run together',
  draw(s) { TWO(s, 160, ['Not together', ['the second needs', 'the first', 'or: one DbContext', 'for both', 'one by one']], ['Together', ['three services,', 'no one needs', 'the others', '', 'Task.WhenAll']], 'warn'); FOOT(s, 200, 'does B need the answer of A?'); } };

DG.cancel = { h: 236, alt: 'One token is passed from the request down to the database',
  draw(s) {
    ['browser closes', 'ASP.NET Core', 'your service', 'EF Core', 'SQL Server'].forEach((t, i) => { s.box(60, 8 + i * 40, 200, 32, t, null, ['parkbox', 'mbox', 'pbox', 'chan', 'chip'][i], { c: 1, r: 8 }); if (i) s.arrow(`M282 ${24 + (i - 1) * 40}V${20 + i * 40}`, 'ar warn'); }); s.t(296, 64, 'ct', 'mono', 'start'); s.t(296, 104, 'ct', 'mono', 'start'); s.t(296, 144, 'ct', 'mono', 'start'); FOOT(s, 226, 'one missing ct, and the chain is broken there');
  } };

DG.channel = { h: 220, alt: 'A channel in memory compared with a message broker',
  draw(s) { TWO(s, 164, ['Never lose it?', ['Kafka, RabbitMQ,', 'Azure Service Bus', 'survives a crash', 'other servers can help', 'message broker']], ['Good enough?', ['inside of one app', 'very fast', 'gone after a restart', 'nothing to install', 'Channel<T>']], 'on', 'on'); FOOT(s, 206, 'both are queues, for different promises'); } };

DG.race = { h: 250, alt: 'Which tool protects shared data',
  draw(s) {
    [['one number', 'Interlocked'], ['some lines of code', 'lock'], ['lines with an await', 'SemaphoreSlim'], ['a dictionary', 'ConcurrentDictionary'], ['nothing shared', 'no tool needed']].forEach(([a, b], i) => { const y = 24 + i * 42; s.box(8, y - 16, 170, 34, a, null, 'pbox', { c: 1, r: 8 }); s.arrow(`M180 ${y}H212`, 'ar'); s.box(216, y - 16, 176, 34, b, null, i === 4 ? 'donebox' : 'mbox', { c: 1, r: 8 }); }); FOOT(s, 238, 'the last line is the best one');
  } };

DG.deferred = { h: 224, alt: 'LINQ methods that only plan and methods that run',
  draw(s) { [['Only plan', ['Where', 'Select', 'OrderBy', 'Take, Skip'], 8, 'chan'], ['Run now', ['ToList', 'Count, Any', 'First, Single', 'foreach'], 206, 'donebox']].forEach(([t, r, x, c]) => { s.box(x, 8, 186, 160, null, null, c); s.t(x + 93, 34, t, 'nm'); r.forEach((q, i) => s.t(x + 93, 66 + i * 26, q, 'mono')); }); FOOT(s, 206, 'a recipe on the left, a meal on the right'); } };

DG.iqueryable = { h: 236, alt: 'Where the line between database and app is',
  draw(s) {
    s.wire('M200 14V186', 'dash'); s.t(100, 24, 'in the database', 'nm sm'); s.t(300, 24, 'in your app', 'nm sm'); [['Where', 100, 'chan'], ['OrderBy', 100, 'chan'], ['Take', 100, 'chan']].forEach(([t, x, c], i) => s.box(x - 70, 40 + i * 48, 140, 38, t, null, c, { c: 1, r: 8 })); s.box(230, 88, 140, 38, 'ToListAsync', null, 'pbox on', { c: 1, r: 8 }); s.box(230, 136, 140, 38, 'own methods', null, 'pbox', { c: 1, r: 8 }); s.arrow('M172 154C196 154 204 107 226 107', 'ar on'); FOOT(s, 218, 'ToListAsync is the border: filter before it');
  } };

DG.dictionary = { h: 240, alt: 'Which collection for which job',
  draw(s) {
    [['by position', 'List', 'done'], ['by key', 'Dictionary', 'run'], ['is it in there?', 'HashSet', 'run'], ['sorted by key', 'SortedDictionary', 'ready'], ['many threads', 'ConcurrentDictionary', 'vio']].forEach(([a, b, c], i) => { const y = 24 + i * 40; s.t(150, y + 5, a, 'nm sm', 'end'); s.arrow(`M160 ${y}H190`, 'ar'); s.item(b, 292, y, c, 190); }); FOOT(s, 228, 'searching a List with 10,000 entries in a loop is slow');
  } };

DG.pipeline = { h: 262, alt: 'The usual order of middleware from outside to inside',
  draw(s) {
    [['errors', 'catches everything below'], ['HTTPS, static files', 'may answer at once'], ['routing', 'which endpoint is it?'], ['authentication', 'who are you?'], ['authorization', 'may you do this?'], ['endpoint', 'your code']].forEach(([a, b], i) => { s.box(8 + i * 12, 8 + i * 37, 384 - i * 24, 32, null, null, i === 5 ? 'donebox' : 'mbox', { r: 8 }); s.t(22 + i * 12, 29 + i * 37, a, 'nm sm', 'start'); s.t(380 - i * 12, 29 + i * 37, b, 'lb', 'end'); }); FOOT(s, 252, 'first who you are, then what you may do');
  } };

DG.lifetimes = { h: 236, alt: 'A hotel: the building, the room for one stay, and the paper cup',
  draw(s) {
    [['building', 'Singleton', 'the hotel itself', 'config, cache', 'run'], ['key-round', 'Scoped', 'your room key', 'DbContext', 'ready'], ['coins', 'Transient', 'a paper cup', 'small helpers', 'vio']].forEach(([ic, a, b, c, k], i) => { const x = 8 + i * 131; s.box(x, 8, 122, 172, null, null, 'pbox'); s.icon(x + 61, 38, ic, 28); s.t(x + 61, 78, a, 'nm'); s.t(x + 61, 104, b, 'lb'); s.item(c, x + 61, 146, k, 108); }); FOOT(s, 220, 'one for all, one for your stay, one for each use');
  } };

DG.captive = { h: 210, alt: 'Who may use whom: long-lived services must not hold short-lived ones',
  draw(s) {
    const T = ['Singleton', 'Scoped', 'Transient']; s.t(12, 24, 'may it hold …', 'lb', 'start'); T.forEach((t, i) => { s.t(178 + i * 84, 24, t, 'lb'); s.t(12, 62 + i * 42, t, 'nm sm', 'start'); }); [['yes', 'no', 'careful'], ['yes', 'yes', 'yes'], ['yes', 'yes', 'yes']].forEach((r, j) => r.forEach((v, i) => s.item(v, 178 + i * 84, 57 + j * 42, v === 'no' ? 'err' : v === 'yes' ? 'done' : 'hot', 70))); FOOT(s, 198, 'never hold something that should die before you');
  } };

DG.jwt = { h: 230, alt: 'A session is looked up, a token is checked',
  draw(s) {
    [['Session', 'a cloakroom ticket', 'server looks it up', 'can end at any time', 8, 'chan'], ['JWT', 'a stamped pass', 'server checks the stamp', 'valid until it expires', 206, 'pbox on']].forEach(([t, a, b, c, x, k]) => { s.box(x, 8, 186, 168, null, null, k); s.t(x + 93, 34, t, 'nm'); s.icon(x + 93, 68, t === 'JWT' ? 'shield-check' : 'key-round', 30); s.t(x + 93, 108, a, 'nm sm'); s.t(x + 93, 132, b, 'lb'); s.t(x + 93, 156, c, 'lb'); }); FOOT(s, 212, 'a token saves the lookup, and loses the off switch');
  } };

DG.reader = { h: 264, alt: 'Layers of data access: your code, EF Core or Dapper, ADO.NET, provider, database',
  draw(s) {
    s.box(8, 8, 384, 40, 'your code', null, 'pbox on', { c: 1 }); s.box(8, 58, 188, 44, 'EF Core', null, 'chan', { c: 1 }); s.box(204, 58, 188, 44, 'Dapper', null, 'chan', { c: 1 }); s.box(8, 112, 384, 44, 'ADO.NET: connection, command, reader', null, 'mbox', { c: 1 }); [['SqlClient', 'SQL Server'], ['Npgsql', 'PostgreSQL'], ['MySqlConnector', 'MySQL']].forEach(([a, b], i) => s.box([8, 124, 240][i], 166, [110, 110, 152][i], 58, a, b, 'chip', { c: 1 })); FOOT(s, 252, 'whatever you use on top, ADO.NET is below');
  } };

DG.pool = { h: 232, alt: 'Enough connections: 20 are plenty for many requests with short queries',
  draw(s) {
    s.t(200, 26, 'how many connections do you really use?', 'nm sm'); [['requests a second', '1,000', 'pbox'], ['seconds each one is held', '0.005', 'pbox'], ['connections in use', '5', 'donebox']].forEach(([a, b, c], i) => { const x = 8 + i * 134; s.box(x, 48, 116, 76, null, null, c); s.t(x + 58, 88, b, 'val'); if (i) s.t(x - 9, 92, i === 1 ? '×' : '=', 'nm'); a.length > 18 ? (s.t(x + 58, 146, 'seconds each', 'lb'), s.t(x + 58, 164, 'one is held', 'lb')) : (s.t(x + 58, 146, a.split(' ')[0], 'lb'), s.t(x + 58, 164, a.split(' ').slice(1).join(' '), 'lb')); }); FOOT(s, 212, 'hold it for 0.5 s, and you need 500');
  } };

DG.params = { h: 226, alt: 'A letter with a gap for the name, and a letter that somebody else may finish',
  draw(s) {
    s.box(8, 8, 186, 160, null, null, 'pbox err'); s.t(101, 34, 'Glued', 'nm'); s.icon(101, 70, 'file-text', 32); s.t(101, 112, 'the visitor writes', 'lb'); s.t(101, 130, 'into your order', 'lb'); s.t(101, 156, 'text is a command', 'nm sm'); s.box(206, 8, 186, 160, null, null, 'pbox ok'); s.t(299, 34, 'Parameter', 'nm'); s.icon(299, 70, 'mail', 32); s.t(299, 112, 'the visitor gives', 'lb'); s.t(299, 130, 'a sealed envelope', 'lb'); s.t(299, 156, 'text stays text', 'nm sm'); FOOT(s, 210, 'escaping quotes by hand is not enough');
  } };

DG.mapping = { h: 246, alt: 'Choosing between EF Core, Dapper and ADO.NET',
  draw(s) {
    [['save orders, forms, normal lists', 'EF Core', 'run'], ['a report with five JOINs', 'Dapper', 'ready'], ['the one query that must be fastest', 'Dapper', 'ready'], ['read a million rows as a stream', 'ADO.NET', 'vio'], ['load a million rows', 'bulk copy', 'vio']].forEach(([a, b, c], i) => { const y = 26 + i * 40; s.t(12, y + 5, a, 'nm sm', 'start'); s.item(b, 342, y, c, 92); }); FOOT(s, 236, 'start with EF Core, change what you have measured');
  } };

DG.tracking = { h: 220, alt: 'The states of an entity and the SQL they lead to',
  draw(s) { [['Added', 'INSERT', 'pbox on'], ['Modified', 'UPDATE', 'pbox warn'], ['Deleted', 'DELETE', 'pbox err'], ['Unchanged', 'nothing', 'pbox']].forEach(([a, b, c], i) => { const y = 26 + i * 42; s.box(20, y - 17, 140, 34, a, null, c, { c: 1, r: 17 }); s.arrow(`M164 ${y}H226`, 'ar'); s.box(232, y - 17, 148, 34, b, null, 'chip', { c: 1, r: 8 }); }); FOOT(s, 208, 'the state decides which SQL is written'); } };

DG.nplus1 = { h: 226, alt: 'Shopping once for each item or once with a list',
  draw(s) {
    s.t(12, 26, 'a trip for each item', 'nm sm', 'start'); [0, 1, 2, 3, 4, 5].forEach(i => { s.icon(36 + i * 64, 58, 'shopping-cart', 24); s.arrow(`M${20 + i * 64} 84H${52 + i * 64}`, 'ar warn'); }); s.t(12, 128, 'one trip with a list', 'nm sm', 'start'); s.icon(36, 160, 'shopping-cart', 26); s.arrow('M56 160H110', 'ar on'); s.words(['tea', 'salt', 'rice', 'soap', 'milk'], 248, 160, { cls: 'done' }); FOOT(s, 212, 'the shop is fast, the way there is long');
  } };

DG.cartesian = { h: 224, alt: 'Rows for one, two and three included lists of ten entries',
  draw(s) {
    s.t(12, 24, 'lists with 10 entries each', 'lb', 'start'); [['1', '10', 14, 'done'], ['2', '100', 70, 'hot'], ['3', '1,000', 270, 'err']].forEach(([n, v, w, c], i) => { const y = 44 + i * 44; s.t(20, y + 14, n, 'nm', 'start'); s.bar(44, y, w, 20, { done: 'done', hot: 'block', err: 'err' }[c]); s.t(54 + w, y + 15, v + ' rows', 'nm sm', 'start'); }); s.t(12, 190, 'split into queries: 1 + 10 + 10 + 10 = 31 rows', 'nm sm', 'start'); FOOT(s, 214, 'for each single order');
  } };

DG.conflict = { h: 232, alt: 'Optimistic and pessimistic locking',
  draw(s) {
    [['Optimistic', 'check when saving', 'nobody waits', 'conflicts are rare:', 'forms, products', 8, 'pbox on'], ['Pessimistic', 'lock when reading', 'others wait', 'conflicts are normal:', 'the last seat', 206, 'pbox warn']].forEach(([a, b, c, d, e, x, k]) => { s.box(x, 8, 186, 172, null, null, k); s.t(x + 93, 34, a, 'nm'); s.icon(x + 93, 64, k.endsWith('on') ? 'git-branch' : 'lock', 26); s.t(x + 93, 100, b, 'nm sm'); s.t(x + 93, 122, c, 'lb'); s.t(x + 93, 146, d, 'lb'); s.t(x + 93, 164, e, 'lb'); }); FOOT(s, 216, 'EF Core does the left one for you');
  } };

DG.transaction = { h: 236, alt: 'What belongs into a transaction and what does not',
  draw(s) { TWO(s, 176, ['Not inside', ['send the mail', 'call the payment', 'wait for a user', 'make a PDF', 'before or after']], ['Inside', ['save the order', 'reduce the stock', 'write “send mail”', 'into a table', 'only SQL, short']]); FOOT(s, 220, 'a mail cannot be rolled back'); } };

DG.paging = { h: 226, alt: 'Counting pages in a book from the start, or opening it at the bookmark',
  draw(s) {
    s.node(100, 62, 'book-open', 'OFFSET', 'count every page', 'pbox warn', 170, 88); s.node(300, 62, 'map-pin', 'Keyset', 'open at the bookmark', 'pbox on', 170, 88); s.t(100, 136, 'can jump to page 500', 'lb'); s.t(100, 156, 'fine for small tables', 'lb'); s.t(300, 136, 'only next and back', 'lb'); s.t(300, 156, 'fine for endless lists', 'lb'); FOOT(s, 206, 'needs an index on what you sort by');
  } };

DG.bulk = { h: 226, alt: 'Which way for how many rows',
  draw(s) { [['1 to some hundred', 'SaveChanges', 'done'], ['same change for many', 'ExecuteUpdate', 'run'], ['delete many', 'ExecuteDelete', 'run'], ['insert many thousands', 'SqlBulkCopy', 'vio']].forEach(([a, b, c], i) => { const y = 28 + i * 42; s.t(180, y + 5, a, 'nm sm', 'end'); s.arrow(`M190 ${y}H224`, 'ar'); s.item(b, 310, y, c, 150); }); FOOT(s, 208, 'move the work to the data, not the data to the work'); } };

DG.strings = { h: 214, alt: 'Memory for joining strings grows with the square of the number of pieces',
  draw(s) { s.plot(40, 24, 330, 130, x => x * x, { x0: 0, x1: 1, y0: 0, y1: 1.05 }); s.wire('M40 154L370 146', 'on'); s.t(300, 60, '+=', 'nm', 'end'); s.t(250, 140, 'StringBuilder', 'nm sm'); s.t(205, 178, 'number of pieces', 'lb'); s.t(46, 18, 'memory', 'lb', 'start'); FOOT(s, 204, 'twice as many pieces, four times the memory'); } };

DG.span = { h: 210, alt: 'Copying a page or putting a frame on it',
  draw(s) {
    s.t(100, 24, 'string: a photocopy', 'nm sm'); s.icon(60, 72, 'file-text', 40); s.arrow('M86 72H120', 'ar warn'); s.icon(146, 72, 'file-text', 40); s.t(100, 122, 'new paper each time', 'lb'); s.t(300, 24, 'span: a frame', 'nm sm'); s.icon(300, 72, 'file-text', 40); s.arrow('M280 62H320V86H280Z', 'on'); s.t(300, 122, 'the same paper', 'lb'); s.wire('M200 14V140', 'dash'); FOOT(s, 176, 'also for arrays, and for memory from ArrayPool');
  } };

DG.stampede = { h: 250, alt: 'Two levels of cache in front of the database',
  draw(s) {
    [['zap', 'memory', 'in this server', 'under 1 µs', 'pbox on'], ['database', 'Redis', 'for all servers', 'about 1 ms', 'chan'], ['hard-drive', 'SQL', 'the truth', '5 ms and more', 'chip']].forEach(([ic, a, b, c, k], i) => { const x = 66 + i * 134; s.node(x, 56, ic, a, b, k, 112, 88); s.t(x, 122, c, 'nm sm'); if (i) s.arrow(`M${x - 76} 56H${x - 60}`, 'ar'); }); s.box(8, 146, 256, 48, 'HybridCache looks after both', null, 'donebox', { c: 1 }); s.t(200, 216, 'rough values, for orientation', 'lb'); FOOT(s, 240, 'ask the nearest one first');
  } };

DG.httpclient = { h: 230, alt: 'Three ways to use HttpClient',
  draw(s) { [['new for each request', 'runs out of ports', 'pbox err'], ['one static for ever', 'misses new addresses', 'pbox warn'], ['from the factory', 'both solved', 'pbox ok']].forEach(([a, b, c], i) => { s.box(8, 8 + i * 60, 384, 50, null, null, c); s.t(24, 38 + i * 60, a, 'nm', 'start'); s.t(378, 38 + i * 60, b, 'lb', 'end'); }); FOOT(s, 214, 'static with PooledConnectionLifetime works too'); } };

DG.breaker = { h: 262, alt: 'The layers of the standard resilience handler with their defaults',
  draw(s) { [['rate limiter', '1,000 at the same time'], ['total time', '30 s with all tries'], ['retry', '3 times, waits longer each time'], ['circuit breaker', 'opens at 10% errors, 5 s'], ['one try', '10 s'], ['the call', '']].forEach(([a, b], i) => { s.box(8 + i * 10, 8 + i * 37, 384 - i * 20, 32, null, null, i === 5 ? 'donebox' : i === 3 ? 'pbox on' : 'mbox', { r: 8 }); s.t(22 + i * 10, 29 + i * 37, a, 'nm sm', 'start'); s.t(380 - i * 10, 29 + i * 37, b, 'lb', 'end'); }); FOOT(s, 252, 'defaults, from outside to inside'); } };

DG.leak = { h: 220, alt: 'Three roots that keep objects alive',
  draw(s) { [['static field', 'a list that only grows'], ['static event', 'nobody unsubscribed'], ['timer', 'never disposed'], ['singleton', 'holds a scoped service']].forEach(([a, b], i) => { const y = 26 + i * 42; s.box(8, y - 17, 130, 34, a, null, 'mbox', { c: 1, r: 8 }); s.arrow(`M140 ${y}H176`, 'bad'); s.t(186, y + 5, b, 'nm sm', 'start'); }); FOOT(s, 206, 'as long as an arrow points to it, it stays'); } };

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
