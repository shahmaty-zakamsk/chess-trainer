// ============================================================
// БАЗА ДЕБЮТОВ — «Шахматы в Закамске»
// ============================================================
// Здесь хранятся все PGN-студии.
// - OPENINGS_WHITE — дебюты, где ты играешь БЕЛЫМИ
// - OPENINGS_BLACK — дебюты, где ты играешь ЧЁРНЫМИ
//
// Чтобы добавить новую студию:
//   1. Открой https://lichess.org/api/study/XXXXX.pgn
//   2. Скопируй весь текст и вставь в нужный блок (между ` и `)
//   3. Сохрани файл
// ============================================================

const OPENINGS_WHITE = `
[Event "Лондон: выход слона на f5 план белый суслик"]
[ChapterName "выход слона на f5 план белый суслик"]
[ChapterURL "https://lichess.org/study/nKQdcDgl/l3Mc2rfG"]

1. d4 d5 2. Bf4 Bf5 { как только видим слона f5 играем с4 } 3. c4! e6 4. Nc3! Nf6 5. e3 Nc6 6. a3! Bd6 7. Bg5! Be7 8. Bxf6! Bxf6 9. g4 Bg6 10. cxd5! exd5 11. Bg2! Ne7 12. h4 h6 13. Rh3 { идея g5 } 13... c6 14. g5 *

[Event "Лондон: выход слона на b4"]
[ChapterName "выход слона на b4"]
[ChapterURL "https://lichess.org/study/nKQdcDgl/byCbR827"]

1. d4 d5 2. Bf4 Nf6 3. e3 Bf5 4. c4 e6 5. Nc3 Bb4 6. Ne2 dxc4 7. a3 Ba5 8. Ng3 b5 9. Nxf5 exf5 10. g4 { инициатива у белых } *

[Event "Лондон: слон с8"]
[ChapterName "слон с8"]
[ChapterURL "https://lichess.org/study/nKQdcDgl/O3JhJe4b"]

1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. c3 Be7 5. Nf3 *

[Event "Лондон: выход слона на b4 при слоне с8"]
[ChapterName "выход слона на b4 при слоне с8"]
[ChapterURL "https://lichess.org/study/nKQdcDgl/3Vspo6xx"]

1. d4 d5 2. Bf4 Nf6 3. e3 Nc6 { при коне на с6 играем с4 } 4. c4 e6 5. Nc3 Bb4 6. Nf3 Ne4 7. Qc2 O-O 8. Bd3 f5 *

[Event "Лондон: снегири на ветках"]
[ChapterName "снегири на ветках"]
[ChapterURL "https://lichess.org/study/nKQdcDgl/lDgMVsD0"]

1. d4 d5 2. Bf4 Nf6 3. e3 Bf5 4. c4 e6 5. Nc3 c6 6. Qb3! Qb6? 7. c5! Qxb3 8. axb3 Nbd7 9. b4 { идея провести b5 } 9... Be7 (9... Nh5 10. Bc7 { неуловимый джо } 10... Rc8 11. Be5 f6 12. Bd6 Bxd6 13. cxd6 a6 14. Be2 { или h3 с идеей g4 }) 10. b5 O-O 11. Nf3 Nh5 (11... Ne4 12. bxc6 bxc6 13. Ba6!) 12. Ne5! { у белых инициатива } *

[Event "Лондон ферзь б6: Основной вариант Ферзь b2..a2 с3"]
[ChapterName "Основной вариант Ферзь b2..a2 с3"]
[ChapterURL "https://lichess.org/study/RQldXV5u/qLC7nsC6"]

1. d4 d5 2. Bf4 c5 3. e3 Nc6 4. Nf3 Nf6 5. Nbd2 { позиция 2 пешки + 3 коня } 5... Qb6 6. dxc5! Qxb2 7. Rb1 Qxa2? (7... Qc3 8. Bb5! e6 9. O-O Bxc5 (9... Be7 10. Be5 Qxc5) 10. Be5 Qa5 11. c4! { инициатива у белых }) 8. Bb5! a6 (8... e6 9. Nb3! Qa3 10. Qd4) 9. Ra1 Qb2 10. c4! dxc4 11. Bxc6+ bxc6 12. O-O Qb5 13. Rc1 { инициатива на стороне белых } *

[Event "Лондон ферзь б6: ферзь с5"]
[ChapterName "ферзь с5"]
[ChapterURL "https://lichess.org/study/RQldXV5u/N1lpxS02"]

1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. Nf3 Nc6 5. Nbd2 Qb6 6. dxc5 Qxc5 7. a3 Bg4 8. c4 e5 (8... e6 9. b4 Qb6 10. c5 Qd8 11. Bb5 a6 12. Bxc6+ bxc6 13. Qa4 { конь d4, у белых инициатива }) 9. Bg5 e4 10. b4 Qd6 11. cxd5 Qxd5 12. Bxf6 gxf6 13. Bc4 Qf5 { вынужденный ход для защиты пешки е4 } 14. h3 exf3 15. hxg4 fxg2 16. Rg1 Qe5 17. Rc1 { у белых инициатива } *

[Event "Лондон ферзь б6: выход белопольного слона черных"]
[ChapterName "выход белопольного слона черных"]
[ChapterURL "https://lichess.org/study/RQldXV5u/6eiXcziv"]

1. d4 d5 2. Bf4 c5 3. e3 Nc6 4. Nf3 Nf6 5. Nbd2 Bf5 6. dxc5! e6 7. b4 Nxb4 8. Bb5+ Nc6 9. Nd4 Rc8 10. N2b3 Ne4 *
`;

