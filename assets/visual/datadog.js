{
const GUIDE = {"key":"guide-datadog-observability"};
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
/* Datadog guide, part 1. Colours: blue = logs and events, violet = traces, orange = metrics, yellow = active */

/* hero: everything arrives, everything is counted, only the interesting part is kept */
SC.keep = {
  h: 420, alt: 'Forty visits arrive and are all counted. Filters keep every visit with an error and a share of the rest',
  params: [{ k: 'r', label: 'Normal visits kept, percent', opts: [5, 25, 100], def: 25 }],
  build(s) {
    const R = s.p.r, bad = [6, 17, 23, 34], N = 40, good = Array.from({ length: N }, (_, i) => i).filter(i => !bad.includes(i)), K = Math.round(good.length * R / 100), order = good.slice().sort((a, b) => (a * 17 % 37) - (b * 17 % 37)), kept = new Set(order.slice(0, K)), total = K + 4;
    const X = i => 26 + (i % 10) * 38.6, Y = i => 46 + Math.floor(i / 10) * 26; s.box(6, 6, 388, 140, 'Visits today', null, 'chan'); const V = Array.from({ length: N }, (_, i) => s.tok('', X(i), Y(i), bad.includes(i) ? 'err' : 'ready', 9)); s.hide(V);
    const m = s.box(6, 158, 388, 46, 'Counted', null, 'parkbox'), mt = s.t(382, 186, '', 'val', 'end'), f1 = s.box(6, 216, 190, 42, 'errors: keep 100%', null, 'mbox', { c: 1 }), f2 = s.box(204, 216, 190, 42, `the rest: keep ${R}%`, null, 'mbox', { c: 1 });
    s.box(6, 270, 388, 114, 'Kept for 30 days', null, 'donebox'); const kt = s.t(382, 290, '', 'val', 'end'), foot = s.t(200, 408, '', 'big');
    s.step('Forty people visit your shop. Four of them run into an error, shown in red. Datadog receives all forty visits.', null, () => { V.forEach((o, i) => s.fade(o, 1, .1, i * .03)); s.txt(foot, 'send everything', .8); s.w(1.5); });
    s.step('First, everything is counted. Error rate and loading times are calculated from all visits, before anything is thrown away.', null, () => { s.cls(m, 'parkbox warn'); V.forEach((o, i) => s.pop(o, i * .025, 1.4)); s.count(mt, 0, 40, 1, .1, v => `${Math.round(v)} visits, ${Math.round(v / 10)} with errors`); s.txt(foot, 'measure everything', .4); s.w(1.5); });
    let k = 0; const P = () => { const i = k++; return [26 + (i % 14) * 27.2, 314 + Math.floor(i / 14) * 24]; };
    s.step('Now the filters decide what stays readable in detail. The first one keeps every visit with an error.', null, () => { s.cls(m, 'parkbox'); s.cls(f1, 'mbox on'); bad.forEach((i, j) => s.via(V[i], [[100, 237], P()], .4, .1 + j * .2)); s.txt(kt, '4 visits', 1.4); s.txt(foot, 'keep what is interesting', .4); s.w(1.8); });
    s.step(R === 100 ? 'The second filter keeps all normal visits as well. You see everything, and you pay for everything.' : `The second keeps ${R} percent of the normal visits, so that you can still see what a good visit looks like.`, null, () => { s.cls(f1, 'mbox'); s.cls(f2, 'mbox on'); let j = 0; good.forEach(i => { if (kept.has(i)) { s.via(V[i], [[299, 237], P()], .35, .1 + j * .05); j++; } }); good.forEach(i => { if (!kept.has(i)) s.fade(V[i], .12, .3, .3 + (i % 9) * .05); }); s.txt(kt, `${total} visits`, 1); s.w(j * .05 + 1); });
    s.step(`You store ${total} of 40 visits, but the error rate is still exactly 10 percent. This idea runs through all of Datadog.`, null, () => { s.cls(f2, 'mbox'); s.cls(m, 'parkbox warn', .1); s.txt(foot, 'send all, measure all, keep some', .1); s.pop(foot, .2, 1.08); s.w(.9); });
  }
};

SC.agent = {
  h: 420, alt: 'One Agent on a machine collects numbers, logs and traces and sends them to Datadog, with a buffer for bad connections',
  build(s) {
    s.box(6, 6, 388, 220, 'one machine', null, 'lane'); const A = [['server', 'shop-api', 66], ['database', 'Postgres', 66], ['cpu', 'machine', 66]].map(([i, t, x], k) => s.node(70, 58 + k * 66, i, t, null, k === 2 ? 'chip' : 'pbox', 104, 56)), ag = s.box(212, 40, 170, 170, 'Datadog Agent', null, 'mbox'), P = ['traces  :8126', 'metrics :8125', 'logs, checks'].map((t, i) => s.box(222, 74 + i * 44, 150, 36, t, null, ['mbox', 'parkbox', 'chan'][i], { c: 1, r: 8 }));
    const w = [[58, 92], [58, 136], [58, 180], [124, 180], [190, 180]].map(([a, b]) => s.over(s.wire(`M122 ${a}C160 ${a} 180 ${b} 222 ${b}`))), out = s.wire('M297 210V300'), dd = s.node(200, 334, 'cloud', 'Datadog', null, 'pbox', 380, 66), foot = s.t(200, 404, '', 'big'), buf = s.t(286, 262, '', 'val', 'end');
    s.step('Datadog installs one helper on every machine: the Agent. Everything on this machine talks only to it.', null, () => { s.pop(ag, .1, 1.04); s.cls(ag, 'mbox on', .1); s.w(.7); });
    s.step('Your app sends traces and its own numbers. That stays inside the machine, so it costs nearly no time.', 'DD_AGENT_HOST', () => { s.cls(w[0], 'on'); s.pkt([122, 58], [222, 92], 'span', 'vio', .6, .1); s.cls(P[0], 'mbox on', .7); s.cls(w[1], 'on', .6); s.pkt([122, 58], [222, 136], '+1', 'hot', .6, .7); s.cls(P[1], 'parkbox warn', 1.3); s.txt(foot, 'the app pushes', .3); s.w(1.7); });
    s.step('Every 15 seconds the Agent looks around by itself: how full is the disk, how busy is Postgres, any new log lines?', 'DD_LOGS_ENABLED', () => { [w[0], w[1]].forEach(o => s.cls(o, '')); [2, 3, 4].forEach((k, i) => { s.cls(w[k], 'on', i * .3); s.pkt([122, 58 + i * 66], [222, 180], ['log', '42', '71%'][i], ['ready', 'hot', 'hot'][i], .6, .1 + i * .3); }); s.cls(P[2], 'chan on', .7); s.txt(foot, 'the Agent asks', .3); s.w(1.7); });
    s.step('It adds tags such as env and host, packs everything together and sends it to Datadog, encrypted.', 'DD_API_KEY', () => { [2, 3, 4].forEach(k => s.cls(w[k], '')); s.cls(out, 'on'); s.flow([[297, 214], [297, 300]], '1 packet', 'val', .8, .2); s.cls(dd, 'pbox on', 1); s.txt(foot, 'one way out, one key', .4); s.w(1.4); });
    s.step('The internet connection breaks. The Agent keeps numbers in memory. If that takes too long, it drops the oldest.', null, () => { s.cls(out, 'bad'); s.cls(dd, 'pbox'); s.count(buf, 0, 24, 1.2, .2, v => Math.round(v) + ' packets wait'); s.txt(foot, 'your app does not notice', .6); s.w(1.6); });
  }
};

SC.dogstatsd = {
  h: 396, alt: 'Many small calls are added up for ten seconds and leave as a single number',
  params: [{ k: 'n', label: 'Checkouts in 10 seconds', opts: [10, 100, 1000], def: 100 }],
  build(s) {
    const N = s.p.n, app = s.node(200, 44, 'server', 'shop-api', null, 'pbox', 120, 64), B = s.box(90, 142, 220, 92, 'Agent: checkout.count', null, 'parkbox'), v = s.t(200, 206, '0', 'huge'), tb = s.bar(90, 246, 0, 10, 'run', 220), tl = s.t(200, 278, '0 s', 'lb'), dd = s.node(200, 326, 'cloud', 'Datadog', '0 numbers received', 'pbox', 200, 72), foot = s.t(200, 386, '', 'big'); const D = Math.min(N, 24);
    s.step('Your code says “one more checkout” each time. Sending every single one over the internet would be a waste.', 'stats.increment', () => { s.flow([[200, 76], [200, 140]], '+1', 'hot', .6, .2); s.count(v, 0, 1, .1, .8); s.w(1.1); });
    s.step('So it only calls out to the Agent next door, and moves on at once. It does not even wait for an answer.', 'port: 8125', () => { s.cls(app, 'pbox on'); s.shake(app, .3); s.cls(app, 'pbox', .9); s.txt(foot, 'shout and carry on', .3); s.w(1.1); });
    s.step(`For ten seconds the Agent adds up. ${N.toLocaleString('en')} calls come in, and it remembers only one number.`, 'stats.increment', () => { for (let i = 0; i < D; i++) { const x = 130 + (i * 53 % 140), o = s.tok('', 200, 76, 'block', 6); s.hide(o); s.fade(o, 1, .05, i * .09); s.mv(o, x, 158, .3, i * .09); s.fade(o, 0, .08, i * .09 + .28); } const T = D * .09 + .4; s.count(v, 1, N, T, .1, q => Math.round(q).toLocaleString('en')); s.wd(tb, 220, T, .1); s.count(tl, 0, 10, T, .1, q => Math.round(q) + ' s'); s.txt(foot, 'adding up', .3); s.w(T + .2); });
    s.step('The ten seconds are over. A single number leaves the machine, and the counter starts again at zero.', null, () => { s.flow([[200, 220], [200, 296]], N.toLocaleString('en'), 'hot', .7, .1); s.txt(v, '0', .3); s.wd(tb, 0, .2, .3); s.txt(tl, '0 s', .3); s.txt(dd.s, '1 number received', .9); s.cls(dd, 'pbox ok', .9); s.txt(foot, `${N.toLocaleString('en')} calls, 1 number`, .9); s.w(1.3); });
    s.step('That is why counting is cheap. Try 1,000 instead of 100: the traffic to Datadog stays the same.', null, () => { s.pop(dd, .1, 1.05); s.w(.6); });
  }
};

SC.tagging = {
  h: 408, alt: 'Metrics, traces and logs share the tags env, service and version, so they can be split by version',
  build(s) {
    const R = [['metric', 'parkbox', 'hot'], ['trace', 'mbox', 'vio'], ['log', 'chan', 'ready']].map(([t, c, k], i) => ({ b: s.box(6, 8 + i * 82, 388, 72, t, null, c), k, y: 60 + i * 82, c })), T = R.map(r => ['env:prod', 'service:shop-api', 'version:1.8.2'].map((t, j) => { const w = [84, 136, 112][j], x = [54, 172, 304][j], o = s.item(t, x, r.y, r.k, w); s.hide(o); return o; }));
    const g = [0, 1].map(i => ({ t: s.t(8, 288 + i * 36, ['version 1.8.1', 'version 1.8.2'][i], 'nm sm', 'start'), b: s.bar(110, 277 + i * 36, 0, 16, 'done', 270), v: s.t(384, 268 + i * 36, '', 'lb', 'end') })); s.hide(g.flatMap(o => [o.t, o.b, o.v])); const foot = s.t(200, 392, '', 'big');
    s.step('Three kinds of data come from the same app. On their own they do not know that they belong together.', null, () => { R.forEach((r, i) => s.pop(r.b, i * .2, 1.03)); s.txt(foot, 'three strangers', .4); s.w(1); });
    s.step('So each one gets the same three name tags: which environment, which service, which version.', ['tags.datadoghq.com/env', 'tags.datadoghq.com/service', 'tags.datadoghq.com/version'], () => { T.forEach((r, i) => r.forEach((o, j) => { s.show(o, .1 + j * .35 + i * .08, .2); s.pop(o, .3 + j * .35 + i * .08, 1.08); })); s.txt(foot, 'env, service, version', .4); s.w(1.7); });
    s.step('Now one click is enough. You look at a slow graph and get exactly the traces and logs of this service.', null, () => { [0, 1, 2].forEach(i => { s.cls(T[i][1], 'val', i * .3); s.pop(T[i][1], i * .3, 1.08); s.cls(R[i].b, R[i].c + ' on', i * .3); }); s.txt(foot, 'same tag, same family', .5); s.w(1.2); });
    s.step('The version tag is the most valuable. Split by it, you see at once: 1.8.1 was fine, 1.8.2 is not.', 'image: chaicart', () => { R.forEach((r, i) => { s.cls(r.b, r.c); s.cls(T[i][1], r.k); s.cls(T[i][2], 'err', .1); }); s.show(g.flatMap(o => [o.t, o.b, o.v]), .2); s.wd(g[0].b, 6, .5, .4); s.wd(g[1].b, 200, .7, .5); s.cls(g[1].b, 'err', .5); s.txt(g[0].v, '0.4% errors', .6); s.txt(g[1].v, '30% errors', .8); s.txt(foot, 'the new release did it', .9); s.w(1.5); });
    s.step('Set the tags once, in the deployment file. If even one part spells them differently, the connection is gone.', 'fieldPath', () => { s.txt(T[2][1], 'service:shopapi', .2); s.cls(T[2][1], 'idle', .2); s.shake(T[2][1], .3); s.cls(R[2].b, 'chan err', .3); s.txt(foot, 'one typo, and the log is a stranger again', .4); s.w(1.2); });
  }
};

SC.rum = {
  h: 420, alt: 'A session contains views, and each view contains actions, resources, errors and long tasks',
  build(s) {
    const S = [200, 44], V = [[104, 134], [296, 134]], ses = s.box(130, 18, 140, 48, 'session', 'one visit', 'pbox', { c: 1 }), vs = V.map(([x, y], i) => s.box(x - 72, y - 24, 144, 48, i ? '/checkout' : '/home', 'view', 'chan', { c: 1 })), wv = V.map(([x, y]) => s.wire(`M200 66L${x} ${y - 24}`));
    const E = [[0, 'resource', 'ready', 62, 206], [0, 'action', 'val', 146, 206], [1, 'action', 'val', 254, 206], [1, 'resource', 'ready', 338, 206], [1, 'error', 'err', 254, 250], [1, 'long task', 'hot', 338, 250]].map(([v, t, c, x, y]) => ({ o: s.item(t, x, y, c, 80), w: s.wire(`M${V[v][0]} 158L${x} ${y - 12}`), t }));
    s.hide([...vs, ...wv, ...E.flatMap(e => [e.o, e.w])]); const pn = s.box(6, 292, 388, 74, 'details', null, 'pbox'), pd = s.t(18, 344, '', 'mono', 'start'), foot = s.t(200, 402, '', 'big');
    const add = (i, d, at) => { s.show([E[i].w, E[i].o], at); s.pop(E[i].o, at + .1); s.txt(pd, d, at); s.cls(pn, 'pbox on', at); s.cls(pn, 'pbox', at + .5); };
    s.step('Someone opens your shop. That starts a session: one visit of one person. Everything else hangs below it.', 'datadogRum.init', () => { s.cls(ses, 'pbox on'); s.pop(ses, .1); s.txt(pd, 'chrome, android, pune', .3); s.txt(foot, 'level 1: the visit', .3); s.w(.9); });
    s.step('Each page is a view. Datadog measures how fast it became visible, and what was loaded for it.', 'service:', () => { s.show([wv[0], vs[0]], .1); add(0, 'GET /api/products   84 ms', .6); s.txt(foot, 'level 2: the page', .3); s.w(1.3); });
    s.step('A tap is an action. It leads to the next page, and with that to a new view.', 'addAction', () => { add(1, 'tap on “To the checkout”', .1); s.show([wv[1], vs[1]], .8); s.txt(foot, 'level 3: what happened there', .3); s.w(1.3); });
    s.step('The visitor taps Pay. The request takes 1.8 seconds and comes back with an error.', 'fetch(url', () => { add(2, 'tap on “Pay”', .1); add(3, 'POST /api/checkout   1807 ms   502', .8); add(4, 'Checkout failed: 502', 1.5); s.cls(vs[1], 'chan err', 1.6); s.w(2.1); });
    s.step('A long task means: the page was frozen for more than 50 milliseconds, and taps had no effect.', null, () => { add(5, 'main thread blocked for 210 ms', .1); s.txt(foot, 'it felt broken', .3); s.w(.9); });
    s.step('This order lets you ask real questions: show me all visits where someone tapped Pay and then saw an error.', 'setUser', () => { [2, 4].forEach((i, k) => s.pop(E[i].o, .1 + k * .3, 1.25)); s.cls(ses, 'pbox on'); s.txt(pd, '@session.error.count:>0', .2); s.txt(foot, 'from one dot up to the whole visit', .3); s.w(1.1); });
  }
};

SC['rum-trace'] = {
  h: 420, alt: 'The browser adds tracing headers, the backend continues the trace, and both sides become one waterfall',
  build(s) {
    const b = s.node(56, 50, 'smartphone', 'browser', null, 'pbox', 92, 70), a = s.node(344, 50, 'server', 'shop-api', null, 'pbox', 92, 70), w = s.wire('M102 50H298'), H = ['traceparent', 'x-datadog-trace-id', 'baggage: user.id'].map((t, i) => s.item(t, 200, 112 + i * 28, ['vio', 'vio', 'hot'][i], 168)); s.hide(H);
    s.box(6, 208, 388, 160, 'one picture', null, 'mbox'); const W = [['tap on Pay', 16, 12, 'run'], ['browser', 16, 368, 'ready'], ['shop-api', 20, 360, 'vio'], ['payments', 26, 350, 'err']].map(([t, x, w, c], i) => ({ t: s.hide(s.t(x + 4, 246 + i * 32, t, 'lb', 'start')), b: s.bar(x, 250 + i * 32, 0, 9, c), w })), foot = s.t(200, 402, '', 'big');
    const sh = (i, at) => { s.show(W[i].t, at); s.wd(W[i].b, W[i].w, .5, at); };
    s.step('RUM sees the browser. APM sees the servers. Between them there is a gap, and that is where blame is passed around.', null, () => { s.cls([b, a], 'pbox on'); s.cls(w, 'bad'); s.txt(foot, '“it is slow” — “not on my side”', .3); s.w(.9); });
    s.step('You name the addresses that belong to you. Only for these does the browser add tracing headers to its requests.', null, () => { s.cls(w, ''); H.forEach((o, i) => { s.show(o, .1 + i * .25); s.pop(o, .2 + i * .25, 1.06); }); sh(0, .4); sh(1, .7); s.txt(foot, 'allowedTracingUrls', .3); s.w(1.4); });
    s.step('shop-api reads the trace id and continues the same trace. The baggage even says which user it is about.', "'baggage'", () => { s.cls(w, 'on'); s.flow([[102, 50], [298, 50]], 'id + user', 'vio', .8, .1); s.cls(a, 'pbox ok', .9); sh(2, 1); sh(3, 1.4); s.txt(foot, 'browser and server in one line', .9); s.w(2.1); });
    s.step('But careful: these are unknown headers. If the server does not allow them, the browser blocks the payment.', "'x-datadog-origin'", () => { s.cls(H, 'err', .1); s.cls(w, 'bad', .1); s.shake(b, .2); s.cls(b, 'pbox err', .2); s.txt(foot, 'we tried it: every checkout failed', .3); s.w(1); });
    s.step('So first allow every header on this list on the server, then switch on tracing in the browser. Never the other way round.', "headers.join", () => { H.forEach((o, i) => s.cls(o, i < 2 ? 'vio' : 'hot', .1)); s.cls(b, 'pbox ok', .1); s.cls(w, 'on', .1); s.flow([[102, 50], [298, 50]], 'pay', 'done', .7, .3); s.txt(foot, 'server first, browser second', .3); s.w(1.3); });
  }
};

SC['rum-retention'] = {
  h: 420, alt: 'The events of a visit are checked one after the other. As soon as one matches a filter, the whole visit is kept',
  build(s) {
    const ev = ['view', 'tap', 'view', 'tap', 'error', 'view'], X = i => 40 + i * 64, I = ev.map((t, i) => s.item(t, X(i), 40, 'ready', 54)); s.box(6, 6, 388, 60, null, null, 'chan'); I.forEach((o, i) => s.fade(o, .25, .01, 0));
    const F = [['always: 1% of traced visits', 'free'], ['exclude: robots', '0%'], ['keep: visits with an error', '100%'], ['keep: all other visits', '10%']].map(([t, v], i) => { const b = s.box(60, 96 + i * 48, 334, 40, null, null, 'mbox', { r: 8 }); s.t(74, 121 + i * 48, t, 'nm sm', 'start'); s.t(382, 121 + i * 48, v, 'mono', 'end'); return b; }), c = s.tok('?', 32, 116, 'idle', 15), box = s.box(6, 300, 388, 66, 'kept visits', null, 'donebox'), foot = s.t(200, 402, '', 'big');
    s.step('How does Datadog know which visits are worth keeping? It reads the events as they come in, one after the other.', null, () => { I.forEach((o, i) => { s.fade(o, 1, .1, i * .1); s.fade(o, .25, .2, i * .1 + .2); }); s.txt(foot, 'one visit, six events', .3); s.w(1.1); });
    s.step('Every event goes down the list of filters. An ordinary page view reaches only the last one, and loses the 10% draw.', null, () => { s.fade(I[0], 1, .1); s.pop(I[0], .1); F.forEach((f, i) => { s.mv(c, 32, 116 + i * 48, .25, .2 + i * .35); s.cls(f, 'mbox on', .4 + i * .35); s.cls(f, 'mbox', .7 + i * .35); }); s.cls(c, 'err', 1.7); s.txt(c, '✕', 1.7); s.txt(foot, 'not kept, not yet', 1.7); s.w(2); });
    s.step('That is not final. The next events get their own chance, because a visit can become interesting later on.', null, () => { s.cls(c, 'idle'); s.txt(c, '?'); [1, 2, 3].forEach((k, j) => { s.fade(I[k], 1, .1, j * .4); s.pop(I[k], j * .4 + .1); s.mv(c, 32, 116, .1, j * .4); s.mv(c, 32, 260, .25, j * .4 + .12); }); s.txt(foot, 'still waiting', .3); s.w(1.4); });
    s.step('Then comes the error. It matches the third filter, and that filter keeps 100 percent.', null, () => { s.fade(I[4], 1, .1); s.cls(I[4], 'err'); s.pop(I[4], .1, 1.3); s.mv(c, 32, 116, .1); s.mv(c, 32, 212, .4, .2); s.cls(F[2], 'mbox ok', .6); s.cls(c, 'done', .6); s.txt(c, '✓', .6); s.txt(foot, 'a match!', .6); s.w(1); });
    s.step('Now the whole visit is kept, including the pages from before the error. You see how it came to that.', null, () => { s.fade(I[5], 1, .1); I.forEach((o, i) => { s.mv(o, X(i), 342, .6, .2 + i * .06); s.cls(o, i === 4 ? 'err' : 'done', .8); }); s.cls(box, 'donebox ok', .8); s.txt(foot, 'the past comes along', .8); s.w(1.4); });
    s.step('The order of the filters matters. If the 10% filter stood first, it would catch the error event as well.', null, () => { s.cls(F[2], 'mbox'); s.cls(F[3], 'mbox err', .1); s.shake(F[3], .2); s.txt(foot, 'special rules first, general rule last', .3); s.w(.9); });
  }
};

SC.replay = {
  h: 420, alt: 'A replay stores one picture of the page structure and then only the changes, with typed text masked',
  build(s) {
    const pg = s.box(6, 6, 236, 236, 'the page', null, 'pbox'), hd = s.over(s.wire('M20 40H228')), pic = s.box(20, 52, 70, 54, null, null, 'chip', { r: 6 }), t1 = s.t(104, 72, 'Masala chai', 'nm sm', 'start'), t2 = s.t(104, 92, '₹40', 'lb', 'start'), inp = s.box(20, 122, 208, 34, null, null, 'chip', { r: 6 }), it = s.t(32, 144, '', 'mono', 'start'), bt = s.item('Pay', 60, 186, 'idle', 80), er = s.hide(s.t(20, 226, 'Payment failed', 'nm sm', 'start')), cur = s.tok('', 200, 210, 'run', 7);
    const tp = s.box(254, 6, 140, 236, 'recording', null, 'chan'), L = Array.from({ length: 5 }, (_, i) => s.t(266, 104 + i * 28, '', 'lb', 'start')), sn = s.box(264, 38, 120, 44, 'snapshot', null, 'mbox', { c: 1 }); s.hide(sn); s.box(6, 258, 388, 100, 'size', null, 'lane'); const b1 = s.bar(100, 292, 0, 14, 'err'), b2 = s.bar(100, 324, 0, 14, 'done'); s.t(92, 304, 'video', 'lb', 'end'); s.t(92, 336, 'replay', 'lb', 'end'); const foot = s.t(200, 400, '', 'big'); let n = 0; const log = (t, at) => { const o = L[n++]; s.txt(o, t, at); s.fade(o, 0, .01); s.fade(o, 1, .2, at); };
    s.step('A replay looks like a film of the screen, but it is not one. A video of every visitor would be far too large.', null, () => { s.wd(b1, 280, 1, .1); s.txt(foot, 'not a video', .3); s.w(1.3); });
    s.step('At the start, the recorder writes down once how the page is built: a heading here, a picture there.', null, () => { s.cls(pg, 'pbox on'); s.show(sn, .3); s.mv(sn, 324, 60, .01, .3); s.pop(sn, .5, 1.06); s.wd(b2, 14, .3, .6); s.txt(foot, 'one building plan', .4); s.w(1); });
    s.step('After that it notes only what changes: the mouse moves, a key is pressed, a button is tapped.', null, () => { s.cls(pg, 'pbox'); s.mv(cur, 120, 140, .6, .1); log('0:03 mouse', .3); s.txt(it, '•••• ••••', .9); log('0:05 typing', .9); s.mv(cur, 109, 200, .5, 1.3); s.cls(bt, 'val', 1.8); s.pop(bt, 1.8); log('0:09 tap', 1.8); s.wd(b2, 24, 1.2, .4); s.txt(foot, 'then only the changes', .4); s.w(2.2); });
    s.step('Look at the input field. What people type is replaced before it leaves the browser. Datadog never gets it.', 'name="card"', () => { s.cls(inp, 'chip on'); s.pop(it, .2, 1.1); s.txt(foot, 'masked at the source', .3); s.w(.9); });
    s.step('Later you play the notes back on the building plan, and see how the visitor tapped Pay and got an error.', null, () => { s.cls(inp, 'chip'); s.show(er, .3); s.cls(bt, 'err', .3); log('0:11 error text', .3); s.wd(b2, 28, .3, .3); s.cls(tp, 'chan ok', .5); s.txt(foot, 'like sitting next to them', .6); s.w(1.1); });
  }
};

/* Datadog guide, part 2: traces, logs, metrics, storage */
SC.apm = {
  h: 392, alt: 'A flame graph grows span by span, then the own time of each span is highlighted',
  build(s) {
    const X = v => 14 + v / 1808 * 372, S = [['browser fetch', 0, 1808, 'ready'], ['shop-api checkout', 1, 1804, 'vio'], ['shop-api http call', 2, 1803, 'vio'], ['payments-api charge', 3, 1802, 'vio']], B = S.map(([t, a, d, c], i) => ({ b: s.bar(X(a) + i * 6, 44 + i * 44, 0, 34, c), t: s.hide(s.t(X(a) + i * 6 + 12, 66 + i * 44, t, 'dark', 'start')), w: 372 - i * 6 - 4 })); s.t(14, 26, '0 ms', 'lb', 'start'); s.t(386, 26, '1808 ms', 'lb', 'end');
    const O = S.map(([t, , d], i) => ({ t: s.t(120, 246 + i * 26, ['browser', 'shop-api', 'its http call', 'payments-api'][i], 'lb', 'end'), b: s.bar(130, 236 + i * 26, 0, 12, i === 3 ? 'err' : 'done', 200), v: s.t(388, 247 + i * 26, '', 'mono', 'end') })), foot = s.t(200, 376, '', 'big'); const own = [4, 1, 1, 1802]; O.forEach(o => s.hide([o.t, o.b, o.v]));
    s.step('A request is like a Russian doll. The outermost doll is what the visitor felt: 1.8 seconds of waiting.', 'browser fetch', () => { s.wd(B[0].b, B[0].w, .9, .1); s.show(B[0].t, .4); s.txt(foot, 'the outer doll', .4); s.w(1.2); });
    s.step('Inside it sits the work of shop-api, and inside that its call to the payment service. Each part is a span.', ['shop-api checkout', 'shop-api http call'], () => { [1, 2].forEach((k, i) => { s.wd(B[k].b, B[k].w, .7, .1 + i * .6); s.show(B[k].t, .3 + i * .6); }); s.txt(foot, 'who called whom', .4); s.w(1.6); });
    s.step('At the very inside is payments-api. All four bars are nearly the same length, so who is to blame?', 'payments-api charge', () => { s.wd(B[3].b, B[3].w, .7, .1); s.show(B[3].t, .4); s.txt(foot, 'four long bars, one culprit', .6); s.w(1.1); });
    s.step('Take from each bar the time that it only spent waiting for the bar below. What is left is its own time.', 'return duration - children', () => { O.forEach((o, i) => { s.show([o.t, o.b, o.v], .1 + i * .3); s.wd(o.b, Math.max(4, own[i] / 1802 * 200), .4, .2 + i * .3); s.txt(o.v, own[i] + ' ms', .4 + i * .3); }); s.txt(foot, 'own time', .4); s.w(1.6); });
    s.step('Now it is clear: 1802 of 1808 milliseconds belong to payments-api. The others were only standing in line.', null, () => { [0, 1, 2].forEach(i => s.fade([B[i].b, B[i].t], .3, .4, .1)); s.cls(B[3].b, 'err', .2); s.pop(B[3].t, .3, 1.05); s.txt(foot, 'look at own time, not at length', .4); s.w(.9); });
  }
};

SC['trace-sampling'] = {
  h: 432, alt: 'All requests are counted, the Agent lets about ten traces per second through, and filters keep some of them for 15 days',
  params: [{ k: 'r', label: 'Requests per second', opts: [5, 50, 500], def: 50 }],
  build(s) {
    const R = s.p.r, I = Math.min(R, 10), pct = R <= 10 ? 100 : Math.round(1000 / R), N = Math.min(R, 50), P = N === R ? 1 : R / N, keepN = Math.max(1, Math.round(I / P)); const X = i => 22 + (i % 25) * 14.8, Y = i => 44 + Math.floor(i / 25) * 18;
    const bx = (y, h, t, c) => s.box(6, y, 388, h, t, null, c); bx(6, 68, 'your app, one second', 'pbox'); const c0 = s.t(382, 26, '', 'val', 'end'), m = bx(86, 44, 'counted in metrics', 'parkbox'), c1 = s.t(382, 113, '', 'val', 'end'), v1 = s.box(36, 144, 328, 36, 'valve 1: the Agent, about 10 per second', null, 'mbox', { c: 1 }); bx(194, 66, 'sent to Datadog, live for 15 minutes', 'chan'); const c2 = s.t(382, 214, '', 'val', 'end'), v2 = s.box(36, 274, 328, 36, 'valve 2: retention filters', null, 'mbox', { c: 1 }), kb = bx(324, 66, 'searchable for 15 days', 'donebox'), c3 = s.t(382, 344, '', 'val', 'end'), foot = s.t(200, 418, '', 'big');
    const T = Array.from({ length: N }, (_, i) => s.tok('', X(i), Y(i), i === 0 ? 'err' : 'vio', 6)); s.hide(T); const pass = Array.from({ length: keepN }, (_, k) => Math.floor(k * N / keepN));
    s.step(`${R} requests per second reach your app. Each one could become a trace.${P > 1 ? ' One dot stands for ten requests.' : ''}`, null, () => { T.forEach((o, i) => s.fade(o, 1, .08, i * .02)); s.count(c0, 0, R, 1, 0); s.txt(foot, 'far more than anyone will read', .5); s.w(1.3); });
    s.step('First all of them are counted, without exception. Request rate, errors and duration are therefore always right.', null, () => { s.cls(m, 'parkbox warn'); s.count(c1, 0, R, .8, .1, v => `${Math.round(v)} = 100%`); s.txt(foot, 'numbers: never sampled', .3); s.w(1.1); });
    s.step(R <= 10 ? 'Valve one is in the Agent. It aims at about ten traces per second. You have fewer, so all of them pass.' : `Valve one is in the Agent. It aims at about ten traces per second, here ${pct} percent. The others are dropped right at the start.`, 'DD_TRACE_SAMPLING_RULES', () => { s.cls(m, 'parkbox'); s.cls(v1, 'mbox on'); T.forEach((o, i) => { const k = pass.indexOf(i); if (k >= 0) s.via(o, [[200, 162], [40 + k * 34, 238]], .4, .2 + k * .06); else s.fade(o, .12, .3, .2); }); s.txt(c2, `about ${I}`, .9); s.txt(foot, 'complete traces or none at all', .5); s.w(1.7); });
    s.step('For 15 minutes you can search all of these live. Valve two then decides what stays: errors, slow ones, a few samples.', null, () => { s.cls(v1, 'mbox'); s.cls(v2, 'mbox on', .2); const st = pass.filter((_, k) => k % 4 === 0); pass.forEach((i, k) => { if (st.includes(i)) s.via(T[i], [[200, 292], [40 + st.indexOf(i) * 34, 368]], .4, .3 + k * .05); else s.fade(T[i], .15, .3, .5); }); s.txt(c3, 'errors, slow, 1%', 1.1); s.txt(foot, 'keep examples, not everything', .5); s.w(1.7); });
    s.step('Is the checkout more important to you than the rest? Give it its own rule, and all of its traces pass valve one.', ['"resource": "POST /api/checkout"', '"sample_rate": 1.0'], () => { s.cls(v2, 'mbox'); s.cls(v1, 'mbox ok', .1); s.txt(v1.t, 'valve 1: checkout 100%, rest 5%', .1); s.cls(kb, 'donebox ok', .3); s.txt(foot, 'your money path: keep it all', .3); s.w(.9); });
  }
};

SC['log-pipeline'] = {
  h: 428, alt: 'A raw log line passes four stations and becomes a structured record with a link to its trace',
  build(s) {
    const raw = s.box(6, 6, 388, 58, 'raw line', null, 'pbox'), rt = s.t(18, 50, '20:04 ERROR POST /api/checkout 502 1804ms', 'mono', 'start'); const ST = ['parse', 'level', 'enrich', 'link'].map((t, i) => s.box(6 + i * 98, 82, 92, 42, t, null, 'mbox', { c: 1 })), ball = s.item('line', 52, 150, 'ready', 48);
    const rec = s.box(6, 176, 388, 200, 'the record', null, 'chan'), F = [['http.method', 'POST', 0], ['http.status_code', '502', 0], ['duration', '1804 ms', 0], ['status', 'error', 1], ['service, env, version', 'shop-api, prod, 1.8.2', 2], ['trace_id', '1702349493…', 3]].map(([k, v, g], i) => ({ g, o: [s.t(20, 222 + i * 26, k, 'lb', 'start'), s.t(200, 222 + i * 26, v, 'mono', 'start')] })), foot = s.t(200, 412, '', 'big'); s.hide(F.flatMap(f => f.o));
    const go = (g, at = .1) => { ST.forEach((b, i) => s.cls(b, i === g ? 'mbox on' : i < g ? 'mbox ok' : 'mbox', at + .3)); s.mv(ball, 52 + g * 98, 150, .4, at); F.filter(f => f.g === g).forEach((f, j) => { s.show(f.o, at + .5 + j * .25); }); };
    s.step('A log line is made for people. A machine sees only a row of letters and cannot calculate with it.', null, () => { s.pop(rt, .1, 1.03); s.cls(raw, 'pbox on', .1); s.txt(foot, 'just text', .3); s.w(.8); });
    s.step('The first station takes the line apart. “502” becomes the field status code, and “1804ms” becomes a duration.', ['"method"', '"status_code"', '"duration"'], () => { s.cls(raw, 'pbox'); go(0); s.txt(foot, 'text becomes fields', .4); s.w(1.5); });
    s.step('The second reads the level. Without it every line would count as “info”, and your error filter would be empty.', '"status": "error"', () => { go(1); s.cls(rec, 'chan err', .7); s.txt(foot, 'now it is an error', .5); s.w(1.1); });
    s.step('The third adds what the app did not write: which service, which environment, which version.', ['"service"', '"env"', '"version"'], () => { go(2); s.txt(foot, 'who said it?', .4); s.w(1.1); });
    s.step('The last one reads the trace id. From now on this line has a button that leads directly to its trace.', '"trace_id"', () => { go(3); s.pop(F[5].o, .8, 1.06); s.cls(ball, 'done', .8); s.txt(ball, 'done', .8); s.txt(foot, 'a sentence with a link', .6); s.w(1.3); });
    s.step('If your app writes JSON right away, the first station has nothing to do. This saves a lot of work and many mistakes.', '"message"', () => { ST.forEach(b => s.cls(b, 'mbox ok')); s.fade(ST[0], .3, .4, .1); s.txt(rt, '{"level":"error","status_code":502, …}', .2); s.txt(foot, 'write JSON from day one', .3); s.w(.9); });
  }
};

SC['log-routing'] = {
  h: 420, alt: 'One stream of logs is distributed to an index, Flex, an archive and a metric',
  build(s) {
    const top = s.box(6, 6, 388, 48, 'all logs, already taken apart', null, 'chan', { c: 1 }), D = [['index', 'days, fast', 'chan', 'search'], ['Flex', 'months, slower', 'chan', 'layers'], ['archive', 'your own S3', 'chip', 'boxes'], ['metric', 'just a count', 'parkbox', 'chart-line']].map(([t, u, c, i], k) => ({ b: s.node(50 + k * 100, 250, i, t, u, c, 94, 80), x: 50 + k * 100, c, w: s.wire(`M${50 + k * 100} 54V210`), n: s.t(50 + k * 100, 314, '', 'val') })), foot = s.t(200, 402, '', 'big'), pr = s.t(200, 350, '', 'lb'); const C = [0, 0, 0, 0];
    const drop = (k, l, c, at) => { const o = s.item(l, D[k].x, 30, c, 48); s.hide(o); s.fade(o, 1, .08, at); s.mv(o, D[k].x, 214, .6, at); s.fade(o, 0, .1, at + .55); C[k]++; s.txt(D[k].n, C[k], at + .6); };
    s.step('All logs go in. But not every line is equally valuable, so they part ways here.', null, () => { s.pop(top, .1, 1.03); D.forEach((d, i) => s.pop(d.b, .2 + i * .15, 1.04)); s.txt(foot, 'four exits', .4); s.w(1.1); });
    s.step('Errors and important lines go to the index. There you can search them quickly and set alarms on them.', null, () => { s.cls(D[0].w, 'on'); s.cls(D[0].b, 'chan on', .3); [0, .4, .8].forEach(t => drop(0, 'error', 'err', t)); s.txt(foot, 'index: the desk in front of you', .4); s.w(1.6); });
    s.step('Lines that you rarely need, but then urgently, go to Flex. For example, all payments of the last year.', null, () => { s.cls(D[0].w, ''); s.cls(D[0].b, 'chan'); s.cls(D[1].w, 'on'); s.cls(D[1].b, 'chan on', .3); [0, .3, .6, .9].forEach(t => drop(1, 'pay', 'ready', t)); s.txt(foot, 'Flex: the cupboard in the hall', .4); s.w(1.7); });
    s.step('A copy of everything can go to your own storage. That is cheap, and can be brought back for an audit.', null, () => { s.cls(D[1].w, ''); s.cls(D[1].b, 'chan'); s.cls(D[2].w, 'on'); s.cls(D[2].b, 'chip on', .3); [0, .25, .5, .75, 1].forEach((t, i) => drop(2, ['error', 'pay', 'info', 'info', 'debug'][i], ['err', 'ready', 'idle', 'idle', 'idle'][i], t)); s.txt(foot, 'archive: the cellar', .4); s.w(1.8); });
    s.step('Thousands of “GET /health 200” lines help nobody. Count them, and do not put them into the index.', null, () => { s.cls(D[2].w, ''); s.cls(D[2].b, 'chip'); s.cls(D[3].w, 'on'); s.cls(D[3].b, 'parkbox warn', .3); for (let i = 0; i < 6; i++) drop(3, '200', 'idle', i * .15); s.count(D[3].n, 6, 9000, .8, 1.5, v => Math.round(v).toLocaleString('en')); s.txt(foot, 'metric: one number instead of 9,000 lines', .5); s.w(2.5); });
    s.step('You pay twice: a little for everything that comes in, and a lot more for what goes to the index. So choose well.', null, () => { D.forEach(d => s.cls(d.w, '')); s.cls(D[0].b, 'chan warn', .1); s.pop(D[0].b, .2, 1.08); s.txt(pr, 'excluded lines still flow past live, and can still be counted', .3); s.txt(foot, 'the index is the expensive place', .3); s.w(.9); });
  }
};

SC['custom-metrics'] = {
  h: 408, alt: 'Rows with a user tag collapse into two rows when the tag is no longer indexed',
  build(s) {
    const C = [70, 180, 300], hd = ['status', 'method', 'user'].map((t, i) => s.box(C[i] - 50, 8, 100, 34, t, null, 'pbox', { c: 1, r: 8 })), R = Array.from({ length: 8 }, (_, r) => ['ok', r % 2 ? 'card' : 'upi', 'u-' + (4821 + (r >> 1))].map((t, i) => s.item(t, C[i], 66 + r * 28, i === 2 ? 'err' : 'hot', [60, 60, 76][i]))); s.hide(R.flat());
    const n = s.t(200, 330, '', 'huge'), nl = s.t(200, 354, 'custom metrics', 'lb'), foot = s.t(200, 392, '', 'big'); const more = s.t(200, 292, '', 'lb');
    s.step('Datadog counts every different combination of tags as its own metric. That is what is on your bill.', 'return len(', () => { [0, 1].forEach(r => { s.show(R[r].slice(0, 2), .2 + r * .4); }); s.count(n, 0, 2, .5, .3); s.txt(foot, 'upi and card: 2 metrics', .5); s.w(1.2); });
    s.step('Then someone adds the user as a tag, “just in case”. Now every customer opens two new rows.', '"user": user', () => { s.cls(hd[2], 'pbox err'); s.pop(hd[2], .1, 1.1); R.forEach((r, i) => s.show(i < 2 ? [r[2]] : r, .3 + i * .12, .15)); s.txt(more, '… and so on for 2,000 customers', 1.4); s.count(n, 2, 4000, 1.2, .5, v => Math.round(v).toLocaleString('en')); s.txt(foot, '2 × 2,000 = 4,000', .8); s.w(2); });
    s.step('The code is already running everywhere. With Metrics without Limits you change it in the settings, without a release.', 'keep = {', () => { s.cls(hd[0], 'pbox ok', .1); s.cls(hd[1], 'pbox ok', .3); s.txt(foot, 'a list of tags you really need', .3); s.w(.8); });
    s.step('The user tag is no longer searchable. Rows that are now the same melt together, and two are left.', 'indexed = [', () => { s.fade(hd[2], .3, .3); R.forEach((r, i) => { s.fade(r[2], 0, .3, .1); if (i > 1) { r.slice(0, 2).forEach((o, c) => { s.mv(o, C[c], 66 + (i % 2) * 28, .6, .4 + i * .04); s.fade(o, 0, .15, 1.05 + i * .04); }); } }); s.txt(more, '', .3); s.count(n, 4000, 2, 1, .5, v => Math.round(v).toLocaleString('en')); s.txt(foot, 'from 4,000 to 2', 1.2); s.w(1.7); });
    s.step('A small fee for what comes in remains. The cleanest way is still never to send such tags at all.', null, () => { s.txt(foot, 'users belong in RUM, traces and logs', .1); s.pop(n, .2, 1.1); s.w(.7); });
  }
};

SC.ddsketch = {
  h: 428, alt: 'Averaging the p95 of two hosts gives a wrong value, merging their sketches gives the right one',
  build(s) {
    const base = 150, mk = (x0, w, sh, cls) => sh.map((h, i) => s.col(x0 + i * w + w / 2, base, w - 3, 0, cls)); s.t(100, 22, 'server A: 9,000 fast', 'nm sm'); s.t(300, 22, 'server B: 1,000 slow', 'nm sm'); s.wire(`M12 ${base}H188`); s.wire(`M212 ${base}H388`);
    const a = [22, 62, 104, 62, 22], b = [4, 8, 12, 8, 4], A = mk(22, 15, a, 'done'), B = mk(304, 15, b, 'err'), pa = s.t(56, 172, '', 'mono'), pb = s.t(342, 172, '', 'mono'); const w1 = s.box(12, 196, 180, 62, 'average of both', null, 'pbox'), v1 = s.t(180, 242, '', 'val', 'end'), w2 = s.box(208, 196, 180, 62, 'sketches merged', null, 'pbox'), v2 = s.t(376, 242, '', 'val', 'end');
    s.wire('M12 352H388'); const M = a.map((h, i) => s.col(42 + i * 15, 352, 12, 0, 'done')).concat(b.map((h, i) => s.col(304 + i * 15, 352, 12, 0, 'err'))), ln = s.arrow('M340 282V352', 'on'), lt = s.t(332, 292, 'p95 = 889 ms', 'nm sm', 'end'); s.hide([ln, lt]); s.t(12, 280, 'both together', 'lb', 'start'); const foot = s.t(200, 410, '', 'big');
    s.step('Two servers. One answers 9,000 requests quickly, the other 1,000 requests very slowly.', ['fast =', 'slow ='], () => { A.forEach((o, i) => s.ht(o, a[i], .5, i * .06)); B.forEach((o, i) => s.ht(o, b[i], .5, .5 + i * .06)); s.txt(foot, 'one in ten has a bad day', .6); s.w(1.4); });
    s.step('How slow is it for the slowest five percent? Each server works out its own answer, called p95.', 'def p95', () => { s.txt(pa, 'p95 = 97 ms', .2); s.txt(pb, 'p95 = 1042 ms', .5); s.txt(foot, 'correct for each one', .4); s.w(1); });
    s.step('Taking the average of the two gives 569 ms. It sounds sensible, and it is wrong.', 'average =', () => { s.cls(w1, 'pbox err', .4); s.txt(v1, '569 ms', .4); s.shake(w1, .6); s.txt(foot, 'percentiles cannot be averaged', .5); s.w(1.1); });
    s.step('So Datadog sends no finished answer, but a sketch: small buckets with counts. Sketches can simply be added.', ['s = DDSketch', 'merged.merge'], () => { a.forEach((h, i) => s.ht(M[i], h * .6, .5, .1 + i * .05)); b.forEach((h, i) => s.ht(M[5 + i], h * 1.4, .5, .5 + i * .05)); s.txt(foot, 'add first, answer afterwards', .5); s.w(1.2); });
    s.step('Only then is the question asked. The result is 889 ms, and the true value is 893. That is within one percent.', ['get_quantile_value', 'true p95'], () => { s.show([ln, lt], .1); s.txt(v2, '889 ms', .3); s.cls(w2, 'pbox ok', .3); s.txt(foot, 'use “distribution” for response times', .5); s.w(1); });
  }
};

SC.husky = {
  h: 440, alt: 'Writers put small files into object storage, compactors merge them, readers fetch only what they need',
  build(s) {
    const kf = s.node(56, 48, 'list-ordered', 'Kafka', null, 'chan', 92, 66), wr = s.node(56, 158, 'file-text', 'writers', null, 'mbox', 92, 66), cp = s.node(56, 282, 'boxes', 'compactors', null, 'mbox', 96, 66), md = s.node(338, 48, 'table-2', 'file list', 'what exists', 'parkbox', 104, 74), rd = s.node(338, 282, 'search', 'readers', null, 'mbox', 100, 66), st = s.box(130, 110, 150, 230, 'object storage', null, 'chip'), foot = s.t(200, 424, '', 'big'), q = s.node(338, 370, 'user', 'you', null, 'pbox', 100, 54), sc = s.t(338, 172, '', 'val'); const w1 = s.wire('M56 81V125'), wq = s.wire('M338 343V315');
    const F = Array.from({ length: 8 }, (_, i) => s.item('', 158 + (i % 4) * 31, 158 + Math.floor(i / 4) * 34, 'ready', 24)), G = [0, 1].map(i => s.item(['shop-api', 'payments'][i], 205, 246 + i * 40, 'done', 116)); s.hide([...F, ...G]);
    s.step('Where does it all go? Datadog built its own storage for logs, traces and other events. It is called Husky.', null, () => { [wr, cp, rd].forEach((o, i) => s.pop(o, .1 + i * .2, 1.05)); s.txt(foot, 'three jobs, three teams', .3); s.w(1); });
    s.step('The writers take what comes in, collect for a moment and put it into cheap storage as small files.', null, () => { s.cls(w1, 'on'); s.cls(wr, 'mbox on', .3); F.forEach((o, i) => { const e = s.item('', 56, 60, 'ready', 20); s.hide(e); s.fade(e, 1, .05, i * .16); s.mv(e, 56, 150, .25, i * .16); s.fade(e, 0, .05, i * .16 + .25); s.fade(o, 1, .1, i * .16 + .4); }); s.txt(md.s, '8 files', 1.6); s.cls(md, 'parkbox warn', 1.6); s.txt(foot, 'write quickly, tidy up later', .4); s.w(2); });
    s.step('Thousands of tiny files are slow to read. The compactors sort them into a few large ones, by topic.', null, () => { s.cls(w1, ''); s.cls(wr, 'mbox'); s.cls(md, 'parkbox'); s.cls(cp, 'mbox on'); F.forEach((o, i) => { s.mv(o, 205, 246 + (i % 2) * 40, .5, .2 + i * .06); s.fade(o, 0, .1, .75 + i * .06); }); G.forEach((o, i) => s.show(o, .9 + i * .15)); s.txt(md.s, '2 files', 1.3); s.cls(md, 'parkbox warn', 1.3); s.txt(foot, 'night shift in the warehouse', .5); s.w(1.7); });
    s.step('You search for an error in payments. The readers first ask the list, and open only the one file that fits.', null, () => { s.cls(cp, 'mbox'); s.cls(md, 'parkbox'); s.cls(wq, 'on'); s.cls(q, 'pbox on'); s.pkt([338, 350], [338, 300], '?', 'val', .4, .1); s.cls(rd, 'mbox on', .5); s.pkt([338, 248], [338, 90], '?', 'val', .5, .6); s.fade(G[0], .2, .3, 1.1); s.cls(G[1], 'val', 1.1); s.pkt([266, 286], [310, 286], '', 'val', .5, 1.3); s.txt(foot, 'the best file is one you never open', 1); s.w(2); });
    s.step('Datadog looked at 1,000 such partial searches: only 34 had to read data at all, and only 4 went to the storage.', null, () => { s.cls(rd, 'mbox ok'); s.count(sc, 1000, 4, 1.2, .1, v => Math.round(v) + ' left'); s.txt(foot, 'skip and remember', .5); s.w(1.5); });
    s.step('Writers and readers never talk to each other. So a huge search cannot hold up new data coming in.', null, () => { s.cls(G, 'done'); s.fade(G[0], 1, .3); s.txt(sc, ''); s.cls(wr, 'mbox on', .1); s.cls(rd, 'mbox on', .3); s.txt(foot, 'reading never blocks writing', .3); s.w(.9); });
  }
};

/* Datadog guide, part 3: acting on it, and the whole system */
SC['burn-rate'] = {
  h: 424, alt: 'An error budget tank empties at different speeds, two windows decide whether to page',
  params: [{ k: 'b', label: 'Burn rate', opts: [1, 6, 14.4], def: 14.4 }],
  build(s) {
    const B = s.p.b, days = 30 / B, X = d => 40 + d / 30 * 336, y = v => 226 - v * 1.5, page = B >= 14.4; s.t(8, 22, 'error budget, if it goes on like this', 'nm sm', 'start'); const v = s.t(392, 22, '100%', 'val', 'end'); s.wire('M40 70V226H380'); s.t(34, 80, '100%', 'lb', 'end'); s.t(34, 230, '0', 'lb', 'end'); [0, 10, 20, 30].forEach(d => s.t(X(d), 246, d ? 'day ' + d : '0', 'lb', d === 30 ? 'end' : 'middle'));
    const id = s.wire(`M${X(0)} ${y(100)}L${X(30)} ${y(0)}`, 'dash'), ln = s.over(s.wire(`M${X(0)} ${y(100)}L${X(days)} ${y(0)}`, B === 1 ? 'on' : 'warn')); s.drawable(ln, 0); const d = s.tok('', X(0), y(100), B === 1 ? 'run' : 'err', 8); s.hide(d);
    const W = [['last hour', 'is it serious?'], ['last 5 minutes', 'is it still going on?']].map(([t, u], i) => s.box(6 + i * 198, 264, 190, 56, t, u, 'pbox')), ph = s.node(200, 362, 'bell', page ? 'phone' : B === 6 ? 'ticket' : 'nothing', null, 'chip', 120, 58), foot = s.t(200, 414, '', 'big');
    s.step('You promise that 99.9% of the checkouts work. That leaves 0.1% that may fail: 43 minutes in a month. This is your budget.', 'SLO = 0.999', () => { s.pop(v, .1); s.txt(foot, 'mistakes are allowed, within limits', .3); s.w(.9); });
    s.step(B === 1 ? 'At burn rate 1 the budget lasts exactly the month. That is the speed you planned for.' : `Now ${(B * .1).toFixed(B === 6 ? 1 : 2)}% fail. That is ${B} times as many as planned: burn rate ${B}.`, 'return bad_share', () => { s.show(d, .1); s.draw1(ln, 1, 1.6, .3); s.mv(d, X(days), y(0), 1.6, .3); s.count(v, 100, 0, 1.6, .3, q => Math.round(q) + '%'); s.txt(foot, B === 1 ? 'right on plan' : `used up after ${days < 3 ? '50 hours' : days + ' days'}`, 1.4); s.w(2.1); });
    s.step('Datadog looks at two windows. The long one asks whether it is serious, the short one whether it is still going on.', 'def page', () => { W.forEach((o, i) => { s.cls(o, B === 1 ? 'pbox ok' : page ? 'pbox err' : 'pbox warn', .2 + i * .4); s.pop(o, .3 + i * .4, 1.05); }); s.txt(foot, 'both have to agree', .5); s.w(1.2); });
    s.step(page ? 'Both say yes: in one hour, 2% of the monthly budget has gone. The phone rings.' : B === 6 ? 'Fast, but not dramatic. Nobody has to get up for this. It becomes a ticket for the morning.' : 'Everything is within the plan, so nothing happens. A few errors are no reason for an alarm.', ['14.4'], () => { s.cls(ph, page ? 'chip err' : B === 6 ? 'chip warn' : 'chip ok', .1); s.pop(ph, .1, 1.12); s.txt(foot, page ? 'wake someone up' : B === 6 ? 'deal with it tomorrow' : 'sleep well', .2); s.w(.7); });
    s.step('Later the error is fixed. The last five minutes are clean at once, so the alarm ends, although the hour still looks bad.', 'already over?', () => { s.cls(W[1], 'pbox ok', .2); s.pop(W[1], .3, 1.05); s.cls(ph, 'chip ok', .7); s.txt(foot, 'the short window ends the alarm', .5); s.w(1.1); });
  }
};

SC.anomaly = {
  h: 392, alt: 'Orders over two days follow a daily rhythm. A fixed limit fails, a learned band catches the drop',
  build(s) {
    const f = t => 50 + 38 * Math.sin((t - .3) * 2 * Math.PI), x = t => 14 + t * 186, y = v => 236 - v * 1.75, P = (a, b, g, n = 60) => 'M' + Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return `${x(t).toFixed(1)} ${y(g(t)).toFixed(1)}`; }).join('L'); s.t(8, 22, 'orders per minute', 'nm sm', 'start'); s.wire('M14 240H388'); ['night', 'noon', 'night', 'noon'].forEach((t, i) => s.t(x([.05, .55, 1.05, 1.55][i]), 262, t, 'lb'));
    const up = s.over(s.wire(P(0, 2, t => f(t) + 13), 'dash')), lo = s.over(s.wire(P(0, 2, t => f(t) - 13), 'dash')), D = 1.45, l1 = s.over(s.wire(P(0, D, f), 'on')), l2 = s.over(s.wire(P(D, 1.7, t => f(t) * (t < D + .06 ? 1 - (t - D) / .06 * .65 : .35), 40), 'bad')), lim = s.over(s.wire(`M14 ${y(20)}H388`, 'warn')), lt = s.t(384, y(20) + 16, 'fixed limit: 20', 'lb', 'end'); s.hide([up, lo, lim, lt, l2]); s.drawable(l1, 0);
    const m1 = s.tok('!', x(.05), y(f(.05)) - 26, 'block', 11), m2 = s.tok('!', x(D + .08), y(30) - 26, 'err', 12); s.hide([m1, m2]); const R = [s.box(6, 282, 190, 52, 'fixed limit', '', 'pbox'), s.box(204, 282, 190, 52, 'learned band', '', 'pbox')], foot = s.t(200, 376, '', 'big');
    s.step('Orders have a daily rhythm. At night there are hardly any, at noon very many. Both are completely normal.', null, () => { s.draw1(l1, 1, 2, .1); s.txt(foot, 'normal is not one number', .8); s.w(2.2); });
    s.step('A fixed limit does not know this. It says “fewer than 20 orders is bad” and wakes you every night for nothing.', null, () => { s.show([lim, lt], .1); s.show(m1, .6); s.pop(m1, .6); s.cls(R[0], 'pbox err', .8); s.txt(R[0].s, 'alarm every night', .8); s.txt(foot, 'the limit is too high for the night', .8); s.w(1.2); });
    s.step('The next day at noon something breaks. Orders fall to a third, but they are still above the limit. No alarm.', null, () => { s.show(l2, .1, .5); s.txt(R[0].s, 'silent at noon', .8); s.txt(foot, 'and too low for the day', .8); s.w(1.2); });
    s.step('Anomaly detection learns the rhythm from the past, and draws a band around what is usual at this hour.', null, () => { s.fade([lim, lt, m1], .15, .3); s.show([up, lo], .3, .6); s.cls(R[1], 'pbox on', .5); s.txt(R[1].s, 'moves with the day', .5); s.txt(foot, 'usual for this hour', .5); s.w(1.2); });
    s.step('At noon the line leaves the band. The alarm comes, and the quiet nights stay quiet.', null, () => { s.show(m2, .1); s.pop(m2, .1, 1.5); s.cls(R[1], 'pbox ok', .4); s.txt(R[1].s, 'one alarm, the right one', .4); s.txt(foot, 'too few for a Friday noon', .4); s.w(1); });
    s.step('It needs some history first. And for clear rules, such as “the disk is 90% full”, a fixed limit is still better.', null, () => { s.fade([lim, lt], 1, .3); s.txt(foot, 'rhythm: band. hard limit: number', .3); s.w(.8); });
  }
};

