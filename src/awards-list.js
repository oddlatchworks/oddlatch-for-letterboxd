// Films that won major awards. Do not edit by hand: tools/awards.py writes this list every week.
// The first lines name each award's categories, with * for a top prize. After that comes one line per
// film, with its IMDb number and the categories it won. Sources: data/awards-sources.md.
var OddlatchAwards = `
oscars *Best Picture|Best Director, Comedy Picture|Best Director, Dramatic Picture|Best Unique and Artistic Picture|Honorary Foreign Language Film Award|Best Assistant Director|Best Dance Direction|Best Director|Best Actor|Best Actress|Best Supporting Actor|Best Supporting Actress|Best Casting|Best Adapted Screenplay|Best Original Screenplay|Best Story|Best Animated Feature|Best Animated Short|Best Cinematography|Best Cinematography, Black and White|Best Cinematography, Color|Best Costume Design|Best Costume Design, Black and White|Best Costume Design, Color|Best Documentary Feature|Best Documentary Short|Best Film Editing|Best International Feature|Best Live Action Short|Best Makeup and Hairstyling|Best Original Score|Best Original Song|Best Production Design|Best Production Design, Black and White|Best Production Design, Color|Best Short Subject, Color|Best Short Subject, Comedy|Best Short Subject, Novelty|Best Short Subject, One-reel|Best Short Subject, Two-reel|Best Song Score or Adaptation|Best Sound|Best Sound Editing|Best Visual Effects|Honorary Award|Special Achievement Award
globes *Best Picture|*Best Picture, Drama|*Best Picture, Musical or Comedy|Best Documentary Film|Best English-Language Foreign Film|Best Film Promoting International Understanding|Best Non-English Language Film|Best Director|Best Actor|Best Actor, Drama|Best Actor, Musical or Comedy|New Star of the Year, Actor|Best Actress|Best Actress, Drama|Best Actress, Musical or Comedy|New Star of the Year, Actress|Best Supporting Actor|Best Supporting Actress|Best Screenplay|Best Animated Feature|Best Cinematography|Best Cinematography, Black and White|Best Cinematography, Color|Best Original Score|Best Original Song|Best Outdoor Drama|Cinematic and Box Office Achievement|Juvenile Performance|New Star of the Year|Samuel Goldwyn Award|Special Achievement Award
critics *Best Picture|Best Family Film|Best Foreign Language Film|Best Popular Film|Best Art Direction|Best Director|Best Actor|Best Actor in a Comedy|Best Actor in an Action Movie|Best Actress|Best Actress in a Comedy|Best Actress in an Action Movie|Best Supporting Actor|Best Supporting Actress|Best Acting Ensemble|Best Adapted Screenplay|Best Original Screenplay|Best Screenplay|Best Action Movie|Best Animated Feature|Best Cinematography|Best Comedy|Best Costume Design|Best Digital Acting Performance|Best Documentary|Best Editing|Best Hair and Makeup|Best Inanimate Object|Best Production Design|Best Sci-Fi/Horror Movie|Best Score|Best Song|Best Sound|Best Stunt Design|Best Visual Effects|Best Young Performer|Breakout Artist of the Year|Breakthrough Performer
bafta *Best Film|Best Animated Film|Best Children's & Family Film|Best Factual Film|Best Fictional Film|Best Film Not in the English Language|Best Short Factual Film|Best Short Film|Best Specialised Film|Lloyds Bank People's Vote for the Most Popular Film|Most Promising Newcomer to Film|Most Promising Newcomer to Leading Film Roles|Orange Film of the Year|Outstanding British Film|Best British Art Direction|Best British Art Direction, Black and White|Best British Art Direction, Colour|Best Direction|Outstanding Debut by a British Writer, Director or Producer|Best Actor|Best British Actor|Best Foreign Actor|Best Actress|Best British Actress|Best Foreign Actress|Best Supporting Actor|Best Supporting Actress|Best Casting|Best Adapted Screenplay|Best British Screenplay|Best Original Screenplay|Best Screenplay|Best British Cinematography, Black and White|Best British Cinematography, Colour|Best British Costume Design, Black and White|Best British Costume Design, Colour|Best Cinematography|Best Costume Design|Best Documentary|Best Editing|Best Makeup and Hair|Best Original Music|Best Original Song|Best Production Design|Best Short Animation|Best Sound|Best Special Visual Effects|John Grierson Award|Outstanding British Contribution to Cinema|Robert Flaherty Award|Special Award|United Nations Award
cannes *Palme d'Or|*Grand Prix (top prize)|Best Adventure and Crime Film|Best Dramatic Film|Best Lyrical Film|Best Psychological and Love Film|Best Short Film|Best Social Film|Film Authors' Association Prize|Prize for Best Filmed Coverage|Short Film Best Animation|Short Film Best Fiction Film|Short Film Best Fictional Film|Short Film Best Film on Art|Short Film Documentary Prize|Short Film First Jury Prize|Short Film Grand Prix|Short Film Grand Prix (Fiction)|Short Film Grand Prix (Newsreel)|Short Film Grand Prix (Scientific Film)|Short Film Grand Prix du Jury|Short Film International Peace Prize|Short Film Jury Prize|Short Film Jury Prize for Animation|Short Film Jury Prize for Fiction|Short Film Palme d'Or|Short Film Prize for Colour|Short Film Prize for Entertainment Film|Short Film Prize for Factual Film|Short Film Prize for Filmed Coverage|Short Film Prize for Nature Film|Short Film Prize for Poetic Fantasy|Short Film Prize for Puppet Film|Short Film Second Jury Prize|Short Film Second Prize|Short Film Special Jury Prize|Short Film Special Jury Prize (Scientific or Teaching Film)|Short Film Special Prize|Short Film Technical Grand Prize|Short Film Technical Prize|Short Film Third Prize|Un Certain Regard Best First Film|Special Palme d'Or|Grand Prix|Grand Prix Spécial du Jury|Best Art Direction|Best Director|Un Certain Regard Best Director|Best Actor|Un Certain Regard Best Actor|Best Actress|Un Certain Regard Best Actress|Best Supporting Actor|Best Supporting Actress|Un Certain Regard Ensemble Prize|Best Screenplay|Un Certain Regard Best Screenplay|20th Anniversary Prize|25th Anniversary Prize|35th Anniversary Prize|40th Anniversary Prize|45th Anniversary Prize|55th Anniversary Prize|60th Anniversary Prize|75th Anniversary Prize|Best Acting Award|Best Animation Design|Best Artistic Contribution|Best Cinematic Transposition|Best Cinematography|Best Colour|Best Comedy|Best Documentary|Best Evocation of a Revolutionary Epic|Best First Work|Best Human Document|Best Music|Best Musical Comedy|Best Poetic Humour|Caméra d'Or|Contemporary Cinema Prize|Gary Cooper Award|Grand Prize of the Jury|International Awards|International Committee for the Diffusion of Arts and Letters Prize|International Jury Prize|International Peace Prize|International Prize|Jury Prize|Prix du Président du Jury Un Certain Regard|Prix du Regard Original|Prix du Regard vers l'Avenir|Prize for Best Editing|Prize for Best Subject|Special Award|Special Jury Prize|Special Prize|Technical Prize|Un Certain Regard Best Performance|Un Certain Regard Coup de Cœur Prize|Un Certain Regard Freedom Prize|Un Certain Regard Jury Prize|Un Certain Regard Knockout Prize|Un Certain Regard New Voice Prize|Un Certain Regard Poetry of Cinema Prize|Un Certain Regard Premier Regard Prize|Un Certain Regard Prix de l'intimité|Un Certain Regard Prize|Un Certain Regard Prize of Courage|Un Certain Regard Prize of Hope|Un Certain Regard Prize of Originality|Un Certain Regard Promising Future Prize|Un Certain Regard Special Jury Prize|Un Certain Regard Special Prize|Un Certain Regard Youth Prize|Un Certain Talent Prize|Young Cinema Award
actor *Best Cast|Best Actor|Best Actress|Best Supporting Actor|Best Supporting Actress|Best Stunt Ensemble
razzies *Worst Picture|Worst Picture of the Decade|Worst Written Film Grossing Over $100 Million|Worst Director|Worst Actor|Worst Actress|Worst Supporting Actor|Worst Supporting Actress|Worst Screen Couple / Screen Ensemble|Worst Screen Ensemble|Worst Screenplay|Barry L. Bumstead Award|Governor's Award for Distinguished Under-Achievement in Choreography|Most Flatulent Teen-Targeted Movie|Recipient|The Razzie Nominee So Rotten You Loved It|Worst "Comedy" of Our First 25 Years|Worst "Drama" of Our First 25 Years|Worst "Musical" of Our First 25 Years|Worst Excuse for Family Entertainment|Worst Excuse for a Horror Movie|Worst Excuse for an Actual Movie|Worst Eye-Gouging Misuse of 3-D|Worst Musical Score|Worst New Star|Worst Original Song|Worst Prequel or Sequel|Worst Prequel, Remake, Rip-off or Sequel|Worst Reckless Disregard for Human Life and Public Property|Worst Remake or Rip-off|Worst Remake or Sequel|Worst Remake, Rip-off or Sequel|Worst Screen Combo|Worst Screen Couple|Worst Visual Effects
tt0017822 oscars:32
tt0018037 oscars:44
tt0018379 oscars:2,9,13
tt0018455 oscars:3,9,18
tt0018515 oscars:1
tt0018526 oscars:15
tt0018578 oscars:0,43
tt0018773 oscars:44
tt0019071 oscars:8
tt0019257 oscars:13
tt0019429 oscars:9
tt0019451 oscars:32
tt0019553 oscars:8
tt0019574 oscars:18
tt0019722 oscars:32
tt0019729 oscars:0
tt0019788 oscars:9
tt0019823 oscars:8
tt0019824 oscars:7
tt0020018 oscars:8
tt0020594 oscars:18
tt0020629 oscars:0,7
tt0020686 oscars:13,41
tt0020815 oscars:15
tt0020827 oscars:9
tt0021025 oscars:32
tt0021148 oscars:9
tt0021635 oscars:7,13
tt0021730 oscars:8,15
tt0021746 oscars:0,13,32
tt0021885 oscars:8
tt0022386 oscars:9
tt0022397 oscars:7
tt0022458 oscars:18
tt0022500 oscars:32
tt0022835 oscars:8
tt0022879 oscars:18,41
tt0022899 oscars:17
tt0022958 oscars:0
tt0023251 oscars:36
tt0023305 oscars:15
tt0023458 oscars:18
tt0023711 oscars:37
tt0023876 oscars:0,7,32
tt0023990 oscars:26
tt0024231 oscars:37
tt0024264 oscars:13
tt0024353 oscars:9
tt0024473 oscars:8
tt0024580 oscars:36
tt0024660 oscars:17
tt0024777 oscars:37
tt0024986 oscars:37
tt0024991 oscars:18
tt0025019 oscars:36
tt0025164 oscars:31
tt0025316 oscars:0,7,8,9,13
tt0025464 oscars:15
tt0025493 oscars:32
tt0025601 oscars:40,41
tt0025948 oscars:5
tt0026144 oscars:6
tt0026261 oscars:9
tt0026264 oscars:32
tt0026373 oscars:6
tt0026421 oscars:31
tt0026497 oscars:36
tt0026529 oscars:7,8,13,40
tt0026643 oscars:5
tt0026714 oscars:18,26
tt0026752 oscars:0
tt0026768 oscars:41
tt0026970 oscars:15
tt0027100 oscars:17
tt0027126 oscars:17
tt0027300 oscars:11,18,26,40
tt0027385 oscars:38
tt0027438 oscars:5
tt0027459 oscars:10
tt0027468 oscars:17
tt0027532 oscars:32
tt0027657 oscars:44
tt0027678 oscars:35
tt0027698 oscars:0,6,9
tt0027996 oscars:7
tt0028146 oscars:39
tt0028216 oscars:41
tt0028313 oscars:8,13,15
tt0028333 oscars:31
tt0028597 oscars:7
tt0028691 oscars:8
tt0028757 oscars:6
tt0028944 oscars:9,18
tt0029030 oscars:41
tt0029047 oscars:5,11
tt0029146 oscars:0,10,13
tt0029162 oscars:26,32
tt0029339 oscars:17
tt0029347 oscars:40
tt0029385 oscars:35
tt0029443 oscars:38
tt0029583 oscars:44
tt0029606 oscars:15,44
tt0029684 oscars:39
tt0029742 oscars:31
tt0029843 oscars:26,30,32
tt0029852 oscars:40
tt0029912 oscars:31
tt0029942 oscars:8,15
tt0030018 oscars:41
tt0030046 oscars:39
tt0030128 oscars:17
tt0030202 oscars:18
tt0030287 oscars:9,11
tt0030317 oscars:10
tt0030637 oscars:13
tt0030775 oscars:44
tt0030817 oscars:44
tt0030855 oscars:38
tt0030993 oscars:0,7
tt0031128 oscars:38
tt0031381 oscars:0,7,9,11,13,20,26,32,44
tt0031385 oscars:8
tt0031679 oscars:15
tt0031835 oscars:43
tt0031953 oscars:39
tt0031971 oscars:10,40
tt0032071 oscars:17
tt0032080 cannes:0
tt0032124 oscars:41
tt0032138 oscars:30,31
tt0032145 oscars:19
tt0032220 oscars:15
tt0032455 oscars:44
tt0032551 oscars:7,11
tt0032554 oscars:14
tt0032671 oscars:9
tt0032794 oscars:17
tt0032850 oscars:26
tt0032904 oscars:8,13
tt0032910 oscars:30,31
tt0032943 oscars:33
tt0032960 oscars:38
tt0032976 oscars:0,19
tt0033110 oscars:41
tt0033138 oscars:39
tt0033152 oscars:20,34,43
tt0033167 oscars:40
tt0033253 oscars:10
tt0033405 oscars:20
tt0033407 oscars:34
tt0033466 oscars:25
tt0033467 oscars:14
tt0033532 oscars:30
tt0033563 oscars:40 cannes:66
tt0033627 oscars:15
tt0033677 oscars:11
tt0033712 oscars:13,15
tt0033729 oscars:0,7,10,19,33
tt0033741 oscars:43
tt0033774 oscars:10
tt0033803 oscars:31
tt0033824 oscars:17
tt0033866 oscars:39
tt0033969 oscars:38
tt0034167 oscars:8,26
tt0034248 oscars:9
tt0034272 oscars:41
tt0034492 globes:30
tt0034498 oscars:24
tt0034511 oscars:39
tt0034522 oscars:20
tt0034583 oscars:0,7,13
tt0034862 oscars:31
tt0034891 oscars:44
tt0034951 oscars:24
tt0035085 oscars:24
tt0035093 oscars:0,7,9,11,13,19
tt0035103 oscars:34
tt0035140 oscars:30
tt0035209 oscars:24
tt0035211 oscars:26
tt0035244 oscars:43
tt0035366 oscars:38
tt0035423 globes:24
tt0035431 oscars:33
tt0035567 oscars:14
tt0035575 oscars:8,40,41
tt0035616 oscars:26
tt0035634 oscars:38
tt0035763 oscars:43
tt0035790 oscars:25
tt0035794 oscars:17
tt0035796 oscars:24
tt0035896 oscars:11 globes:16,17
tt0035981 oscars:39
tt0035982 oscars:31
tt0036022 oscars:15
tt0036172 oscars:10
tt0036261 oscars:20,34
tt0036277 oscars:14
tt0036377 oscars:9,19,30,33 globes:0,7,12
tt0036430 oscars:40
tt0036431 oscars:41
tt0036515 oscars:8 globes:8
tt0036547 oscars:17
tt0036606 bafta:11
tt0036723 oscars:40
tt0036823 oscars:24
tt0036840 oscars:34
tt0036855 oscars:9,33 globes:12
tt0036868 oscars:0,7,8,10,13,26,30,44 globes:0,30 bafta:0
tt0036872 oscars:0,7,8,10,13,15,31 globes:0,7,16
tt0036910 oscars:44
tt0036914 cannes:1
tt0036939 oscars:39
tt0037008 oscars:19
tt0037054 cannes:1,69
tt0037090 oscars:17
tt0037096 globes:17
tt0037120 oscars:11,26
tt0037135 oscars:11
tt0037280 oscars:30
tt0037366 oscars:43
tt0037426 cannes:1,55
tt0037463 oscars:38
tt0037465 oscars:14,20,26,34,41 globes:8
tt0037468 oscars:25
tt0037514 oscars:40
tt0037536 oscars:41 globes:12
tt0037537 cannes:72
tt0037547 oscars:33
tt0037558 cannes:1
tt0037589 cannes:8
tt0037783 oscars:25
tt0037792 oscars:44 globes:5
tt0037795 oscars:15
tt0037865 oscars:20
tt0037871 globes:5 cannes:1,86
tt0037884 oscars:0,7,8,13 globes:0,7,8 cannes:1,48
tt0037899 oscars:14
tt0037906 globes:16
tt0037913 oscars:9
tt0037980 oscars:15
tt0037981 globes:20
tt0037988 oscars:19 globes:17
tt0038011 oscars:17
tt0038043 cannes:1
tt0038109 oscars:30
tt0038114 oscars:38
tt0038115 oscars:39
tt0038116 oscars:31
tt0038190 oscars:10
tt0038192 oscars:24
tt0038260 oscars:43
tt0038303 oscars:19,33
tt0038334 cannes:46,85
tt0038363 oscars:43
tt0038379 oscars:39
tt0038515 oscars:38
tt0038574 oscars:19,33
tt0038589 oscars:31
tt0038650 globes:7
tt0038661 oscars:40,41
tt0038666 cannes:70
tt0038718 cannes:66
tt0038760 cannes:1
tt0038873 oscars:11 globes:16,17
tt0038890 cannes:1
tt0038913 oscars:44
tt0038919 oscars:25
tt0038924 oscars:14
tt0038948 globes:12
tt0038969 oscars:31,44
tt0039004 cannes:1,50,76
tt0039040 oscars:9
tt0039088 cannes:17
tt0039111 oscars:20,34 globes:8
tt0039116 cannes:77
tt0039155 cannes:5
tt0039169 oscars:14
tt0039188 oscars:44
tt0039190 oscars:41
tt0039192 oscars:20,34 globes:20
tt0039204 oscars:26
tt0039251 oscars:17
tt0039267 oscars:39
tt0039286 cannes:7
tt0039335 oscars:8,30 globes:8
tt0039370 oscars:9
tt0039384 oscars:25
tt0039416 oscars:0,7,11 globes:0,7,17,27
tt0039432 oscars:38
tt0039437 oscars:43
tt0039536 globes:11
tt0039566 globes:23
tt0039615 cannes:2
tt0039628 oscars:10,13,15 globes:16,18
tt0039632 oscars:4
tt0039634 oscars:40
tt0039636 globes:12
tt0039648 oscars:38
tt0039677 bafta:13
tt0039892 globes:15
tt0039923 oscars:17
tt0040004 bafta:38
tt0040076 oscars:23
tt0040137 oscars:27 cannes:46,50
tt0040285 oscars:24
tt0040308 oscars:40
tt0040338 bafta:13
tt0040416 oscars:0,8,22,33 globes:4,8 bafta:0
tt0040458 globes:17
tt0040491 oscars:20,23,44
tt0040495 oscars:9 globes:0,12
tt0040506 oscars:11
tt0040522 oscars:4 globes:6 bafta:0
tt0040550 bafta:38
tt0040636 oscars:19,26
tt0040679 oscars:31
tt0040705 oscars:43
tt0040715 cannes:76
tt0040725 oscars:30,34 globes:23
tt0040763 oscars:39 cannes:9
tt0040765 oscars:15,44 globes:5,18,27 bafta:51
tt0040767 oscars:24
tt0040806 oscars:41
tt0040893 oscars:25
tt0040897 oscars:7,10,13 globes:0,7,16
tt0040930 oscars:39
tt0041094 globes:22
tt0041113 oscars:0,8,11 globes:0,7,8,15,17
tt0041130 oscars:38
tt0041163 oscars:14,19 globes:16,18
tt0041239 oscars:26 globes:21
tt0041240 oscars:25
tt0041283 oscars:24 bafta:38
tt0041380 oscars:17
tt0041445 globes:5,11
tt0041452 oscars:9,22,30,33 globes:12
tt0041487 cannes:48
tt0041509 globes:23
tt0041513 bafta:51
tt0041587 oscars:7,13
tt0041592 oscars:17
tt0041594 oscars:34
tt0041600 cannes:55
tt0041650 oscars:43
tt0041687 oscars:31
tt0041710 cannes:45
tt0041716 oscars:40
tt0041838 oscars:23,34
tt0041859 cannes:69
tt0041866 oscars:20
tt0041891 oscars:25
tt0041928 oscars:15
tt0041959 oscars:19 bafta:13 cannes:1
tt0041996 oscars:10,41
tt0042192 oscars:0,7,10,13,22,41 globes:18 bafta:0 cannes:50,95
tt0042200 oscars:40
tt0042265 bafta:13
tt0042276 oscars:9 globes:14
tt0042286 globes:5
tt0042310 oscars:31
tt0042367 oscars:8 globes:9,21
tt0042393 oscars:43
tt0042518 oscars:38
tt0042546 oscars:11 globes:17
tt0042592 oscars:39 bafta:38
tt0042621 cannes:76
tt0042646 oscars:20,26 globes:22
tt0042650 oscars:24
tt0042742 globes:16
tt0042765 cannes:45
tt0042804 cannes:46
tt0042832 oscars:15
tt0042876 oscars:27
tt0042890 bafta:50
tt0042906 bafta:0
tt0042947 globes:23
tt0042949 oscars:15
tt0043014 oscars:14,30,33 globes:1,7,13,23
tt0043030 globes:11
tt0043044 globes:10
tt0043050 oscars:24
tt0043135 oscars:25
tt0043265 oscars:8
tt0043278 oscars:0,14,20,23,34,40 globes:2
tt0043334 oscars:25
tt0043350 globes:13
tt0043361 globes:18
tt0043362 cannes:48,55
tt0043386 bafta:24
tt0043436 bafta:51
tt0043456 globes:5
tt0043458 globes:7,9,11,21
tt0043465 cannes:50
tt0043567 cannes:1
tt0043580 cannes:69
tt0043581 oscars:17 bafta:50
tt0043599 oscars:41
tt0043606 cannes:55
tt0043633 oscars:31
tt0043652 cannes:76
tt0043686 oscars:27 bafta:0
tt0043794 cannes:4
tt0043809 cannes:1
tt0043839 oscars:39
tt0043882 globes:10
tt0043924 oscars:7,13,19,22,26,30 globes:1
tt0043949 globes:16,22
tt0044009 oscars:24
tt0044081 oscars:9,10,11,33 globes:17 bafta:23
tt0044103 cannes:94
tt0044112 globes:15
tt0044138 globes:14
tt0044157 oscars:17
tt0044192 bafta:51
tt0044207 oscars:43
tt0044218 oscars:38
tt0044314 globes:18
tt0044366 globes:5
tt0044391 oscars:11,13,19,22,33
tt0044446 oscars:41 bafta:0,13,20
tt0044497 bafta:51
tt0044509 oscars:9 globes:13 cannes:83
tt0044518 cannes:16
tt0044572 cannes:1
tt0044602 cannes:46
tt0044672 oscars:0,15 globes:1,7,22
tt0044706 oscars:8,26,30,31 globes:9,17,21,23
tt0044829 oscars:14 bafta:13
tt0044836 oscars:38
tt0044837 oscars:30 bafta:10
tt0044867 cannes:83
tt0044896 globes:27
tt0044926 oscars:23,34 globes:15
tt0044937 globes:11
tt0044940 globes:16
tt0044955 globes:30
tt0044958 oscars:25
tt0044977 cannes:95
tt0045031 globes:30
tt0045039 oscars:43
tt0045061 oscars:7,20
tt0045100 bafta:50 cannes:10
tt0045152 globes:10
tt0045200 cannes:12
tt0045251 cannes:1
tt0045283 globes:6 cannes:83
tt0045296 oscars:10 bafta:21 cannes:48
tt0045314 oscars:39
tt0045333 oscars:40 globes:2,14
tt0045471 globes:9
tt0045485 oscars:25
tt0045525 cannes:87
tt0045545 oscars:39
tt0045554 cannes:83
tt0045591 oscars:31
tt0045592 oscars:40 globes:14
tt0045595 cannes:83
tt0045646 bafta:38
tt0045693 cannes:87
tt0045782 globes:15
tt0045793 oscars:0,7,10,11,13,19,26,41 globes:7,16
tt0045808 globes:6 bafta:13
tt0045827 globes:11
tt0045920 globes:15
tt0045935 oscars:23,27 cannes:1
tt0045937 oscars:17
tt0045943 oscars:33 bafta:20,21
tt0045958 globes:11
tt0046000 oscars:30 globes:18 bafta:24 cannes:83
tt0046003 globes:5
tt0046006 oscars:44
tt0046008 oscars:24 globes:30 cannes:87
tt0046035 globes:11
tt0046085 globes:17
tt0046087 globes:15
tt0046094 globes:10
tt0046154 oscars:38
tt0046194 cannes:31
tt0046222 globes:3
tt0046233 cannes:83
tt0046247 oscars:23,34 globes:1
tt0046250 oscars:9,15,22 globes:13 bafta:23
tt0046268 bafta:0 cannes:1
tt0046303 oscars:20
tt0046333 globes:11
tt0046359 oscars:8
tt0046373 bafta:38 cannes:87
tt0046435 oscars:14
tt0046442 oscars:17 cannes:27
tt0046464 bafta:10
tt0046498 cannes:87
tt0046534 oscars:43
tt0046539 globes:6
tt0046672 oscars:34,43
tt0046754 oscars:10 globes:16
tt0046797 cannes:65
tt0046806 oscars:43
tt0046807 globes:22
tt0046808 oscars:15 globes:5
tt0046828 globes:2,11
tt0046831 cannes:87
tt0046846 bafta:10,29
tt0046871 cannes:95
tt0046874 oscars:9,13 globes:13
tt0046881 cannes:87
tt0046915 bafta:23,24,51
tt0046921 bafta:20
tt0046949 globes:15
tt0046994 globes:11
tt0047021 cannes:46
tt0047030 oscars:41
tt0047073 globes:15
tt0047086 oscars:30 globes:15,17
tt0047094 bafta:13
tt0047172 cannes:87
tt0047243 cannes:95
tt0047281 globes:6
tt0047296 oscars:0,7,8,11,14,19,26,33 globes:1,7,9,21 bafta:21
tt0047349 globes:15
tt0047351 cannes:87
tt0047437 oscars:22 globes:18
tt0047444 oscars:27
tt0047472 oscars:40 globes:11
tt0047494 globes:11
tt0047522 globes:10,14
tt0047528 oscars:27
tt0047578 oscars:38
tt0047580 oscars:20,31
tt0047585 oscars:25
tt0047587 oscars:39 bafta:50
tt0047642 oscars:24 bafta:38
tt0047672 oscars:17
tt0047849 cannes:65
tt0047887 bafta:1 cannes:25
tt0047889 globes:15
tt0048021 cannes:46
tt0048028 oscars:11 globes:1,30 cannes:3
tt0048049 oscars:39
tt0048140 globes:2,14
tt0048157 oscars:24
tt0048171 globes:11
tt0048191 oscars:22 globes:11 cannes:65
tt0048210 oscars:14
tt0048255 globes:6
tt0048281 bafta:23,29
tt0048316 oscars:23,30,31 globes:5
tt0048317 oscars:15
tt0048324 cannes:11
tt0048356 oscars:0,7,8,13 globes:9 bafta:21,24 cannes:0
tt0048369 oscars:25
tt0048380 oscars:10
tt0048445 oscars:40,41
tt0048452 globes:6
tt0048455 cannes:46
tt0048473 cannes:75
tt0048491 oscars:26,34 globes:7
tt0048523 cannes:94
tt0048545 globes:15
tt0048561 cannes:4
tt0048563 oscars:9,19,33 globes:13,17 bafta:24
tt0048605 globes:10
tt0048641 cannes:78
tt0048649 oscars:17
tt0048657 globes:6
tt0048677 oscars:38
tt0048712 bafta:10
tt0048728 oscars:20
tt0048748 globes:16
tt0048750 globes:15
tt0048788 globes:15
tt0048806 globes:25
tt0048947 oscars:9 globes:13
tt0048960 oscars:0,13,20,26,30 globes:1,10
tt0048973 globes:7,15 bafta:10
tt0048977 globes:17
tt0048980 oscars:14 bafta:50 cannes:25
tt0049000 oscars:39 bafta:50
tt0049030 oscars:15
tt0049102 oscars:38
tt0049150 cannes:48
tt0049170 globes:15
tt0049233 globes:11 cannes:0
tt0049258 bafta:1
tt0049259 bafta:0,21
tt0049261 oscars:7 globes:15
tt0049263 globes:15
tt0049408 oscars:8,23,34,40,41 globes:2,14
tt0049419 globes:6
tt0049456 oscars:10 globes:9
tt0049470 oscars:31
tt0049471 bafta:29
tt0049510 oscars:17
tt0049518 oscars:24 cannes:0
tt0049531 cannes:95
tt0049653 globes:16
tt0049665 bafta:13
tt0049674 globes:4 bafta:0,13,20
tt0049703 bafta:51
tt0049730 globes:11
tt0049777 oscars:22
tt0049778 oscars:19,33
tt0049783 cannes:94
tt0049821 globes:6
tt0049829 globes:11
tt0049833 oscars:43
tt0049871 bafta:20,23
tt0049885 oscars:25
tt0049902 cannes:46
tt0049928 globes:6
tt0049934 globes:6
tt0049966 oscars:11
tt0050083 bafta:21
tt0050109 oscars:24
tt0050171 globes:5
tt0050179 globes:6
tt0050194 oscars:17
tt0050212 oscars:0,7,8,13,18,26,40 globes:1,7,9 bafta:0,13,20,29
tt0050214 bafta:10
tt0050255 cannes:14
tt0050306 oscars:14
tt0050322 globes:29
tt0050346 globes:6
tt0050356 oscars:43
tt0050403 bafta:38
tt0050435 cannes:55
tt0050483 globes:5 bafta:51
tt0050534 bafta:50
tt0050569 oscars:31
tt0050585 cannes:95
tt0050591 globes:6
tt0050631 oscars:21 globes:2,14
tt0050634 cannes:0
tt0050706 oscars:27 cannes:95
tt0050783 oscars:27 cannes:50
tt0050800 bafta:38
tt0050815 globes:10
tt0050839 globes:15
tt0050933 oscars:10,11,32,41 globes:11,16
tt0050948 cannes:25
tt0050976 cannes:95
tt0050986 globes:6
tt0050997 bafta:24
tt0051015 bafta:23
tt0051077 oscars:9 globes:13
tt0051090 globes:6
tt0051141 globes:15
tt0051187 oscars:28
tt0051201 globes:17
tt0051204 globes:4
tt0051339 oscars:25
tt0051383 globes:2,14
tt0051411 oscars:10 globes:16
tt0051525 oscars:14,19 globes:1 bafta:21,51
tt0051658 oscars:0,7,13,20,21,26,31,32,40 globes:2,7,17
tt0051666 globes:15
tt0051677 oscars:28
tt0051758 oscars:9 globes:13
tt0051770 globes:11
tt0051776 globes:5
tt0051802 bafta:38
tt0051816 bafta:20
tt0051825 oscars:17
tt0051878 cannes:48
tt0051911 globes:15
tt0051915 globes:10
tt0051963 globes:6
tt0051983 cannes:87
tt0051994 globes:4
tt0052017 cannes:46,50
tt0052027 oscars:30
tt0052033 bafta:10,23,29
tt0052059 globes:15
tt0052078 cannes:71
tt0052097 globes:27
tt0052127 bafta:49
tt0052182 oscars:8,11 globes:9
tt0052225 oscars:41
tt0052250 globes:6
tt0052291 globes:11
tt0052296 globes:11
tt0052302 globes:11
tt0052389 oscars:24
tt0052400 globes:6
tt0052427 oscars:43
tt0052583 bafta:24
tt0052600 bafta:0
tt0052618 oscars:0,7,8,10,20,23,26,30,34,41,43 globes:1,7,16,30 bafta:0
tt0052654 globes:6
tt0052673 globes:9
tt0052700 cannes:48
tt0052711 globes:11
tt0052713 globes:11
tt0052722 globes:15
tt0052738 oscars:11,19,33 globes:5
tt0052809 globes:15
tt0052840 globes:15
tt0052852 oscars:25 bafta:38
tt0052854 cannes:88
tt0052855 oscars:28 cannes:35
tt0052890 bafta:7
tt0052893 bafta:51
tt0052896 oscars:31
tt0052911 bafta:20,29
tt0052918 globes:17
tt0052957 globes:6 cannes:88
tt0053080 oscars:17
tt0053131 globes:30 bafta:23
tt0053137 globes:23 bafta:51
tt0053146 oscars:27 globes:6 cannes:0
tt0053172 oscars:14
tt0053182 oscars:40 globes:2
tt0053192 globes:11
tt0053198 cannes:46
tt0053221 globes:15
tt0053226 oscars:9,13 globes:29 bafta:0,13,24 cannes:50
tt0053242 bafta:13
tt0053245 globes:15
tt0053268 oscars:24
tt0053291 oscars:22 globes:2,10,14 bafta:21
tt0053306 cannes:95
tt0053318 globes:13
tt0053320 globes:11
tt0053361 bafta:10
tt0053425 bafta:1
tt0053580 oscars:41 globes:23
tt0053602 bafta:29
tt0053604 oscars:0,7,14,26,33 globes:2,10,14 bafta:0,21,24
tt0053619 cannes:88
tt0053622 oscars:9
tt0053641 globes:11
tt0053674 globes:6
tt0053685 cannes:22
tt0053714 oscars:24
tt0053753 oscars:28
tt0053762 globes:11
tt0053779 oscars:22 cannes:0
tt0053793 oscars:8,11,13 globes:9
tt0053804 oscars:30 globes:16
tt0053810 oscars:22
tt0053841 globes:15
tt0053866 oscars:25
tt0053889 globes:5
tt0053925 globes:11
tt0053946 globes:30
tt0053976 oscars:27 globes:6
tt0054091 cannes:50
tt0054100 oscars:17
tt0054195 oscars:44 globes:15
tt0054198 oscars:31 globes:29 cannes:50
tt0054199 cannes:46
tt0054215 globes:17
tt0054269 bafta:11,13,23
tt0054270 bafta:49
tt0054324 oscars:40 globes:2
tt0054326 oscars:19 globes:7
tt0054331 oscars:10,20,23,34 globes:1
tt0054353 globes:30
tt0054354 globes:13
tt0054367 globes:15
tt0054387 oscars:43
tt0054403 globes:4 bafta:20
tt0054426 cannes:0
tt0054429 bafta:1 cannes:22
tt0054452 globes:6
tt0054483 globes:15
tt0054678 globes:6
tt0054698 oscars:30,31
tt0054749 oscars:9 globes:6 bafta:24 cannes:50
tt0054759 globes:11
tt0054790 bafta:29
tt0054847 globes:30
tt0054854 oscars:17
tt0054936 cannes:48
tt0054953 oscars:43 globes:1,23
tt0054993 oscars:24
tt0054997 oscars:19,33 bafta:0,21
tt0055031 oscars:8,13 globes:7,9
tt0055124 globes:2,5,14
tt0055146 globes:29
tt0055153 cannes:95
tt0055234 bafta:20
tt0055254 bafta:1
tt0055312 globes:10,15
tt0055333 oscars:25
tt0055353 cannes:81
tt0055420 oscars:28
tt0055471 oscars:14 globes:11
tt0055489 globes:13
tt0055499 oscars:27
tt0055506 globes:15 bafta:11,13,23,29 cannes:48,50
tt0055514 bafta:7
tt0055539 globes:15,24
tt0055601 cannes:0
tt0055614 oscars:0,7,10,11,20,23,26,34,40,41 globes:2,11,16,17
tt0055646 globes:6
tt0055796 globes:11
tt0055798 bafta:21
tt0055801 oscars:24
tt0055892 globes:11
tt0055895 oscars:31
tt0055910 oscars:27 globes:29
tt0055913 oscars:14 globes:6,10 bafta:21 cannes:71
tt0055928 globes:15
tt0055943 oscars:25
tt0055950 cannes:68
tt0056048 globes:14
tt0056058 cannes:95
tt0056066 oscars:28 bafta:7
tt0056075 oscars:17
tt0056085 oscars:14,26,41
tt0056172 oscars:0,7,20,26,30,34,41 globes:1,7,11,16,22 bafta:0,13,20,29
tt0056193 globes:15
tt0056194 bafta:11
tt0056196 cannes:48,50
tt0056197 oscars:19,43 globes:21
tt0056218 globes:17
tt0056241 oscars:9,11 globes:15 bafta:24
tt0056262 oscars:40 globes:2
tt0056300 oscars:28 bafta:7 cannes:25
tt0056322 cannes:0
tt0056397 bafta:51
tt0056541 oscars:10 globes:13
tt0056575 globes:2
tt0056592 oscars:8,13,33 globes:5,9,23 cannes:81
tt0056687 oscars:22
tt0056700 oscars:23
tt0056736 cannes:95
tt0056801 oscars:22,27
tt0056825 oscars:33 globes:7,11
tt0056841 bafta:1
tt0056844 cannes:95
tt0056869 globes:15
tt0056907 globes:1,16
tt0056918 globes:11
tt0056920 oscars:25
tt0056923 bafta:23
tt0056937 oscars:20,23,34,43
tt0056965 oscars:17 bafta:1
tt0056995 globes:10
tt0057012 bafta:0,13,15,51
tt0057076 bafta:33
tt0057091 cannes:0
tt0057163 oscars:9,10,19 bafta:24
tt0057171 oscars:27 globes:29 bafta:21
tt0057187 oscars:40 globes:14
tt0057193 oscars:42
tt0057239 globes:13 bafta:23
tt0057251 oscars:8 globes:5,9
tt0057327 bafta:38
tt0057344 globes:6
tt0057388 cannes:73
tt0057394 cannes:48
tt0057400 oscars:31
tt0057426 globes:15
tt0057459 oscars:24
tt0057490 bafta:11,20,32
tt0057532 cannes:50
tt0057578 bafta:23 cannes:48
tt0057590 oscars:0,7,13,30 globes:2,4,11 bafta:0,13,29
tt0057634 oscars:11 globes:17
tt0057812 oscars:44
tt0057831 oscars:11,19,33
tt0057877 oscars:13 globes:1,9 bafta:16,33,35
tt0057922 oscars:28
tt0057952 globes:24
tt0058085 globes:23
tt0058092 oscars:14
tt0058142 globes:4
tt0058150 oscars:42
tt0058166 globes:15 bafta:20
tt0058189 cannes:35
tt0058213 globes:17
tt0058241 globes:15
tt0058260 bafta:7
tt0058262 bafta:21
tt0058279 cannes:95
tt0058331 oscars:9,26,30,31,43 globes:14 bafta:11
tt0058335 globes:6,29
tt0058364 oscars:24
tt0058385 oscars:0,7,8,20,23,34,40,41 globes:2,7,10 bafta:0
tt0058398 globes:11
tt0058404 oscars:22
tt0058410 oscars:25
tt0058429 cannes:50
tt0058439 cannes:46
tt0058450 cannes:1
tt0058472 oscars:17
tt0058500 globes:13 bafta:24,29,32,34 cannes:50
tt0058541 globes:6,11
tt0058557 bafta:20
tt0058564 cannes:48
tt0058576 globes:16
tt0058625 cannes:95
tt0058672 oscars:10
tt0058708 globes:11
tt0058863 cannes:55
tt0058946 bafta:51
tt0059012 cannes:57
tt0059017 oscars:8 globes:10 bafta:21
tt0059043 globes:13 cannes:48,50
tt0059084 oscars:9,14,22 globes:4 bafta:15,20,23,29
tt0059113 oscars:13,20,23,30,34 globes:1,7,9,18,23
tt0059122 oscars:17
tt0059145 oscars:24
tt0059229 globes:6
tt0059243 oscars:42
tt0059274 bafta:32 cannes:55
tt0059309 bafta:24
tt0059314 globes:11,17
tt0059319 bafta:13,16,33
tt0059335 cannes:22
tt0059362 cannes:1
tt0059383 bafta:51
tt0059515 bafta:38
tt0059527 oscars:27
tt0059559 cannes:25,39
tt0059573 oscars:11 globes:15
tt0059575 bafta:21
tt0059613 oscars:28
tt0059616 cannes:95
tt0059634 cannes:74
tt0059674 oscars:31
tt0059712 oscars:19,33
tt0059725 cannes:16,38
tt0059742 oscars:0,7,26,40,41 globes:2,14
tt0059749 globes:16 bafta:13,15,20,32
tt0059797 bafta:35
tt0059798 oscars:10
tt0059800 oscars:43
tt0059814 oscars:25
tt0059817 bafta:38,51
tt0059838 cannes:46
tt0059894 oscars:24 bafta:7,51
tt0059927 globes:24
tt0059956 bafta:24
tt0060086 globes:4 bafta:11 cannes:95
tt0060121 bafta:33
tt0060176 cannes:1
tt0060177 bafta:16
tt0060182 oscars:30,31
tt0060287 globes:15
tt0060397 oscars:34,43
tt0060424 oscars:10
tt0060426 bafta:11
tt0060438 oscars:40
tt0060453 globes:14
tt0060472 oscars:26,41,42
tt0060491 globes:17,23
tt0060503 oscars:17
tt0060625 cannes:46
tt0060648 bafta:34
tt0060662 globes:24
tt0060665 oscars:0,7,8,13,20,23 globes:1,7,9,18 bafta:0,13,14,20,29,33,35
tt0060714 bafta:29,39 cannes:50
tt0060802 oscars:27
tt0060809 globes:11
tt0060921 globes:2,10
tt0060934 globes:16
tt0061042 cannes:48
tt0061138 oscars:14,27 globes:6,13 bafta:24 cannes:1
tt0061180 globes:13 bafta:23,32
tt0061184 oscars:9,11,19,22,33 bafta:0,20,23
tt0061192 oscars:28
tt0061204 bafta:35
tt0061205 oscars:25
tt0061320 cannes:55
tt0061328 cannes:44
tt0061418 oscars:11,18 bafta:11
tt0061421 oscars:17
tt0061439 oscars:21,32,40 globes:10,23,24
tt0061512 oscars:10
tt0061578 oscars:42
tt0061584 oscars:31,43 globes:16
tt0061620 cannes:50
tt0061722 oscars:7 globes:2,7,11,14,15 bafta:0,11,17,31,39
tt0061735 oscars:9,14 bafta:19,22,51
tt0061796 bafta:11
tt0061811 oscars:0,8,13,26,41 globes:1,9,18 bafta:21,51
tt0061841 cannes:55
tt0062131 oscars:28
tt0062184 oscars:25
tt0062244 oscars:24
tt0062271 cannes:1
tt0062277 cannes:44
tt0062278 cannes:16,39
tt0062362 oscars:30 globes:17
tt0062452 globes:6
tt0062622 oscars:43 bafta:36,43,45
tt0062746 bafta:25
tt0062765 oscars:26
tt0062792 bafta:26
tt0062794 oscars:8 globes:18
tt0062990 globes:4
tt0062994 oscars:9 globes:14
tt0063141 cannes:50
tt0063160 oscars:24
tt0063227 oscars:9,13,30 globes:1,9 bafta:22,41
tt0063385 oscars:0,7,32,40,41,44 globes:2,10
tt0063417 bafta:44
tt0063442 oscars:44
tt0063462 oscars:14
tt0063483 globes:7,13
tt0063506 bafta:8
tt0063514 oscars:28
tt0063518 oscars:18,21 globes:4,11,15 bafta:37
tt0063522 oscars:11 globes:17
tt0063599 globes:23
tt0063642 globes:16
tt0063654 oscars:10
tt0063688 oscars:31 globes:24
tt0063729 bafta:26
tt0063791 cannes:46
tt0063794 oscars:27 globes:6
tt0063804 oscars:25
tt0063819 oscars:17
tt0063850 cannes:1
tt0064030 oscars:21 globes:1,7,13,18
tt0064043 oscars:24
tt0064115 oscars:14,18,30,31 globes:23 bafta:0,17,19,22,31,36,39,41,45
tt0064117 oscars:11 globes:17
tt0064200 oscars:25
tt0064253 bafta:19
tt0064256 cannes:46
tt0064276 cannes:74
tt0064381 globes:15
tt0064382 globes:10
tt0064418 oscars:32,40,41
tt0064504 oscars:17
tt0064513 bafta:19
tt0064541 bafta:11,25
tt0064623 oscars:28 cannes:22
tt0064639 oscars:43
tt0064651 globes:14
tt0064665 oscars:0,7,13 globes:11 bafta:0,11,17,19,31,39
tt0064754 globes:4 bafta:25,36,37,43,45,51
tt0064791 globes:6
tt0064840 oscars:9 globes:24 bafta:22,26
tt0064847 bafta:38
tt0064952 globes:2
tt0065079 bafta:19,22
tt0065088 oscars:10 globes:16 bafta:26
tt0065126 oscars:8 globes:9
tt0065234 oscars:26,27 globes:6 bafta:41 cannes:48,88
tt0065261 cannes:44
tt0065377 oscars:11 globes:17
tt0065593 oscars:21
tt0065611 globes:24
tt0065636 globes:14,15
tt0065662 cannes:48
tt0065724 globes:17
tt0065777 oscars:27 bafta:51
tt0065797 globes:11
tt0065838 cannes:74
tt0065889 oscars:27 cannes:44
tt0065894 oscars:25
tt0065901 oscars:17
tt0065974 cannes:46
tt0065976 oscars:40
tt0066011 oscars:30 globes:1,7,13,18,23
tt0066016 oscars:31
tt0066026 oscars:13 globes:2 bafta:51 cannes:1
tt0066035 cannes:88
tt0066075 cannes:50
tt0066206 oscars:0,7,8,14,26,32,41 globes:9
tt0066294 oscars:28
tt0066319 oscars:10,18 globes:16
tt0066344 globes:10
tt0066374 globes:6
tt0066415 cannes:88
tt0066473 oscars:43
tt0066549 bafta:37,43
tt0066579 oscars:9 globes:4
tt0066580 oscars:24
tt0066817 oscars:43
tt0066858 globes:14,15
tt0066892 globes:17
tt0066919 cannes:1
tt0066959 oscars:17
tt0067093 oscars:18,40,41 globes:2,10
tt0067116 oscars:0,7,8,13,26 globes:1,7,9 bafta:19,39
tt0067144 bafta:11,25,26,31 cannes:1
tt0067197 oscars:24 bafta:38
tt0067217 oscars:14 globes:18 bafta:31
tt0067276 cannes:88
tt0067277 cannes:44
tt0067309 oscars:9 globes:13
tt0067314 globes:24
tt0067328 oscars:10,11 globes:16 bafta:25,26,31
tt0067372 bafta:37
tt0067445 bafta:36,37,43,45 cannes:58
tt0067467 cannes:46
tt0067483 oscars:21,32
tt0067549 cannes:50
tt0067565 cannes:74
tt0067659 globes:11
tt0067698 cannes:48
tt0067733 oscars:25,28
tt0067741 oscars:31 globes:23
tt0067803 oscars:30 bafta:41
tt0067805 globes:4 bafta:0,17,19,22,39
tt0067814 cannes:88
tt0067820 cannes:44
tt0067919 globes:6,13
tt0067960 globes:3
tt0068190 bafta:36,37
tt0068240 globes:10
tt0068264 globes:24
tt0068326 oscars:11 globes:11
tt0068327 oscars:7,9,10,18,26,32,40,41 globes:2,14,16 bafta:0,11,17,22,36,43,45
tt0068334 oscars:14
tt0068346 cannes:1
tt0068361 oscars:27 bafta:22,31
tt0068373 oscars:17
tt0068528 cannes:50
tt0068537 globes:3
tt0068646 oscars:0,8,13 globes:1,7,9,18,23 bafta:41
tt0068732 cannes:50
tt0068828 globes:15
tt0068924 oscars:24
tt0069020 oscars:28
tt0069027 cannes:48
tt0069035 globes:6
tt0069080 bafta:19
tt0069113 oscars:31,45 globes:17 bafta:19
tt0069280 cannes:88
tt0069293 cannes:44
tt0069351 bafta:44
tt0069373 oscars:25
tt0069404 oscars:21
tt0069467 oscars:18
tt0069528 globes:4 bafta:37
tt0069704 globes:2,11
tt0069812 oscars:28
tt0069865 bafta:19
tt0069883 globes:13
tt0069947 bafta:39
tt0069995 bafta:36
tt0070047 oscars:13,41 globes:1,7,17,18
tt0070061 cannes:48
tt0070071 oscars:17
tt0070086 globes:6
tt0070135 oscars:24
tt0070180 bafta:11,37,43 cannes:1
tt0070224 cannes:88
tt0070238 cannes:74
tt0070239 bafta:45
tt0070248 globes:23
tt0070290 bafta:19,31 cannes:48
tt0070359 cannes:44
tt0070460 oscars:27 bafta:0,17,26
tt0070464 bafta:25,41
tt0070509 oscars:10 globes:16
tt0070510 oscars:11 globes:15
tt0070544 cannes:94
tt0070561 oscars:25
tt0070628 cannes:88
tt0070640 oscars:8
tt0070643 cannes:1
tt0070666 globes:9
tt0070735 oscars:0,7,14,21,26,32,40
tt0070748 bafta:22
tt0070819 oscars:9 globes:10,14
tt0070884 globes:3
tt0070903 oscars:30,31 globes:24
tt0070959 bafta:51
tt0071115 oscars:9 bafta:0,22,26,31
tt0071129 oscars:27
tt0071143 globes:3
tt0071206 globes:24
tt0071315 oscars:14 globes:1,7,9,18 bafta:17,19,31
tt0071337 oscars:17
tt0071358 bafta:51
tt0071360 bafta:39,45 cannes:1
tt0071411 oscars:27
tt0071430 oscars:25
tt0071438 globes:11
tt0071455 oscars:41,45
tt0071502 cannes:44
tt0071562 oscars:0,7,10,13,30,32 bafta:19
tt0071577 oscars:21,40 globes:17 bafta:36,37,43
tt0071598 oscars:8 globes:10
tt0071604 oscars:24
tt0071636 bafta:44 cannes:22
tt0071691 cannes:43
tt0071733 bafta:0,51
tt0071746 bafta:11 cannes:50
tt0071762 globes:23
tt0071771 globes:2
tt0071797 bafta:11
tt0071877 oscars:11 bafta:25,26,41
tt0071943 oscars:28
tt0071949 cannes:46
tt0072030 cannes:88
tt0072037 cannes:48
tt0072226 cannes:55
tt0072281 globes:14
tt0072308 oscars:18,26,31 globes:15,16 bafta:25,41
tt0072371 cannes:50
tt0072417 globes:13
tt0072646 oscars:28
tt0072684 oscars:18,21,32,40 bafta:17,36
tt0072782 cannes:0
tt0072848 bafta:37
tt0072890 oscars:14 bafta:19,39
tt0072939 oscars:25
tt0073068 oscars:17 bafta:44
tt0073113 oscars:45
tt0073190 globes:17
tt0073195 oscars:26,30,41 globes:23 bafta:41
tt0073221 bafta:22
tt0073293 globes:6
tt0073340 oscars:24
tt0073440 oscars:31 globes:24 bafta:45
tt0073486 oscars:0,7,8,9,13 globes:1,7,9,11,13,18 bafta:0,17,19,22,25,39
tt0073496 globes:15
tt0073518 cannes:48
tt0073540 bafta:36
tt0073631 bafta:43
tt0073679 cannes:46
tt0073692 oscars:11
tt0073766 oscars:10 globes:2,10,16
tt0073812 globes:14
tt0074119 oscars:10,13,32,41
tt0074125 globes:3
tt0074147 globes:6
tt0074235 oscars:18,40
tt0074252 cannes:46
tt0074256 bafta:11,26,31,43,45
tt0074281 cannes:76
tt0074291 oscars:21 bafta:37,43
tt0074360 cannes:43
tt0074482 bafta:6
tt0074487 cannes:50
tt0074605 oscars:24
tt0074675 oscars:28
tt0074702 cannes:50
tt0074751 oscars:45 globes:15
tt0074787 oscars:17
tt0074812 oscars:45
tt0074860 globes:16
tt0074870 bafta:37 cannes:43
tt0074958 oscars:8,9,11,14 globes:7,9,13,18 bafta:19
tt0074966 cannes:22
tt0074972 oscars:27
tt0074987 oscars:25
tt0075005 oscars:30
tt0075148 oscars:0,7,26 globes:1
tt0075265 oscars:31 globes:2,10,14,23,24
tt0075268 globes:11
tt0075314 bafta:11,26,41 cannes:0
tt0075406 globes:17
tt0075612 cannes:50
tt0075654 cannes:79
tt0075686 oscars:0,7,9,14 globes:14 bafta:0,17,22,31,39
tt0075732 bafta:4
tt0075784 bafta:25,36,41,45
tt0075847 oscars:17
tt0075848 cannes:43
tt0075860 oscars:18,45 bafta:43
tt0075932 bafta:11
tt0075937 cannes:22
tt0075953 cannes:22
tt0075968 cannes:74
tt0075983 cannes:48
tt0075995 globes:9,16 bafta:26
tt0076085 globes:6
tt0076095 oscars:8 globes:2,10,14,18 bafta:19
tt0076105 oscars:25
tt0076173 oscars:28
tt0076245 oscars:10,11,13 globes:13,17 bafta:0,22,31,36
tt0076319 oscars:40
tt0076348 oscars:27
tt0076517 cannes:0
tt0076759 oscars:21,26,30,32,41,43,45 globes:23 bafta:41,45
tt0076843 globes:1,7
tt0076918 oscars:24
tt0076941 oscars:31 globes:24
tt0077132 cannes:46
tt0077138 bafta:38 cannes:0
tt0077280 oscars:40
tt0077288 globes:6
tt0077289 oscars:11 globes:14
tt0077362 oscars:8,9,14 globes:9,13 cannes:48
tt0077405 oscars:18 bafta:41 cannes:46
tt0077413 oscars:21 bafta:37
tt0077416 oscars:0,7,10,26,41 globes:7 bafta:36,39
tt0077564 oscars:25
tt0077663 oscars:32 globes:2,10,17
tt0077711 globes:6
tt0077742 bafta:26
tt0077928 oscars:13,30 globes:1,11,15,16,18,23 bafta:17,25,39
tt0078008 cannes:79
tt0078017 cannes:22
tt0078122 oscars:27
tt0078199 globes:14
tt0078205 oscars:24
tt0078259 cannes:43
tt0078346 oscars:45 bafta:11,48
tt0078372 oscars:28
tt0078382 oscars:31 globes:24
tt0078444 cannes:50
tt0078467 cannes:50
tt0078748 oscars:43 bafta:43,45
tt0078754 oscars:21,26,32,40 bafta:36,39 cannes:0
tt0078788 oscars:18,41 globes:7,16,23 bafta:17,25 cannes:0
tt0078841 oscars:10 globes:10,16 bafta:31
tt0078850 oscars:24
tt0078872 oscars:45
tt0078875 oscars:27 cannes:0
tt0078885 oscars:28
tt0078902 oscars:14 globes:2 bafta:11
tt0078942 cannes:52
tt0078950 globes:11
tt0078966 bafta:19,22 cannes:48
tt0079010 bafta:5
tt0079086 cannes:116
tt0079126 oscars:17
tt0079417 oscars:0,7,8,11,13 globes:1,9,17,18
tt0079477 oscars:30
tt0079522 bafta:0,31
tt0079579 oscars:27
tt0079596 bafta:11,22
tt0079638 oscars:9,31 globes:13 cannes:50
tt0079704 oscars:25
tt0079826 globes:14,15,24
tt0079845 cannes:48,50
tt0079907 cannes:43
tt0080009 oscars:18,21,32 globes:6,15 bafta:36
tt0080149 cannes:53
tt0080157 bafta:26,37
tt0080310 cannes:52
tt0080373 cannes:43
tt0080388 bafta:17,19
tt0080453 razzies:5
tt0080492 razzies:0,10
tt0080549 oscars:9 globes:2,14
tt0080561 cannes:88
tt0080612 cannes:79
tt0080643 oscars:28
tt0080678 bafta:0,19,43
tt0080684 oscars:41,45 bafta:41
tt0080716 oscars:30,31 globes:24 bafta:45
tt0080762 oscars:24
tt0080798 razzies:6
tt0080855 razzies:3
tt0080874 cannes:79
tt0080888 razzies:7
tt0080913 globes:10
tt0080948 razzies:4,6
tt0080979 bafta:17,37 cannes:0
tt0080987 oscars:25
tt0081040 oscars:17
tt0081110 razzies:25
tt0081150 oscars:11,14 globes:17
tt0081176 cannes:43
tt0081237 globes:18
tt0081283 oscars:0,7,10,13 globes:1,7,11,13,16
tt0081398 oscars:8,26 globes:9 bafta:11,39
tt0081546 cannes:53
tt0081568 globes:23
tt0081616 cannes:53,55
tt0081777 razzies:3
tt0082010 oscars:29
tt0082031 oscars:10,31 globes:2,10,16,24
tt0082122 globes:28 razzies:5,6,24
tt0082158 oscars:0,14,21,30 globes:6 bafta:0,25,37 cannes:52
tt0082187 oscars:25
tt0082198 globes:15
tt0082209 oscars:17
tt0082222 cannes:0
tt0082348 cannes:67
tt0082416 globes:13 bafta:22,41,45
tt0082443 oscars:24
tt0082477 bafta:31
tt0082484 oscars:29 bafta:40
tt0082648 razzies:4,23,24
tt0082678 cannes:80
tt0082736 oscars:27 cannes:55
tt0082766 razzies:0,1,5,6,7,10
tt0082800 cannes:80
tt0082846 oscars:8,9,13 globes:1,9,18 bafta:22
tt0082853 globes:17
tt0082886 razzies:25
tt0082894 globes:14
tt0082933 cannes:50
tt0082964 cannes:50
tt0082971 oscars:26,32,41,43,45 bafta:43
tt0082979 oscars:7,11,18 globes:7 bafta:25,26
tt0083105 bafta:38
tt0083170 razzies:5
tt0083293 oscars:28
tt0083522 cannes:79
tt0083564 razzies:7
tt0083658 bafta:36,37,43
tt0083688 oscars:28
tt0083702 bafta:38
tt0083789 bafta:5
tt0083866 oscars:30,41,42,43 globes:1,23 bafta:41
tt0083872 cannes:50
tt0083910 cannes:25
tt0083922 oscars:18,21,27,32 globes:6 bafta:36
tt0083946 cannes:46
tt0083987 oscars:0,7,8,14,18,21,26,32 globes:6,7,9,11,18 bafta:0,11,17,19,26
tt0084058 bafta:28
tt0084116 cannes:59
tt0084118 oscars:25
tt0084132 razzies:0,3,4,10
tt0084149 cannes:67
tt0084198 cannes:88
tt0084335 oscars:13 bafta:31,39 cannes:0,48
tt0084354 cannes:55
tt0084361 cannes:79
tt0084388 cannes:43
tt0084390 cannes:0
tt0084422 cannes:43
tt0084434 oscars:10,31 globes:16,24 bafta:42
tt0084503 bafta:42,45
tt0084504 razzies:3,23,25
tt0084516 bafta:46
tt0084548 cannes:50
tt0084672 oscars:28
tt0084707 oscars:9 globes:13
tt0084722 bafta:7
tt0084764 oscars:17
tt0084805 oscars:11 globes:2,10,17 bafta:19,40
tt0084813 cannes:48
tt0084821 bafta:37,43
tt0084865 oscars:40 globes:14
tt0084874 oscars:27
tt0084934 cannes:0
tt0085180 cannes:46
tt0085297 bafta:5 cannes:67
tt0085318 razzies:7
tt0085461 globes:9
tt0085478 globes:10,14 bafta:0,19,22
tt0085548 oscars:25
tt0085549 oscars:31 globes:23,24 bafta:39
tt0085613 bafta:7
tt0085655 oscars:24
tt0085672 razzies:7,24
tt0085794 bafta:30
tt0085859 bafta:17
tt0085863 razzies:0,3,5,10,23,25
tt0085933 bafta:41
tt0085959 cannes:43
tt0085963 cannes:48
tt0086011 razzies:4
tt0086022 cannes:46
tt0086190 oscars:45 bafta:46
tt0086197 oscars:26,30,41,42
tt0086232 razzies:6
tt0086312 globes:17
tt0086372 cannes:50
tt0086379 razzies:6
tt0086388 oscars:17
tt0086423 oscars:8,14 globes:9
tt0086425 oscars:0,7,9,10,13 globes:1,13,16,18
tt0086465 bafta:25,26
tt0086567 bafta:45
tt0086617 oscars:11
tt0086619 oscars:40 globes:2,7
tt0086879 oscars:0,7,8,13,21,29,32,41 globes:1,7,9,18 bafta:36,39,40,45
tt0086904 cannes:67
tt0086969 cannes:43
tt0086987 razzies:0,3,5,10,23,24
tt0087003 bafta:30
tt0087019 cannes:50
tt0087040 oscars:17
tt0087078 razzies:24
tt0087089 bafta:37
tt0087144 oscars:27
tt0087332 bafta:42
tt0087365 bafta:40
tt0087469 oscars:43 bafta:46
tt0087553 oscars:10,18,26 globes:16 bafta:0,11,19,28,36,39,43,45
tt0087718 globes:10
tt0087795 razzies:5
tt0087843 bafta:37,41
tt0087884 bafta:17 cannes:0
tt0087892 oscars:11,30 globes:6,17,23 bafta:22
tt0087921 oscars:9,14 globes:13
tt0087957 oscars:40
tt0088001 razzies:4,25
tt0088007 oscars:45
tt0088011 globes:2,14
tt0088040 cannes:48
tt0088044 razzies:5
tt0088177 oscars:25
tt0088184 cannes:79
tt0088241 cannes:55
tt0088275 oscars:24
tt0088318 cannes:46
tt0088332 oscars:28
tt0088395 razzies:7
tt0088414 oscars:31 globes:24
tt0088650 bafta:38
tt0088680 cannes:46
tt0088683 globes:17
tt0088725 oscars:17
tt0088740 oscars:24
tt0088763 oscars:42
tt0088846 bafta:43,46
tt0088857 oscars:24
tt0088933 oscars:10,43
tt0088939 globes:13
tt0089009 bafta:25
tt0089017 bafta:26
tt0089276 oscars:27 globes:6 cannes:50
tt0089424 oscars:8 bafta:19 cannes:48
tt0089560 oscars:29 cannes:50
tt0089603 cannes:67
tt0089606 globes:6
tt0089612 oscars:28
tt0089716 bafta:5 cannes:88
tt0089739 cannes:79
tt0089748 cannes:0
tt0089755 oscars:0,7,13,18,30,32,41 globes:1,16,23 bafta:28,36,45
tt0089838 bafta:22,25,26
tt0089841 oscars:11 globes:2,7,10,14 bafta:28
tt0089853 globes:18 bafta:0,30
tt0089880 razzies:0,4,10,25
tt0089881 oscars:21 bafta:5,40
tt0089893 razzies:24
tt0089902 cannes:46
tt0089927 razzies:3,4,7,23,24
tt0089941 globes:9
tt0089964 razzies:5
tt0090015 bafta:38
tt0090060 razzies:6
tt0090203 oscars:9
tt0090319 oscars:31 globes:24
tt0090329 oscars:14,26 bafta:41
tt0090330 oscars:25
tt0090555 globes:10
tt0090557 oscars:30
tt0090570 bafta:22
tt0090576 oscars:27 globes:6
tt0090605 oscars:42,43 bafta:46
tt0090830 oscars:9 globes:13
tt0090863 oscars:8
tt0090886 globes:14
tt0090965 oscars:24
tt0091064 oscars:29
tt0091152 oscars:17
tt0091167 oscars:10,11,14 globes:2 bafta:17,30
tt0091178 razzies:7
tt0091225 razzies:0,10,24,34
tt0091288 bafta:0,25,28,36
tt0091530 oscars:18 globes:18,23 bafta:25,39,41 cannes:0
tt0091538 globes:9 bafta:19 cannes:48
tt0091580 cannes:79
tt0091605 bafta:19,40
tt0091646 cannes:79
tt0091670 bafta:5 cannes:43,67
tt0091763 oscars:0,7,26,41 globes:1,7,16 bafta:17,39
tt0091787 oscars:28
tt0091867 oscars:13,21,32 globes:17 bafta:0,22,26,37,43
tt0091869 cannes:50
tt0091934 razzies:5
tt0092068 cannes:48
tt0092090 cannes:88
tt0092099 oscars:31 globes:24
tt0092133 razzies:0,3,4,6,25
tt0092235 oscars:25
tt0092569 globes:13
tt0092583 bafta:7
tt0092593 bafta:17
tt0092603 oscars:27 bafta:5
tt0092644 razzies:25
tt0092804 bafta:45
tt0092890 oscars:31 globes:24
tt0092929 cannes:67
tt0092965 bafta:36,41,45
tt0093010 bafta:39
tt0093105 globes:10
tt0093148 oscars:29
tt0093191 cannes:46
tt0093209 globes:2 bafta:26
tt0093260 oscars:43
tt0093267 cannes:60
tt0093278 razzies:3
tt0093300 razzies:34
tt0093389 oscars:0,7,13,18,21,26,30,32,41 globes:1,7,18,23 bafta:0,37,40
tt0093405 razzies:0,4,10
tt0093431 bafta:22
tt0093488 oscars:17
tt0093565 oscars:9,11,14 globes:14,17
tt0093664 cannes:48
tt0093692 razzies:6,24
tt0093713 oscars:27 globes:6 cannes:0
tt0093754 cannes:43
tt0093776 cannes:67
tt0093818 bafta:37,43
tt0093826 oscars:28
tt0093870 oscars:45
tt0093964 cannes:50
tt0094011 cannes:0
tt0094076 cannes:46
tt0094119 oscars:24
tt0094169 razzies:3
tt0094226 oscars:10 globes:16 bafta:41
tt0094291 oscars:8 globes:9 razzies:7
tt0094321 razzies:5
tt0094331 bafta:30
tt0094332 bafta:46
tt0094349 cannes:88
tt0094363 oscars:25
tt0094606 oscars:11
tt0094608 oscars:9 globes:13
tt0094670 oscars:28
tt0094678 razzies:5
tt0094721 oscars:29
tt0094737 globes:10
tt0094747 oscars:41 globes:7 cannes:48
tt0094819 globes:24
tt0094824 razzies:6,25
tt0094889 razzies:0,10
tt0094924 cannes:50
tt0094947 oscars:13,21,32 bafta:26,28
tt0095159 oscars:10 bafta:19,25
tt0095243 globes:13,23
tt0095274 bafta:26
tt0095341 oscars:24
tt0095468 cannes:88
tt0095560 razzies:3,24
tt0095564 globes:13
tt0095638 oscars:30
tt0095647 oscars:18 bafta:36,39,45
tt0095765 oscars:27 globes:6 bafta:5,19,25,30,41 cannes:43
tt0095953 oscars:0,7,8,14 globes:1,9
tt0095956 razzies:4
tt0095977 razzies:5
tt0096018 globes:18
tt0096028 cannes:79
tt0096193 razzies:3
tt0096273 oscars:17
tt0096316 globes:16 bafta:43
tt0096324 razzies:7
tt0096332 bafta:28
tt0096438 oscars:26,42,43,45 bafta:46
tt0096463 oscars:31 globes:2,14,17,24
tt0096464 bafta:30 cannes:43,50
tt0096484 oscars:25
tt0096499 bafta:7
tt0096754 oscars:43
tt0096764 bafta:37,40,43
tt0096863 cannes:79
tt0096874 bafta:46
tt0096880 oscars:17
tt0096895 oscars:32
tt0096969 oscars:7,26 globes:1,7,9,18
tt0097099 oscars:24
tt0097165 oscars:14 bafta:0,41
tt0097223 cannes:46
tt0097239 oscars:0,9,13,29 globes:2,10,14 bafta:22
tt0097322 globes:13 bafta:45
tt0097441 oscars:10,18,41 globes:16
tt0097481 razzies:10
tt0097499 oscars:21 bafta:17
tt0097509 bafta:44
tt0097523 bafta:46
tt0097576 oscars:42
tt0097628 oscars:25
tt0097635 cannes:88
tt0097756 razzies:6
tt0097757 oscars:30,31 globes:23,24
tt0097848 cannes:67
tt0097937 oscars:8,11 bafta:19,25
tt0097940 cannes:67
tt0097981 razzies:25
tt0098193 razzies:5
tt0098319 bafta:22
tt0098369 razzies:7
tt0098382 razzies:0,3,4
tt0098384 globes:17
tt0098520 cannes:43
tt0098596 bafta:5
tt0098635 bafta:30
tt0098677 oscars:28
tt0098724 cannes:0,48
tt0098987 razzies:0,4,10
tt0099028 oscars:24
tt0099317 oscars:17
tt0099334 oscars:21 globes:6 bafta:36,37,40,41 cannes:48
tt0099348 oscars:0,7,13,18,26,30,41 globes:1,7,18
tt0099372 oscars:25
tt0099422 oscars:29,31,32 bafta:40,43
tt0099487 bafta:43
tt0099653 oscars:11,14 globes:17 bafta:26
tt0099656 razzies:0,3,5,6
tt0099674 razzies:7,24
tt0099685 oscars:10 bafta:0,17,28,37,39
tt0099699 globes:2,10
tt0099768 cannes:88
tt0099776 globes:6
tt0099810 oscars:42
tt0100049 globes:16
tt0100076 oscars:28 cannes:25
tt0100157 oscars:9 globes:13
tt0100405 globes:14
tt0100470 oscars:27
tt0100475 razzies:25
tt0100486 oscars:8 globes:9
tt0100557 bafta:5
tt0100594 globes:23 bafta:36
tt0100757 cannes:46
tt0100784 cannes:43
tt0100802 oscars:45
tt0100935 cannes:0
tt0100994 globes:24
tt0101003 cannes:79
tt0101272 razzies:25
tt0101410 cannes:0,46,48
tt0101414 oscars:30,31 globes:2,23,24
tt0101428 cannes:82
tt0101516 oscars:21,32 globes:1
tt0101587 oscars:10 globes:16
tt0101605 bafta:0,17,28,39
tt0101615 razzies:24
tt0101640 bafta:5
tt0101683 oscars:25
tt0101765 cannes:50
tt0101811 globes:14,17
tt0101829 cannes:88
tt0101889 oscars:11 globes:10,17
tt0101902 globes:14
tt0101912 bafta:26
tt0102058 cannes:88
tt0102070 razzies:0,3,10
tt0102114 oscars:24
tt0102138 oscars:18,26 globes:7 bafta:39,45
tt0102175 cannes:52
tt0102220 razzies:5,7
tt0102392 oscars:17
tt0102426 oscars:27
tt0102558 razzies:6
tt0102713 globes:9
tt0102730 cannes:35
tt0102798 bafta:25 razzies:4
tt0102926 oscars:0,7,8,9,13 globes:13 bafta:19,22
tt0103064 oscars:29,41,42,43 bafta:45,46
tt0103074 oscars:14 globes:18
tt0103105 cannes:79
tt0103129 bafta:30
tt0103639 oscars:30,31 globes:23,24,30
tt0103791 oscars:27
tt0103874 oscars:21,29,42
tt0103939 bafta:19
tt0103962 razzies:14
tt0104036 oscars:14 bafta:13
tt0104070 oscars:43 bafta:46
tt0104167 oscars:25
tt0104187 razzies:14
tt0104237 bafta:26
tt0104350 cannes:0,50
tt0104361 bafta:44
tt0104454 oscars:9,13,32 globes:13 bafta:0,22 cannes:61
tt0104466 bafta:30
tt0104507 oscars:27 globes:6
tt0104663 cannes:82
tt0104691 oscars:41 bafta:36,40
tt0104783 cannes:79
tt0104908 oscars:17
tt0104952 oscars:11
tt0104990 razzies:14
tt0105051 oscars:28 bafta:7 cannes:25
tt0105089 oscars:24
tt0105151 globes:2,10 bafta:17,28 cannes:46,48
tt0105265 oscars:18
tt0105309 cannes:88
tt0105323 oscars:8 globes:1,9,18
tt0105391 razzies:14
tt0105438 cannes:88
tt0105477 razzies:14
tt0105483 razzies:14
tt0105488 bafta:37,41,43
tt0105695 oscars:0,7,10,26 globes:7,16 bafta:25
tt0106220 razzies:25
tt0106226 oscars:21 globes:17 bafta:26
tt0106332 globes:6 bafta:5 cannes:0
tt0106339 bafta:41
tt0106446 oscars:17
tt0106453 razzies:5
tt0106471 razzies:3
tt0106584 cannes:25
tt0106613 razzies:4
tt0106694 oscars:25
tt0106961 oscars:28 bafta:7
tt0106977 oscars:10 globes:16 bafta:45
tt0107048 bafta:30
tt0107096 globes:23
tt0107157 cannes:88
tt0107177 oscars:24
tt0107209 cannes:82
tt0107211 razzies:0,6,10
tt0107290 oscars:41,42,43 bafta:9,46
tt0107614 oscars:29 globes:2,10
tt0107617 cannes:79
tt0107653 cannes:46,48
tt0107756 bafta:40
tt0107818 oscars:8,31 globes:9,24
tt0107822 oscars:9,11,14 globes:13 bafta:22,37,43 cannes:0,50
tt0107840 razzies:24
tt0107920 cannes:88
tt0107943 bafta:19
tt0108052 oscars:0,7,13,18,26,30,32 globes:1,7,18 bafta:0,17,25,28,36,39,41
tt0108056 oscars:28
tt0108086 oscars:28
tt0108101 bafta:13
tt0108311 razzies:7
tt0108551 globes:14
tt0108598 oscars:17 bafta:44
tt0109045 oscars:21 bafta:37,40
tt0109306 oscars:9 globes:13
tt0109348 oscars:11 globes:17 actor:4
tt0109376 razzies:7
tt0109382 cannes:46
tt0109446 bafta:22
tt0109456 razzies:0
tt0109508 critics:24
tt0109707 oscars:10,29 globes:16 actor:3
tt0109758 razzies:7
tt0109771 globes:6
tt0109813 razzies:7,10
tt0109830 oscars:0,7,8,13,26,43 globes:1,7,9 bafta:46 actor:1
tt0109831 globes:10 bafta:0,9,17,19,26
tt0109942 cannes:55
tt0110081 bafta:5 cannes:48,82
tt0110084 cannes:25
tt0110146 razzies:5
tt0110148 bafta:36,43 razzies:33
tt0110322 oscars:18
tt0110326 cannes:15
tt0110357 oscars:30,31 globes:2,23,24
tt0110428 oscars:32 bafta:13,19,40 cannes:50
tt0110480 oscars:24
tt0110622 razzies:6,24
tt0110638 actor:2
tt0110725 razzies:3
tt0110819 cannes:79
tt0110877 oscars:30 critics:2 bafta:5,17,41
tt0110912 oscars:14 globes:18 bafta:25,30 cannes:0
tt0110932 bafta:28
tt0110963 cannes:50,88
tt0111149 bafta:13
tt0111255 razzies:5,33
tt0111257 oscars:41,42 bafta:39,45
tt0111338 cannes:33
tt0111339 cannes:25
tt0111419 razzies:25
tt0111436 oscars:25
tt0111486 oscars:28
tt0111503 globes:14
tt0111579 oscars:27 cannes:82
tt0111756 razzies:4,30
tt0112373 oscars:24
tt0112379 oscars:27
tt0112384 oscars:26,41 critics:12 bafta:43,46 actor:0,3
tt0112431 oscars:43 globes:2 critics:1
tt0112445 cannes:79
tt0112573 oscars:0,7,18,29,42 globes:7 critics:5 bafta:9,36,37,45
tt0112637 cannes:48,95
tt0112641 globes:13
tt0112691 oscars:17 bafta:44
tt0112818 oscars:9 actor:2
tt0113101 razzies:7
tt0113138 cannes:25
tt0113161 globes:10
tt0113247 cannes:46
tt0113500 razzies:4
tt0113501 critics:12
tt0113627 oscars:8 globes:9 actor:1
tt0113653 oscars:28
tt0113819 oscars:11 globes:17 critics:13
tt0113828 globes:6
tt0113870 critics:6
tt0113909 cannes:88
tt0113987 critics:12
tt0114044 oscars:25
tt0114069 critics:12
tt0114148 oscars:31,40 globes:24
tt0114272 oscars:21,32
tt0114279 bafta:37,43
tt0114287 bafta:25
tt0114345 razzies:30
tt0114369 critics:12
tt0114388 oscars:13 globes:1,18 critics:0,17 bafta:0,22,26 actor:4
tt0114436 razzies:0,1,3,5,10,24,25,33
tt0114594 critics:12
tt0114681 globes:14 critics:9
tt0114709 oscars:45
tt0114746 globes:16
tt0114787 cannes:0
tt0114814 oscars:10,14 critics:12 bafta:30,39
tt0114863 cannes:82
tt0114887 globes:23
tt0114898 razzies:6
tt0115561 bafta:5
tt0115624 razzies:24
tt0115676 razzies:4
tt0115683 razzies:4
tt0115685 actor:0
tt0115751 cannes:43
tt0115753 oscars:25
tt0115836 razzies:4
tt0115964 cannes:95
tt0115988 critics:13 bafta:25
tt0116058 oscars:28
tt0116191 oscars:40
tt0116209 oscars:0,7,11,18,21,26,30,32,41 globes:1,23 critics:5,17 bafta:0,26,28,36,39,41
tt0116250 oscars:31 globes:2,14,24
tt0116282 oscars:9,14 critics:0,9 bafta:17 cannes:46 actor:2
tt0116329 critics:1
tt0116409 oscars:42
tt0116581 cannes:48
tt0116629 oscars:43
tt0116654 razzies:6
tt0116695 oscars:10 globes:10 critics:12,35,36 actor:3
tt0116731 razzies:5
tt0116790 oscars:27 globes:6
tt0116930 cannes:79
tt0117057 globes:17 actor:4
tt0117107 razzies:7
tt0117218 oscars:29 bafta:40
tt0117318 globes:7,18
tt0117381 globes:16
tt0117419 oscars:17
tt0117477 critics:2 bafta:5
tt0117509 bafta:17,28,41,43
tt0117589 globes:13 bafta:13,22,30 cannes:0,50
tt0117615 critics:2
tt0117631 oscars:8 globes:9 critics:6 bafta:19,45 actor:1
tt0117666 oscars:13
tt0117765 razzies:0,3,5,10,25,33
tt0117768 razzies:4
tt0117951 bafta:28
tt0117998 bafta:46 razzies:2
tt0118020 cannes:55
tt0118147 oscars:24 critics:24
tt0118540 critics:24
tt0118564 oscars:10
tt0118577 razzies:0,6,10,24,25
tt0118589 razzies:5
tt0118607 critics:12
tt0118617 critics:1
tt0118636 critics:6
tt0118656 cannes:89
tt0118661 razzies:30
tt0118688 razzies:7
tt0118694 cannes:48
tt0118749 globes:16
tt0118799 oscars:8,27,30 critics:2 bafta:19 cannes:82 actor:1
tt0118845 cannes:46
tt0118880 razzies:28
tt0119013 razzies:6,24,33
tt0119080 critics:35
tt0119116 bafta:46
tt0119164 oscars:40 bafta:0,12,19,25 actor:0
tt0119173 razzies:5
tt0119217 oscars:10,14 globes:18 critics:16,37 actor:3
tt0119280 globes:13 bafta:22,37
tt0119349 bafta:26 cannes:55
tt0119360 critics:13
tt0119387 cannes:25
tt0119448 oscars:27
tt0119488 oscars:11,13 globes:17 critics:0,15 bafta:39,45 actor:4
tt0119516 cannes:22
tt0119561 oscars:24
tt0119574 bafta:18
tt0119590 globes:6
tt0119654 oscars:29
tt0119687 cannes:79
tt0119792 bafta:13,30 cannes:50
tt0119822 oscars:8,9 globes:2,10,14 critics:6 actor:1,2
tt0119925 razzies:0,3,4,10,25
tt0119942 critics:13 bafta:28 actor:4
tt0120005 bafta:44
tt0120112 cannes:48
tt0120179 razzies:30
tt0120185 razzies:5
tt0120188 critics:37
tt0120193 bafta:44
tt0120255 cannes:82
tt0120263 cannes:88
tt0120265 cannes:0
tt0120324 critics:12,15
tt0120338 oscars:0,7,18,21,26,30,31,32,41,42,43 globes:1,7,23,24 critics:5 actor:4
tt0120363 globes:2 critics:19
tt0120382 globes:9,16,23 bafta:17,30,43
tt0120402 globes:9
tt0120408 cannes:0
tt0120426 cannes:22
tt0120449 cannes:50
tt0120494 cannes:88
tt0120520 critics:9 bafta:36,40
tt0120591 razzies:4
tt0120601 critics:37 bafta:30
tt0120623 critics:1,19
tt0120630 critics:19
tt0120633 actor:3
tt0120679 oscars:29,30 globes:23 bafta:40
tt0120684 oscars:13 globes:17 critics:6
tt0120685 razzies:7,30
tt0120689 critics:12,15
tt0120706 cannes:46
tt0120731 globes:23
tt0120735 bafta:12
tt0120737 oscars:18,29,30,43 critics:30,31 bafta:0,12,17,40,46 actor:3
tt0120744 razzies:33
tt0120749 razzies:4
tt0120789 critics:13
tt0120794 oscars:31 critics:19,31
tt0120800 globes:24
tt0120802 oscars:30
tt0120815 oscars:7,18,26,41,42 globes:1,7 critics:0,5,30 bafta:45,46
tt0120855 oscars:31 globes:24
tt0120857 bafta:26
tt0120879 bafta:37 cannes:67
tt0120889 oscars:43
tt0120891 razzies:0,3,10,25,33
tt0120915 razzies:6
tt0120917 critics:31
tt0121293 oscars:44
tt0121453 oscars:44
tt0121765 razzies:6,10
tt0121766 razzies:6
tt0121791 oscars:44
tt0122480 cannes:50
tt0122498 cannes:22
tt0122529 cannes:55
tt0124042 cannes:93
tt0124315 oscars:10,13 actor:3
tt0124879 critics:35
tt0125439 bafta:12
tt0125664 globes:10
tt0125668 bafta:44
tt0126029 oscars:16 critics:19 bafta:28
tt0127505 bafta:7
tt0127536 oscars:29 globes:13 critics:9,37 bafta:13,22,36,40,41
tt0127710 bafta:44
tt0129831 cannes:55
tt0131012 cannes:43
tt0131409 oscars:17
tt0131581 cannes:25
tt0132245 razzies:7
tt0132477 critics:1
tt0133093 oscars:26,41,42,43 bafta:45,46
tt0133152 razzies:6,7,30
tt0133952 razzies:4
tt0134119 critics:30 bafta:25
tt0134127 bafta:44
tt0138097 oscars:0,9,11,14,21,32,40 globes:2,14,18 critics:16,37 bafta:0,25,26,39 actor:0,2
tt0138100 cannes:48
tt0138749 critics:30
tt0139615 cannes:79
tt0139654 oscars:8
tt0140352 critics:6
tt0140506 cannes:16
tt0140888 globes:6 bafta:5
tt0141858 oscars:25
tt0141907 razzies:6
tt0141926 oscars:42
tt0141963 oscars:28
tt0141986 critics:24
tt0142342 razzies:4
tt0143145 razzies:7
tt0143914 cannes:22
tt0144781 bafta:38
tt0145743 bafta:1
tt0147004 globes:10
tt0147813 cannes:23
tt0150497 cannes:53
tt0151568 oscars:21,29 bafta:40
tt0151691 cannes:48
tt0154372 globes:6
tt0154420 cannes:88
tt0154942 cannes:1
tt0155975 razzies:3,30
tt0156195 cannes:84
tt0156408 cannes:88
tt0156794 cannes:0
tt0156812 critics:1
tt0156841 razzies:5
tt0157124 cannes:107
tt0157771 cannes:22
tt0157828 cannes:25
tt0158117 cannes:88
tt0158482 cannes:69
tt0158595 cannes:50
tt0159272 cannes:107
tt0159365 oscars:11 globes:17 critics:13 bafta:26,41 actor:4
tt0161023 globes:14
tt0161612 globes:15
tt0161860 oscars:27
tt0162020 cannes:69
tt0162222 globes:9 critics:27
tt0162661 oscars:32 bafta:37,43
tt0162925 bafta:7
tt0163425 globes:3
tt0163568 cannes:37
tt0165494 razzies:24
tt0166023 bafta:38
tt0166175 bafta:13
tt0166924 bafta:39 cannes:46
tt0166943 critics:31
tt0167260 oscars:0,7,13,21,26,29,30,31,32,41,43 globes:1,7,23,24 critics:0,5,14,30 bafta:0,12,28,36,46 actor:0
tt0167261 oscars:42,43 critics:23 bafta:12,37,46
tt0167404 critics:35
tt0168629 cannes:0,50
tt0169446 oscars:24
tt0169547 oscars:0,7,8,14,18 globes:1,7,18 critics:0,5,16 bafta:0,19,22,36,39,41 actor:0,1,2
tt0170016 oscars:29 bafta:40
tt0170278 cannes:22
tt0170569 cannes:88
tt0170758 cannes:74
tt0170770 cannes:88
tt0171539 cannes:18,21
tt0171580 globes:14 cannes:55
tt0171685 bafta:18
tt0171804 oscars:9 globes:13 critics:9
tt0172359 bafta:7
tt0172396 bafta:28
tt0172493 oscars:11 globes:17 critics:13 actor:4
tt0172495 oscars:0,8,21,41,43 globes:1,23 critics:0,6,12,30 bafta:0,12,36,39,43
tt0174852 oscars:24
tt0174856 globes:9
tt0175023 cannes:22
tt0175880 globes:16
tt0176018 oscars:25
tt0177023 oscars:28
tt0177302 cannes:25
tt0177971 bafta:46
tt0178772 globes:6
tt0179011 oscars:17
tt0179897 cannes:14
tt0180073 critics:12
tt0180981 bafta:38
tt0181689 critics:5,30
tt0181865 oscars:7,10,13,26 globes:16,18 critics:5,15 bafta:25,28 actor:0,1
tt0181875 oscars:14 globes:2,17 critics:13,16 bafta:30,45
tt0183659 oscars:11
tt0185014 oscars:31 globes:24 critics:13
tt0185125 oscars:27 globes:6 critics:2 bafta:5,17 cannes:46
tt0185183 razzies:0,1,3,4,6,7,10,17,33
tt0185937 razzies:5
tt0186508 critics:24
tt0188478 bafta:44
tt0189179 oscars:28
tt0190332 oscars:18,27,30,32 globes:6,7 critics:2 bafta:5,17,37,41
tt0190590 globes:10
tt0192170 cannes:40
tt0194113 bafta:1
tt0194148 cannes:25
tt0195685 oscars:9 globes:13 critics:5,9 bafta:22 actor:2,3
tt0197569 cannes:43,48,50
tt0198781 oscars:31
tt0198992 bafta:38
tt0199777 cannes:55
tt0200071 cannes:0,50
tt0200282 cannes:25
tt0200716 bafta:7
tt0200838 cannes:79
tt0202589 cannes:22
tt0202598 cannes:22
tt0203009 oscars:21,32 globes:2,14,23 critics:5 bafta:25,41,45
tt0203119 critics:12
tt0205855 bafta:44
tt0206000 bafta:7
tt0206050 bafta:7
tt0206276 bafta:7
tt0206312 oscars:17
tt0206356 bafta:44
tt0206455 bafta:7
tt0206634 bafta:36,43
tt0206876 cannes:25
tt0207498 bafta:38
tt0207639 oscars:17
tt0208990 cannes:0
tt0209144 critics:17
tt0210358 cannes:107
tt0210397 cannes:22
tt0211430 cannes:35
tt0211915 critics:2 bafta:30,43
tt0213149 oscars:42
tt0214240 bafta:38
tt0215490 bafta:7
tt0215587 bafta:7
tt0215590 bafta:38
tt0215591 bafta:7
tt0215594 bafta:7
tt0215729 bafta:44
tt0215736 bafta:38
tt0215839 bafta:44
tt0215852 bafta:6
tt0215863 bafta:8
tt0215935 bafta:3
tt0216117 bafta:7
tt0216131 oscars:28
tt0216147 bafta:7
tt0216180 bafta:8
tt0216187 bafta:47
tt0216189 cannes:25
tt0216205 bafta:7
tt0216216 razzies:4,6,33
tt0216283 bafta:44
tt0216307 bafta:8
tt0217505 globes:7,24 critics:6 bafta:19 actor:1
tt0218493 cannes:16
tt0219952 razzies:4
tt0222675 oscars:28
tt0223056 bafta:38
tt0224031 bafta:38
tt0225292 cannes:22
tt0225624 bafta:8
tt0229229 cannes:16
tt0229260 razzies:30
tt0230591 oscars:24
tt0231934 cannes:22
tt0232129 cannes:25
tt0232517 cannes:22
tt0232660 cannes:22
tt0239395 razzies:6
tt0239528 oscars:25
tt0240010 cannes:19
tt0240250 cannes:66
tt0240515 razzies:0,3,4,10,33
tt0240667 cannes:25
tt0241303 actor:4
tt0241527 critics:1
tt0241890 cannes:33
tt0241936 cannes:35
tt0241959 cannes:15
tt0242156 cannes:25
tt0242247 cannes:25
tt0242248 cannes:34
tt0242336 cannes:25
tt0242474 cannes:23
tt0242752 cannes:25
tt0242775 cannes:24
tt0242863 cannes:24
tt0243133 bafta:36 cannes:46
tt0243417 cannes:25
tt0244316 cannes:46
tt0244447 cannes:23
tt0244559 cannes:37
tt0244692 cannes:32
tt0245047 cannes:25
tt0245178 cannes:25
tt0245179 cannes:25
tt0245334 cannes:22
tt0245429 oscars:16 critics:19
tt0245492 cannes:15
tt0245513 cannes:22
tt0245574 critics:2
tt0245712 bafta:5
tt0245718 cannes:25
tt0245929 cannes:43
tt0246266 cannes:88
tt0246460 razzies:7
tt0247179 bafta:1
tt0247425 globes:13 critics:9
tt0247500 bafta:44
tt0247818 bafta:7
tt0248808 oscars:17
tt0248912 oscars:24
tt0249462 critics:35 bafta:13,19,26
tt0253474 oscars:7,8,13 bafta:0,17 cannes:0
tt0253705 bafta:38
tt0254686 cannes:43,48,50
tt0255477 razzies:4
tt0257044 oscars:18 bafta:36,43
tt0257360 globes:9,18 critics:6
tt0258761 bafta:18
tt0259072 cannes:79
tt0259711 critics:31
tt0259824 cannes:35
tt0259945 cannes:39
tt0259981 cannes:79
tt0260840 cannes:35
tt0261265 bafta:44
tt0261299 cannes:94
tt0261725 cannes:25
tt0261882 cannes:35
tt0262548 globes:6
tt0263043 cannes:22
tt0263337 cannes:24
tt0263735 cannes:22
tt0263830 cannes:92
tt0263866 cannes:35
tt0264464 critics:5,30 bafta:25 actor:3
tt0265086 oscars:26,41
tt0265666 globes:10
tt0266543 oscars:16 critics:19
tt0266567 cannes:16
tt0266762 bafta:47
tt0266993 cannes:35
tt0268126 oscars:10 globes:16,17 critics:12,17 bafta:28
tt0268978 oscars:0,7,11,13 globes:1,9,17,18 critics:0,5,6,13 bafta:19,26 actor:1
tt0269746 cannes:97
tt0270288 critics:17
tt0272338 cannes:46
tt0273300 bafta:18
tt0274428 cannes:88
tt0274558 oscars:9 globes:1,13 bafta:22,41
tt0275022 razzies:5,25
tt0275669 bafta:7
tt0277027 critics:35
tt0279079 oscars:17 bafta:44
tt0280353 oscars:25
tt0280707 oscars:14 globes:7 critics:14 bafta:13,37 actor:0,4
tt0280760 critics:35
tt0280778 oscars:10 globes:16 bafta:22
tt0282531 cannes:35
tt0282632 cannes:35
tt0283257 cannes:25
tt0283283 cannes:97
tt0283301 cannes:22
tt0283509 oscars:27 globes:6 cannes:55
tt0283549 cannes:22
tt0284848 cannes:107
tt0285441 cannes:79
tt0285742 oscars:9 actor:2
tt0287467 oscars:14 globes:6 bafta:5,30
tt0287978 razzies:4
tt0291172 cannes:48
tt0291502 razzies:0,3,5,30,33
tt0293296 cannes:25
tt0293508 critics:35
tt0295297 critics:1,30
tt0295682 bafta:13,18
tt0296484 bafta:7
tt0296593 bafta:44
tt0297884 critics:9
tt0298126 cannes:79
tt0298203 oscars:31 critics:31
tt0298228 critics:35
tt0298845 critics:17
tt0299178 oscars:25
tt0299658 oscars:0,11,21,26,32,41 globes:2,10,14 critics:0,13,14 bafta:26,45 actor:0,2,4
tt0299930 razzies:0,3,4,5,10,16,33
tt0304141 bafta:12
tt0304858 oscars:28
tt0305357 razzies:7,30
tt0307197 oscars:24
tt0308495 bafta:38
tt0308644 oscars:30 critics:1,35
tt0309790 bafta:8
tt0309929 bafta:1
tt0310154 bafta:5
tt0310281 critics:31
tt0310793 oscars:24 critics:24 cannes:62
tt0311113 oscars:18,42 bafta:17,37,43,45
tt0311519 cannes:43,50
tt0312004 oscars:16 critics:19 bafta:13
tt0312528 razzies:21
tt0313670 cannes:55
tt0314331 bafta:25
tt0316401 bafta:7
tt0316654 oscars:43 critics:3
tt0317171 cannes:107
tt0317219 globes:19 critics:19
tt0317234 cannes:46
tt0317248 bafta:39
tt0317441 cannes:25
tt0317631 cannes:25
tt0317705 oscars:16,42 critics:19
tt0317910 oscars:24
tt0318086 cannes:22
tt0318161 cannes:22
tt0318462 oscars:31 bafta:5,41
tt0318559 cannes:25
tt0318601 cannes:22
tt0319262 bafta:46
tt0321262 bafta:1
tt0322802 razzies:13
tt0325826 cannes:105
tt0325980 critics:1 bafta:40 actor:1
tt0327056 oscars:8,10 globes:9,16 critics:6,12 actor:3
tt0327554 razzies:0,3,5,10
tt0327643 razzies:0,3,5,10
tt0330373 bafta:43
tt0331218 oscars:17
tt0331370 cannes:90
tt0331632 razzies:30
tt0335245 cannes:88
tt0335266 oscars:14 globes:2,10,18 bafta:19,22,39
tt0337182 cannes:14
tt0337741 globes:14
tt0338013 oscars:14 bafta:30,39
tt0338135 oscars:27 critics:2 cannes:50,55
tt0338337 razzies:4
tt0338459 razzies:6
tt0338751 oscars:11,18,21,26,32 globes:1,9,23 critics:5,30 bafta:0,26,40,43 actor:4
tt0339034 razzies:12,18
tt0339291 oscars:29
tt0340012 globes:14
tt0340071 oscars:28
tt0340258 bafta:7
tt0340377 bafta:30
tt0340855 oscars:9 globes:13 critics:9 actor:2
tt0342172 critics:24
tt0344503 oscars:25
tt0346094 cannes:43,48
tt0346336 cannes:107
tt0350258 oscars:8,41 globes:10 critics:6 bafta:19,45 actor:1
tt0352248 critics:12 actor:3
tt0358273 oscars:9 globes:2,10,14 critics:9 bafta:22,45 actor:2
tt0360717 oscars:41,42,43 bafta:46
tt0360861 bafta:1
tt0361596 critics:24 cannes:0 razzies:4,6,7,33
tt0361748 oscars:10 globes:16 critics:12,14,16 bafta:25 cannes:48 actor:0,3
tt0362120 razzies:7
tt0362165 razzies:30
tt0363243 cannes:25
tt0363263 cannes:22
tt0363303 cannes:88
tt0363589 cannes:0,46
tt0363771 oscars:29 critics:1 bafta:40
tt0364569 cannes:43
tt0365410 bafta:18
tt0365541 cannes:22
tt0365737 oscars:10 globes:16
tt0365914 bafta:18
tt0366548 oscars:16 globes:24 bafta:1
tt0366943 cannes:79
tt0367594 critics:35
tt0367652 razzies:4
tt0367882 razzies:27
tt0368794 globes:17
tt0368913 globes:6
tt0369339 bafta:36
tt0369702 oscars:27 globes:6 critics:2
tt0371280 cannes:101
tt0373074 critics:2
tt0374536 razzies:33
tt0374583 cannes:55
tt0375063 oscars:13 globes:2,18 critics:0,12,13,14,17 bafta:28 actor:0
tt0375173 globes:24 critics:31
tt0375679 oscars:0,14,26 critics:14,17 bafta:26,30 actor:0
tt0376541 globes:16,17 bafta:25
tt0379557 bafta:13
tt0379725 oscars:8 globes:9 critics:6 bafta:19 actor:1
tt0380510 critics:35
tt0381061 bafta:45
tt0381668 cannes:88
tt0382189 bafta:13
tt0382734 oscars:17
tt0382932 oscars:16 globes:19 critics:19 bafta:1
tt0383574 oscars:43 bafta:46
tt0383694 bafta:17,22,37
tt0385752 oscars:43 bafta:46
tt0386032 critics:24
tt0387131 oscars:11 globes:17 bafta:39 actor:4
tt0387898 cannes:46
tt0388311 cannes:79
tt0388534 oscars:28
tt0388789 oscars:24
tt0388795 oscars:7,13,30 globes:1,7,18,24 critics:0,5,13 bafta:0,17,25,28
tt0388838 cannes:50
tt0389554 cannes:22
tt0391256 bafta:44
tt0396515 bafta:7
tt0396596 bafta:44
tt0396959 oscars:25
tt0397065 razzies:7
tt0397535 oscars:18,21,32 globes:23 critics:30 bafta:36,37,41
tt0400420 cannes:46
tt0401383 globes:6,7 critics:2 bafta:28 cannes:46
tt0405094 oscars:27 bafta:5
tt0405159 oscars:0,7,9,10 globes:7,13 critics:9 actor:2,3
tt0405422 critics:21
tt0407265 globes:13
tt0407304 critics:35
tt0407887 oscars:0,7,13,26 globes:7 critics:0,5
tt0408236 oscars:32 globes:2,10
tt0408664 cannes:48
tt0408786 cannes:22
tt0409396 cannes:25
tt0410097 oscars:31 critics:31
tt0411270 bafta:5
tt0412019 cannes:43
tt0413358 cannes:79
tt0413895 critics:1
tt0414055 oscars:21
tt0414387 bafta:18
tt0414469 oscars:17
tt0415978 cannes:79
tt0416991 cannes:107
tt0418773 critics:13
tt0419294 cannes:48,55
tt0419887 critics:35
tt0420715 cannes:91
tt0421082 bafta:18
tt0421715 oscars:29,32,43 bafta:40,43,46
tt0422720 oscars:21
tt0425458 oscars:28
tt0427327 critics:14,35
tt0428803 oscars:24 critics:24
tt0430304 razzies:4,29,33
tt0430912 razzies:0,5,10,26
tt0435761 oscars:16,31 globes:19 critics:19 bafta:1
tt0435933 bafta:44
tt0436697 oscars:9 globes:13,18 critics:9 bafta:0,22 actor:2
tt0436854 cannes:107
tt0438575 oscars:28
tt0440846 bafta:44
tt0440963 oscars:26,41,42 bafta:39,45 actor:5
tt0441761 cannes:50
tt0441909 cannes:50,55
tt0442932 bafta:7
tt0443272 oscars:8,32 globes:9 critics:6,15,30 bafta:19 actor:1,3
tt0443453 globes:10 critics:21
tt0443489 oscars:11,41 globes:2,16,17 critics:12,13,31 bafta:26 actor:3,4
tt0443543 critics:30
tt0443587 oscars:25
tt0444182 cannes:48
tt0445620 globes:6
tt0446755 globes:23
tt0449059 oscars:10,14 critics:14,17,35 bafta:25,30 actor:0
tt0449089 razzies:19
tt0449467 oscars:30 globes:1 bafta:41 cannes:46
tt0449573 cannes:107
tt0449619 oscars:17
tt0450188 oscars:9,29 globes:14 bafta:22,37,40,41
tt0450680 cannes:43
tt0451279 critics:18 actor:5
tt0451966 cannes:49
tt0452623 critics:13
tt0452637 razzies:3,6
tt0454876 oscars:7,18,30,43 globes:23 critics:20,34 bafta:36,46
tt0455590 oscars:8 globes:9 critics:6 bafta:13,19,28 actor:1
tt0456149 cannes:107
tt0456396 cannes:0
tt0456658 cannes:88
tt0457400 razzies:27
tt0457430 oscars:18,29,32 bafta:5,37,40
tt0458352 globes:14
tt0459671 cannes:25
tt0460780 razzies:3
tt0460989 cannes:0
tt0461770 critics:1
tt0462244 razzies:26
tt0463991 cannes:106
tt0465076 cannes:25
tt0465538 oscars:11 bafta:26
tt0466342 razzies:7
tt0466399 cannes:112
tt0467406 oscars:14 critics:17,21 bafta:30
tt0468565 oscars:27
tt0468569 oscars:10,42 globes:16 critics:12,18 bafta:25 actor:3,5
tt0469494 oscars:8,18 globes:9 critics:6,30 bafta:19 actor:1
tt0470277 cannes:109
tt0470752 oscars:43 critics:29
tt0471030 bafta:18 cannes:88
tt0475276 bafta:17,39
tt0477051 razzies:4,6,7
tt0477302 critics:35
tt0477348 oscars:0,7,10,13 globes:16,18 critics:0,5,12 bafta:17,25,36 actor:0,3
tt0478304 critics:20 cannes:0
tt0480025 bafta:13
tt0486640 razzies:3
tt0488905 cannes:48
tt0491747 globes:13 critics:9 actor:2
tt0491795 oscars:25
tt0493390 bafta:7
tt0493405 razzies:11
tt0497116 oscars:24,31 critics:24
tt0497465 oscars:11 globes:2 bafta:26
tt0498380 oscars:42 globes:6 critics:2
tt0499549 oscars:18,32,43 globes:1,7 critics:4,18,20,25,32,34 bafta:43,46
tt0757228 cannes:25
tt0758758 globes:24
tt0762073 cannes:88
tt0765429 actor:4
tt0780504 critics:18 cannes:46
tt0780536 globes:10 bafta:30
tt0780653 oscars:29
tt0783233 oscars:30 globes:1,23 bafta:0,43
tt0790636 oscars:8,10,29 globes:9,16 critics:6,12 actor:1,3
tt0793505 bafta:8
tt0793528 bafta:8
tt0793531 bafta:7
tt0793570 bafta:7
tt0793589 bafta:8
tt0795421 razzies:6
tt0796366 oscars:29 actor:5
tt0799991 cannes:51
tt0800964 cannes:22
tt0800966 cannes:25
tt0803029 cannes:50
tt0804492 razzies:5,33
tt0806968 bafta:8
tt0807247 bafta:1
tt0807721 cannes:79
tt0808417 cannes:88
tt0809407 cannes:79
tt0810819 oscars:11 critics:13 actor:4
tt0810913 razzies:0,3,4,5,6,7,9,10,27,33
tt0810954 cannes:107
tt0811138 razzies:0,4,10
tt0813547 oscars:27
tt0815092 cannes:112
tt0816692 oscars:43 critics:29 bafta:46
tt0817225 cannes:50
tt0817230 razzies:4,7
tt0819769 bafta:44
tt0820971 oscars:28
tt0841925 cannes:88
tt0842926 globes:2,14
tt0842929 cannes:63
tt0854678 oscars:24
tt0859595 oscars:25
tt0863136 oscars:17
tt0864761 oscars:21 bafta:37
tt0865364 cannes:39
tt0870984 cannes:50
tt0878804 oscars:9 globes:13 critics:9 actor:2
tt0880502 cannes:55
tt0881891 razzies:5,33
tt0884726 razzies:6
tt0884732 razzies:7
tt0887912 oscars:0,7,14,26,41,42 critics:0,5 bafta:0,17,30,36,39,45
tt0887969 cannes:25
tt0892255 cannes:48
tt0897361 razzies:0,3,5,10,20,29,33
tt0907657 oscars:31 critics:31
tt0910970 oscars:16 globes:19 critics:19 bafta:1
tt0913425 critics:2
tt0914369 oscars:25
tt0918927 critics:9 actor:2
tt0929425 cannes:43
tt0929632 oscars:11,13 globes:17 critics:13 bafta:26 actor:4
tt0933357 oscars:17
tt0938283 razzies:0,3,6,10,22
tt0938341 cannes:112
tt0942385 critics:21
tt0947798 oscars:9 globes:13 critics:9 bafta:22 actor:2
tt0954947 razzies:7
tt0959337 globes:13
tt0962736 oscars:21 critics:22 bafta:37,40
tt0963194 razzies:7
tt0964517 oscars:10,11 globes:16,17 critics:12,13,14 actor:3,4
tt0970179 oscars:18,32,41,42,43 globes:7 critics:4 bafta:43,45
tt0970462 razzies:3
tt0970866 razzies:7
tt0976051 oscars:9 globes:17 critics:13 bafta:22 actor:4
tt0983193 globes:19
tt0985694 razzies:7
tt0986233 bafta:18 cannes:79
tt0988045 globes:10
tt0993846 globes:10 critics:7
tt1007029 oscars:9,29 globes:13 bafta:22,40
tt1010048 oscars:0,7,13,18,26,30,31,41 globes:1,7,18,23 critics:0,5,17,30,35 bafta:0,17,28,36,39,41,45 actor:0
tt1013753 oscars:8,14 critics:6,14 actor:1
tt1014759 oscars:21,32 critics:22,26 bafta:37,40
tt1016150 oscars:18,27,30,32 bafta:0,5,17,28,36,41,45
tt1016205 cannes:43
tt1020072 oscars:31 globes:24 critics:31
tt1020773 cannes:50
tt1023490 cannes:88
tt1024648 oscars:0,13,26 globes:1,7 critics:0,5 bafta:0,17,39 actor:0
tt1032821 cannes:102
tt1032846 cannes:0
tt1032856 cannes:99
tt1032863 bafta:7
tt1033575 oscars:13 globes:1,9 critics:6
tt1037228 cannes:99
tt1042424 cannes:109
tt1045658 oscars:9 globes:14 critics:7,10,14,21 bafta:28 actor:2
tt1045670 globes:14
tt1046173 razzies:7
tt1049413 oscars:16,30 globes:19,23 critics:19,30 bafta:1,41
tt1055369 razzies:0,3,10
tt1065073 oscars:11 globes:1,7,17 critics:0,5,13,35 bafta:0,17,26 actor:4
tt1068646 cannes:0
tt1068649 bafta:5
tt1069238 oscars:27
tt1070874 globes:18 critics:14,25 actor:0
tt1071820 bafta:44
tt1072716 cannes:6
tt1074638 oscars:31,42 globes:24 critics:8,18,31 bafta:13,41 actor:5
tt1084950 critics:9
tt1091191 critics:8,18 actor:5
tt1095091 bafta:7
tt1100089 cannes:46
tt1103153 razzies:4
tt1112840 cannes:14
tt1113829 critics:24
tt1114677 razzies:6
tt1118511 bafta:44
tt1119646 globes:2 critics:21
tt1125849 globes:9,24 critics:31 bafta:19
tt1126590 globes:14
tt1126591 globes:24
tt1132620 critics:2 bafta:5
tt1135503 globes:14 critics:9
tt1136608 critics:26
tt1149362 globes:6 cannes:0
tt1155592 oscars:24 critics:24 bafta:13
tt1156143 cannes:94
tt1160419 oscars:18,26,30,32,41,43 globes:23 critics:28,30,34 bafta:36,41,43,45,46
tt1164999 cannes:48
tt1174732 bafta:22
tt1182345 bafta:18
tt1185616 globes:6 critics:2
tt1186369 cannes:55
tt1189073 bafta:5
tt1192628 oscars:16 critics:19 bafta:1
tt1193138 globes:18 critics:15 bafta:28
tt1201607 critics:26,32 bafta:46 actor:5
tt1204340 bafta:18
tt1204342 oscars:31 critics:31
tt1206885 razzies:28,31
tt1210166 critics:15
tt1210819 razzies:31
tt1213641 oscars:43 globes:23 critics:25,30
tt1217209 oscars:16 globes:19 bafta:1
tt1229827 razzies:4
tt1232200 razzies:4,10
tt1232776 bafta:13 cannes:88
tt1232785 cannes:22
tt1233381 cannes:46
tt1235166 bafta:5 cannes:43
tt1244592 cannes:25
tt1255919 razzies:0,3,6,31
tt1261945 razzies:5,8,27
tt1262426 oscars:21,32 globes:26 critics:5,22,28 bafta:37,43
tt1263670 oscars:8,31 globes:9,24 critics:6,31 actor:1
tt1276104 critics:29
tt1279111 critics:24
tt1280548 oscars:28
tt1282140 critics:21
tt1285016 oscars:13,26,30 globes:1,7,18,23 critics:0,5,15,30 bafta:17,28,39
tt1287878 cannes:55
tt1291150 razzies:7
tt1302006 critics:14
tt1305806 oscars:27
tt1308728 razzies:5
tt1311090 bafta:7
tt1312221 oscars:21,29,32 critics:12,22,26,28 bafta:37,40,43
tt1313104 oscars:24 critics:24
tt1315981 bafta:19
tt1318514 critics:34
tt1325004 razzies:6
tt1333125 razzies:0,3,10
tt1337051 cannes:101
tt1340107 oscars:27 globes:6
tt1340123 cannes:79
tt1340800 bafta:13,28
tt1341167 bafta:18
tt1343092 oscars:21,32 critics:4,22 bafta:37,43
tt1356896 bafta:8
tt1356928 cannes:112
tt1360065 oscars:25
tt1361566 oscars:17
tt1365050 actor:3
tt1371111 critics:26
tt1375666 oscars:18,41,42,43 critics:4,18,20,25,32,34 bafta:43,45,46 actor:5
tt1379182 cannes:107
tt1386697 oscars:29 critics:11
tt1392170 critics:11
tt1392190 oscars:21,26,29,32,41,42 critics:4,5,8,11,18,22,25,26,34 bafta:37,39,40,43 actor:5
tt1403865 critics:35 bafta:36
tt1422119 cannes:55
tt1423592 cannes:46
tt1423894 globes:10
tt1424432 bafta:38,39
tt1426378 cannes:112
tt1431045 critics:7,21
tt1435460 cannes:25
tt1440129 razzies:7
tt1445520 cannes:55
tt1451762 cannes:46
tt1452626 cannes:107
tt1454029 oscars:11 globes:17 critics:9,13,14 bafta:26 actor:0,2,4
tt1454468 oscars:7,18,26,30,41,42,43 globes:7 critics:5,11,20,25,29,30,34 bafta:13,17,36,41,45,46
tt1469304 razzies:15
tt1478338 critics:21
tt1485796 globes:24
tt1488589 oscars:16 globes:19 critics:19 bafta:1
tt1490017 critics:19 bafta:1
tt1502712 razzies:0,3,31
tt1504320 oscars:0,7,8,14 globes:9 critics:6,16 bafta:0,13,19,25,26,30,41 actor:0,1
tt1509636 cannes:48
tt1517092 bafta:7
tt1517268 oscars:31 globes:24,26 critics:16,21,22,26,28,31
tt1517451 oscars:31 globes:24 critics:9,31 bafta:41
tt1520428 oscars:28
tt1527186 cannes:50
tt1532503 oscars:10 globes:16 critics:12 bafta:25 actor:3
tt1534484 cannes:35
tt1535109 bafta:25
tt1536048 globes:24
tt1537401 cannes:79
tt1537776 cannes:36
tt1542344 critics:31
tt1543539 oscars:25
tt1560747 critics:12
tt1563725 oscars:17
tt1564367 razzies:3,4
tt1566648 critics:24
tt1568346 oscars:26 critics:25
tt1568911 critics:20
tt1588337 cannes:43
tt1588895 cannes:0
tt1596363 oscars:13 critics:7,15,21 bafta:28
tt1602620 oscars:27 globes:6 critics:2 bafta:5,22 cannes:0
tt1605783 oscars:14 globes:18 critics:16
tt1608290 razzies:7
tt1617661 razzies:6
tt1619029 critics:9,22,26 bafta:37
tt1624397 cannes:22
tt1630029 oscars:43 critics:34 bafta:46
tt1631323 oscars:28
tt1631867 critics:11
tt1637694 cannes:51
tt1639901 cannes:88
tt1644523 cannes:25
tt1645089 oscars:24
tt1646118 cannes:101
tt1646971 globes:19
tt1650048 cannes:51
tt1655389 razzies:0,10
tt1655420 globes:14
tt1655442 oscars:0,7,8,21,30 globes:2,10,23 critics:0,5,22,30 bafta:0,17,19,30,36,37,41 cannes:48 actor:1
tt1660302 cannes:51
tt1661420 cannes:88
tt1663202 oscars:7,8,18 globes:1,7,9 critics:6,20 bafta:0,17,19,36,45 actor:1
tt1669698 oscars:17
tt1673434 razzies:0,3,5,6,9,31,33
tt1684562 actor:5
tt1694573 bafta:7
tt1707386 oscars:11,29,41 globes:2,10,17 critics:13 bafta:26,40,43,45 actor:4
tt1723808 razzies:6
tt1725828 bafta:44
tt1727824 oscars:8,26,41,42 globes:1,9 bafta:19,45 actor:1
tt1735898 razzies:5
tt1745960 oscars:41 critics:20 actor:5
tt1754078 cannes:79
tt1754367 cannes:46
tt1754549 oscars:25
tt1757678 oscars:43 critics:34 bafta:46
tt1772341 critics:19
tt1774492 bafta:44
tt1778342 oscars:17
tt1780856 cannes:107
tt1781769 oscars:21 critics:4,22 bafta:37
tt1790885 oscars:42 globes:13 critics:9,25
tt1798709 oscars:14 globes:18 critics:16
tt1800241 globes:2,14,17 critics:10,14,21,26 bafta:26,30,40 actor:0
tt1806942 cannes:20
tt1809398 actor:5
tt1815862 razzies:4,6,32
tt1821549 cannes:48
tt1823664 razzies:31
tt1825683 oscars:21,30,32 critics:22,28,34 bafta:46 actor:0,5
tt1827487 cannes:43
tt1827512 cannes:43
tt1832382 oscars:27 globes:6 critics:2
tt1846487 cannes:43
tt1853728 oscars:10,14 globes:16,18 critics:16 bafta:25,30
tt1856101 oscars:18,43 critics:20 bafta:36,46
tt1860355 oscars:24
tt1895587 oscars:0,14 critics:0,14,16 bafta:30 actor:0
tt1922551 cannes:107
tt1924394 cannes:88
tt1925421 cannes:101
tt1926992 cannes:47
tt1942051 cannes:25
tt1943839 bafta:44
tt1950186 oscars:26,42 bafta:39
tt1950304 bafta:7
tt1956620 razzies:5
tt1964446 bafta:44
tt1966604 bafta:18
tt1979320 bafta:39
tt1979376 oscars:16 critics:19
tt1995335 bafta:51
tt2002605 bafta:50 cannes:26
tt2008562 cannes:112
tt2015381 critics:18,26
tt2017038 globes:23
tt2024544 oscars:0,11,13 globes:1 critics:0,13,15 bafta:0,19 actor:4
tt2041425 cannes:25
tt2042568 cannes:43
tt2042583 cannes:115
tt2066051 oscars:31 globes:10,24 critics:31
tt2070862 razzies:7
tt2076871 bafta:18
tt2080374 globes:17,18 bafta:26
tt2084970 oscars:13
tt2088735 oscars:28
tt2096673 oscars:16 globes:19 critics:19 bafta:1
tt2103281 critics:34
tt2106476 cannes:48
tt2109248 razzies:3,6
tt2119532 oscars:26,41 critics:8,18 bafta:39 actor:5
tt2121382 critics:2 cannes:101
tt2123210 oscars:25
tt2125435 critics:35 cannes:79
tt2125608 oscars:24 critics:24 bafta:38
tt2140371 oscars:25
tt2149702 bafta:7
tt2172584 cannes:50
tt2179136 oscars:42 critics:8
tt2201259 oscars:28
tt2203939 razzies:5
tt2239832 razzies:6
tt2240219 bafta:38
tt2245084 oscars:16
tt2258281 cannes:50,55
tt2267998 critics:15
tt2278388 oscars:21,29,30,32 globes:2 critics:4,21,22 bafta:30,37,40,41,43
tt2278871 critics:2,35 cannes:0
tt2294629 oscars:16,31 globes:19 critics:19,31 bafta:1
tt2304771 globes:24
tt2322441 razzies:0,4,5,10,32
tt2331143 cannes:88
tt2333784 razzies:6
tt2334649 cannes:41
tt2334873 oscars:9 globes:13 critics:9 bafta:22 actor:2
tt2345759 razzies:4
tt2358891 oscars:27 globes:6 bafta:5
tt2368749 cannes:107
tt2369281 cannes:25
tt2375605 bafta:38
tt2379713 oscars:31 globes:24
tt2380307 oscars:16,31 globes:19 critics:19,31 bafta:1
tt2381111 bafta:13
tt2382298 critics:24
tt2382320 oscars:31 globes:24 critics:31 bafta:39 actor:5
tt2388725 oscars:17
tt2396566 oscars:24 critics:24
tt2400275 cannes:88
tt2402927 cannes:50
tt2404461 cannes:50
tt2431286 bafta:28
tt2446980 globes:14
tt2473794 cannes:48
tt2488496 bafta:46
tt2543164 oscars:42 critics:15,29 bafta:45
tt2562232 oscars:0,7,14,18 globes:10,18 critics:6,7,14,16,20,25,30 bafta:36 actor:0
tt2582802 oscars:10,26,41 globes:16 critics:12 bafta:25,39,45 actor:3
tt2584384 oscars:13 critics:35 bafta:28
tt2609758 razzies:5
tt2671706 oscars:11 globes:17 critics:13 bafta:26 actor:1,4
tt2718492 oscars:27 bafta:5
tt2731348 bafta:38
tt2758880 cannes:0
tt2762506 cannes:88
tt2780146 bafta:7
tt2802154 globes:6 cannes:55
tt2814362 razzies:11
tt2820852 critics:31
tt2844798 cannes:107
tt2852376 cannes:46
tt2852400 cannes:55
tt2852406 cannes:112
tt2852458 cannes:47
tt2852470 cannes:107
tt2870648 oscars:24 critics:24 bafta:38
tt2894644 cannes:25
tt2901736 cannes:79
tt2910274 critics:10
tt2924484 oscars:25
tt2948356 oscars:16 globes:19 critics:19
tt2948372 oscars:16,30 globes:19,23 critics:30 bafta:1,41
tt2949338 bafta:7
tt2953050 oscars:16 globes:19 bafta:1
tt2974918 razzies:7
tt2975590 razzies:6,10,31,32
tt2980516 oscars:8 globes:9,23 bafta:13,19,28 actor:1
tt3011894 bafta:5
tt3034436 oscars:44
tt3040964 oscars:43 critics:34 bafta:46
tt3043542 oscars:17
tt3044244 cannes:43
tt3071532 oscars:28
tt3076658 globes:16 critics:12
tt3104988 critics:21
tt3152624 critics:10
tt3169706 bafta:18
tt3170832 oscars:9 globes:13 critics:9,35 bafta:22 actor:2
tt3170902 bafta:18
tt3183660 oscars:21 bafta:43
tt3228774 oscars:21 critics:22 bafta:37
tt3244512 cannes:49
tt3244652 bafta:44
tt3281548 oscars:21 critics:15 bafta:37
tt3291150 razzies:6,7
tt3296658 cannes:107
tt3316960 oscars:9 globes:13 critics:9 bafta:22 actor:2
tt3346410 oscars:28
tt3402138 critics:21
tt3449252 oscars:25
tt3450958 critics:34
tt3460252 oscars:30 globes:23 critics:30 bafta:41
tt3464902 cannes:88
tt3478962 cannes:50
tt3497650 cannes:16
tt3508840 cannes:46
tt3521126 globes:10 critics:7
tt3553976 cannes:47
tt3554046 razzies:4,31,32
tt3581652 oscars:11 globes:2,14,17 critics:13,25 bafta:26,27 actor:4
tt3610188 bafta:44
tt3612232 bafta:7
tt3612616 cannes:88
tt3658772 razzies:11
tt3659388 globes:2,10
tt3660370 cannes:54,79
tt3666024 cannes:113
tt3672606 cannes:25
tt3674140 cannes:113
tt3682448 oscars:10 bafta:25
tt3689498 oscars:17
tt3704428 globes:9 critics:26 bafta:19,27,37,40 razzies:6,32
tt3716530 globes:6,13 critics:2
tt3721936 cannes:88
tt3741834 bafta:25,28
tt3750872 globes:13 critics:9 actor:2
tt3783958 oscars:7,9,18,30,31,32 globes:2,7,10,14,18,23,24 critics:0,4,5,16,20,25,30,31 bafta:0,17,22,36,41 actor:2
tt3808342 oscars:27 globes:6 critics:2 bafta:5 cannes:43
tt3829254 oscars:17
tt3850496 cannes:55
tt3890160 critics:25 bafta:39
tt4009460 razzies:0,4,10,32
tt4016934 bafta:5
tt4034228 oscars:8,14 globes:9 critics:6,16,35 bafta:19,30
tt4044364 oscars:24 bafta:38
tt4082068 cannes:0
tt4136084 critics:10 bafta:40
tt4154796 critics:18,34 actor:5
tt4173478 cannes:47
tt4273292 bafta:18
tt4302938 bafta:1
tt4316758 cannes:35,39
tt4428814 cannes:48
tt4465564 razzies:7,31
tt4477536 razzies:10
tt4515684 cannes:115
tt4516050 cannes:25
tt4550098 globes:16
tt4554344 bafta:44
tt4555426 oscars:8,29 globes:9 critics:6,26 bafta:19,40 actor:1
tt4571288 oscars:28
tt4593060 razzies:31
tt4593108 cannes:101
tt4603226 bafta:38
tt4633694 oscars:16 globes:19 critics:19 bafta:1
tt4635372 cannes:111
tt4636046 cannes:111
tt4645368 cannes:43
tt4663992 cannes:79
tt4699444 cannes:56
tt4714782 cannes:46
tt4729430 bafta:1
tt4730986 cannes:79
tt4761112 globes:17
tt4771932 cannes:107
tt4772188 oscars:16 globes:19
tt4795680 bafta:7
tt4817576 oscars:28
tt4846340 actor:0
tt4877122 razzies:0,3,10,32
tt4912910 critics:18
tt4925292 globes:2,14
tt4936450 cannes:46
tt4945358 cannes:29
tt4975722 oscars:0,10,13 globes:1 critics:12,14 actor:3
tt4995540 globes:13
tt4995790 cannes:0
tt5013056 oscars:26,41,42 critics:25 bafta:45
tt5027774 oscars:9,10 globes:1,13,16,18 critics:9,12,14 bafta:0,13,22,25,30 actor:0,2,3
tt5040012 critics:20
tt5052448 oscars:14 critics:16,29
tt5083738 oscars:9 globes:14 critics:10,14 bafta:13,22,26,30,37,40,43
tt5095260 oscars:25
tt5108870 razzies:4,7
tt5117428 critics:31
tt5144072 oscars:25
tt5168192 bafta:13 cannes:0
tt5179598 razzies:11
tt5182856 cannes:101
tt5186714 oscars:27 cannes:48,55
tt5275892 oscars:24
tt5362988 cannes:47
tt5363618 oscars:26,41 critics:25 bafta:39,45
tt5462602 critics:21
tt5501104 cannes:107
tt5537002 globes:13 actor:2
tt5580036 oscars:11 globes:17 critics:10,13 bafta:26 actor:4
tt5580390 oscars:0,7,30,32 globes:7,23 critics:0,5,28,30 bafta:17,41,43
tt5592248 cannes:46
tt5593606 bafta:7
tt5598160 cannes:79
tt5613056 oscars:17
tt5619332 razzies:5
tt5628302 bafta:18
tt5638094 cannes:50
tt5639354 oscars:27
tt5646136 razzies:0,3,4,5
tt5649144 critics:35
tt5657846 razzies:6
tt5697572 razzies:0,3,6,7,10,32
tt5699202 cannes:25
tt5715874 cannes:55
tt5723272 globes:6 critics:2 cannes:50
tt5726616 oscars:13 critics:15 bafta:28
tt5742374 cannes:48,55
tt5749596 cannes:42
tt5776858 oscars:21 critics:22 bafta:37
tt5804038 bafta:38
tt5895028 bafta:38
tt6002452 bafta:44
tt6053438 critics:16
tt6073176 oscars:25
tt6135348 cannes:43
tt6155172 oscars:7,18,27 globes:6,7 critics:0,2,5,20 bafta:0,5,17,36
tt6186970 oscars:28
tt6208148 razzies:6,32
tt6212516 oscars:44
tt6213284 bafta:18
tt6217804 razzies:5
tt6217926 cannes:46
tt6263850 critics:21
tt6266538 oscars:29 globes:10 critics:6,7,26 bafta:39
tt6304162 cannes:88
tt6306400 cannes:98
tt6333060 oscars:24
tt6348138 globes:19
tt6390668 cannes:107
tt6394270 oscars:29 critics:26 bafta:40
tt6397762 cannes:101
tt6411984 cannes:104
tt6543652 cannes:46
tt6587046 oscars:16 globes:19 bafta:1
tt6644200 critics:29 actor:4
tt6652232 bafta:44
tt6673612 razzies:31
tt6710474 oscars:0,7,9,10,11,14,26 globes:14,16 critics:0,5,12,16,25 bafta:39 actor:0,2,3,4
tt6723592 oscars:43 critics:34 bafta:46
tt6725014 globes:6
tt6751668 oscars:0,7,14,27 globes:6 critics:2,5 bafta:5,30 cannes:0 actor:0
tt6752992 cannes:55
tt6768578 cannes:48
tt6776462 cannes:107
tt6794476 oscars:17
tt6857112 critics:29
tt6939026 oscars:25
tt6949578 cannes:39
tt6966692 oscars:0,10,14 globes:2,16,18 critics:12 bafta:25 actor:3
tt7003952 cannes:25
tt7014006 critics:35
tt7052494 razzies:4
tt7125860 oscars:11 globes:17 critics:13,15
tt7126948 actor:5
tt7129636 oscars:17
tt7131622 oscars:10,32 globes:2,16,18 critics:0,12,16,28 bafta:25 actor:3
tt7160372 oscars:27,41 bafta:5,13,45 cannes:43
tt7180730 bafta:7
tt7286456 oscars:8,30 globes:9,23 critics:6,30 bafta:19,27,41 actor:1
tt7322224 cannes:0
tt7332306 oscars:28
tt7349662 oscars:13 bafta:28 cannes:43
tt7378922 bafta:38
tt7541720 razzies:3,5,7
tt7549996 oscars:9 globes:13 critics:9 bafta:22 actor:2
tt7653254 oscars:11 globes:17 critics:13 bafta:26 actor:4
tt7775622 oscars:24 bafta:38
tt7869070 razzies:4
tt7955048 cannes:70
tt7976208 razzies:5
tt7979580 critics:19
tt8075192 cannes:0
tt8075496 oscars:17
tt8163822 oscars:28
tt8178634 oscars:31 globes:24 critics:2,31
tt8212958 cannes:101
tt8254556 cannes:79,98
tt8267604 cannes:88
tt8269552 cannes:55
tt8282042 cannes:47
tt8291806 cannes:48
tt8296592 cannes:56
tt8296622 cannes:25
tt8305116 cannes:50
tt8359822 cannes:46
tt8399288 cannes:88
tt8423962 cannes:101
tt8434110 cannes:79
tt8475674 bafta:44
tt8508734 bafta:18
tt8521718 globes:13
tt8526872 critics:21,22
tt8564902 razzies:4,32
tt8579674 oscars:18,41,43 globes:1,7 critics:5,20,25 bafta:0,13,17,36,43,45,46
tt8591606 cannes:39
tt8613070 cannes:55
tt8632862 razzies:4,7,32
tt8637428 globes:14
tt8637440 cannes:99
tt8721424 globes:10
tt8999762 oscars:8,18,30 globes:1,7,9 critics:6 bafta:17,19,36,41
tt9067182 bafta:27
tt9114286 oscars:21 globes:17 critics:13,22
tt9115530 oscars:9,29 critics:9,26 bafta:40 actor:2
tt9193806 bafta:7
tt9204204 cannes:50
tt9206516 cannes:79
tt9317274 cannes:98
tt9351980 oscars:24
tt9362722 critics:19
tt9457730 bafta:8
tt9464038 oscars:17
tt9484998 critics:21
tt9603208 critics:33 actor:5
tt9603212 actor:5
tt9617456 bafta:38
tt9620288 oscars:8 globes:9 critics:6 bafta:19 actor:1
tt9620292 oscars:14 critics:9,16 bafta:13,30
tt9652782 bafta:18
tt9660502 cannes:43
tt9770150 oscars:0,7,9 globes:1,7 critics:0,5,15,20 bafta:0,17,22,36
tt9784798 oscars:10,31 globes:16 critics:12 bafta:25 actor:3
tt9812474 cannes:110
tt9893250 globes:14
tt10115562 cannes:98
tt10128846 razzies:3,6
tt10155342 cannes:99
tt10199586 cannes:43
tt10199590 cannes:88
tt10199640 cannes:47
tt10199670 cannes:112
tt10209960 bafta:44
tt10214916 cannes:25
tt10262648 cannes:43
tt10272386 oscars:8,13 bafta:19,28
tt10288566 oscars:27 bafta:5
tt10293406 oscars:7 globes:1,7,16 critics:0,5,15,20 bafta:0,17
tt10354106 cannes:43
tt10366460 oscars:0,10,13 critics:12 bafta:25,28 actor:0,3
tt10370710 cannes:50
tt10397932 oscars:25 bafta:7
tt10399622 cannes:79
tt10514222 oscars:21,29 globes:9 critics:6,22,26 bafta:37,40 actor:1,2
tt10612922 critics:31
tt10618286 oscars:18,32 critics:28 bafta:43
tt10627584 globes:24
tt10633456 oscars:11 globes:6 critics:2,35 bafta:26 actor:4
tt10640346 globes:23 critics:28 bafta:43
tt10692788 bafta:22
tt10696784 bafta:18
tt10886166 razzies:10
tt10944760 cannes:0
tt11057302 razzies:0,5,10
tt11214590 razzies:6
tt11271038 critics:21 bafta:30
tt11315808 razzies:31,32
tt11422728 oscars:24
tt11474480 bafta:7
tt11563598 actor:1
tt11564570 critics:14,21
tt11643154 oscars:25
tt11768948 oscars:17
tt11777738 cannes:43
tt11813216 globes:2,10,18 bafta:13,25,26,30
tt11899784 cannes:30
tt11924384 oscars:28
tt11992694 cannes:98
tt12253164 cannes:47
tt12477480 cannes:46
tt12494638 cannes:88
tt12594020 cannes:25
tt12789558 oscars:14 globes:18 critics:14,16,35 bafta:13
tt12885272 razzies:0,3,5,7,10
tt12888462 oscars:24 bafta:38
tt13006574 cannes:54
tt13021784 cannes:25
tt13056052 cannes:48
tt13143964 globes:2,10 critics:13 razzies:6,32
tt13186306 razzies:0,3,4,10,31
tt13231544 cannes:50
tt13283710 bafta:44
tt13472984 oscars:28
tt13669038 oscars:13 critics:15
tt13694628 cannes:48
tt13827606 cannes:108
tt13833688 oscars:8,29 critics:6 actor:1
tt13989524 razzies:0,4
tt14039582 oscars:27 globes:6 critics:2 bafta:5 cannes:55
tt14203994 bafta:44
tt14205554 oscars:16,31 globes:19,24 critics:19,31
tt14208870 globes:1,7 critics:35
tt14230458 oscars:9,21,29,32 globes:2,14 critics:9 bafta:22,37,40,43,46
tt14330672 cannes:100
tt14444726 globes:13 critics:9,30 bafta:22
tt14513236 oscars:25
tt14625872 oscars:28 bafta:7
tt14641542 cannes:88
tt14775666 cannes:107
tt14775784 cannes:101
tt14849194 oscars:11 globes:10,17 critics:6,13,35 bafta:26,27 actor:4
tt14875820 razzies:5
tt14905854 oscars:9 globes:1,13 critics:9 bafta:13,22 actor:2
tt14914430 razzies:4,7
tt14961016 oscars:27 globes:13
tt14994868 cannes:25
tt15239678 oscars:41,43 critics:34 bafta:45,46
tt15301048 globes:6
tt15307068 cannes:47
tt15331186 razzies:3
tt15398776 oscars:0,7,8,10,18,26,30 globes:1,7,9,16,23 critics:0,5,12,14,20,25,30,34 bafta:0,17,19,25,36,39,41 actor:0,1,3
tt15437986 cannes:98
tt15452062 cannes:55
tt15670622 bafta:7
tt16227002 cannes:79
tt16311594 oscars:41 critics:25,32 bafta:45
tt16426418 globes:23 critics:25,30
tt16968450 oscars:28
tt17009710 oscars:14 globes:6,18 critics:2 bafta:30 cannes:0
tt17041964 oscars:24 bafta:38
tt17163970 bafta:1,2
tt17526714 oscars:29 globes:14 critics:9,16,26 bafta:40 cannes:55 actor:2
tt18317064 cannes:64
tt18382328 bafta:18
tt18382850 globes:14
tt18550140 cannes:50
tt18559464 critics:35
tt19296334 cannes:35
tt19296428 cannes:35
tt19623240 razzies:0,3,10,31,32
tt19652910 cannes:88
tt19719862 cannes:107
tt19719940 cannes:99
tt19719976 cannes:101
tt19760052 cannes:46
tt19770238 bafta:18
tt19785426 cannes:56
tt19837932 oscars:28
tt19844654 cannes:25
tt20215234 oscars:13 globes:18 critics:14,15 bafta:0,13,28,39 actor:0
tt20221436 oscars:11,31 globes:2,6,17,24 critics:2,13,31 bafta:5,26 cannes:50,88 actor:4
tt20519854 cannes:25
tt21027780 cannes:88
tt21086802 cannes:103
tt21097228 globes:10
tt21188986 cannes:88
tt21317634 razzies:5
tt21823606 oscars:10 globes:16 critics:12,21 bafta:25,30 actor:3
tt22237964 cannes:107
tt22408160 cannes:48
tt22667880 oscars:17 bafta:44
tt22890246 cannes:107
tt23289160 oscars:43
tt23561236 oscars:13 critics:15 bafta:28
tt23628262 oscars:25
tt23736044 cannes:55
tt24082438 oscars:24 bafta:38
tt24850708 razzies:7
tt25750836 cannes:101
tt26439204 razzies:4
tt26440800 bafta:7
tt26443597 bafta:1
tt26581740 oscars:11 critics:13 actor:4
tt26745321 cannes:79
tt26769826 bafta:7
tt26899410 bafta:44
tt27005617 cannes:20
tt27180099 cannes:46
tt27367464 bafta:18
tt27449033 bafta:44
tt27502245 cannes:54
tt27503384 cannes:48
tt27714581 oscars:27 globes:16 bafta:5 cannes:43
tt27847051 globes:6,9 critics:2 cannes:46,48
tt27895331 bafta:7
tt27902121 bafta:38
tt28131427 cannes:107
tt28298265 cannes:35
tt28326501 cannes:50
tt28607951 oscars:0,7,9,14,26 critics:0 bafta:22,27 cannes:0
tt28690468 cannes:88
tt28768679 bafta:44
tt28768883 oscars:17
tt29002950 cannes:96
tt29118186 oscars:25
tt29279937 cannes:101
tt29296048 cannes:47
tt29497240 oscars:25
tt29623480 critics:19
tt29768334 critics:20
tt29795707 oscars:17
tt30144839 oscars:0,7,10,12,13,26 globes:2,7,17,18 critics:0,5,15 bafta:0,17,25,28,36,39 actor:3
tt30953759 oscars:24
tt31193180 oscars:8,14,18,30 globes:23,26 critics:14,16,30,35 bafta:26,30,41 actor:0,1
tt31514146 bafta:19,27
tt31956123 razzies:6
tt32001482 razzies:6
tt32083311 cannes:47
tt32086034 cannes:114
tt32086046 cannes:98,101
tt32086077 cannes:43
tt32178949 cannes:96
tt32298285 cannes:88
tt32321317 cannes:56
tt32909489 cannes:55
tt32916440 globes:10 critics:6
tt33035197 bafta:2
tt33070476 bafta:47
tt33365259 oscars:28
tt33508491 oscars:28
tt34734841 cannes:47
tt34965515 oscars:24 bafta:38
tt35410859 cannes:0
tt35468881 cannes:28
tt35511966 cannes:46
tt35695538 bafta:18
tt35715953 cannes:49
tt35875811 bafta:7
tt36491653 cannes:0
tt36544524 cannes:101
tt36580119 cannes:79
tt36639956 cannes:112
tt36642485 cannes:51
tt36724190 cannes:25
tt36834996 cannes:50
tt36956820 oscars:17
tt37118301 cannes:43
tt37242334 cannes:13
tt37304295 cannes:46
tt37798645 oscars:25
tt38820979 cannes:79
tt38955417 bafta:8
tt38969799 bafta:8
tt38970224 bafta:47
tt38985222 bafta:8
tt38991402 bafta:8
tt39045767 bafta:38
tt39141275 bafta:8
tt39196977 bafta:51
tt39328391 cannes:48
tt41592057 cannes:107
tt41592077 cannes:51
tt41592086 cannes:49
tt41593304 cannes:55
tt42004508 cannes:25
`;
