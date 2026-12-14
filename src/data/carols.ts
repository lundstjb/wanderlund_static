// Songbook data for the /carols/ page. Every text here is a traditional,
// public-domain carol. Do not add songs whose lyrics are still under
// copyright: this repository and the deployed page are both public.

export type Mood = "lively" | "gentle" | "finale";

export interface Carol {
  id: string;
  title: string;
  credit: string;
  mood: Mood;
  /** Easy enough for young kids to follow. */
  kid: boolean;
  /** A small task for kids while the song is sung. */
  job: string;
  verses: string[];
  chorus?: string;
  /** Sing the chorus once before the first verse. */
  chorusFirst?: boolean;
  chorusLabel?: string;
  /** What to call each verse in the sing view, such as "Day". */
  unit?: string;
}

export interface Section {
  kind: "v" | "c";
  label: string;
  text: string;
}

export const MOODS: Record<Mood, string> = {
  lively: "Lively",
  gentle: "Gentle",
  finale: "Big finish",
};

/** Songs in a new phone's setlist before anyone edits it. */
export const STARTER = [
  "jingle-bells",
  "deck-the-halls",
  "silent-night",
  "joy-to-the-world",
  "we-wish-you",
];

function twelveDays(): string[] {
  const ordinals = [
    "first", "second", "third", "fourth", "fifth", "sixth",
    "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth",
  ];
  const gifts = [
    "A partridge in a pear tree", "Two turtle doves", "Three French hens",
    "Four calling birds", "Five gold rings", "Six geese a-laying",
    "Seven swans a-swimming", "Eight maids a-milking", "Nine ladies dancing",
    "Ten lords a-leaping", "Eleven pipers piping", "Twelve drummers drumming",
  ];
  return ordinals.map((ordinal, i) => {
    const lines = [`On the ${ordinal} day of Christmas`, "My true love gave to me:"];
    for (let k = i + 1; k >= 1; k--) {
      const gift = k === 1 && i > 0 ? "And a partridge in a pear tree" : gifts[k - 1];
      lines.push(gift + (k === 1 ? "." : ","));
    }
    return lines.join("\n");
  });
}

function threeShips(): string[] {
  const openers = [
    "I saw three ships come sailing in",
    "And what was in those ships all three?",
    "Our Saviour Christ and his lady",
    "Pray, whither sailed those ships all three?",
    "O, they sailed into Bethlehem",
    "And all the bells on earth shall ring",
    "And all the angels in heaven shall sing",
    "And all the souls on earth shall sing",
    "Then let us all rejoice again",
  ];
  return openers.map(
    (line) => `${line},\nOn Christmas Day, on Christmas Day;\n${line},\nOn Christmas Day in the morning.`,
  );
}