SC.pivot = {
  h: 436, alt: 'A trace in the middle, with links to the visit, the logs, the machine, the release and the replay around it',
  build(s) {
    const C = [200, 190], O = [['bell', 'monitor', 200, 46, 'pbox', '30% fail'], ['smartphone', 'visit', 60, 118, 'chan', 'Pay, twice'], ['video', 'replay', 60, 262, 'chan', 'gives up'], ['git-branch', 'release', 340, 118, 'parkbox', '1.8.2, new'], ['file-text', 'logs', 340, 262, 'chan', 'timeout'], ['cpu', 'machine', 200, 334, 'chip', 'all calm']].map(([i, t, x, y, c, f]) => ({ w: s.wire(x === 200 ? (y < 190 ? 'M200 82V148' : 'M200 298V232') : `M${x < 200 ? 116 : 284} ${y < 190 ? 134 : 246}L${x < 200 ? 142 : 258} ${y < 190 ? 164 : 216}`), b: s.node(x, y, i, t, ' ', c, 112, 72), c, f, x, y })), tr = s.node(...C, 'route', 'trace', '1808 ms', 'mbox', 116, 84), foot = s.t(200, 418, '', 'big'); s.hide([tr, ...O.flatMap((o, i) => i ? [o.w, o.b] : [o.w])]);
    const go = (i, st, at = .1) => { const o = O[i]; s.show([o.w, o.b], at); s.cls(o.w, 'on', at); s.cls(o.b, o.c + ' ' + st, at + .4); s.txt(o.b.s, o.f, at + .4); s.pop(o.b, at + .4, 1.06); s.cls(o.w, '', at + 1); };
    s.step('The monitor reports: 30% of the checkouts fail. It already knows the service and takes you to it with one click.', null, () => { s.cls(O[0].b, 'pbox err', .1); s.txt(O[0].b.s, O[0].f, .1); s.pop(O[0].b, .1); s.txt(foot, 'start: an alarm', .3); s.w(.9); });
    s.step('You open one failed trace. In Datadog this is the hub: everything else hangs on it as a tab.', null, () => { s.show(O[0].w, .1); s.cls(O[0].w, 'on', .1); s.show(tr, .3); s.cls(tr, 'mbox on', .5); s.pop(tr, .5, 1.08); s.cls(O[0].w, '', 1); s.txt(foot, 'the trace is the hub', .4); s.w(1.2); });
    s.step('First the logs: “gateway timeout”. Then the machine: processor and memory are calm. So it is not overloaded.', null, () => { go(4, 'on'); go(5, 'ok', .9); s.txt(foot, 'waiting, not working', .5); s.w(2); });
    s.step('Now the release tab: the error began with version 1.8.2, a few minutes after it went live.', null, () => { go(3, 'err'); s.txt(foot, 'the cause', .5); s.w(1.1); });
    s.step('In the other direction you see the human being. This person tapped Pay twice and then gave up.', null, () => { go(1, 'on'); go(2, 'on', .8); s.txt(foot, 'the damage', .5); s.w(1.9); });
    s.step('One id, six views, and you never searched for anything. This convenience is a large part of what you pay for.', null, () => { O.forEach((o, i) => { s.cls(o.w, 'on', i * .1); }); s.txt(foot, 'going back to 1.8.1 fixes it', .4); s.cls(O[3].b, 'parkbox ok', .6); s.w(1.1); });
  }
};

