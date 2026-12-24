// Short King James Version verses (public domain) for "Swap for a verse" mode.
// Each theme lists the nearby words that call for it. When none of them are near
// the curse word, a random verse from "any" is used.
export const THEMES = {
  anger: {
    cues: ["angry","mad","annoy","hate","furious","frustrat","irritat","rage","pissed","stupid","idiot","sick of","fed up"],
    verses: [
      ["Be ye angry, and sin not.", "Ephesians 4:26"],
      ["A soft answer turneth away wrath.", "Proverbs 15:1"],
      ["He that is slow to anger is better than the mighty.", "Proverbs 16:32"],
      ["Be swift to hear, slow to speak, slow to wrath.", "James 1:19"]
    ]
  },
  tired: {
    cues: ["tired","exhaust","sleep","long day","long week","burn","drain","worn","weary","so late"],
    verses: [
      ["Come unto me, all ye that labour and are heavy laden.", "Matthew 11:28"],
      ["They that wait upon the LORD shall renew their strength.", "Isaiah 40:31"],
      ["He giveth power to the faint.", "Isaiah 40:29"]
    ]
  },
  worry: {
    cues: ["scared","afraid","fear","worr","nervous","anxi","stress","panic","freak","overwhelm"],
    verses: [
      ["Fear thou not; for I am with thee.", "Isaiah 41:10"],
      ["Casting all your care upon him; for he careth for you.", "1 Peter 5:7"],
      ["Be careful for nothing.", "Philippians 4:6"]
    ]
  },
  work: {
    cues: ["work","job","boss","code","bug","error","broke","fix","crash","computer","deadline","meeting","email","app","build","fail"],
    verses: [
      ["Whatsoever ye do, do it heartily, as to the Lord.", "Colossians 3:23"],
      ["Commit thy works unto the LORD.", "Proverbs 16:3"],
      ["Let us not be weary in well doing.", "Galatians 6:9"]
    ]
  },
  money: {
    cues: ["money","pay","bill","rent","price","cost","expensive","cheap","dollar","bank","broke","debt","tax"],
    verses: [
      ["My God shall supply all your need.", "Philippians 4:19"],
      ["Lay not up for yourselves treasures upon earth.", "Matthew 6:19"]
    ]
  },
  food: {
    cues: ["food","eat","hungry","cook","brunch","coffee","dinner","lunch","breakfast","recipe","delicious","taste"],
    verses: [
      ["O taste and see that the LORD is good.", "Psalm 34:8"],
      ["Give us this day our daily bread.", "Matthew 6:11"]
    ]
  },
  joy: {
    cues: ["awesome","amazing","great","love","happy","cool","good","beautiful","yes","win","best","excited","finally","perfect"],
    verses: [
      ["This is the day which the LORD hath made.", "Psalm 118:24"],
      ["Rejoice in the Lord alway.", "Philippians 4:4"],
      ["A merry heart doeth good like a medicine.", "Proverbs 17:22"],
      ["The joy of the LORD is your strength.", "Nehemiah 8:10"]
    ]
  },
  people: {
    cues: [" he "," she "," they "," him "," her ","friend","family","kid","mom","dad","husband","wife","neighbor","people","guy","coworker"],
    verses: [
      ["Be ye kind one to another.", "Ephesians 4:32"],
      ["Thou shalt love thy neighbour as thyself.", "Matthew 22:39"],
      ["Charity suffereth long, and is kind.", "1 Corinthians 13:4"]
    ]
  },
  any: {
    cues: [],
    verses: [
      ["Be still, and know that I am God.", "Psalm 46:10"],
      ["Set a watch, O LORD, before my mouth.", "Psalm 141:3"],
      ["Let your speech be alway with grace.", "Colossians 4:6"],
      ["Pray without ceasing.", "1 Thessalonians 5:17"],
      ["Be kindly affectioned one to another.", "Romans 12:10"],
      ["Let all your things be done with charity.", "1 Corinthians 16:14"]
    ]
  }
};