const OPENINGS_BLACK = `
[Event "староиндийская защита за черных. Вариант черной королевы: вариант черной короле"]
[ChapterName "вариант черной короле"]
[ChapterURL "https://lichess.org/study/UAQ69AFE/z4Rzaqmb"]

1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 Nbd7 7. O-O e5 8. Be3 (8. d5 a5 9. Be3 Nc5 10. Nd2 Ne8 11. a3 f5) 8... Qe7 9. Qc2 exd4 10. Nxd4 Re8 11. f3 c6 { идея d5 } 12. Rad1 a6 *

[Event "староиндийская защита за черных. Вариант черной королевы: план b6 против лондона"]
[ChapterName "план b6 против лондона"]
[ChapterURL "https://lichess.org/study/UAQ69AFE/hVpffkGl"]

1. d4 Nf6 2. Bf4 b6 3. e3 Bb7 4. Nf3 e6 5. Bd3 h6 6. h3 (6. c4 Nh5 7. Bg3 Nxg3 8. hxg3 d6 { черные приступают к расстановке альбатрос (а6, g6, c } 9. Nc3 Nd7 10. Qc2 Qe7 11. O-O-O g6 12. Kb1 Bg7 13. Nh4 a6) 6... d6 7. c4 (7. O-O g5 8. Bh2 g4) 7... Nbd7 8. Nc3 a6 9. O-O g5 10. Bh2 g4 11. hxg4 Nxg4 12. Bg3 Rg8 { идея конь e3 } *

[Event "староиндийская защита за черных. Вариант черной королевы: основные варианты и идеи + лаврик"]
[ChapterName "основные варианты и идеи + лаврик"]
[ChapterURL "https://lichess.org/study/UAQ69AFE/Gozcc8C8"]

1. d4 Nf6 2. c4 d6 3. Nc3 (3. Nf3 g6 4. Nc3 Bg7 5. e4 O-O 6. Be2 e5 7. d5 { борьба за поля b4, c5, идея f5 } 7... a5 8. O-O Nbd7 9. h3 Nc5 10. Qc2 Ne8 11. Be3 f5) (3. Bf4 { наша партия } 3... b6 4. Nc3 Bb7 5. Nf3 h6 6. h3 e6 7. e3 Nbd7 8. Bd3 a6 9. Qc2 g5 10. Bh2 g4 11. hxg4 Nxg4 12. Bg3 Rg8 13. O-O-O Nxe3 14. fxe3 Rxg3 15. Be4 c6 16. Kb1 Qe7 17. d5 O-O-O 18. Qf2 Rg8 19. Nd4 Ne5 20. dxe6 Ng4 21. Qxf7) 3... e5 4. dxe5 dxe5 5. Qxd8+ Kxd8 6. b3 c6 7. Nf3 Nbd7 8. Bb2 Kc7 *

[Event "e4 - kc6. Улучшенная скандинавка(защита нимцовича): примерная партия"]
[ChapterName "примерная партия"]
[ChapterURL "https://lichess.org/study/6gFn4CNX/yaJGoRQc"]

1. e4 Nc6 2. d4 d5 3. e5 Bf5 4. c3 e6 5. f4 h5 6. Bb5 Qd7 7. Ne2 a6 8. Ba4 Nh6 9. Ng3 Bg4 10. Qd3 h4 11. Ne2 Bf5 12. Qe3 Ng4 13. Qd2 h3 14. g3 Be4 15. O-O b5 16. Bc2 Ne7 17. Bxe4 dxe4 18. Na3 Nf5 19. Nc2 Qd5 20. Qe1 e3 *

[Event "e4 - kc6. Улучшенная скандинавка(защита нимцовича): первая партия"]
[ChapterName "первая партия"]
[ChapterURL "https://lichess.org/study/6gFn4CNX/QTTCzeb9"]

1. e4 Nc6 2. d4 d5 3. e5 Bf5 4. c3 e6 5. Bb5 Qd7 6. Ne2 a6 7. Ba4 f6 8. f4 h5 9. Be3 Nh6 10. Nd2 Ng4 11. Bg1 b5 12. Bc2 Nh6 13. Bxf5 Nxf5 14. Qc2 Rb8 15. a3 a5 16. b4 a4 17. Ng3 Nce7 18. Nxf5 Nxf5 19. Qd3 h4 20. Nf1 Rg8 21. Ne3 g5 22. Ng4 Be7 23. exf6 Bd6 24. Ne5 Bxe5 25. fxe5 *

[Event "e4 - kc6. Улучшенная скандинавка(защита нимцовича): конь ф3"]
[ChapterName "конь ф3"]
[ChapterURL "https://lichess.org/study/6gFn4CNX/3cfEG3za"]

1. e4 Nc6 2. Nf3 d5 3. exd5 Qxd5 4. Nc3 Qd6 5. d4 Nf6 6. Nb5 Qd8 7. d5 (7. c4 a6 8. Nc3 e6 9. Be2 Bd6 10. O-O O-O 11. Bg5 e5 12. d5 Ne7 13. Bxf6 gxf6 { идея король h8 }) 7... Nb4 8. c4 Na6! 9. Be2 e6 10. O-O exd5 11. cxd5 Be7 12. Bc4 O-O 13. h3 (13. Re1 Nb4 14. Bg5 Bg4) 13... Nxd5 14. Bxd5 c6 15. Nc3 cxd5 *

[Event "e4 - kc6. Улучшенная скандинавка(защита нимцовича): е5 сf5"]
[ChapterName "е5 сf5"]
[ChapterURL "https://lichess.org/study/6gFn4CNX/6jQ5s8Ec"]

1. e4 Nc6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. c3 f6 6. Bd3 Nge7 7. O-O fxe5 8. Nxe5 Nxe5 9. dxe5 Qd7 10. Bf4 Bxd3 11. Qxd3 Nf5 12. Bg3 a5 13. f4 Nxg3 14. hxg3 Bc5+ 15. Kh1 *

[Event "e4 - kc6. Улучшенная скандинавка(защита нимцовича): f2 f4"]
[ChapterName "f2 f4"]
[ChapterURL "https://lichess.org/study/6gFn4CNX/hxcrIv77"]

1. e4 Nc6 2. d4 d5 3. e5 Bf5 4. c3 e6 5. f4 h5 6. Nf3 Nh6 7. Bd3 Bxd3 8. Qxd3 Qd7 9. O-O Ne7 10. Be3 Nef5 11. Nbd2 Ng4 12. Bf2 h4 13. h3 Nxf2 14. Rxf2 14... Be7 15. Rff1 O-O-O 16. Rfb1 Rdg8 17. c4 g5 18. fxg5 Bxg5 19. cxd5 Qxd5 20. Kh2 Bf4+ 21. Kg1 Bxd2 22. Rd1 Be3+ 23. Kh2 Rxg2+ 24. Kxg2 Rg8+ 25. Kh2 Qxf3 26. Qf1 Bf4# *

[Event "e4 - kc6. Улучшенная скандинавка(защита нимцовича): e f , f g"]
[ChapterName "e f , f g"]
[ChapterURL "https://lichess.org/study/6gFn4CNX/UiHgYGrB"]

1. e4 Nc6 2. d4 d5 3. e5 Bf5 4. Bb5 e6 5. Nf3 Ne7 6. O-O a6 7. Bd3 f6 8. exf6 gxf6 9. c3 Qd7 10. Bxf5 Nxf5 11. Re1 O-O-O 12. a4 e5!! 13. dxe5 fxe5 14. Nxe5 Nxe5 15. Rxe5 Bd6! 16. Re1 Rhg8 17. Nd2 Nh4 18. g3 Qh3 19. Nf3 Qg2# *
`;