SC.design = {
  h: 640, alt: 'Production architecture with Datadog: browser, gateway, cluster with one Agent per machine, and the Datadog cloud',
  build(s) {
    const zone = (y, h, t) => { s.box(4, y, 392, h, null, null, 'lane'); }; zone(4, 92); zone(106, 262); zone(388, 212); const n = (x, y, i, t, sub, c = 'pbox', w = 92, h = 70) => s.node(x, y, i, t, sub, c, w, h);
    const web = n(150, 50, 'smartphone', 'browser', 'RUM + replay', 'pbox', 120), ci = n(310, 50, 'git-branch', 'build', 'version, maps', 'chip', 120), gw = n(150, 148, 'shield-check', 'gateway', null, 'pbox', 120, 60);
    const nd = [0, 1].map(i => { const x = 14 + i * 190; s.box(x, 192, 182, 166, null, null, 'pbox'); s.t(i ? x + 172 : x + 10, 214, 'machine ' + (i + 1), 'nm sm', i ? 'end' : 'start'); const ax = i ? x + 50 : x + 132, gx = i ? x + 136 : x + 46; return { ax, gx, app: s.node(ax, 262, i ? 'credit-card' : 'server', i ? 'payments' : 'shop-api', null, 'pbox', 88, 62), ag: s.node(gx, 262, 'inbox', 'Agent', null, 'mbox', 76, 62), x }; }), db = n(282, 148, 'database', 'Postgres', null, 'chip', 120, 60); const cl = nd.map((o, i) => s.box(i ? o.x + 6 : o.x + 88, 306, 88, 42, 'system', null, 'chip', { c: 1, r: 8 }));
    s.t(16, 408, 'Datadog cloud', 'nm sm', 'start'); const T = [['RUM', 'chan'], ['APM', 'mbox'], ['Logs', 'chan'], ['Metrics', 'parkbox']].map(([t, c], i) => ({ b: s.box(12 + i * 95, 424, 90, 44, t, null, c, { c: 1 }), c, x: 57 + i * 95 })), fl = s.box(12, 480, 375, 36, 'filters: what is kept?', null, 'pbox', { c: 1 }), mo = s.box(12, 528, 230, 60, 'monitors, SLOs', 'and Bits investigates', 'pbox', { c: 1 }), ph = s.box(252, 528, 135, 60, 'on call', null, 'chip', { c: 1 }), foot = s.t(200, 626, '', 'big');
    const w = { a: s.wire('M150 85V118'), b: s.wire('M150 178V231'), c: s.wire('M190 262H210'), d: s.wire('M254 231V178'), rum: s.wire('M90 50H8V446H12'), ag1: s.wire('M60 293V376H152V424'), ag2: s.wire('M340 293V424'), ci: s.wire('M370 50H392V446H387') }; Object.values(w).forEach(o => s.over(o)); const on = (l, at = 0) => l.forEach(k => s.cls(w[k], 'on', at)), off = l => l.forEach(k => s.cls(w[k], ''));
    s.step('The same tea shop, this time with Datadog. At the top the browser, in the middle your machines, at the bottom Datadog.', null, () => { s.pop(web, .1, 1.05); nd.forEach((o, i) => s.pop(o.app, .3 + i * .2, 1.05)); T.forEach((t, i) => s.pop(t.b, .7 + i * .1, 1.05)); s.txt(foot, 'three floors', .3); s.w(1.3); });
    s.step('Someone pays. The request goes through the gateway to shop-api, then to payments, and is saved in the database.', null, () => { on(['a', 'b', 'c', 'd'], .1); s.flow([[150, 85], [150, 148], [146, 262], [254, 262], [282, 160]], 'Pay', 'val', .5, .1); [web, gw, nd[0].app, nd[1].app].forEach((o, i) => s.cls(o, 'pbox on', .1 + i * .5)); s.txt(foot, 'the real work', .3); s.w(2.4); });
    s.step('The browser sends its visit directly to Datadog. No server of yours is involved in this.', null, () => { off(['a', 'b', 'c', 'd']); s.cls([gw, nd[0].app, nd[1].app], 'pbox'); on(['rum']); s.flow([[86, 50], [24, 50], [24, 446]], 'visit', 'ready', .6, .1); s.cls(T[0].b, 'chan on', 1.3); s.txt(foot, 'path 1: from the browser', .3); s.w(1.6); });
    s.step('On every machine one Agent collects from all its neighbours: traces, logs, numbers. It adds the tags and sends.', null, () => { off(['rum']); s.cls(web, 'pbox'); s.cls(T[0].b, 'chan'); nd.forEach((o, i) => { s.cls(o.ag, 'mbox on', .1 + i * .2); s.pkt([o.ax, 262], [o.gx, 262], '', 'vio', .4, .1 + i * .2); s.pkt([o.ax, 326], [o.gx, 286], '', 'hot', .4, .3 + i * .2); }); on(['ag1', 'ag2'], .6); [[60, 'span', 'vio', 1], [340, 'num', 'hot', 3]].forEach(([x, l, c, k], i) => { i ? s.pkt([x, 300], [T[k].x, 420], l, c, .7, .7 + i * .2) : s.flow([[60, 300], [60, 376], [152, 376], [152, 420]], l, c, .25, .7); s.cls(T[k].b, T[k].c + ' on', 1.4 + i * .2); }); s.pkt([340, 300], [T[2].x, 420], 'log', 'ready', .7, 1.2); s.cls(T[2].b, 'chan on', 1.9); s.txt(foot, 'path 2: from the machines', .3); s.w(2.3); });
    s.step('The build reports every release: the version number and the source maps. That makes errors readable and comparable.', null, () => { off(['ag1', 'ag2']); nd.forEach(o => s.cls(o.ag, 'mbox')); T.forEach(t => s.cls(t.b, t.c)); on(['ci']); s.flow([[370, 50], [378, 50], [378, 440]], '1.8.2', 'done', .6, .1); s.cls(ci, 'chip on', .1); s.txt(foot, 'path 3: from the build', .3); s.w(1.6); });
    s.step('Everything is counted, then filters decide what stays searchable. This one row decides most of your bill.', null, () => { off(['ci']); s.cls(ci, 'chip'); T.forEach((t, i) => s.pkt([t.x, 470], [t.x, 496], '', ['ready', 'vio', 'ready', 'hot'][i], .4, .1 + i * .1)); s.cls(fl, 'pbox warn', .6); s.pop(fl, .6, 1.04); s.txt(foot, 'the most expensive line of the picture', .6); s.w(1.2); });
    s.step('Monitors watch the counted numbers. When one goes off, Bits can start looking for the cause before you have your laptop open.', null, () => { s.cls(fl, 'pbox'); s.cls(mo, 'pbox on', .1); s.cls(ph, 'chip err', .7); s.pkt([242, 558], [300, 558], '!', 'err', .5, .4); s.pop(ph, .9, 1.08); s.txt(foot, 'someone wakes up', .7); s.w(1.3); });
    s.step('If the connection to Datadog breaks, the shop keeps running. The same golden rule as in every good design.', null, () => { s.cls([mo, fl], 'pbox', 0); s.cls(ph, 'chip'); ['rum', 'ag1', 'ag2'].forEach(k => s.cls(w[k], 'bad', .1)); on(['a', 'b', 'c', 'd'], .5); s.cls([web, gw, nd[0].app, nd[1].app], 'pbox ok', .6); s.flow([[150, 85], [150, 148], [146, 262], [254, 262], [282, 160]], 'Pay', 'done', .4, .6); s.txt(foot, 'telemetry is a passenger', .6); s.w(2.4); });
  }
};