export const CAROLS: Carol[] = [
  {
    id: "jingle-bells",
    title: "Jingle Bells",
    credit: "James Lord Pierpont, 1857",
    mood: "lively",
    kid: true,
    job: 'Jingle your keys on every "jingle bells."',
    verses: [
      "Dashing through the snow\nIn a one-horse open sleigh,\nO'er the fields we go,\nLaughing all the way.\nBells on bobtail ring,\nMaking spirits bright,\nWhat fun it is to ride and sing\nA sleighing song tonight!",
      "A day or two ago,\nI thought I'd take a ride,\nAnd soon Miss Fanny Bright\nWas seated by my side;\nThe horse was lean and lank,\nMisfortune seemed his lot,\nHe got into a drifted bank,\nAnd we, we got upsot.",
    ],
    chorus:
      "Jingle bells, jingle bells,\nJingle all the way.\nOh! what fun it is to ride\nIn a one-horse open sleigh, hey!\nJingle bells, jingle bells,\nJingle all the way.\nOh! what fun it is to ride\nIn a one-horse open sleigh!",
  },
  {
    id: "deck-the-halls",
    title: "Deck the Halls",
    credit: "Traditional Welsh melody, English words 1862",
    mood: "lively",
    kid: true,
    job: "Sing the fa-la-la-las the loudest.",
    verses: [
      "Deck the halls with boughs of holly,\nFa la la la la, la la la la.\n'Tis the season to be jolly,\nFa la la la la, la la la la.\nDon we now our gay apparel,\nFa la la, la la la, la la la.\nTroll the ancient Yuletide carol,\nFa la la la la, la la la la.",
      "See the blazing Yule before us,\nFa la la la la, la la la la.\nStrike the harp and join the chorus.\nFa la la la la, la la la la.\nFollow me in merry measure,\nFa la la, la la la, la la la.\nWhile I tell of Yuletide treasure,\nFa la la la la, la la la la.",
      "Fast away the old year passes,\nFa la la la la, la la la la.\nHail the new, ye lads and lasses,\nFa la la la la, la la la la.\nSing we joyous, all together,\nFa la la, la la la, la la la.\nHeedless of the wind and weather,\nFa la la la la, la la la la.",
    ],
  },
  {
    id: "we-wish-you",
    title: "We Wish You a Merry Christmas",
    credit: "Traditional English carol",
    mood: "lively",
    kid: true,
    job: 'Shout "figgy pudding!" when it comes around.',
    chorusFirst: true,
    chorusLabel: "Everyone, all together",
    verses: [
      "Oh, bring us some figgy pudding,\nOh, bring us some figgy pudding,\nOh, bring us some figgy pudding,\nAnd bring it right here!",
      "We won't go until we get some,\nWe won't go until we get some,\nWe won't go until we get some,\nSo bring it right here!",
    ],
    chorus:
      "We wish you a merry Christmas,\nWe wish you a merry Christmas,\nWe wish you a merry Christmas\nAnd a happy New Year!\nGood tidings we bring\nTo you and your kin;\nGood tidings for Christmas\nAnd a happy New Year!",
  },
  {
    id: "up-on-the-housetop",
    title: "Up on the Housetop",
    credit: "Benjamin Hanby, 1864",
    mood: "lively",
    kid: true,
    job: 'Tap your fingers "click, click, click" like reindeer hooves.',
    verses: [
      "Up on the housetop reindeer pause,\nOut jumps good old Santa Claus;\nDown through the chimney with lots of toys,\nAll for the little ones, Christmas joys.",
      "First comes the stocking of little Nell;\nOh, dear Santa, fill it well;\nGive her a dolly that laughs and cries,\nOne that will open and shut her eyes.",
      "Next comes the stocking of little Will;\nOh, just see what a glorious fill!\nHere is a hammer and lots of tacks,\nAlso a ball and a whip that cracks.",
    ],
    chorus:
      "Ho, ho, ho! Who wouldn't go!\nHo, ho, ho! Who wouldn't go!\nUp on the housetop, click, click, click,\nDown through the chimney with good Saint Nick.",
  },
  {
    id: "jolly-old-st-nicholas",
    title: "Jolly Old St. Nicholas",
    credit: "Emily Huntington Miller, 1865",
    mood: "lively",
    kid: true,
    job: "Whisper the secret lines, then cheer at the end.",
    verses: [
      "Jolly old Saint Nicholas,\nLean your ear this way!\nDon't you tell a single soul\nWhat I'm going to say;\nChristmas Eve is coming soon;\nNow, you dear old man,\nWhisper what you'll bring to me;\nTell me if you can.",
      "When the clock is striking twelve,\nWhen I'm fast asleep,\nDown the chimney broad and black,\nWith your pack you'll creep;\nAll the stockings you will find\nHanging in a row;\nMine will be the shortest one,\nYou'll be sure to know.",
      "Johnny wants a pair of skates;\nSusy wants a sled;\nNellie wants a picture book,\nYellow, blue, and red;\nNow I think I'll leave to you\nWhat to give the rest;\nChoose for me, dear Santa Claus,\nYou will know the best.",
    ],
  },
  {
    id: "twelve-days",
    title: "The Twelve Days of Christmas",
    credit: "Traditional English carol, 1780",
    mood: "lively",
    kid: true,
    unit: "Day",
    job: "Hold up fingers for the day count, one more each time.",
    verses: twelveDays(),
  },
  {
    id: "here-we-come-a-wassailing",
    title: "Here We Come A-wassailing",
    credit: "Traditional English carol",
    mood: "lively",
    kid: true,
    job: "Wave hello to whoever opens the door.",
    chorusLabel: "Refrain · everyone",
    verses: [
      "Here we come a-wassailing\nAmong the leaves so green;\nHere we come a-wand'ring\nSo fair to be seen.",
      "We are not daily beggars\nThat beg from door to door;\nBut we are neighbours' children,\nWhom you have seen before.",
      "Good master and good mistress,\nAs you sit by the fire,\nPray think of us poor children\nWho wander in the mire.",
      "God bless the master of this house,\nLikewise the mistress too,\nAnd all the little children\nThat round the table go.",
    ],
    chorus:
      "Love and joy come to you,\nAnd to you your wassail too;\nAnd God bless you and send you a happy New Year,\nAnd God send you a happy New Year.",
  },
  {
    id: "i-saw-three-ships",
    title: "I Saw Three Ships",
    credit: "Traditional English carol",
    mood: "lively",
    kid: true,
    job: "Count the ships on your fingers: one, two, three.",
    verses: threeShips(),
  },
  {
    id: "god-rest-ye",
    title: "God Rest Ye Merry, Gentlemen",
    credit: "Traditional English carol",
    mood: "lively",
    kid: false,
    job: 'Join in strong on "comfort and joy."',
    chorusLabel: "Refrain · everyone",
    verses: [
      "God rest ye merry, gentlemen,\nLet nothing you dismay,\nRemember Christ our Saviour\nWas born on Christmas day,\nTo save us all from Satan's power\nWhen we were gone astray.",
      "In Bethlehem, in Israel,\nThis blessed Babe was born\nAnd laid within a manger\nUpon this blessed morn;\nThe which His mother Mary\nDid nothing take in scorn.",
      "From God our heavenly Father\nA blessed angel came;\nAnd unto certain shepherds\nBrought tidings of the same,\nHow that in Bethlehem was born\nThe Son of God by name.",
    ],
    chorus: "O tidings of comfort and joy,\nComfort and joy;\nO tidings of comfort and joy!",
  },
  {
    id: "good-king-wenceslas",
    title: "Good King Wenceslas",
    credit: "John Mason Neale, 1853",
    mood: "lively",
    kid: false,
    job: "Walk in the leader's footsteps, like the page in the snow.",
    verses: [
      "Good King Wenceslas looked out\nOn the feast of Stephen,\nWhen the snow lay round about,\nDeep and crisp and even;\nBrightly shone the moon that night,\nThough the frost was cruel,\nWhen a poor man came in sight,\nGath'ring winter fuel.",
      "\"Hither, page, and stand by me,\nIf thou know'st it, telling,\nYonder peasant, who is he?\nWhere and what his dwelling?\"\n\"Sire, he lives a good league hence,\nUnderneath the mountain;\nRight against the forest fence,\nBy Saint Agnes' fountain.\"",
      "\"Bring me flesh, and bring me wine,\nBring me pine logs hither:\nThou and I will see him dine,\nWhen we bear them thither.\"\nPage and monarch, forth they went,\nForth they went together;\nThrough the rude wind's wild lament\nAnd the bitter weather.",
      "\"Sire, the night is darker now,\nAnd the wind blows stronger;\nFails my heart, I know not how;\nI can go no longer.\"\n\"Mark my footsteps, good my page;\nTread thou in them boldly:\nThou shalt find the winter's rage\nFreeze thy blood less coldly.\"",
      "In his master's steps he trod,\nWhere the snow lay dinted;\nHeat was in the very sod\nWhich the saint had printed.\nTherefore, Christian men, be sure,\nWealth or rank possessing,\nYe who now will bless the poor,\nShall yourselves find blessing.",
    ],
  },
  {
    id: "holly-and-ivy",
    title: "The Holly and the Ivy",
    credit: "Traditional English carol",
    mood: "lively",
    kid: false,
    job: "Spot something green at each house: holly, a wreath, a pine.",
    chorusLabel: "Refrain · everyone",
    verses: [
      "The holly and the ivy,\nWhen they are both full grown,\nOf all the trees that are in the wood,\nThe holly bears the crown.",
      "The holly bears a blossom,\nAs white as the lily flower,\nAnd Mary bore sweet Jesus Christ,\nTo be our sweet Saviour.",
      "The holly bears a berry,\nAs red as any blood,\nAnd Mary bore sweet Jesus Christ\nTo do poor sinners good.",
      "The holly bears a prickle,\nAs sharp as any thorn,\nAnd Mary bore sweet Jesus Christ\nOn Christmas Day in the morn.",
      "The holly bears a bark,\nAs bitter as any gall,\nAnd Mary bore sweet Jesus Christ\nFor to redeem us all.",
      "The holly and the ivy,\nWhen they are both full grown,\nOf all the trees that are in the wood,\nThe holly bears the crown.",
    ],
    chorus:
      "O, the rising of the sun,\nAnd the running of the deer,\nThe playing of the merry organ,\nSweet singing in the choir.",
  },
  {
    id: "silent-night",
    title: "Silent Night",
    credit: "Joseph Mohr and Franz Gruber, 1818. English: John Freeman Young, 1859",
    mood: "gentle",
    kid: true,
    job: "Hold a phone flashlight like a candle and sway slowly.",
    verses: [
      "Silent night, holy night!\nAll is calm, all is bright\nRound yon virgin mother and child.\nHoly infant so tender and mild,\nSleep in heavenly peace,\nSleep in heavenly peace.",
      "Silent night, holy night!\nShepherds quake at the sight;\nGlories stream from heaven afar,\nHeavenly hosts sing Alleluia;\nChrist the Saviour is born!\nChrist the Saviour is born!",
      "Silent night, holy night!\nSon of God, love's pure light\nRadiant beams from thy holy face\nWith the dawn of redeeming grace,\nJesus, Lord, at thy birth,\nJesus, Lord, at thy birth.",
    ],
  },
  {
    id: "o-christmas-tree",
    title: "O Christmas Tree",
    credit: "Ernst Anschütz, 1824. English words as printed in 1913",
    mood: "gentle",
    kid: true,
    job: "Point to the best-lit tree on the street.",
    verses: [
      "O Christmas tree, O Christmas tree,\nHow lovely are thy branches!\nO Christmas tree, O Christmas tree,\nHow lovely are thy branches!\nNot only green when summer's here,\nBut in the coldest time of year.\nO Christmas tree, O Christmas tree,\nHow lovely are thy branches!",
    ],
  },
  {
    id: "away-in-a-manger",
    title: "Away in a Manger",
    credit: "Traditional, 1885",
    mood: "gentle",
    kid: true,
    job: "Rock a stuffed animal like a sleeping baby.",
    verses: [
      "Away in a manger, no crib for a bed,\nThe little Lord Jesus laid down His sweet head.\nThe stars in the bright sky looked down where He lay,\nThe little Lord Jesus asleep on the hay.",
      "The cattle are lowing, the baby awakes,\nBut little Lord Jesus, no crying He makes.\nI love Thee, Lord Jesus, look down from the sky,\nAnd stay by my cradle till morning is nigh.",
      "Be near me, Lord Jesus, I ask Thee to stay\nClose by me forever, and love me, I pray.\nBless all the dear children in Thy tender care,\nAnd fit us for heaven, to live with Thee there.",
    ],
  },
  {
    id: "what-child-is-this",
    title: "What Child Is This?",
    credit: "William Chatterton Dix, 1865",
    mood: "gentle",
    kid: false,
    job: "Rock your arms like a cradle on the refrain.",
    chorusLabel: "Refrain · everyone",
    verses: [
      "What Child is this, who, laid to rest,\nOn Mary's lap is sleeping?\nWhom angels greet with anthems sweet,\nWhile shepherds watch are keeping?",
      "Why lies He in such mean estate,\nWhere ox and ass are feeding?\nGood Christian, fear: for sinners here\nThe silent Word is pleading.",
      "So bring Him incense, gold, and myrrh,\nCome, peasant, king, to own Him;\nThe King of kings salvation brings,\nLet loving hearts enthrone Him.",
    ],
    chorus:
      "This, this is Christ the King,\nWhom shepherds guard and angels sing;\nHaste, haste to bring Him laud,\nThe Babe, the Son of Mary.",
  },
  {
    id: "first-noel",
    title: "The First Noel",
    credit: "Traditional English carol",
    mood: "gentle",
    kid: false,
    job: 'Wiggle a finger-star in the air on every "Noel."',
    chorusLabel: "Refrain · everyone",
    verses: [
      "The first Noel, the angel did say,\nWas to certain poor shepherds in fields as they lay;\nIn fields where they lay keeping their sheep,\nOn a cold winter's night that was so deep.",
      "They looked up and saw a star,\nShining in the east, beyond them far;\nAnd to the earth it gave great light,\nAnd so it continued both day and night.",
      "And by the light of that same star,\nThree wise men came from country far;\nTo seek for a king was their intent,\nAnd to follow the star wherever it went.",
      "This star drew nigh to the northwest,\nO'er Bethlehem it took its rest,\nAnd there it did both stop and stay,\nRight over the place where Jesus lay.",
    ],
    chorus: "Noel, Noel, Noel, Noel,\nBorn is the King of Israel.",
  },
  {
    id: "o-little-town",
    title: "O Little Town of Bethlehem",
    credit: "Phillips Brooks, 1868",
    mood: "gentle",
    kid: false,
    job: "Hum along softly while the grown-ups sing.",
    verses: [
      "O little town of Bethlehem,\nHow still we see thee lie!\nAbove thy deep and dreamless sleep\nThe silent stars go by;\nYet in thy dark streets shineth\nThe everlasting Light;\nThe hopes and fears of all the years\nAre met in thee tonight.",
      "For Christ is born of Mary,\nAnd gathered all above,\nWhile mortals sleep, the angels keep\nTheir watch of wondering love.\nO morning stars, together\nProclaim the holy birth,\nAnd praises sing to God the King,\nAnd peace to men on earth.",
      "How silently, how silently,\nThe wondrous gift is given!\nSo God imparts to human hearts\nThe blessings of His heaven.\nNo ear may hear His coming,\nBut in this world of sin,\nWhere meek souls will receive Him still,\nThe dear Christ enters in.",
      "O holy Child of Bethlehem,\nDescend to us, we pray;\nCast out our sin and enter in,\nBe born in us today.\nWe hear the Christmas angels\nThe great glad tidings tell;\nO come to us, abide with us,\nOur Lord Emmanuel.",
    ],
  },
  {
    id: "it-came-upon",
    title: "It Came Upon the Midnight Clear",
    credit: "Edmund Sears, 1849",
    mood: "gentle",
    kid: false,
    job: "Look up and spot the brightest star you can find.",
    verses: [
      "It came upon the midnight clear,\nThat glorious song of old,\nFrom angels bending near the earth\nTo touch their harps of gold:\n\"Peace on the earth, good will to men,\nFrom heaven's all-gracious King.\"\nThe world in solemn stillness lay\nTo hear the angels sing.",
      "Still through the cloven skies they come\nWith peaceful wings unfurled,\nAnd still their heavenly music floats\nO'er all the weary world;\nAbove its sad and lowly plains\nThey bend on hovering wing,\nAnd ever o'er its Babel sounds\nThe blessed angels sing.",
      "O ye beneath life's crushing load,\nWhose forms are bending low,\nWho toil along the climbing way\nWith painful steps and slow,\nLook now! for glad and golden hours\nCome swiftly on the wing;\nO rest beside the weary road\nAnd hear the angels sing!",
      "For lo! the days are hastening on,\nBy prophet bards foretold,\nWhen with the ever-circling years\nComes round the age of gold;\nWhen peace shall over all the earth\nIts ancient splendors fling,\nAnd the whole world send back the song\nWhich now the angels sing.",
    ],
  },
  {
    id: "we-three-kings",
    title: "We Three Kings",
    credit: "John Henry Hopkins Jr., 1857",
    mood: "gentle",
    kid: false,
    job: 'Carry a "gift" (a toy works) and present it on each verse.',
    chorusLabel: "Refrain · everyone",
    verses: [
      "We three kings of Orient are;\nBearing gifts we traverse afar,\nField and fountain, moor and mountain,\nFollowing yonder star.",
      "Born a King on Bethlehem's plain,\nGold I bring to crown Him again,\nKing forever, ceasing never,\nOver us all to reign.",
      "Frankincense to offer have I;\nIncense owns a Deity nigh;\nPrayer and praising, all men raising,\nWorship Him, God most high.",
      "Myrrh is mine; its bitter perfume\nBreathes a life of gathering gloom;\nSorrowing, sighing, bleeding, dying,\nSealed in the stone-cold tomb.",
      "Glorious now behold Him arise;\nKing and God and Sacrifice;\nAlleluia, Alleluia,\nSounds through the earth and skies.",
    ],
    chorus:
      "O star of wonder, star of night,\nStar with royal beauty bright,\nWestward leading, still proceeding,\nGuide us to thy perfect light.",
  },
  {
    id: "o-holy-night",
    title: "O Holy Night",
    credit: "Adolphe Adam, 1847. English: John Sullivan Dwight, 1855",
    mood: "finale",
    kid: false,
    job: 'Go quiet, then sing out big on "Fall on your knees!"',
    verses: [
      "O holy night! The stars are brightly shining,\nIt is the night of the dear Saviour's birth.\nLong lay the world in sin and error pining,\nTill He appeared and the soul felt its worth.\nA thrill of hope, the weary world rejoices,\nFor yonder breaks a new and glorious morn.\nFall on your knees! O hear the angel voices!\nO night divine, O night when Christ was born;\nO night divine, O night, O night divine!",
      "Led by the light of faith serenely beaming,\nWith glowing hearts by His cradle we stand.\nSo led by light of a star sweetly gleaming,\nHere came the wise men from Orient land.\nThe King of kings lay thus in lowly manger;\nIn all our trials born to be our friend.\nHe knows our need, to our weakness is no stranger,\nBehold your King! Before Him lowly bend!\nBehold your King, before Him lowly bend!",
      "Truly He taught us to love one another;\nHis law is love and His gospel is peace.\nChains shall He break for the slave is our brother;\nAnd in His name all oppression shall cease.\nSweet hymns of joy in grateful chorus raise we,\nLet all within us praise His holy name.\nChrist is the Lord! O praise His name forever,\nHis power and glory evermore proclaim.\nHis power and glory evermore proclaim.",
    ],
  },
  {
    id: "joy-to-the-world",
    title: "Joy to the World",
    credit: "Isaac Watts, 1719",
    mood: "finale",
    kid: false,
    job: 'Throw your arms up high on "Joy to the world!"',
    verses: [
      "Joy to the world! the Lord is come;\nLet earth receive her King;\nLet every heart prepare Him room,\nAnd heaven and nature sing,\nAnd heaven and nature sing,\nAnd heaven, and heaven and nature sing.",
      "Joy to the world! the Savior reigns;\nLet men their songs employ;\nWhile fields and floods, rocks, hills, and plains\nRepeat the sounding joy,\nRepeat the sounding joy,\nRepeat, repeat the sounding joy.",
      "No more let sins and sorrows grow,\nNor thorns infest the ground;\nHe comes to make His blessings flow\nFar as the curse is found,\nFar as the curse is found,\nFar as, far as the curse is found.",
      "He rules the world with truth and grace,\nAnd makes the nations prove\nThe glories of His righteousness,\nAnd wonders of His love,\nAnd wonders of His love,\nAnd wonders, wonders of His love.",
    ],
  },
  {
    id: "hark-herald",
    title: "Hark! The Herald Angels Sing",
    credit: "Charles Wesley, 1739",
    mood: "finale",
    kid: false,
    job: 'Cup your hands like a herald and call out "Hark!"',
    verses: [
      "Hark! the herald angels sing,\n\"Glory to the newborn King;\nPeace on earth, and mercy mild,\nGod and sinners reconciled!\"\nJoyful, all ye nations rise,\nJoin the triumph of the skies;\nWith angelic host proclaim,\n\"Christ is born in Bethlehem!\"\nHark! the herald angels sing,\n\"Glory to the newborn King!\"",
      "Christ, by highest heaven adored;\nChrist, the everlasting Lord;\nLate in time behold Him come,\nOffspring of a virgin's womb.\nVeiled in flesh the Godhead see;\nHail th' incarnate Deity,\nPleased as man with men to dwell,\nJesus, our Emmanuel.\nHark! the herald angels sing,\n\"Glory to the newborn King!\"",
      "Hail the heavenly Prince of Peace!\nHail the Sun of Righteousness!\nLight and life to all He brings,\nRisen with healing in His wings.\nMild He lays His glory by,\nBorn that man no more may die,\nBorn to raise the sons of earth,\nBorn to give them second birth.\nHark! the herald angels sing,\n\"Glory to the newborn King!\"",
    ],
  },
  {
    id: "o-come-all-ye-faithful",
    title: "O Come, All Ye Faithful",
    credit: "Translated by Frederick Oakeley, 1841",
    mood: "finale",
    kid: false,
    job: 'Beckon with one hand on every "O come, let us adore Him."',
    chorusLabel: "Refrain · everyone",
    verses: [
      "O come, all ye faithful,\nJoyful and triumphant,\nO come ye, O come ye to Bethlehem;\nCome and behold Him,\nBorn the King of angels;",
      "God of God,\nLight of Light,\nLo, He abhors not the Virgin's womb;\nVery God,\nBegotten, not created;",
      "Sing, choirs of angels,\nSing in exultation,\nSing, all ye citizens of heaven above;\nGlory to God\nIn the highest;",
      "Yea, Lord, we greet Thee,\nBorn this happy morning;\nJesu, to Thee be glory given;\nWord of the Father,\nNow in flesh appearing;",
    ],
    chorus: "O come, let us adore Him,\nO come, let us adore Him,\nO come, let us adore Him,\nChrist the Lord!",
  },
  {
    id: "angels-we-have-heard",
    title: "Angels We Have Heard on High",
    credit: "Traditional French carol",
    mood: "finale",
    kid: true,
    job: 'Stretch out "Glooooo" as long as you can.',
    chorusLabel: "Refrain · everyone",
    verses: [
      "Angels we have heard on high\nSweetly singing o'er the plains,\nAnd the mountains in reply\nEchoing their joyous strains.",
      "Shepherds, why this jubilee?\nWhy your joyous strains prolong?\nWhat the gladsome tidings be\nWhich inspire your heavenly song?",
      "Come to Bethlehem and see\nHim whose birth the angels sing;\nCome, adore on bended knee\nChrist the Lord, the newborn King.",
      "See Him in a manger laid,\nWhom the choirs of angels praise;\nMary, Joseph, lend your aid,\nWhile our hearts in love we raise.",
    ],
    chorus: "Gloria, in excelsis Deo!\nGloria, in excelsis Deo!",
  },
  {
    id: "go-tell-it",
    title: "Go Tell It on the Mountain",
    credit: "African American spiritual. Verses attributed to John Wesley Work Jr., printed 1909",
    mood: "finale",
    kid: true,
    job: 'Sweep your arm across the sky on "over the hills and everywhere."',
    chorusFirst: true,
    chorusLabel: "Refrain · everyone",
    verses: [
      "While shepherds kept their watching\nO'er silent flocks by night,\nBehold, throughout the heavens\nThere shone a holy light.",
      "The shepherds feared and trembled\nWhen lo! above the earth\nRang out the angel chorus\nThat hailed our Saviour's birth.",
      "Down in a lowly manger\nThe humble Christ was born,\nAnd God sent us salvation\nThat blessed Christmas morn.",
    ],
    chorus:
      "Go, tell it on the mountain,\nOver the hills and everywhere;\nGo, tell it on the mountain\nThat Jesus Christ is born.",
  },
];

/** Lay out a carol in singing order: verses with the chorus after each. */
export function buildSections(carol: Carol): Section[] {
  const n = carol.verses.length;
  const unit = carol.unit ?? "Verse";
  const chorusLabel = carol.chorusLabel ?? "Chorus · everyone";
  const sections: Section[] = [];
  if (carol.chorus && carol.chorusFirst) {
    sections.push({ kind: "c", label: chorusLabel, text: carol.chorus });
  }
  carol.verses.forEach((text, i) => {
    sections.push({ kind: "v", label: n > 1 ? `${unit} ${i + 1} of ${n}` : unit, text });
    if (carol.chorus) sections.push({ kind: "c", label: chorusLabel, text: carol.chorus });
  });
  return sections;
}