/* Still diagrams of the Datadog guide */
DG.bigpicture = { h: 440, alt: 'Map: collect with Agent and RUM, count everything, keep some, connect by tags, act',
  draw(s) {
    const row = (y, h, p, t) => { s.box(6, y, 388, h, null, null, 'lane'); s.t(16, y + 20, p, 'val', 'start'); s.t(384, y + 20, t, 'lb', 'end'); };
    row(6, 94, 'Parts 1, 2', 'collect'); s.node(120, 62, 'smartphone', 'RUM in the browser', null, 'pbox', 170, 58); s.node(304, 62, 'inbox', 'Agent', null, 'mbox', 130, 58);
    row(114, 90, 'all', 'count everything'); s.box(60, 146, 280, 42, 'metrics from 100% of the data', null, 'parkbox', { c: 1 });
    row(218, 100, 'Parts 3, 4', 'keep a part'); [['visits', 'chan', 70], ['traces', 'mbox', 158], ['logs', 'chan', 246], ['tags', 'parkbox', 334]].forEach(([t, c, x]) => s.box(x - 41, 256, 82, 42, t, null, c, { c: 1 }));
    row(332, 100, 'Part 6', 'act'); s.node(90, 392, 'bell', 'monitors', null, 'pbox', 120, 58); s.node(226, 392, 'route', 'find the cause', null, 'pbox on', 136, 58); s.node(344, 392, 'user', 'you', null, 'chip', 80, 58);
    ['M120 92V142', 'M262 92V142', 'M200 190V252', 'M58 167H18V392H26'].forEach(d => s.arrow(d)); s.arrow('M152 392H156', 'ar'); s.arrow('M296 392H302', 'ar');
  } };

DG.agent = { h: 286, alt: 'Without an Agent every app needs keys and connections, with an Agent only one does',
  draw(s) {
    const half = (x0, t) => { s.t(x0 + 92, 22, t, 'nm'); s.box(x0, 34, 184, 150, null, null, 'lane'); s.box(x0 + 32, 206, 120, 38, 'Datadog', null, 'pbox', { c: 1 }); }; half(8, 'each on its own'); half(208, 'with an Agent');
    [0, 1, 2].forEach(i => { s.tok('app', 38 + i * 62, 76, 'run', 17); s.icon(38 + i * 62, 118, 'key-round', 18); s.arrow(`M${38 + i * 62} 134L${76 + i * 26} 202`, 'ar'); s.tok('app', 238 + i * 62, 76, 'run', 17); s.over(s.wire(`M${238 + i * 62} 94L300 126`)); }); s.box(256, 122, 88, 40, 'Agent', null, 'mbox', { c: 1 }); s.icon(362, 142, 'key-round', 18); s.arrow('M300 164V202', 'ar on'); s.t(200, 274, 'three keys and three ways out, or one of each', 'nm sm');
  } };

DG.dogstatsd = { h: 268, alt: 'Four kinds of metrics and what they are for',
  draw(s) {
    [['count', 'how many?', 'orders', '+1 +1 +1'], ['gauge', 'how much right now?', 'items in stock', '42'], ['distribution', 'how is it spread?', 'response time', '80 95 1802'], ['set', 'how many different?', 'active users', 'a b a c → 3']].forEach(([t, q, e, v], i) => { const y = 34 + i * 54; s.box(8, y - 20, 104, 40, t, null, 'parkbox', { c: 1 }); s.t(124, y - 2, q, 'nm sm', 'start'); s.t(124, y + 14, e, 'lb', 'start'); s.t(392, y + 4, v, 'mono', 'end'); }); s.t(200, 256, 'choose the kind by the question you will ask', 'nm sm');
  } };

DG.tagging = { h: 280, alt: 'Three circles of data held together by the tags in the middle',
  draw(s) {
    s.node(72, 66, 'chart-line', 'metrics', null, 'parkbox', 112, 66); s.node(328, 66, 'route', 'traces', null, 'mbox', 112, 66); s.node(72, 206, 'file-text', 'logs', null, 'chan', 112, 66); s.node(328, 206, 'smartphone', 'visits', null, 'chan', 112, 66); s.box(138, 94, 124, 84, null, null, 'pbox on'); ['env', 'service', 'version'].forEach((t, i) => s.t(200, 118 + i * 23, t, 'val')); [[128, 84, 142, 100], [272, 84, 258, 100], [128, 188, 142, 172], [272, 188, 258, 172]].forEach(([a, b, c, d]) => s.arrow(`M${a} ${b}L${c} ${d}`)); s.t(200, 268, 'three tags hold everything together', 'nm sm');
  } };

DG.rum = { h: 262, alt: 'What the server sees and what the browser sees',
  draw(s) {
    s.t(200, 22, 'one visit that went wrong', 'nm'); [['the page loads for 6 s', 0, 1], ['a button does nothing', 0, 1], ['request to shop-api', 1, 1], ['error in the browser', 0, 1], ['visitor leaves', 0, 1]].forEach(([t, a, b], i) => { const y = 74 + i * 32; s.t(8, y + 5, t, 'nm sm', 'start'); s.icon(248, y, a ? 'circle-check' : 'circle-x', 20); s.icon(344, y, 'circle-check', 20); }); s.t(248, 50, 'server', 'lb'); s.t(344, 50, 'RUM', 'lb'); s.wire('M296 40V216', 'dash'); s.t(200, 250, 'your server log shows one line out of five', 'nm sm');
  } };

DG['rum-trace'] = { h: 268, alt: 'Which addresses should get the tracing header',
  draw(s) {
    s.node(58, 128, 'smartphone', 'browser', null, 'pbox', 92, 72); [['api.chaicart.in', 'yours: yes', 'pbox ok', 'on'], ['pay.bank.example', 'not yours: no', 'pbox err', 'bad'], ['fonts.example.com', 'not yours: no', 'pbox err', 'bad']].forEach(([t, u, c, w], i) => { const y = 48 + i * 78; s.box(220, y - 28, 172, 56, t, u, c, { c: 1 }); s.wire(`M104 128L220 ${y}`, w); }); s.t(200, 258, 'send the header only to addresses that you control', 'nm sm');
  } };

DG['rum-retention'] = { h: 268, alt: 'Deciding at the start is blind, deciding afterwards knows how it ended',
  draw(s) {
    const r = (y, t, first) => { s.t(8, y, t, 'nm', 'start'); ['start', 'view', 'tap', 'error'].forEach((l, i) => { s.box(8 + i * 98, y + 14, 88, 38, l, null, i === 3 ? 'pbox err' : 'chan', { c: 1 }); if (i < 3) s.arrow(`M${98 + i * 98} ${y + 33}H${104 + i * 98}`); }); s.icon(first ? 52 : 346, y + 72, 'filter', 22); s.t(first ? 72 : 326, y + 77, first ? 'decided here, still blind' : 'decided here, knows the ending', 'lb', first ? 'start' : 'end'); };
    r(24, 'in the browser: sessionSampleRate', 1); r(142, 'at Datadog: retention filter', 0); s.t(200, 260, 'send 100%, and choose afterwards', 'nm sm');
  } };

DG.replay = { h: 284, alt: 'Four privacy levels for the same form',
  draw(s) {
    [['allow', 'everything', 'Asha Rao', '4000 1234'], ['mask-user-input', 'default in v7', 'Asha Rao', '•••• ••••'], ['mask', 'no text at all', 'xxxx xxx', '•••• ••••'], ['hidden', 'only a grey box', '', '']].forEach(([t, u, a, b], i) => { const x = 8 + (i % 2) * 196, y = 8 + Math.floor(i / 2) * 124; s.box(x, y, 188, 114, t, u, i === 1 ? 'pbox on' : 'pbox'); if (i === 3) s.box(x + 11, y + 48, 166, 52, null, null, 'chip', { r: 6 }); else { s.t(x + 11, y + 66, a, 'nm sm', 'start'); s.box(x + 11, y + 76, 166, 28, null, null, 'chip', { r: 6 }); s.t(x + 20, y + 95, b, 'mono', 'start'); } }); s.t(200, 276, 'you can set a level for each part of the page', 'nm sm');
  } };

DG.apm = { h: 262, alt: 'Service, resource, trace and span, each inside the other',
  draw(s) {
    [['service', 'shop-api', 8, 8, 384, 212, 'pbox'], ['resource', 'POST /api/checkout', 22, 60, 356, 148, 'chan'], ['trace', 'one single request', 36, 112, 328, 84, 'mbox']].forEach(([t, u, x, y, w, h, c]) => s.box(x, y, w, h, t, u, c)); [0, 1, 2].forEach(i => s.item('span', 210 + i * 52, 166, 'vio', 46)); s.t(200, 246, 'from large to small: this is how you click your way in', 'nm sm');
  } };

DG['trace-sampling'] = { h: 268, alt: 'Two controls with two different prices',
  draw(s) {
    [['1. ingestion', 'at the Agent', ['paid per gigabyte', 'lost is lost', 'set in SDK or Agent'], 8, 'mbox'], ['2. retention', 'at Datadog', ['paid per kept span', 'change any time', 'set in the web page'], 206, 'donebox']].forEach(([t, u, L, x, c]) => { s.box(x, 8, 186, 190, t, u, c); L.forEach((l, i) => s.t(x + 12, 82 + i * 38, l, 'nm sm', 'start')); }); s.t(200, 226, 'the metrics do not depend on either of them', 'lb'); s.t(200, 254, 'two valves: the first saves traffic, the second storage', 'nm sm');
  } };

DG['log-pipeline'] = { h: 258, alt: 'What you can do with a raw line and with a structured record',
  draw(s) {
    s.box(8, 8, 186, 204, 'as text', null, 'pbox'); s.box(206, 8, 186, 204, 'as a record', null, 'chan on'); [['search for a word', 1], ['errors per service', 0], ['slower than 1 s', 0], ['jump to the trace', 0], ['alarm if it is slow', 0]].forEach(([t, a], i) => { const y = 54 + i * 32; s.icon(28, y, a ? 'circle-check' : 'circle-x', 18); s.t(44, y + 5, t, 'nm sm', 'start'); s.icon(226, y, 'circle-check', 18); s.t(242, y + 5, t, 'nm sm', 'start'); }); s.t(200, 246, 'same line, very different value', 'nm sm');
  } };

DG['log-routing'] = { h: 268, alt: 'Which log belongs where, depending on how often and how urgently it is needed',
  draw(s) {
    s.arrow('M40 226H392'); s.arrow('M40 226V20'); s.t(392, 246, 'kept for longer', 'lb', 'end'); s.t(50, 26, 'needed more often', 'lb', 'start'); [['index', 'errors, today', 114, 70, 'chan on'], ['Flex', 'payments, audits', 214, 130, 'chan'], ['archive', 'all, just in case', 324, 190, 'chip']].forEach(([t, u, x, y, c]) => s.box(x - 62, y - 26, 124, 52, t, u, c, { c: 1 })); s.t(300, 70, 'health checks:', 'nm sm'); s.t(300, 88, 'only count them', 'lb'); s.t(150, 262, 'cheap on the right, fast at the top', 'nm sm');
  } };

DG['custom-metrics'] = { h: 268, alt: 'Adding a finer tag only matters if it creates new combinations',
  draw(s) {
    const r = (y, t, n, c, u) => { s.t(8, y + 5, t, 'mono', 'start'); s.bar(210, y - 8, Math.min(120, n), 16, c); s.t(392, y + 5, u, 'nm sm', 'end'); }; s.t(8, 22, 'tags on one metric', 'lb', 'start'); s.t(392, 22, 'metrics', 'lb', 'end'); r(54, 'status', 4, 'done', '2'); r(92, 'status, method', 8, 'done', '4'); r(130, '+ region', 24, 'done', '16'); r(168, '+ version', 50, 'hot', '80'); r(206, '+ user', 120, 'err', '160,000'); s.t(200, 236, 'example: 2 × 2 × 4 × 5 × 2,000. Bars are not to scale', 'lb'); s.t(200, 260, 'at most the product, fewer if not all pairs occur', 'nm sm');
  } };

DG.ddsketch = { h: 252, alt: 'Values fall into buckets that get wider, so the relative error stays the same',
  draw(s) {
    s.t(8, 22, 'buckets of a sketch', 'nm', 'start'); let x = 12; [14, 18, 24, 32, 42, 56, 74, 98].forEach((w, i) => { s.box(x, 44, w - 3, 58, null, null, i === 7 ? 'chan on' : 'chan', { r: 5 }); x += w; }); s.t(14, 124, 'small values', 'lb', 'start'); s.t(388, 124, 'large values', 'lb', 'end'); [['80 ms', '79 to 81'], ['900 ms', '891 to 909'], ['10 s', '9.9 to 10.1']].forEach(([a, b], i) => { s.t(70 + i * 130, 164, a, 'nm'); s.t(70 + i * 130, 182, '± 1%: ' + b, 'lb'); }); s.t(200, 214, 'our 10,000 values around 80 ms needed only 47 buckets', 'lb'); s.t(200, 240, 'little memory, and always within 1 percent', 'nm sm');
  } };

DG.husky = { h: 254, alt: 'Of a thousand partial searches nearly all are answered without reading storage',
  draw(s) {
    s.t(8, 22, '1,000 partial searches', 'nm', 'start'); let x = 8; [[300, 'done', 'the file list says no', '300'], [560, 'ready', 'answer still known', '560'], [106, 'vio', 'column cannot match', '106'], [34, 'err', 'really read', '34']].forEach(([n, c, t, v], i) => { const w = n / 1000 * 384; s.bar(x, 38, Math.max(4, w - 2), 34, c); x += w; s.item('', 20, 104 + i * 30, c, 18); s.t(40, 109 + i * 30, t, 'nm sm', 'start'); s.t(392, 109 + i * 30, v, 'mono', 'end'); }); s.t(200, 244, 'the numbers are from Datadog’s engineering blog', 'lb');
  } };

DG['burn-rate'] = { h: 258, alt: 'Three speeds and the matching reaction',
  draw(s) {
    [['1', '30 days', 'nothing', 'as planned', 'pbox ok', 'done'], ['6', '5 days', 'a ticket', 'tomorrow morning', 'pbox warn', 'block'], ['14.4', '50 hours', 'the phone', 'now', 'pbox err', 'err']].forEach(([b, t, a, u, c, k], i) => { const y = 58 + i * 60; s.tok(b, 40, y, k, 21); s.t(116, y + 5, t, 'nm', 'middle'); s.arrow(`M166 ${y}H196`); s.box(204, y - 24, 188, 48, a, u, c, { c: 1 }); }); s.t(40, 22, 'burn rate', 'lb'); s.t(116, 22, 'budget lasts', 'lb'); s.t(298, 22, 'reaction', 'lb'); s.t(200, 248, 'for a promise of 99.9% over 30 days', 'nm sm');
  } };

DG.anomaly = { h: 262, alt: 'Which kind of monitor fits which question',
  draw(s) {
    [['fixed limit', 'disk is 90% full', 'gauge'], ['anomaly', 'too few orders for a Friday', 'chart-line'], ['outlier', 'one server is not like the others', 'target'], ['forecast', 'full in five days', 'clock']].forEach(([t, e, i], k) => { const y = 34 + k * 54; s.icon(24, y, i, 24); s.box(48, y - 20, 112, 40, t, null, k === 1 ? 'pbox on' : 'pbox', { c: 1 }); s.t(174, y + 5, e, 'nm sm', 'start'); }); s.t(200, 252, 'the question chooses the monitor', 'nm sm');
  } };

DG.pivot = { h: 262, alt: 'Searching by hand with copy and paste compared with following links',
  draw(s) {
    s.t(8, 22, 'without links', 'nm', 'start'); ['logs', 'copy id', 'new tool', 'set time', 'search'].forEach((t, i) => { s.box(8 + i * 78, 34, 72, 40, t, null, 'pbox err', { c: 1, r: 8 }); }); s.t(200, 98, 'again for every question', 'lb'); s.wire('M8 116H392', 'dash'); s.t(8, 144, 'with links', 'nm', 'start'); [['alarm', 40], ['trace', 154], ['cause', 268]].forEach(([t, x], i) => { s.box(x, 158, 92, 44, t, null, 'pbox on', { c: 1 }); if (i < 2) s.arrow(`M${x + 94} 180H${x + 110}`, 'ar on'); }); s.t(200, 226, 'the time range and the id come along', 'lb'); s.t(200, 252, 'what you save is the searching', 'nm sm');
  } };

DG.design = { h: 300, alt: 'What stays in your house and what runs at Datadog',
  draw(s) {
    s.box(8, 8, 186, 246, 'you run', null, 'pbox'); s.box(206, 8, 186, 246, 'Datadog runs', null, 'mbox'); ['the RUM script', 'one Agent each', 'the tags', 'the filter rules'].forEach((t, i) => { s.icon(28, 58 + i * 48, ['smartphone', 'inbox', 'hash', 'filter'][i], 20); s.t(46, 63 + i * 48, t, 'nm sm', 'start'); }); ['receiving', 'storage', 'search and graphs', 'alarms, updates'].forEach((t, i) => { s.icon(226, 58 + i * 48, ['cloud', 'database', 'search', 'bell'][i], 20); s.t(244, 63 + i * 48, t, 'nm sm', 'start'); }); s.t(200, 284, 'little to run, but much to decide', 'nm sm');
  } };

/* Datadog guide, second round: SDKs, one id through all stations, Synthetics, AWS */
SC['dd-sdks'] = {
  h: 420, alt: 'Four places where code runs, the package for each, and the way it takes to Datadog',
  build(s) {
    const R = [['globe', 'browser', 'browser-rum', 'chan', 'visits'], ['server', 'server', 'dd-trace', 'mbox', 'traces'], ['zap', 'Lambda', 'lambda layer', 'mbox', 'traces'], ['wrench', 'build', 'datadog-ci', 'parkbox', 'maps']].map(([i, t, p, c, w], k) => { const y = 44 + k * 78; return { y, n: s.node(50, y, i, t, null, 'chip', 88, 62), p: s.box(108, y - 22, 118, 44, p, null, c, { c: 1, r: 8 }), a: s.wire(`M94 ${y}H108`), c, w }; }), ag = s.box(240, 100, 60, 44, 'Agent', null, 'pbox', { c: 1, r: 8 }), dd = s.box(318, 14, 76, 298, 'Datadog', null, 'pbox'), W = [s.wire('M226 44H318'), s.wire('M226 122H240'), s.wire('M300 122H318'), s.wire('M226 200H318'), s.wire('M226 278H318')], foot = s.t(200, 404, '', 'big'), sub = s.t(200, 360, '', 'mono'); s.hide(R.map(r => r.p));
    const go = (k, at = .1) => { const r = R[k]; s.show(r.p, at); s.pop(r.p, at + .1, 1.06); s.cls(r.n, 'chip on', at); s.cls(r.a, 'on', at); s.cls(r.p, r.c + ' on', at + .2); }, off = k => { const r = R[k]; s.cls(r.n, 'chip'); s.cls(r.a, ''); s.cls(r.p, r.c); };
    s.step('Datadog needs someone in every place where your code runs. There are four places, and each has its own package.', null, () => { R.forEach((r, i) => s.pop(r.n, i * .15, 1.06)); s.txt(foot, 'four places, four packages', .3); s.w(1); });
    s.step('In the browser it is browser-rum. It sends straight to Datadog, because there is no Agent on your visitor’s phone.', null, () => { go(0); s.cls(W[0], 'on', .5); [0, .25].forEach(t => s.pkt([226, 44], [340, 44], 'visit', 'ready', .6, .5 + t)); s.txt(sub, '@datadog/browser-rum', .3); s.txt(foot, 'browser: direct', .4); s.w(1.5); });
    s.step('On the server it is dd-trace. It is loaded before your code and hands everything to the Agent next door.', null, () => { off(0); s.cls(W[0], ''); go(1); s.cls([W[1], W[2]], 'on', .5); s.pkt([200, 122], [270, 122], '', 'vio', .4, .5); s.cls(ag, 'pbox on', .8); s.pkt([270, 122], [340, 122], '', 'vio', .5, 1); s.txt(sub, 'node -r dd-trace/init server.js', .3); s.txt(foot, 'server: through the Agent', .4); s.w(2); });
    s.step('A Lambda function lives only for moments. So there a small Agent travels along, packed as a layer.', null, () => { off(1); s.cls([W[1], W[2]], ''); s.cls(ag, 'pbox'); go(2); s.cls(W[3], 'on', .5); s.pkt([226, 200], [340, 200], 'trace', 'vio', .6, .6); s.txt(sub, 'datadog-ci lambda instrument', .3); s.txt(foot, 'Lambda: Agent in the luggage', .4); s.w(1.4); });
    s.step('And in your build there is datadog-ci. It uploads the source maps, so that errors show your real code.', null, () => { off(2); s.cls(W[3], ''); go(3); s.cls(W[4], 'on', .5); s.pkt([226, 278], [340, 278], 'map', 'hot', .6, .6); s.txt(sub, 'datadog-ci sourcemaps upload', .3); s.txt(foot, 'build: once per release', .4); s.w(1.4); });
    s.step('Everywhere you set the same three words: service, env, version. They turn four streams into one picture.', null, () => { off(3); s.cls(W[4], ''); R.forEach((r, i) => { s.cls(r.p, r.c + ' ok', i * .12); s.pop(r.p, i * .12, 1.05); }); s.cls(dd, 'pbox ok', .5); s.txt(sub, 'service · env · version', .3); s.txt(foot, 'same words everywhere', .4); s.w(1.1); });
  }
};

SC['rum-api'] = {
  h: 446, alt: 'Calls of the RUM API on the left and the field each one fills on the right',
  build(s) {
    const C = [['setUser', 'usr.id: u-4821', 'chan'], ['addAction', 'action: coupon_used', 'chan'], ['addTiming', 'menu_visible: 1.0 s', 'parkbox'], ['DurationVital', 'open_payment: 120 ms', 'parkbox'], ['addError', 'error: read-cart', 'pbox err'], ['addFeatureFlag…', 'new_pay: true', 'chan']]; s.t(8, 20, 'you call', 'lb', 'start'); s.t(180, 20, 'Datadog shows', 'lb', 'start');
    const R = C.map(([f, l, c], i) => { const y = 48 + i * 52; return { b: s.box(6, y - 20, 148, 40, f, null, 'pbox', { c: 1, r: 8 }), w: s.wire(`M154 ${y}H174`), l: s.box(174, y - 20, 220, 40, null, null, c, { r: 8 }), t: s.t(184, y + 5, l, 'mono', 'start') }; }); s.hide(R.flatMap(r => [r.l, r.t])); const foot = s.t(200, 430, '', 'big'), tag = s.t(200, 380, '', 'val');
    const go = (i, at = .1) => { const r = R[i]; s.cls(r.b, 'pbox on', at); s.pop(r.b, at, 1.05); s.cls(r.w, 'on', at + .2); s.show([r.l, r.t], at + .4); s.pop(r.t, at + .5, 1.05); s.cls(r.b, 'pbox', at + 1); s.cls(r.w, '', at + 1); };
    s.step('RUM records visits by itself. But it does not know your shop. With a few calls you tell it what matters.', null, () => { R.forEach((r, i) => s.pop(r.b, i * .12, 1.05)); s.txt(foot, 'six calls worth knowing', .4); s.w(1.1); });
    s.step('Who is it, and which plan do they have? Later you can ask: do our best customers see more errors than others?', 'datadogRum.setUser', () => { go(0); s.txt(foot, 'who?', .3); s.w(1.3); });
    s.step('An action of your own: the coupon was used. It appears in the visit exactly between the taps before and after it.', "datadogRum.addAction('coupon_used'", () => { go(1); s.txt(foot, 'what happened?', .3); s.w(1.3); });
    s.step('A timing marks a moment on this page: here the menu became visible. That is often more honest than any web vital.', "datadogRum.addTiming", () => { go(2); s.txt(foot, 'when was it ready?', .3); s.w(1.3); });
    s.step('A duration has a start and an end. Opening the payment form took 120 milliseconds.', 'DurationVital', () => { go(3); s.txt(foot, 'how long did it take?', .3); s.w(1.3); });
    s.step('You caught an error yourself? Then RUM does not see it. Report it, and say at which step it happened.', 'datadogRum.addError', () => { go(4); s.txt(foot, 'what went wrong?', .3); s.w(1.3); });
    s.step('And which switch was on? If only visitors with the new payment page see errors, you have found the cause.', 'datadogRum.addFeatureFlagEvaluation', () => { go(5); s.txt(tag, '@feature_flags.new_pay:true', .8); s.txt(foot, 'with which version of the page?', .3); s.w(1.4); });
  }
};

SC.stations = {
  h: 440, alt: 'One failed payment passes six stations, and the same number is written on each',
  build(s) {
    const N = [['browser', 'smartphone'], ['header', 'mail'], ['shop-api', 'server'], ['payments', 'coins'], ['log', 'file-text'], ['you', 'monitor']], Y = i => 34 + i * 62; s.wire(`M20 ${Y(0)}V${Y(5)}`, 'pipe'); const B = N.map(([t, i], k) => ({ i: s.icon(52, Y(k), i, 20), t: s.t(68, Y(k) + 5, t, 'nm sm', 'start') })), me = s.tok('!', 20, Y(0), 'err', 15); s.hide(me);
    s.box(142, 10, 252, 340, 'what it looks like here', null, 'pbox'); const L = Array.from({ length: 8 }, (_, i) => s.t(154, 66 + i * 27, '', 'mono', 'start')), id = s.t(154, 322, '', 'val', 'start'), idl = s.t(154, 302, '', 'lb', 'start'), foot = s.t(200, 420, '', 'big');
    const show = (k, rows, at = .1) => { if (k) s.mv(me, 20, Y(k), .6, at); s.pop(B[k].i, at + .5, 1.3); s.pop(B[k].t, at + .5, 1.08); L.forEach((o, i) => { s.fade(o, 0, .12, at); s.txt(o, rows[i] || '', at + .2); s.fade(o, 1, .2, at + .35 + i * .05); }); s.pop(id, at + .9, 1.1); };
    s.step('A payment fails. The browser notes the request: 502, after 1.8 seconds. And it has given it a number.', null, () => { s.show(me, .1); show(0, ['type:     resource', 'url:      /api/checkout', 'status:   502', 'duration: 1807 ms', 'session:  9ec89239-2ddb…', 'user:     u-4821']); s.txt(idl, 'trace id', .4); s.txt(id, '6048092022340071316', .5); s.txt(foot, 'station 1: a visit with a number', .4); s.w(1.6); });
    s.step('The number travels along in the header of the request, together with the session and the user.', null, () => { show(1, ['POST /api/checkout', 'x-datadog-trace-id: …', 'x-datadog-parent-id: …', 'x-datadog-origin: rum', 'traceparent: 00-0000…', 'baggage: session.id=…,', '         user.id=u-4821']); s.txt(foot, 'station 2: on the way', .4); s.w(1.6); });
    s.step('In the shop, dd-trace reads the header. It writes a span with the same number and passes it on.', null, () => { show(2, ['service:  shop-api', 'name:     express.request', 'resource: POST /api/checkout', 'duration: 1805 ms', 'error:    1', 'env: prod version: 1.8.2']); s.txt(foot, 'station 3: the shop waits', .4); s.w(1.5); });
    s.step('The payment service does the same. Here you see that nearly all of the time was spent in this place.', null, () => { show(3, ['service:  payments-api', 'name:     express.request', 'resource: POST /charge', 'duration: 1802 ms', 'error:    1']); s.txt(foot, 'station 4: here it hangs', .4); s.w(1.5); });
    s.step('The log line of the service has the number as well. Nobody typed it in: the library added it.', null, () => { show(4, ['"msg": "gateway timeout', '        after 1800 ms",', '"dd": {', '  "service": "payments-api",', '  "version": "1.8.2",', '  "env": "prod",', '  "trace_id": "6048…" }']); s.txt(foot, 'station 5: the reason, in words', .4); s.w(1.6); });
    s.step('Now you type this one number, and everything appears: the visit, both services and the sentence with the cause.', null, () => { show(5, ['trace_id:6048092022340071316', '', '→ 1 visit, user u-4821', '→ 2 services, 1.8 s', '→ 1 log: gateway timeout']); s.cls(me, 'done', .6); B.forEach((b, i) => s.pop(b.i, .8 + (5 - i) * .1, 1.3)); s.txt(foot, 'station 6: one number, whole story', .4); s.w(1.7); });
  }
};

SC.synthetics = {
  h: 420, alt: 'Robots in three cities test the checkout and find the failure before customers do',
  build(s) {
    const C = [['Mumbai', 70], ['Singapore', 200], ['Frankfurt', 330]].map(([t, x]) => ({ x, n: s.node(x, 48, 'bot', t, null, 'pbox', 112, 66), w: s.wire(`M${x} 81V110H200V140`) })), shop = s.node(200, 176, 'globe', 'chaicart.in', 'login, cart, pay', 'pbox', 150, 74), clock = s.t(392, 180, '', 'val', 'end');
    const st = Array.from({ length: 6 }, (_, i) => s.box(20 + i * 62, 240, 50, 30, ' ', null, 'pbox', { c: 1, r: 6 })), al = s.node(110, 318, 'bell', 'alarm', null, 'chip', 120, 62), ppl = s.node(290, 318, 'users', 'customers', 'still asleep', 'chip', 130, 62), foot = s.t(200, 402, '', 'big');
    const tap = (i, c, at) => { const p = C[i]; s.flow([[p.x, 84], [p.x, 110], [200, 110], [200, 146]], '', c, .22, at); };
    s.step('RUM only tells you something when people are there. At four in the morning nobody is. So robots go shopping.', null, () => { C.forEach((c, i) => s.pop(c.n, i * .15, 1.06)); s.txt(clock, '04:00', .2); s.txt(foot, 'a customer who never sleeps', .4); s.w(1); });
    s.step('Every five minutes they do what a customer does: open the page, fill the cart, go to pay. From three cities.', null, () => { [0, 1, 2].forEach(i => tap(i, 'done', .1 + i * .2)); s.cls(shop, 'pbox ok', .9); [0, 1, 2].forEach(i => { s.txt(st[i].t, '✓', .6 + i * .3); s.cls(st[i], 'donebox ok', .6 + i * .3); }); s.txt(clock, '04:15', 1); s.txt(foot, 'green, green, green', .6); s.w(1.7); });
    s.step('Now one city reports a failure. That may only be the line. The robot tries again straight away, and it works.', null, () => { s.cls(C[1].n, 'pbox warn', .1); tap(1, 'err', .1); s.cls(shop, 'pbox', .1); tap(1, 'done', .9); s.cls(C[1].n, 'pbox ok', 1.6); s.txt(st[3].t, '✓', 1.6); s.cls(st[3], 'donebox ok', 1.6); s.txt(clock, '04:20', .3); s.txt(foot, 'try again before you shout', .5); s.w(1.9); });
    s.step('Then all three fail, and trying again does not help. That is no accident any more. The alarm goes off.', null, () => { s.cls(C[1].n, 'pbox'); [0, 1, 2].forEach(i => { tap(i, 'err', .1 + i * .15); s.cls(C[i].n, 'pbox err', .9 + i * .1); }); s.cls(shop, 'pbox err', .8); [4, 5].forEach((i, k) => { s.txt(st[i].t, '✗', .9 + k * .3); s.cls(st[i], 'pbox err', .9 + k * .3); }); s.cls(al, 'chip err', 1.3); s.shake(al, 1.4); s.txt(clock, '04:30', .4); s.txt(foot, 'three places: this is real', .6); s.w(2); });
    s.step('At half past four somebody repairs it. When the first customers come at seven, everything works.', null, () => { s.cls(al, 'chip ok', .2); s.cls(shop, 'pbox ok', .3); C.forEach((c, i) => s.cls(c.n, 'pbox ok', .4 + i * .1)); s.txt(clock, '07:00', .3); s.txt(ppl.s, 'notice nothing', .5); s.cls(ppl, 'chip ok', .5); s.txt(foot, 'found before it hurt', .5); s.w(1.1); });
  }
};

SC['aws-map'] = {
  h: 560, alt: 'The shop on AWS with Datadog: where the Agent sits on EKS, Fargate and Lambda, and what comes through the integration',
  build(s) {
    const n = (x, y, i, t, u, c = 'pbox', w = 112, h = 68) => s.node(x, y, i, t, u, c, w, h); s.box(4, 88, 274, 366, 'your AWS account', null, 'lane');
    const u = n(62, 44, 'user', 'visitor', null, 'chip', 108), cf = n(196, 44, 'cloud', 'CloudFront', 'page from S3', 'pbox', 124), lb = n(76, 156, 'split', 'ALB', null, 'chip', 120, 62), rds = n(208, 156, 'database', 'RDS', null, 'chip', 120, 62), rows = [['EKS', 'Agent per node', 214], ['Fargate', 'Agent in the task', 272], ['Lambda', 'extension', 330]].map(([t, a, y]) => ({ b: s.box(14, y, 88, 46, t, null, 'pbox', { c: 1, r: 8 }), a: s.box(114, y, 152, 46, a, null, 'mbox', { c: 1, r: 8 }), w: s.wire(`M102 ${y + 23}H114`), o: s.wire(`M266 ${y + 23}H300`), y: y + 23 })), cw = s.box(14, 392, 252, 46, 'CloudWatch', 'numbers and logs of AWS', 'parkbox', { c: 1, r: 8 });
    const dd = s.box(300, 88, 96, 366, 'Datadog', null, 'pbox'), role = s.box(14, 466, 252, 38, 'role with external ID', null, 'chip', { c: 1, r: 8 }), wr = s.wire('M266 415H300'), wv = s.wire('M62 78V88'), wb = s.wire('M116 44H134'), wrum = s.wire('M84 78V84H348V88'), foot = s.t(200, 544, '', 'big'); s.over(wrum);
    s.step('The shop runs at Amazon. We look for three ways out: from the browser, from your programs, and from AWS itself.', null, () => { [cf, lb, rds].forEach((o, i) => s.pop(o, i * .15, 1.05)); s.pop(dd, .5, 1.03); s.txt(foot, 'three ways out', .3); s.w(1); });
    s.step('Way one: the browser. CloudFront delivers the page, and the RUM script sends directly to Datadog.', null, () => { s.cls(wb, 'on', .1); s.cls(cf, 'pbox on', .1); s.cls(wrum, 'on', .6); s.flow([[84, 78], [84, 84], [348, 84], [348, 110]], '', 'ready', .35, .6); s.cls(dd, 'pbox on', 1.7); s.txt(foot, 'visits: past everything, direct', .4); s.w(1.9); });
    s.step('Way two: your programs. On EKS one Agent runs on each machine. Fargate has no machine you could see, so it sits in the task.', null, () => { s.cls([wb, wrum], ''); s.cls(cf, 'pbox'); s.cls(dd, 'pbox'); [0, 1].forEach(i => { const r = rows[i]; s.cls(r.b, 'pbox on', .1 + i * .5); s.cls(r.w, 'on', .2 + i * .5); s.cls(r.a, 'mbox on', .4 + i * .5); s.cls(r.o, 'on', .5 + i * .5); s.pkt([200, r.y], [330, r.y], '', 'vio', .5, .6 + i * .5); }); s.txt(foot, 'per machine, or per task', .5); s.w(1.8); });
    s.step('With Lambda the small Agent is part of the function itself. It is called an extension.', null, () => { [0, 1].forEach(i => { const r = rows[i]; s.cls(r.b, 'pbox'); s.cls(r.a, 'mbox'); s.cls([r.w, r.o], ''); }); const r = rows[2]; s.cls(r.b, 'pbox on', .1); s.cls(r.w, 'on', .2); s.cls(r.a, 'mbox on', .3); s.cls(r.o, 'on', .5); s.pkt([200, r.y], [330, r.y], '', 'vio', .5, .6); s.txt(foot, 'inside the function', .5); s.w(1.3); });
    s.step('Way three: what belongs to AWS. Load balancer and database report to CloudWatch. Datadog collects it there.', null, () => { const r = rows[2]; s.cls(r.b, 'pbox'); s.cls(r.a, 'mbox'); s.cls([r.w, r.o], ''); s.cls([lb, rds], 'chip on', .1); s.cls(cw, 'parkbox warn', .4); s.cls(wr, 'on', .6); [0, .3].forEach(t => s.pkt([240, 415], [330, 415], '', 'hot', .5, .6 + t)); s.cls(role, 'chip on', .5); s.txt(foot, 'AWS services: the integration', .5); s.w(1.6); });
    s.step('All three carry the same tags. So a click leads from the visit to the pod, and from there to the database.', null, () => { s.cls([lb, rds, role], 'chip'); s.cls(wr, ''); s.cls(cw, 'parkbox ok', .1); rows.forEach((r, i) => s.cls(r.a, 'mbox ok', .1 + i * .1)); s.cls(dd, 'pbox ok', .5); s.pop(dd, .5, 1.03); s.txt(foot, 'three ways, one picture', .4); s.w(1.1); });
  }
};

SC['aws-role'] = {
  h: 420, alt: 'Datadog takes on a role in your account after showing the right external ID',
  build(s) {
    const dd = s.node(70, 90, 'monitor', 'Datadog', 'its AWS account', 'pbox', 126, 80), door = s.node(210, 90, 'shield-check', 'role', 'in your account', 'mbox', 120, 80), data = s.node(338, 90, 'database', 'CloudWatch', 'read only', 'parkbox', 112, 80), w1 = s.wire('M133 90H150'), w2 = s.wire('M270 90H282'), id = s.t(140, 34, '', 'val'), other = s.node(70, 210, 'user', 'someone else', 'also a customer', 'chip', 126, 78), w3 = s.wire('M133 200L170 130'), note = s.box(180, 176, 214, 92, 'the role says', null, 'pbox'), l1 = s.t(192, 224, 'who:  Datadog’s account', 'mono', 'start'), l2 = s.t(192, 246, 'only with ID: 7f3a…', 'mono', 'start'), foot = s.t(200, 402, '', 'big'), key = s.item('1 h', 210, 90, 'val', 44); s.hide([other, key, l1, l2, w3]); const acts = s.t(200, 330, '', 'mono');
    s.step('Datadog wants to read your AWS numbers. You could give it a key. But then you would have to look after that key for ever.', null, () => { s.pop(dd, .1, 1.05); s.cls(dd, 'pbox on', .1); s.txt(foot, 'no keys, please', .4); s.w(1); });
    s.step('Instead you create a role in your account. It says who may take it on: only Datadog’s own AWS account.', null, () => { s.cls(dd, 'pbox'); s.cls(door, 'mbox on', .1); s.show(l1, .3); s.pop(l1, .4, 1.05); s.txt(foot, 'a door with a name on it', .4); s.w(1); });
    s.step('But all of Datadog’s customers use that same account. So the role also asks for a secret word: the external ID.', null, () => { s.show(l2, .1); s.pop(l2, .3, 1.06); s.cls(note, 'pbox on', .2); s.txt(foot, 'name and password at the door', .4); s.w(1); });
    s.step('Datadog knocks and says the word. It fits, so AWS hands out a key that works only for a short time.', null, () => { s.cls(note, 'pbox'); s.cls(w1, 'on', .1); s.txt(id, 'ID 7f3a…', .2); s.pkt([133, 90], [170, 90], '', 'val', .5, .2); s.cls(door, 'mbox ok', .8); s.cls(w2, 'on', .9); s.pkt([270, 90], [310, 90], '', 'done', .4, 1); s.cls(data, 'parkbox ok', 1.3); s.txt(acts, 'cloudwatch:Get* · tag:GetResources · …', .9); s.txt(foot, 'come in, but only look', .8); s.w(1.6); });
    s.step('Someone else enters your account number at Datadog and hopes to see your data. He has another ID. The door stays shut.', null, () => { s.cls([w1, w2], ''); s.cls(door, 'mbox'); s.cls(data, 'parkbox'); s.txt(id, '', .1); s.show([other, w3], .1); s.cls(w3, 'bad', .5); s.pkt([133, 200], [170, 130], '', 'err', .6, .5); s.cls(door, 'mbox err', 1.1); s.shake(door, 1.1); s.txt(foot, 'wrong word: no entry', .8); s.w(1.6); });
  }
};

SC['aws-lanes'] = {
  h: 430, alt: 'Three lanes from CloudWatch to Datadog: asking, streaming, and the Forwarder for logs',
  build(s) {
    const cw = s.box(6, 20, 88, 322, 'AWS', null, 'pbox'), dd = s.box(306, 20, 88, 322, 'Datadog', null, 'pbox'), Y = [74, 172, 284], W = Y.map(y => s.wire(`M94 ${y}H306`)); const mid = [null, s.node(200, 172, 'route', 'Firehose', null, 'pbox', 112, 60), s.node(200, 284, 'zap', 'Forwarder', null, 'pbox', 112, 60)], T = [['metrics, asked', 'about 10 min'], ['metrics, streamed', '2 to 3 min'], ['logs, passed on', 'soon after']].map(([a, b], i) => ({ a: s.t(200, Y[i] - 40, a, 'nm sm'), b: s.t(200, i ? Y[i] + 48 : Y[i] + 30, '', 'val'), v: b })), foot = s.t(200, 412, '', 'big'), src = [['ALB', 74], ['RDS', 172], ['logs', 284]].map(([t, y]) => s.box(14, y - 18, 72, 36, t, null, y === 284 ? 'chan' : 'parkbox', { c: 1, r: 8 }));
    const lane = (i, c, at) => { s.cls(W[i], 'on', at); if (mid[i]) s.cls(mid[i], 'pbox on', at + .4); s.txt(T[i].b, T[i].v, at + .5); s.pop(T[i].b, at + .6, 1.08); }, off = i => { s.cls(W[i], ''); if (mid[i]) s.cls(mid[i], 'pbox'); };
    s.step('The role is set up, and Datadog may read. Now data can take three different ways. They differ in speed and in price.', null, () => { T.forEach((t, i) => s.pop(t.a, i * .15, 1.06)); s.txt(foot, 'three lanes', .3); s.w(1); });
    s.step('Lane one works without any effort: Datadog asks CloudWatch for new numbers every ten minutes.', null, () => { lane(0, 'hot', .1); s.pkt([306, 74], [94, 74], '?', 'val', .7, .2); s.pkt([94, 74], [320, 74], '7', 'hot', .8, .95); s.txt(foot, 'fine for a capacity graph', .5); s.w(1.9); });
    s.step('For an alarm that is late. With lane two, CloudWatch sends new numbers by itself, through a delivery service called Firehose.', null, () => { off(0); lane(1, 'hot', .1); [0, .3, .6].forEach(t => s.pkt([94, 172], [320, 172], '', 'hot', .9, .2 + t)); s.txt(foot, 'good enough for alarms', .5); s.w(2.1); });
    s.step('Lane three is for logs. A small Lambda function, the Forwarder, wakes up at every new file or line and sends it on.', null, () => { off(1); lane(2, 'ready', .1); [0, .3, .6].forEach(t => s.pkt([94, 284], [320, 284], 'log', 'ready', .9, .2 + t)); s.txt(foot, 'a messenger that wakes up by itself', .5); s.w(2.1); });
    s.step('Start with lane one. Add lane two when you want alarms on AWS numbers, and lane three for the logs you really read.', null, () => { off(2); src.forEach((o, i) => s.pop(o, i * .12, 1.06)); s.cls(dd, 'pbox ok', .4); s.txt(foot, 'one first, the others when needed', .3); s.w(1); });
  }
};

SC.lambda = {
  h: 410, alt: 'A Lambda function answers first, and afterwards the extension sends the data',
  build(s) {
    const env = s.box(6, 66, 270, 156, 'Lambda', null, 'lane'), fn = s.node(78, 154, 'zap', 'your code', null, 'pbox', 116, 76), ex = s.node(206, 154, 'inbox', 'extension', 'small Agent', 'mbox', 116, 76), usr = s.node(78, 32, 'user', 'visitor', null, 'chip', 116, 60), dd = s.node(338, 154, 'monitor', 'Datadog', null, 'pbox', 104, 76), w1 = s.over(s.wire('M78 62V116')), w2 = s.wire('M136 154H148'), w3 = s.wire('M264 154H286'); const X = t => 20 + t * 3, ax = s.wire('M14 312H392'), b = [s.bar(X(0), 262, 0, 18, 'hot'), s.bar(X(40), 262, 0, 18, 'run'), s.bar(X(90), 262, 0, 18, 'vio')], lb = [['waking up', 0], ['your code', 40], ['sending', 90]].map(([t, x], i) => s.hide(s.t(X(x), 302, t, 'lb', 'start'))), ans = s.over(s.wire(`M${X(88)} 244V322`, 'ok')), al = s.t(X(88), 340, 'answer', 'nm sm'), foot = s.t(200, 394, '', 'big'); s.hide([ans, al]);
    s.step('A Lambda function has no machine of its own that you could put an Agent on. AWS starts it when somebody calls.', null, () => { s.cls(usr, 'chip on', .1); s.cls(w1, 'on', .2); s.pkt([78, 58], [78, 130], 'call', 'val', .6, .2); s.txt(foot, 'no machine, no Agent?', .4); s.w(1.1); });
    s.step('So the Agent comes along as a layer. At the first start both have to wake up. That costs a little extra time.', null, () => { s.cls([fn], 'pbox warn', .1); s.cls(ex, 'mbox on', .1); s.show(lb[0], .1); s.wd(b[0], 112, .9, .1); s.txt(foot, 'first start: a little slower', .4); s.w(1.2); });
    s.step('Your code runs. The library writes down spans and numbers, and only hands them next door. That takes hardly any time.', null, () => { s.cls(fn, 'pbox on', .1); s.cls(w2, 'on', .1); s.show(lb[1], .1); s.wd(b[1], 142, 1, .1); [0, .3, .6].forEach((t, i) => s.pkt([130, 154], [175, 154], '', ['vio', 'hot', 'ready'][i], .35, .2 + t)); s.txt(foot, 'hand over, carry on', .4); s.w(1.3); });
    s.step('The answer goes to the visitor. For her, the call is finished here.', null, () => { s.cls(w2, ''); s.pkt([78, 116], [78, 40], 'ok', 'done', .6, .1); s.cls(usr, 'chip ok', .7); s.show([ans, al], .5); s.pop(al, .6, 1.1); s.cls(fn, 'pbox ok', .6); s.txt(foot, 'she waits no longer than this', .5); s.w(1.2); });
    s.step('Only now does the extension send its things to Datadog. AWS counts this time as running time, but nobody waits for it.', null, () => { s.cls(w1, ''); s.show(lb[2], .1); s.wd(b[2], 90, .9, .1); s.cls(w3, 'on', .1); [0, .3].forEach(t => s.pkt([250, 154], [320, 154], '', 'vio', .5, .2 + t)); s.cls(dd, 'pbox on', .6); s.txt(foot, 'send after the answer', .4); s.w(1.3); });
  }
};

/* Still diagrams for the second round */
DG['dd-sdks'] = { h: 292, alt: 'Which package for which app',
  draw(s) {
    s.t(8, 20, 'what do you have?', 'lb', 'start'); s.t(392, 20, 'what do you install?', 'lb', 'end'); [['globe', 'any website', 'browser-rum', 'pbox on'], ['atom', 'React, Next.js, Vue', '+ its plug-in', 'chan'], ['smartphone', 'phone app', 'mobile RUM', 'chan'], ['server', 'Node, Java, Python, Go', 'APM library', 'mbox'], ['zap', 'Lambda', 'layer + extension', 'mbox']].forEach(([i, a, b, c], k) => { const y = 50 + k * 46; s.icon(22, y, i, 22); s.t(42, y + 5, a, 'nm sm', 'start'); s.arrow(`M208 ${y}H230`); s.box(236, y - 18, 156, 36, b, null, c, { c: 1, r: 8 }); }); s.t(200, 284, 'one library per place, the same tags in all', 'nm sm');
  } };
DG['rum-api'] = { h: 256, alt: 'What RUM records by itself and what you add',
  draw(s) {
    s.box(6, 8, 188, 208, 'RUM does this', null, 'pbox'); s.box(206, 8, 188, 208, 'only you know this', null, 'pbox on'); ['pages and taps', 'requests', 'uncaught errors', 'web vitals', 'clicks in anger'].forEach((t, i) => { s.icon(26, 58 + i * 31, 'circle-check', 18); s.t(42, 63 + i * 31, t, 'nm sm', 'start'); }); ['who, on which plan', 'coupon was used', 'menu is visible', 'an error you handled', 'which flag was on'].forEach((t, i) => { s.icon(226, 58 + i * 31, 'message-square', 18); s.t(242, 63 + i * 31, t, 'nm sm', 'start'); }); s.t(200, 246, 'your own words make visits searchable', 'nm sm');
  } };
DG.stations = { h: 250, alt: 'One trace id connects browser, services and logs',
  draw(s) {
    s.box(100, 96, 200, 46, 'trace id', '6048092022340071316', 'pbox on', { c: 1 }); [['visit', 'RUM', 60, 34, 'chan'], ['spans', 'APM', 200, 34, 'mbox'], ['log lines', 'Logs', 340, 34, 'chan'], ['machine', 'by host tag', 110, 200, 'parkbox'], ['release', 'by version tag', 290, 200, 'parkbox']].forEach(([a, b, x, y, c]) => { s.box(x - 54, y - 24, 108, 48, a, b, c, { c: 1 }); s.wire(y < 90 ? `M${x} ${y + 24}V96`.replace(/^M60 58V96$/, 'M60 58L110 96').replace(/^M340 58V96$/, 'M340 58L290 96') : `M${x} ${y - 24}L${x < 200 ? 150 : 250} 142`); }); s.t(200, 244, 'the id connects upwards, the tags downwards', 'nm sm');
  } };
DG.synthetics = { h: 256, alt: 'Robots and real visitors compared',
  draw(s) {
    [['robots: Synthetics', ['also at night', 'always the same path', 'before the release too', 'finds outages'], 8, 'pbox on', 'bot'], ['people: RUM', ['only with visitors', 'every possible path', 'old phones, bad lines', 'shows real suffering'], 206, 'chan', 'users']].forEach(([t, L, x, c, ic]) => { s.box(x, 8, 186, 208, t, null, c); L.forEach((l, i) => { s.icon(x + 20, 62 + i * 38, 'circle-check', 18); s.t(x + 34, 67 + i * 38, l, 'sm', 'start'); }); }); s.t(200, 246, 'you need both: neither replaces the other', 'nm sm');
  } };
DG['aws-map'] = { h: 262, alt: 'Where the Agent sits depending on where the code runs',
  draw(s) {
    [['EC2, EKS', 'you see the machine', 'Agent per machine', 'boxes'], ['Fargate', 'you see the task', 'Agent per task', 'box'], ['Lambda', 'you see the function', 'as an extension', 'zap'], ['ALB, RDS, S3', 'only the service', 'no Agent: integration', 'database']].forEach(([a, b, c, i], n) => { const y = 8 + n * 56; s.box(8, y, 178, 48, null, null, 'pbox'); s.icon(30, y + 24, i, 22); s.t(50, y + 21, a, 'nm sm', 'start'); s.t(50, y + 38, b, 'lb', 'start'); s.arrow(`M190 ${y + 24}H208`); s.box(214, y, 178, 48, c, null, n === 3 ? 'parkbox' : 'mbox', { c: 1 }); }); s.t(200, 252, 'the Agent goes as far down as you may go', 'nm sm');
  } };
DG['aws-role'] = { h: 230, alt: 'The two halves of the role',
  draw(s) {
    s.box(6, 8, 188, 176, 'who may come in?', null, 'mbox'); s.box(206, 8, 188, 176, 'what may they do?', null, 'parkbox'); s.icon(100, 66, 'shield-check', 30); s.icon(300, 66, 'search', 30); s.t(100, 112, 'Datadog’s AWS account', 'nm sm'); s.t(100, 136, 'and only with your', 'nm sm'); s.t(100, 156, 'external ID', 'nm sm'); s.t(300, 112, 'read metrics and tags', 'nm sm'); s.t(300, 136, 'list resources', 'nm sm'); s.t(300, 156, 'change nothing', 'nm sm'); s.t(200, 218, 'trust policy on the left, permissions on the right', 'nm sm');
  } };
DG['aws-lanes'] = { h: 230, alt: 'How late data from AWS arrives',
  draw(s) {
    [['asked', 190, '10 min', 'warn', 'hot'], ['streamed', 56, '2–3 min', 'warn', 'hot'], ['your Agent', 14, 'seconds', 'on', 'run']].forEach(([t, w, v, , c], i) => { const y = 34 + i * 52; s.t(94, y + 14, t, 'nm sm', 'end'); s.bar(104, y, w, 22, c); s.t(114 + w, y + 16, v, 'val', 'start'); }); s.t(200, 204, 'how old is the number that you are looking at?', 'nm sm');
  } };
DG.lambda = { h: 216, alt: 'Layer, extension and function inside one environment',
  draw(s) {
    s.box(6, 8, 388, 154, 'your Lambda function', null, 'lane'); [['your code', 'unchanged', 'pbox', 18], ['library', 'takes notes', 'chan', 144], ['extension', 'sends later', 'mbox on', 270]].forEach(([a, b, c, x]) => s.box(x, 60, 112, 70, a, b, c, { c: 1 })); s.arrow('M131 95H141'); s.arrow('M257 95H267'); s.t(200, 196, 'both extras come as layers, without changing your code', 'nm sm');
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
